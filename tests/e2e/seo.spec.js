import { test, expect } from "@playwright/test";
const origin = "https://ds.shumdev.ru";
const locales = [
  ["en", "/", "Professional profile"],
  ["ru", "/ru/", "Профессиональный профиль"],
  ["th", "/th/", "ข้อมูลวิชาชีพ"],
];
test("Static multilingual pages remain readable and linked without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  for (const [lang, route, heading] of locales) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("#professional-title")).toHaveText(heading);
    await expect(page.locator("#professional-profile h3")).toHaveCount(5);
    await expect(page.locator("#professional-profile")).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + route);
    await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(4);
    await expect(page.locator(".site-header [data-language][aria-current=page]")).toHaveAttribute("hreflang", lang);
  }
  await page.locator(".site-header [data-language=ru]").click();
  await expect(page).toHaveURL(/\/ru\/$/);
  await expect(page.locator("#professional-title")).toHaveText(locales[1][2]);
  await context.close();
});

test("Language change is seamless, retains booking input and synchronizes metadata and history", async ({page}) => {
  await page.goto("/#booking");
  await expect(page.locator("#booking-workspace")).toBeVisible();
  await page.locator("#booking-name").fill("Test Guest");
  await page.evaluate(() => { window.__sameDocument = true; });
  // Language links are real anchors; activate the header control without scrolling the booking form.
  await page.locator(".site-header [data-language=ru]").evaluate(a => a.click());
  await expect(page).toHaveURL(/\/ru\/#booking$/);
  await expect(page.locator("#professional-title")).toHaveText(locales[1][2]);
  await expect(page.locator("#booking-name")).toHaveValue("Test Guest");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + "/ru/");
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "ru_RU");
  expect(await page.evaluate(() => window.__sameDocument)).toBe(true);
  expect(await page.locator('script[type="application/ld+json"]').evaluate(el => JSON.parse(el.textContent)["@graph"][0].inLanguage)).toBe("ru");
  await page.locator(".site-header [data-language=th]").evaluate(a => a.click());
  await expect(page.locator("html")).toHaveAttribute("lang", "th");
  await expect(page.locator("#booking-name")).toHaveValue("Test Guest");
  await page.goBack();
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  await page.goBack();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect(await page.evaluate(() => window.__sameDocument)).toBe(true);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("Crawler resources, schema and duplicate URL redirects", async ({request}) => {
  for (const [lang, route] of locales) {
    const response = await request.get(route);
    expect(response.ok()).toBe(true);
    const markup = await response.text();
    const graph = JSON.parse(markup.match(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1])["@graph"];
    expect(graph.find(x => x["@type"] === "ProfilePage").inLanguage).toBe(lang);
    expect(graph.find(x => x["@type"] === "Person")["@id"]).toBe(origin + "/#person");
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const [, route] of locales) expect(sitemap).toContain("<loc>"+origin+route+"</loc>");
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap: "+origin+"/sitemap.xml");
  expect((await request.get("/llms.txt")).ok()).toBe(true);
  expect((await request.get("/api/health")).headers()["x-robots-tag"]).toBe("noindex, nofollow");
  expect((await request.get("/offline.html")).headers()["x-robots-tag"]).toBe("noindex, nofollow");
  for (const [path, destination] of [["/index.html","/"],["/ru","/ru/"],["/th/index.html","/th/"]]) {
    const res = await request.get(path,{maxRedirects:0});
    expect(res.status()).toBe(301);
    expect(res.headers().location).toBe(destination);
  }
});

test("Professional profile fits desktop and narrow mobile in every language", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [, route, heading] of locales) {
      await page.goto(route);
      const profile = page.locator("#professional-profile");
      await expect(profile.locator("h2")).toHaveText(heading);
      await expect(profile.locator("h3")).toHaveCount(5);
      const links = profile.locator(".professional-profile__links a");
      await expect(links).toHaveCount(4);
      await expect(profile.locator('a[href="https://ps.shumdev.ru/"]')).toHaveCount(0);
      const layout = await profile.evaluate(el => {
        const panel = el.querySelector(".professional-profile__panel");
        const grid = el.querySelector(".professional-profile__grid");
        return {
          fits: el.scrollWidth <= el.clientWidth + 1 && panel.scrollWidth <= panel.clientWidth + 1,
          columns: getComputedStyle(grid).gridTemplateColumns.split(" ").length,
          touchTargets: [...el.querySelectorAll("nav a")].every(a => a.getBoundingClientRect().height >= 44)
        };
      });
      expect(layout.fits).toBe(true);
      expect(layout.columns).toBe(width <= 720 ? 1 : 2);
      expect(layout.touchTargets).toBe(true);
    }
  }
  await context.close();
});
