window.DMAdd([
  {
    id: "preloader", section: "entrance", groups: ["entrance"], title: "Preloader + Counter + Clip Exit",
    subtitle: "شمارنده، خروج کلمات از ماسک، نوار پیشرفت و بستن صفحه با Clip-path.",
    source: "Preloader", tags: ["GSAP Timeline", "Load"], dependency: "GSAP + ScrollTrigger",
    html: `<div class="pl-demo" data-demo="preloader">
  <div class="pl-demo-screen">
    <div class="pl-demo-words" dir="ltr"><span>Dev</span><span>Magic</span><b>✦</b></div>
    <div class="pl-demo-track"><i></i></div>
    <strong class="pl-demo-count" dir="ltr">0<small>%</small></strong>
    <span class="pl-demo-label">در حال آماده‌سازی جادو...</span>
  </div>
  <button class="pl-demo-run" type="button">اجرای دوباره Preloader ↻</button>
</div>`,
    css: `.pl-demo{width:100%;max-width:520px;display:grid;gap:12px;direction:rtl}.pl-demo-screen{height:230px;position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0b0b0f;color:#f4f4f0;border-radius:18px;clip-path:inset(0)}.pl-demo-words{display:flex;gap:12px;overflow:hidden;font:800 42px Syne,sans-serif}.pl-demo-words span,.pl-demo-words b{display:inline-block}.pl-demo-words b{color:var(--accent,#ff6b3d)}.pl-demo-track{width:190px;height:2px;background:#2b2b34;margin-top:28px;overflow:hidden}.pl-demo-track i{display:block;width:100%;height:100%;background:var(--accent,#ff6b3d);transform:scaleX(0);transform-origin:right}.pl-demo-count{position:absolute;left:18px;bottom:12px;font:800 54px Syne,sans-serif;color:var(--accent,#ff6b3d)}.pl-demo-count small{font-size:18px}.pl-demo-label{position:absolute;right:18px;bottom:20px;font-size:10px;color:#9a9aa6}.pl-demo-run{justify-self:center;border:1px solid var(--line,rgba(255,255,255,.12));background:transparent;color:var(--muted,#9a9aa6);border-radius:20px;padding:8px 14px;font-size:10px}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="preloader"]');
  const screen = root.querySelector('.pl-demo-screen');
  const words = root.querySelectorAll('.pl-demo-words span, .pl-demo-words b');
  const bar = root.querySelector('.pl-demo-track i');
  const counter = root.querySelector('.pl-demo-count');
  let tl;
  const play = () => {
    if (tl) tl.kill();
    const value = { n: 0 };
    gsap.set(screen, { clipPath: 'inset(0 0 0% 0)' });
    gsap.set(words, { yPercent: 110 });
    gsap.set(bar, { scaleX: 0 });
    counter.innerHTML = '0<small>%</small>';
    tl = gsap.timeline()
      .to(value, { n: 100, duration: 1.5, ease: 'power2.inOut', onUpdate: () => counter.innerHTML = Math.round(value.n) + '<small>%</small>' }, 0)
      .to(bar, { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0)
      .to(words, { yPercent: 0, duration: .75, stagger: .08, ease: 'power4.out' }, 0)
      .to(words, { yPercent: -110, duration: .5, stagger: .05, ease: 'power3.in' }, 1.55)
      .to(screen, { clipPath: 'inset(0 0 100% 0)', duration: .75, ease: 'power4.inOut' }, 1.85);
  };
  root.querySelector('.pl-demo-run').addEventListener('click', play);
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 88%', once: true, onEnter: play });
})();`,
    hint: "در سایت واقعی .pl-demo-screen را fixed و inset:0 کن تا کل viewport را بپوشاند."
  },
  {
    id: "navbar-motion", section: "entrance", groups: ["entrance", "scroll", "hover"], title: "Navbar Drop + Hide/Scroll + Circle Menu",
    subtitle: "ورود ناوبار، مخفی‌شدن هنگام اسکرول و بازشدن منو با Clip-path دایره‌ای.",
    source: "Navbar", tags: ["GSAP", "Clip-path", "Menu"], dependency: "GSAP + ScrollTrigger", wide: true,
    html: `<div class="navm-demo" data-demo="navbar-motion">
  <div class="navm-demo-bar"><b dir="ltr">✦ DevMagic</b><div><span>خدمات</span><span>نمونه‌کارها</span><span>تماس</span></div><button class="navm-demo-menu-btn" type="button">☰</button></div>
  <div class="navm-demo-menu"><button class="navm-demo-close" type="button">×</button><a href="#">خدمات</a><a href="#">درباره من</a><a href="#">نمونه‌کارها</a><a href="#">تماس</a></div>
  <p>برای تست Hide/Scroll، نشانگر را روی این دمو نگه دار و اسکرول کن.</p>
</div>`,
    css: `.navm-demo{width:100%;position:relative;direction:rtl}.navm-demo-bar{height:74px;padding:0 20px;display:flex;align-items:center;justify-content:space-between;border:1px solid var(--line,rgba(255,255,255,.12));border-radius:999px;background:var(--card,#17171f);position:relative;z-index:3}.navm-demo-bar>b{font:800 18px Syne,sans-serif;color:var(--accent,#ff6b3d)}.navm-demo-bar>div{display:flex;gap:20px;font-size:11px;color:var(--muted,#9a9aa6)}.navm-demo-menu-btn{width:38px;height:38px;border:0;border-radius:50%;background:var(--fg,#f4f4f0);color:var(--bg,#0b0b0f)}.navm-demo-menu{position:absolute;inset:-20px;z-index:5;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:40px;background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);border-radius:24px;clip-path:circle(0% at 90% 10%);pointer-events:none}.navm-demo-menu a{font-size:28px;font-weight:900;color:inherit;text-decoration:none}.navm-demo-close{position:absolute;left:20px;top:20px;width:40px;height:40px;border:0;border-radius:50%;background:var(--accent-ink,#0b0b0f);color:var(--accent,#ff6b3d);font-size:22px}.navm-demo>p{text-align:center;color:var(--muted,#9a9aa6);font-size:10px;margin:14px 0 0}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="navbar-motion"]');
  const bar = root.querySelector('.navm-demo-bar');
  const menu = root.querySelector('.navm-demo-menu');
  const links = root.querySelectorAll('.navm-demo-menu a');
  const open = () => {
    gsap.set(menu, { pointerEvents: 'auto' });
    gsap.to(menu, { clipPath: 'circle(150% at 90% 10%)', duration: .65, ease: 'power4.inOut' });
    gsap.fromTo(links, { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: .07, duration: .65, delay: .18, ease: 'power4.out' });
  };
  const close = () => {
    gsap.to(menu, { clipPath: 'circle(0% at 90% 10%)', duration: .55, ease: 'power4.inOut', onComplete: () => gsap.set(menu, { pointerEvents: 'none' }) });
  };
  const intro = () => gsap.fromTo(bar, { yPercent: -140, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .9, ease: 'power4.out' });
  root.querySelector('.navm-demo-menu-btn').addEventListener('click', open);
  root.querySelector('.navm-demo-close').addEventListener('click', close);
  root.addEventListener('dm:replay', () => { close(); intro(); });
  ScrollTrigger.create({ trigger: root, start: 'top 88%', once: true, onEnter: intro });
  ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onUpdate: self => {
    if (!root.matches(':hover') || menu.style.pointerEvents === 'auto') return;
    gsap.to(bar, { yPercent: self.direction === 1 ? -130 : 0, opacity: self.direction === 1 ? .2 : 1, duration: .35, overwrite: 'auto' });
  }});
})();`,
    hint: "منوی دموی داخل کارت است؛ برای منوی تمام‌صفحه، position:fixed و inset:0 به .navm-demo-menu بده."
  },
  {
    id: "hero-timeline", section: "entrance", groups: ["entrance", "scroll"], title: "Hero Master Timeline + Parallax",
    subtitle: "Tagها، Split Words، متن، دکمه‌ها، Clip تصویر، Badgeها و Parallax اسکرول.",
    source: "Hero", tags: ["Timeline", "Split Words", "Parallax"], dependency: "GSAP + ScrollTrigger", wide: true, size: "tall",
    html: `<div class="hd-demo" data-demo="hero-timeline">
  <div class="hd-demo-watermark" dir="ltr">DEVMAGIC</div>
  <div class="hd-demo-copy"><div class="hd-demo-tags"><span>طراحی سایت</span><span>ریدیزاین</span></div><h3><span class="hd-demo-mask"><i>محمدرضا</i></span><span class="hd-demo-mask"><i>صمدیان</i></span></h3><h4>طراحی سایت‌هایی فراتر از ظاهر زیبا</h4><p>وب‌سایت‌های مدرن، سریع و واکنش‌گرا با وردپرس؛ از ایده تا پشتیبانی.</p><div class="hd-demo-actions"><b>شروع پروژه ↓</b><span>مشاهده خدمات</span></div></div>
  <div class="hd-demo-visual"><div class="hd-demo-image"><img src="assets/hero.jpg" alt=""></div><b class="hd-demo-badge hd-demo-badge-one">98+ <small>سرعت</small></b><b class="hd-demo-badge hd-demo-badge-two">✦ <small>۶ سال تجربه</small></b></div>
</div>`,
    css: `.hd-demo{min-height:480px;width:100%;position:relative;overflow:hidden;display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:34px;padding:34px;direction:rtl}.hd-demo-watermark{position:absolute;bottom:-20px;left:-10px;font:800 110px Syne,sans-serif;color:transparent;-webkit-text-stroke:1px var(--line,rgba(255,255,255,.1));opacity:.5;direction:ltr}.hd-demo-copy{position:relative;z-index:2}.hd-demo-tags{display:flex;gap:7px}.hd-demo-tags span{border:1px solid var(--line,rgba(255,255,255,.12));border-radius:20px;padding:6px 10px;font-size:9px;color:var(--muted,#9a9aa6)}.hd-demo h3{font-size:52px;line-height:1.08;margin:22px 0 12px}.hd-demo-mask{display:block;overflow:hidden}.hd-demo-mask i{display:block;font-style:normal}.hd-demo-mask:last-child i{color:var(--accent,#ff6b3d)}.hd-demo h4{font-size:17px;margin:0 0 10px}.hd-demo p{font-size:11px;line-height:1.9;color:var(--muted,#9a9aa6);max-width:360px}.hd-demo-actions{display:flex;gap:8px;margin-top:18px}.hd-demo-actions b,.hd-demo-actions span{padding:11px 15px;border-radius:25px;font-size:10px}.hd-demo-actions b{background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f)}.hd-demo-actions span{border:1px solid var(--line,rgba(255,255,255,.12))}.hd-demo-visual{height:390px;position:relative}.hd-demo-image{height:100%;overflow:hidden;border-radius:28px;border:1px solid var(--line,rgba(255,255,255,.12))}.hd-demo-image img{width:100%;height:115%;object-fit:cover;display:block}.hd-demo-badge{position:absolute;display:flex;align-items:center;gap:7px;padding:12px 14px;border:1px solid var(--line,rgba(255,255,255,.12));border-radius:15px;background:var(--card,#17171f);box-shadow:0 15px 35px rgba(0,0,0,.25);font:800 18px Syne,sans-serif;direction:ltr}.hd-demo-badge small{font:500 9px Vazirmatn,sans-serif;color:var(--muted,#9a9aa6)}.hd-demo-badge-one{left:-18px;top:50px;color:var(--accent,#ff6b3d)}.hd-demo-badge-two{right:-15px;bottom:50px;color:var(--accent,#ff6b3d)}@media(max-width:650px){.hd-demo{grid-template-columns:1fr;padding:22px}.hd-demo-visual{height:300px}.hd-demo h3{font-size:42px}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="hero-timeline"]');
  let tl;
  const play = () => {
    if (tl) tl.kill();
    tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      .fromTo(root.querySelectorAll('.hd-demo-tags span'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: .08, duration: .6 })
      .fromTo(root.querySelectorAll('.hd-demo-mask i'), { yPercent: 120, rotate: -4 }, { yPercent: 0, rotate: 0, stagger: .1, duration: 1 }, '-=.35')
      .fromTo(root.querySelectorAll('.hd-demo h4, .hd-demo p, .hd-demo-actions'), { y: 22, opacity: 0 }, { y: 0, opacity: 1, stagger: .08, duration: .7 }, '-=.65')
      .fromTo(root.querySelector('.hd-demo-image'), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.1, ease: 'power4.inOut' }, .15)
      .fromTo(root.querySelectorAll('.hd-demo-badge'), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: .13, duration: .65, ease: 'back.out(2.2)' }, '-=.55');
  };
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 82%', once: true, onEnter: play });
  gsap.to(root.querySelector('.hd-demo-image img'), { yPercent: -12, scale: 1.08, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.to(root.querySelector('.hd-demo-watermark'), { xPercent: 18, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
})();`,
    hint: "ترتیب Timeline همان منطق Hero است؛ برای لود صفحه، ScrollTrigger.create را حذف و play() را مستقیم صدا بزن."
  },
  {
    id: "word-mask", section: "entrance", groups: ["entrance", "scroll"], title: "Split Words / Word Mask Reveal",
    subtitle: "ورود کلمه‌به‌کلمه از پشت ماسک با چرخش جزئی؛ مناسب تیتر بخش‌ها.",
    source: "SectionTag / Hero / Statement", tags: ["SplitText Style", "ScrollTrigger"], dependency: "GSAP + ScrollTrigger",
    html: `<div class="wm-demo" data-demo="word-mask"><span>DESIGN WITH PURPOSE</span><h3><span class="wm-demo-mask"><i>طراحی</i></span> <span class="wm-demo-mask"><i>هدفمند</i></span><br><span class="wm-demo-mask"><i>نتیجه</i></span> <span class="wm-demo-mask"><i>ماندگار</i></span></h3><button type="button">Replay ↻</button></div>`,
    css: `.wm-demo{text-align:center;direction:rtl}.wm-demo>span{font:700 9px Syne,sans-serif;letter-spacing:.22em;color:var(--accent,#ff6b3d);direction:ltr;display:block;margin-bottom:20px}.wm-demo h3{font-size:42px;line-height:1.35;margin:0}.wm-demo-mask{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.12em;margin-bottom:-.12em}.wm-demo-mask i{display:inline-block;font-style:normal}.wm-demo-mask:last-child i{color:var(--accent,#ff6b3d)}.wm-demo button{margin-top:24px;border:1px solid var(--line,rgba(255,255,255,.12));background:transparent;color:var(--muted,#9a9aa6);border-radius:20px;padding:7px 13px;font-size:10px}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="word-mask"]');
  const words = root.querySelectorAll('.wm-demo-mask i');
  let tween;
  const play = () => {
    if (tween) tween.kill();
    tween = gsap.fromTo(words, { yPercent: 120, rotate: -5 }, { yPercent: 0, rotate: 0, duration: 1, stagger: .09, ease: 'power4.out' });
  };
  root.querySelector('button').addEventListener('click', play);
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 85%', once: true, onEnter: play });
})();`,
    hint: "برای متن طولانی، کلمات را سمت سرور یا با JavaScript داخل .wm-demo-mask بساز؛ به SplitText پولی نیاز نیست."
  },
  {
    id: "stagger-cards", section: "entrance", groups: ["entrance", "scroll"], title: "Cards Stagger / Rotate Reveal",
    subtitle: "ورود گروهی کارت‌های خدمات، تعرفه و مقالات با Y، Opacity و Rotate.",
    source: "Services / Pricing / Blog", tags: ["Stagger", "Grid"], dependency: "GSAP + ScrollTrigger",
    html: `<div class="stg-demo" data-demo="stagger-cards"><article><b>01</b><strong>طراحی سایت</strong><span>↗</span></article><article><b>02</b><strong>پشتیبانی</strong><span>↗</span></article><article><b>03</b><strong>ریدیزاین</strong><span>↗</span></article><article><b>04</b><strong>فروشگاه</strong><span>↗</span></article><article><b>05</b><strong>سرعت</strong><span>↗</span></article><article><b>06</b><strong>سئو فنی</strong><span>↗</span></article></div>`,
    css: `.stg-demo{width:100%;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;direction:rtl}.stg-demo article{height:105px;padding:13px;border:1px solid var(--line,rgba(255,255,255,.1));border-radius:15px;background:var(--card,#17171f);display:flex;flex-direction:column;justify-content:space-between}.stg-demo b{font:800 18px Syne,sans-serif;color:var(--line,rgba(255,255,255,.18));direction:ltr;text-align:left}.stg-demo strong{font-size:11px}.stg-demo span{position:absolute;opacity:0}.stg-demo article:nth-child(2),.stg-demo article:nth-child(5){border-color:color-mix(in srgb,var(--accent,#ff6b3d) 45%,transparent)}@media(max-width:480px){.stg-demo{grid-template-columns:repeat(2,1fr)}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="stagger-cards"]');
  const cards = root.querySelectorAll('article');
  let tween;
  const play = () => {
    if (tween) tween.kill();
    tween = gsap.fromTo(cards, { y: 80, opacity: 0, rotate: 4 }, { y: 0, opacity: 1, rotate: 0, duration: .9, stagger: { each: .09, grid: 'auto' }, ease: 'power4.out' });
  };
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 85%', once: true, onEnter: play });
})();`,
    hint: "مقدار stagger را برای موبایل کمتر کن و در prefers-reduced-motion از حالت نهایی استفاده کن."
  },
  {
    id: "blur-reveal", isNew: true, section: "bonus", groups: ["entrance", "scroll", "bonus"], title: "NEW / Blur-to-Sharp Reveal",
    subtitle: "ورود از تاری و مقیاس بزرگ به وضوح کامل؛ نرم و سینمایی.",
    source: "افکت اضافه‌شده", tags: ["NEW", "Filter", "Stagger"], dependency: "GSAP + ScrollTrigger",
    html: `<div class="blur-demo" data-demo="blur-reveal"><span>CLARITY IN MOTION</span><h3><i>کمتر،</i> <i>اما بهتر.</i></h3><p>جزئیات وقتی دیده می‌شوند که حرکت، تمرکز را خراب نکند.</p><div><b>DESIGN</b><b>CODE</b><b>MOTION</b></div></div>`,
    css: `.blur-demo{text-align:center;direction:rtl;perspective:800px}.blur-demo>span{font:700 9px Syne,sans-serif;letter-spacing:.2em;color:var(--accent,#ff6b3d)}.blur-demo h3{font-size:44px;margin:18px 0 10px}.blur-demo h3 i{font-style:normal;display:inline-block}.blur-demo h3 i:last-child{color:var(--accent,#ff6b3d)}.blur-demo p{font-size:12px;color:var(--muted,#9a9aa6)}.blur-demo>div{display:flex;justify-content:center;gap:8px;margin-top:24px;direction:ltr}.blur-demo b{font:700 10px Syne,sans-serif;border:1px solid var(--line,rgba(255,255,255,.12));border-radius:20px;padding:8px 12px}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="blur-reveal"]');
  const items = root.querySelectorAll(':scope > span, h3 i, p, :scope > div b');
  let tween;
  const play = () => {
    if (tween) tween.kill();
    tween = gsap.fromTo(items, { opacity: 0, filter: 'blur(16px)', y: 28, scale: 1.06 }, { opacity: 1, filter: 'blur(0px)', y: 0, scale: 1, duration: 1.15, stagger: .08, ease: 'power3.out' });
  };
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 86%', once: true, onEnter: play });
})();`,
    hint: "انیمیت filter می‌تواند هزینه رندر داشته باشد؛ برای لیست‌های طولانی تعداد آیتم‌ها را کم کن."
  },
  {
    id: "flip-chars", isNew: true, section: "bonus", groups: ["entrance", "bonus"], title: "NEW / 3D Character Flip",
    subtitle: "چرخش کاراکترها روی محور X با Perspective و Stagger.",
    source: "افکت اضافه‌شده", tags: ["NEW", "3D", "Characters"], dependency: "GSAP + ScrollTrigger",
    html: `<div class="flip-demo" data-demo="flip-chars"><div class="flip-demo-en" dir="ltr"><span>M</span><span>O</span><span>T</span><span>I</span><span>O</span><span>N</span></div><h3><span>ج</span><span>ا</span><span>د</span><span>و</span></h3><p>هر کاراکتر، یک ورود جداگانه</p></div>`,
    css: `.flip-demo{text-align:center;perspective:900px;direction:rtl}.flip-demo-en{display:flex;justify-content:center;gap:5px;direction:ltr;font:800 54px Syne,sans-serif}.flip-demo-en span,.flip-demo h3 span{display:inline-block;transform-origin:50% 100%;backface-visibility:hidden}.flip-demo-en span:nth-child(odd){color:var(--accent,#ff6b3d)}.flip-demo h3{font-size:38px;margin:14px 0 4px}.flip-demo h3 span{margin-inline:2px}.flip-demo p{font-size:11px;color:var(--muted,#9a9aa6)}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="flip-chars"]');
  const chars = root.querySelectorAll('.flip-demo-en span, h3 span');
  let tween;
  const play = () => {
    if (tween) tween.kill();
    tween = gsap.fromTo(chars, { opacity: 0, rotationX: -100, y: 45 }, { opacity: 1, rotationX: 0, y: 0, duration: .9, stagger: .055, ease: 'back.out(1.8)' });
  };
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 86%', once: true, onEnter: play });
})();`,
    hint: "برای فارسی، کاراکترها را پس از shaping نشکن؛ در متون متصل بهتر است این افکت را روی کلمات اجرا کنی."
  },
  {
    id: "circle-reveal", isNew: true, section: "bonus", groups: ["entrance", "scroll", "bonus"], title: "NEW / Circular Image Reveal",
    subtitle: "بازشدن تصویر از یک دایره و ورود هم‌زمان محتوای روی آن.",
    source: "افکت اضافه‌شده", tags: ["NEW", "Clip-path", "Image"], dependency: "GSAP + ScrollTrigger",
    html: `<div class="circle-demo" data-demo="circle-reveal"><img src="assets/work-1.jpg" alt=""><div><span>FEATURED PROJECT</span><h3>خانه‌نو</h3><p>فروشگاه دکوراسیون داخلی</p><b>مشاهده پروژه ↗</b></div></div>`,
    css: `.circle-demo{width:100%;height:280px;position:relative;overflow:hidden;border-radius:22px;direction:rtl}.circle-demo>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:circle(0% at 50% 50%)}.circle-demo:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(11,11,15,.82));pointer-events:none}.circle-demo>div{position:absolute;z-index:2;right:28px;top:50%;transform:translateY(-50%);max-width:250px}.circle-demo span{font:700 8px Syne,sans-serif;letter-spacing:.18em;color:var(--accent,#ff6b3d)}.circle-demo h3{font-size:38px;margin:8px 0;color:#fff}.circle-demo p{font-size:11px;color:rgba(255,255,255,.7)}.circle-demo b{display:inline-block;margin-top:12px;padding:9px 13px;border-radius:20px;background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);font-size:10px}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="circle-reveal"]');
  const image = root.querySelector('img');
  const content = root.querySelector('div');
  let tl;
  const play = () => {
    if (tl) tl.kill();
    tl = gsap.timeline()
      .fromTo(image, { clipPath: 'circle(0% at 50% 50%)', scale: 1.25 }, { clipPath: 'circle(75% at 50% 50%)', scale: 1, duration: 1.25, ease: 'power4.inOut' })
      .fromTo(content, { opacity: 0, x: 45 }, { opacity: 1, x: 0, duration: .75, ease: 'power3.out' }, '-=.45');
  };
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 84%', once: true, onEnter: play });
})();`,
    hint: "برای پوشش کامل گوشه‌ها در نسبت‌های مختلف، مقدار نهایی circle را به 100% یا 150% تغییر بده."
  }
]);
