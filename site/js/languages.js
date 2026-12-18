(() => {
  'use strict';

  const translations = {
  "en": {
    "qr.title": "Scan to connect",
    "qr.copy": "Copy link",
    "pwa.title": "Stay connected",
    "pwa.intro": "Install this portfolio for quick access.",
    "pwa.portfolio": "Personal portfolio",
    "pwa.install": "Install",
    "pwa.later": "Later",
    "pwa.close": "Close",
    "meta.description": "Dmitry Shumilov — full-stack software engineer and co-founder of ShumDev. 4+ years of experience in web development, backend, REST APIs and digital products.",
    "meta.title": "Dmitry Shumilov — Full-Stack Engineer | ShumDev",
    "aria.home": "Dmitry Shumilov — home",
    "aria.nav": "Main navigation",
    "aria.mobile": "Mobile navigation",
    "aria.open": "Open menu",
    "aria.close": "Close menu",
    "aria.hero": "Dmitry Shumilov in a polo shirt",
    "aria.portrait": "Dmitry Shumilov seated in an armchair with a phone",
    "aria.facts": "Professional experience",
    "aria.language": "Language",
    "aria.footer": "Footer navigation",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.tech": "Technologies",
    "nav.booking": "Engineering",
    "nav.contact": "Contact",
    "nav.talk": "Let's talk",
    "menu.eyebrow": "PERSONAL PROFILE / NAVIGATION",
    "hero.motto1": "Built with precision.",
    "hero.motto2": "Designed to last.",
    "hero.about": "About me",
    "hero.engineering": "Engineering",
    "hero.role1": "FULL-STACK",
    "hero.role2": "SOFTWARE ENGINEER",
    "hero.description1": "Engineering is about more than writing code. It's about clarity, precision and building digital solutions with purpose.",
    "hero.description2": "Technology, thoughtful architecture and attention to detail — the foundation of ShumDev.",
    "about.position": "Co-founder ShumDev",
    "about.description": "An engineering approach to developing, managing and evolving digital products.",
    "about.fact0": "4+ years",
    "about.fact1": "of experience",
    "about.fact2": "Product",
    "about.fact3": "development",
    "about.fact4": "Team",
    "about.fact5": "management",
    "about.fact6": "Co-founder",
    "tech.title": "TECHNOLOGIES",
    "tech.description": "A modern stack for building reliable, scalable digital products.",
    "tech.category0": "Frontend",
    "tech.category0.description": "Interfaces, speed and usability",
    "tech.category0.aria": "Frontend technologies",
    "tech.category1": "Backend",
    "tech.category1.description": "Business logic, APIs and integrations",
    "tech.category1.aria": "Backend technologies",
    "tech.category2": "Databases",
    "tech.category2.description": "Data storage and processing",
    "tech.category2.aria": "Databases technologies",
    "tech.category3": "Infrastructure",
    "tech.category3.description": "Deployment and stability",
    "tech.category3.aria": "Infrastructure technologies",
    "tech.category4": "Tools",
    "tech.category4.description": "Development and version control",
    "tech.category4.aria": "Tools technologies",
    "footer.title": "LET'S BUILD.",
    "footer.description": "Thoughtful engineering. Reliable digital products. Built with purpose.",
    "footer.company": "ShumDev website",
    "footer.top": "Back to top",
    "footer.rights": "All rights reserved.",
    "footer.role": "Full-stack software engineer & co-founder",
    "footer.phone": "Phone",
    "footer.email": "Email",
    "seo.name": "Dmitry Shumilov",
    "seo.heading": "Professional profile",
    "seo.q1": "Who is Dmitry Shumilov?",
    "seo.a1": "Dmitry Shumilov is a full-stack software engineer and co-founder of ShumDev with over four years of experience in software development, product development and team management.",
    "seo.q2": "What does ShumDev develop?",
    "seo.a2": "ShumDev develops websites, web applications and digital business systems. Dmitry combines frontend and backend development with database architecture, REST APIs and deployment.",
    "seo.q3": "What technologies does Dmitry use?",
    "seo.a3": "His technology stack includes JavaScript, TypeScript, React, Vue.js, Node.js, Express, PostgreSQL, SQLite, Prisma, Linux, Nginx, PM2 and Git.",
    "seo.q4": "What does the booking demo show?",
    "seo.a4": "The interactive demo shows how a guest submits a reservation, how the server stores it in SQLite, and how an owner confirms or declines it. Each session is isolated; it is not a real booking service.",
    "seo.q5": "How can I contact Dmitry?",
    "seo.a5": "Contact Dmitry through Telegram or email, explore his GitHub profile, or visit the ShumDev website. This portfolio is available in English, Russian and Thai.",
    "seo.contact": "Contact links",
    "seo.noscript": "Enable JavaScript to try the booking demo.",
    "seo.qr": "QR code for ds.shumdev.ru"
  },
  "ru": {
    "qr.title": "Отсканируйте, чтобы связаться",
    "qr.copy": "Скопировать ссылку",
    "pwa.title": "Всегда под рукой",
    "pwa.intro": "Установите визитку для быстрого доступа.",
    "pwa.portfolio": "Персональная визитка",
    "pwa.install": "Установить",
    "pwa.later": "Позже",
    "pwa.close": "Закрыть",
    "meta.description": "Дмитрий Шумилов — full-stack инженер-программист и сооснователь ShumDev. Более 4 лет опыта: веб-разработка, бэкенд, REST API и цифровые продукты.",
    "meta.title": "Дмитрий Шумилов — Full-Stack разработчик | ShumDev",
    "aria.home": "Дмитрий Шумилов — главная",
    "aria.nav": "Основная навигация",
    "aria.mobile": "Мобильная навигация",
    "aria.open": "Открыть меню",
    "aria.close": "Закрыть меню",
    "aria.hero": "Дмитрий Шумилов в рубашке поло",
    "aria.portrait": "Дмитрий Шумилов в кресле с телефоном",
    "aria.facts": "Профессиональный опыт",
    "aria.language": "Язык",
    "aria.footer": "Навигация в подвале",
    "nav.home": "Главная",
    "nav.about": "Обо мне",
    "nav.tech": "Технологии",
    "nav.booking": "Инженерия",
    "nav.contact": "Контакты",
    "nav.talk": "Связаться",
    "menu.eyebrow": "ЛИЧНЫЙ ПРОФИЛЬ / НАВИГАЦИЯ",
    "hero.motto1": "Создано с точностью.",
    "hero.motto2": "Рассчитано надолго.",
    "hero.about": "Обо мне",
    "hero.engineering": "Инженерия",
    "hero.role1": "FULL-STACK",
    "hero.role2": "ИНЖЕНЕР-ПРОГРАММИСТ",
    "hero.description1": "Инженерия — это не только код. Это ясность, точность и создание цифровых решений с конкретной целью.",
    "hero.description2": "Технологии, продуманная архитектура и внимание к деталям — основа ShumDev.",
    "about.position": "Сооснователь ShumDev",
    "about.description": "Инженерный подход к разработке, управлению и развитию цифровых продуктов.",
    "about.fact0": "4+ года",
    "about.fact1": "опыта",
    "about.fact2": "Разработка",
    "about.fact3": "продуктов",
    "about.fact4": "Управление",
    "about.fact5": "командой",
    "about.fact6": "Сооснователь",
    "tech.title": "ТЕХНОЛОГИИ",
    "tech.description": "Современный стек для разработки надёжных и масштабируемых цифровых продуктов.",
    "tech.category0": "Фронтенд",
    "tech.category0.description": "Интерфейсы, скорость и удобство",
    "tech.category0.aria": "Фронтенд — технологии",
    "tech.category1": "Бэкенд",
    "tech.category1.description": "Бизнес-логика, API и интеграции",
    "tech.category1.aria": "Бэкенд — технологии",
    "tech.category2": "Базы данных",
    "tech.category2.description": "Хранение и обработка данных",
    "tech.category2.aria": "Базы данных — технологии",
    "tech.category3": "Инфраструктура",
    "tech.category3.description": "Развёртывание и стабильность",
    "tech.category3.aria": "Инфраструктура — технологии",
    "tech.category4": "Инструменты",
    "tech.category4.description": "Разработка и контроль версий",
    "tech.category4.aria": "Инструменты — технологии",
    "footer.title": "СОЗДАДИМ ВМЕСТЕ.",
    "footer.description": "Продуманная инженерия. Надёжные цифровые продукты. Создано с целью.",
    "footer.company": "Сайт ShumDev",
    "footer.top": "Наверх",
    "footer.rights": "Все права защищены.",
    "footer.role": "Full-stack инженер-программист и сооснователь",
    "footer.phone": "Телефон",
    "footer.email": "Эл. почта",
    "seo.name": "Дмитрий Шумилов",
    "seo.heading": "Профессиональный профиль",
    "seo.q1": "Кто такой Дмитрий Шумилов?",
    "seo.a1": "Дмитрий Шумилов — full-stack инженер-программист и сооснователь ShumDev с опытом более четырёх лет в разработке программного обеспечения, развитии продуктов и управлении командой.",
    "seo.q2": "Что разрабатывает ShumDev?",
    "seo.a2": "ShumDev создаёт сайты, веб-приложения и цифровые системы для бизнеса. Дмитрий сочетает фронтенд- и бэкенд-разработку с архитектурой баз данных, REST API и развёртыванием приложений.",
    "seo.q3": "Какие технологии использует Дмитрий?",
    "seo.a3": "В его технологический стек входят JavaScript, TypeScript, React, Vue.js, Node.js, Express, PostgreSQL, SQLite, Prisma, Linux, Nginx, PM2 и Git.",
    "seo.q4": "Что показывает демосистема бронирования?",
    "seo.a4": "Интерактивная демосистема показывает, как гость отправляет заявку, сервер сохраняет её в SQLite, а владелец подтверждает или отклоняет её. Каждая сессия изолирована; это не сервис реального бронирования.",
    "seo.q5": "Как связаться с Дмитрием?",
    "seo.a5": "Связаться с Дмитрием можно через Telegram или электронную почту, познакомиться с разработками — на GitHub, а с компанией — на сайте ShumDev. Визитка доступна на английском, русском и тайском языках.",
    "seo.contact": "Контакты",
    "seo.noscript": "Включите JavaScript, чтобы попробовать систему бронирования.",
    "seo.qr": "QR-код визитки ds.shumdev.ru"
  },
  "th": {
    "qr.title": "สแกนเพื่อเชื่อมต่อ",
    "qr.copy": "คัดลอกลิงก์",
    "pwa.title": "เข้าถึงได้ทุกเวลา",
    "pwa.intro": "ติดตั้งเว็บไซต์ส่วนตัวเพื่อเข้าถึงได้อย่างรวดเร็ว",
    "pwa.portfolio": "เว็บไซต์ส่วนตัว",
    "pwa.install": "ติดตั้ง",
    "pwa.later": "ภายหลัง",
    "pwa.close": "ปิด",
    "meta.description": "ดมิทรี ชูมิลอฟ วิศวกรซอฟต์แวร์ฟูลสแตกและผู้ร่วมก่อตั้ง ShumDev มีประสบการณ์กว่า 4 ปีในการพัฒนาเว็บ แบ็กเอนด์ REST API และผลิตภัณฑ์ดิจิทัล",
    "meta.title": "ดมิทรี ชูมิลอฟ — นักพัฒนาฟูลสแตก | ShumDev",
    "aria.home": "ดมิทรี ชูมิลอฟ — หน้าหลัก",
    "aria.nav": "เมนูหลัก",
    "aria.mobile": "เมนูบนมือถือ",
    "aria.open": "เปิดเมนู",
    "aria.close": "ปิดเมนู",
    "aria.hero": "ดมิทรี ชูมิลอฟสวมเสื้อโปโล",
    "aria.portrait": "ดมิทรี ชูมิลอฟนั่งบนเก้าอี้พร้อมโทรศัพท์",
    "aria.facts": "ประสบการณ์การทำงาน",
    "aria.language": "ภาษา",
    "aria.footer": "เมนูส่วนท้าย",
    "nav.home": "หน้าหลัก",
    "nav.about": "เกี่ยวกับ",
    "nav.tech": "เทคโนโลยี",
    "nav.booking": "วิศวกรรม",
    "nav.contact": "ติดต่อ",
    "nav.talk": "พูดคุย",
    "menu.eyebrow": "โปรไฟล์ส่วนตัว / เมนู",
    "hero.motto1": "สร้างด้วยความแม่นยำ",
    "hero.motto2": "ออกแบบให้ยั่งยืน",
    "hero.about": "เกี่ยวกับฉัน",
    "hero.engineering": "วิศวกรรม",
    "hero.role1": "ฟูลสแตก",
    "hero.role2": "วิศวกรซอฟต์แวร์",
    "hero.description1": "วิศวกรรมไม่ใช่แค่การเขียนโค้ด แต่คือความชัดเจน ความแม่นยำ และการสร้างโซลูชันดิจิทัลอย่างมีเป้าหมาย",
    "hero.description2": "เทคโนโลยี สถาปัตยกรรมที่ผ่านการคิดอย่างรอบคอบ และความใส่ใจในรายละเอียด คือรากฐานของ ShumDev",
    "about.position": "ผู้ร่วมก่อตั้ง ShumDev",
    "about.description": "แนวทางเชิงวิศวกรรมในการพัฒนา บริหารจัดการ และต่อยอดผลิตภัณฑ์ดิจิทัล",
    "about.fact0": "4+ ปี",
    "about.fact1": "ประสบการณ์",
    "about.fact2": "การพัฒนา",
    "about.fact3": "ผลิตภัณฑ์",
    "about.fact4": "การบริหาร",
    "about.fact5": "ทีม",
    "about.fact6": "ผู้ร่วมก่อตั้ง",
    "tech.title": "เทคโนโลยี",
    "tech.description": "ชุดเทคโนโลยีสมัยใหม่สำหรับสร้างผลิตภัณฑ์ดิจิทัลที่เชื่อถือได้และรองรับการขยายตัว",
    "tech.category0": "ฟรอนต์เอนด์",
    "tech.category0.description": "อินเทอร์เฟซ ความเร็ว และความสะดวกในการใช้งาน",
    "tech.category0.aria": "เทคโนโลยี: ฟรอนต์เอนด์",
    "tech.category1": "แบ็กเอนด์",
    "tech.category1.description": "ตรรกะทางธุรกิจ API และการเชื่อมต่อระบบ",
    "tech.category1.aria": "เทคโนโลยี: แบ็กเอนด์",
    "tech.category2": "ฐานข้อมูล",
    "tech.category2.description": "การจัดเก็บและประมวลผลข้อมูล",
    "tech.category2.aria": "เทคโนโลยี: ฐานข้อมูล",
    "tech.category3": "โครงสร้างพื้นฐาน",
    "tech.category3.description": "การนำระบบขึ้นใช้งานและความเสถียร",
    "tech.category3.aria": "เทคโนโลยี: โครงสร้างพื้นฐาน",
    "tech.category4": "เครื่องมือ",
    "tech.category4.description": "การพัฒนาและการควบคุมเวอร์ชัน",
    "tech.category4.aria": "เทคโนโลยี: เครื่องมือ",
    "footer.title": "มาสร้างไปด้วยกัน",
    "footer.description": "วิศวกรรมที่ผ่านการคิดอย่างรอบคอบ ผลิตภัณฑ์ดิจิทัลที่เชื่อถือได้ สร้างอย่างมีเป้าหมาย",
    "footer.company": "เว็บไซต์ ShumDev",
    "footer.top": "กลับด้านบน",
    "footer.rights": "สงวนลิขสิทธิ์",
    "footer.role": "วิศวกรซอฟต์แวร์ฟูลสแตกและผู้ร่วมก่อตั้ง",
    "footer.phone": "โทรศัพท์",
    "footer.email": "อีเมล",
    "seo.name": "ดมิทรี ชูมิลอฟ",
    "seo.heading": "ข้อมูลวิชาชีพ",
    "seo.q1": "ดมิทรี ชูมิลอฟ คือใคร",
    "seo.a1": "ดมิทรี ชูมิลอฟ เป็นวิศวกรซอฟต์แวร์ฟูลสแตกและผู้ร่วมก่อตั้ง ShumDev มีประสบการณ์กว่า 4 ปีในการพัฒนาซอฟต์แวร์ พัฒนาผลิตภัณฑ์ และบริหารทีม",
    "seo.q2": "ShumDev พัฒนาอะไร",
    "seo.a2": "ShumDev พัฒนาเว็บไซต์ เว็บแอปพลิเคชัน และระบบดิจิทัลสำหรับธุรกิจ ดมิทรีผสานการพัฒนาฟรอนต์เอนด์และแบ็กเอนด์เข้ากับสถาปัตยกรรมฐานข้อมูล REST API และการนำระบบขึ้นใช้งาน",
    "seo.q3": "ดมิทรีใช้เทคโนโลยีอะไร",
    "seo.a3": "เทคโนโลยีที่ใช้ ได้แก่ JavaScript, TypeScript, React, Vue.js, Node.js, Express, PostgreSQL, SQLite, Prisma, Linux, Nginx, PM2 และ Git",
    "seo.q4": "ระบบจองสาธิตแสดงอะไร",
    "seo.a4": "ระบบสาธิตแสดงการส่งคำขอจองของลูกค้า การบันทึกใน SQLite และการยืนยันหรือปฏิเสธโดยเจ้าของร้าน แต่ละเซสชันแยกจากกันและไม่ใช่บริการจองจริง",
    "seo.q5": "ติดต่อดมิทรีอย่างไร",
    "seo.a5": "ติดต่อดมิทรีผ่าน Telegram หรืออีเมล ดูผลงานบน GitHub หรือเยี่ยมชมเว็บไซต์ ShumDev เว็บไซต์ส่วนตัวนี้มีภาษาอังกฤษ รัสเซีย และไทย",
    "seo.contact": "ช่องทางติดต่อ",
    "seo.noscript": "เปิดใช้ JavaScript เพื่อทดลองระบบจอง",
    "seo.qr": "คิวอาร์โค้ดสำหรับ ds.shumdev.ru"
  }
};
  const routes = { en: '/', ru: '/ru/', th: '/th/' };
  const switches = [...document.querySelectorAll('[data-language-switch]')];
  const buttons = switches.flatMap((group) => [...group.querySelectorAll('[data-language]')]);
  const attributes = ['aria-label', 'alt', 'title', 'content'];
  const isSupported = (language) => Object.hasOwn(translations, language);

  function applyLanguage(language) {
    if (!isSupported(language)) language = 'en';
    const dictionary = translations[language];
    document.documentElement.lang = language;

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const value = dictionary[element.dataset.i18n];
      if (typeof value === 'string') element.textContent = value;
    });
    attributes.forEach((attribute) => {
      const marker = `data-i18n-${attribute}`;
      document.querySelectorAll(`[${marker}]`).forEach((element) => {
        const value = dictionary[element.getAttribute(marker)];
        if (typeof value === 'string') element.setAttribute(attribute, value);
      });
    });
    switches.forEach((group) => { group.dataset.activeLanguage = language; });
    buttons.forEach((button) => {
      if (button.dataset.language === language) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    // The SEO payload is generated from the same dictionaries as the static pages.
    const metadata = window.shumdevSeo?.[language];
    if (metadata) {
      document.head.querySelectorAll('[data-seo]').forEach(node => node.remove());
      for (const entry of metadata) {
        const node = document.createElement(entry.tag);
        for (const [name, value] of Object.entries(entry.attrs)) node.setAttribute(name, value);
        if (entry.text) node.textContent = entry.text;
        document.head.append(node);
      }
    }
    document.dispatchEvent(new CustomEvent('site:languagechange', { detail: { language } }));
  }

  // Real links remain usable with JavaScript disabled or in a new tab.
  buttons.forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return;
      const next = link.dataset.language;
      if (!isSupported(next)) return;
      event.preventDefault();
      if (next === document.documentElement.lang) return;
      try {
        history.pushState(null, '', routes[next] + location.search + location.hash);
      } catch {
        location.assign(link.href);
        return;
      }
      applyLanguage(next);
    });
  });
  window.addEventListener('popstate', () => {
    const next = Object.keys(routes).find(lang => routes[lang] === location.pathname);
    if (next && next !== document.documentElement.lang) applyLanguage(next);
  });
  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
  // A direct URL always controls the initial language; do not override it with storage.
  applyLanguage(document.documentElement.lang);
})();
