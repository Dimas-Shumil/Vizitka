"""Generate locale HTML and browser SEO metadata from the existing dictionaries.
Development only: Python 3, lxml (pip install lxml), Node.js.
Production serves the generated files and needs no Python.
"""
from pathlib import Path
import copy
import json
import subprocess
from lxml import html, etree

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
ORIGIN = "https://ds.shumdev.ru"
ROUTES = {"en": "/", "ru": "/ru/", "th": "/th/"}
LOCALES = {"en": "en_US", "ru": "ru_RU", "th": "th_TH"}
IMAGE = ORIGIN + "/site/img/dmitry-about.webp"
extract = r"""
const fs = require('node:fs'), vm = require('node:vm');
const source = fs.readFileSync('site/js/languages.js', 'utf8');
const book = fs.readFileSync('site/js/booking/i18n.js', 'utf8');
const translations = vm.runInNewContext(source.slice(source.indexOf('const translations ='), source.indexOf('const routes =')) + '\ntranslations');
const booking = vm.runInNewContext(book.slice(book.indexOf('const dict ='), book.indexOf('export const lang')) + '\ndict');
console.log(JSON.stringify({translations, booking}));
"""
data = json.loads(subprocess.check_output(["node", "-e", extract], cwd=ROOT, encoding="utf-8"))
source = html.document_fromstring((PUBLIC / "index.html").read_text(encoding="utf-8"))
for element in source.xpath("//*[@data-seo]"):
    element.getparent().remove(element)

def replace_content(el, value):
    for child in list(el):
        el.remove(child)
    el.text = value

payload = {}
for lang, route in ROUTES.items():
    doc = copy.deepcopy(source)
    doc.set("lang", lang)
    m, b = data["translations"][lang], data["booking"][lang]
    for el in list(doc.iter()):
        if not isinstance(el.tag, str):
            continue
        if "data-i18n" in el.attrib:
            replace_content(el, m[el.attrib["data-i18n"]])
        for attr in ("aria-label", "alt", "title", "content"):
            marker = "data-i18n-" + attr
            if marker in el.attrib:
                el.set(attr, m[el.attrib[marker]])
        if "data-booking-t" in el.attrib:
            replace_content(el, b[el.attrib["data-booking-t"]])
        if "data-booking-aria" in el.attrib:
            el.set("aria-label", b[el.attrib["data-booking-aria"]])
        if "data-language-switch" in el.attrib:
            el.set("data-active-language", lang)
        if "data-language" in el.attrib:
            if el.attrib["data-language"] == lang:
                el.set("aria-current", "page")
            else:
                el.attrib.pop("aria-current", None)
    head = doc.find("head")
    metadata = []
    def add(tag, text=None, **attrs):
        attrs = {"data-seo": "", **attrs}
        item = {"tag":tag, "attrs":attrs}
        if text is not None: item["text"] = text
        metadata.append(item)
        node = etree.SubElement(head, tag, attrs)
        node.text = text
        node.tail = "\n    "
    url = ORIGIN + route
    add("link", rel="canonical", href=url)
    for code, path in {**ROUTES,"x-default":"/"}.items():
        add("link", rel="alternate", hreflang=code, href=ORIGIN+path)
    add("meta", name="robots", content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1")
    add("meta", name="author", content=m["seo.name"])
    for key, value in {
        "type":"profile","title":m["meta.title"],"description":m["meta.description"],"url":url,"site_name":"ShumDev",
        "locale":LOCALES[lang],"image":IMAGE,"image:width":"1122","image:height":"1402","image:alt":m["seo.name"],"image:type":"image/webp"
    }.items(): add("meta",property="og:"+key,content=value)
    for code in ROUTES:
        if code != lang: add("meta",property="og:locale:alternate",content=LOCALES[code])
    for key,value in {"card":"summary_large_image","title":m["meta.title"],"description":m["meta.description"],"image":IMAGE,"image:alt":m["seo.name"]}.items():
        add("meta",name="twitter:"+key,content=value)
    schema = {"@context":"https://schema.org","@graph":[
        {"@type":"ProfilePage","@id":url+"#profile-page","url":url,"name":m["meta.title"],"description":m["meta.description"],"inLanguage":lang,
         "mainEntity":{"@id":ORIGIN+"/#person"},"isPartOf":{"@id":ORIGIN+"/#website"}},
        {"@type":"Person","@id":ORIGIN+"/#person","name":"Dmitry Shumilov","alternateName":["Дмитрий Шумилов","ดมิทรี ชูมิลอฟ"],
         "url":ORIGIN+"/","image":IMAGE,"jobTitle":m["footer.role"],"description":m["seo.a1"],"worksFor":{"@id":"https://shumdev.ru/#organization"},
         "knowsAbout":["Web development","JavaScript","TypeScript","React","Vue.js","Node.js","Express","REST API","PostgreSQL","SQLite","Prisma","Linux","Nginx","PM2","Git"],
         "sameAs":["https://github.com/Dimas-Shumil","https://t.me/dmitry_frontend"]},
        {"@type":"Organization","@id":"https://shumdev.ru/#organization","name":"ShumDev","url":"https://shumdev.ru/","founder":[{"@id":ORIGIN+"/#person"},{"@id":"https://ps.shumdev.ru/#person"}]},
        {"@type":"WebSite","@id":ORIGIN+"/#website","url":ORIGIN+"/","name":"Dmitry Shumilov | ShumDev","inLanguage":list(ROUTES),"publisher":{"@id":ORIGIN+"/#person"}}
    ]}
    add("script",json.dumps(schema,ensure_ascii=False,indent=2).replace("<","\\u003c"),type="application/ld+json")
    payload[lang] = metadata
    target = PUBLIC / route.strip("/") / "index.html"
    target.parent.mkdir(parents=True,exist_ok=True)
    target.write_text(html.tostring(doc, encoding="unicode", doctype="<!doctype html>", method="html")+"\n",encoding="utf-8")
    print("Generated",target.relative_to(ROOT))
(ROOT/"site/js/seo-data.js").write_text("// Generated by scripts/build-seo.py; do not edit by hand.\nwindow.shumdevSeo = "+json.dumps(payload,ensure_ascii=False,separators=(",",":"))+";\n",encoding="utf-8")
ns="http://www.sitemaps.org/schemas/sitemap/0.9"
urlset=etree.Element("{"+ns+"}urlset",nsmap={None:ns})
for route in ROUTES.values():
    etree.SubElement(etree.SubElement(urlset,"{"+ns+"}url"),"{"+ns+"}loc").text=ORIGIN+route
(PUBLIC/"sitemap.xml").write_bytes(etree.tostring(urlset,encoding="UTF-8",xml_declaration=True,pretty_print=True))
