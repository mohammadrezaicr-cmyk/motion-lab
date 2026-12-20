window.DMAdd([
  {
    id: "scroll-progress", section: "scroll", groups: ["scroll"], title: "Scroll Progress + Velocity Marquee",
    subtitle: "نوار پیشرفت با Scrub و skew گرفتن Marquee بر اساس سرعت اسکرول.",
    source: "ScrollProgress / Marquee", tags: ["Scrub", "Velocity"], dependency: "GSAP + ScrollTrigger",
    html: `<div class="sp-demo" data-demo="scroll-progress"><div class="sp-demo-meter"><i></i></div><strong class="sp-demo-value" dir="ltr">0%</strong><div class="sp-demo-window" dir="ltr"><div class="sp-demo-scroll"><div class="sp-demo-track">DESIGN ✦ DEVELOPMENT ✦ MOTION ✦ DESIGN ✦ DEVELOPMENT ✦ MOTION ✦ DESIGN ✦ DEVELOPMENT ✦ MOTION ✦</div></div></div><p>اسکرول کن؛ نوار و کجی Marquee تغییر می‌کند.</p></div>`,
    css: `.sp-demo{width:100%;position:relative;padding-top:28px;direction:rtl}.sp-demo-meter{height:4px;background:var(--line,rgba(255,255,255,.1));border-radius:4px;overflow:hidden}.sp-demo-meter i{display:block;width:100%;height:100%;background:var(--accent,#ff6b3d);transform:scaleX(0);transform-origin:right}.sp-demo-value{position:absolute;left:0;top:0;font:800 12px Syne,sans-serif;color:var(--accent,#ff6b3d)}.sp-demo-window{overflow:hidden;margin-top:70px;border-block:1px solid var(--line,rgba(255,255,255,.1));padding:20px 0;background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);transform:rotate(-2deg)}.sp-demo-track{white-space:nowrap;width:max-content;font:800 25px Syne,sans-serif;word-spacing:14px;animation:spDemoMarquee 18s linear infinite}.sp-demo-scroll{will-change:transform}.sp-demo p{text-align:center;color:var(--muted,#9a9aa6);font-size:10px;margin-top:35px}@keyframes spDemoMarquee{to{transform:translateX(-35%)}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="scroll-progress"]');
  const value = root.querySelector('.sp-demo-value');
  gsap.to(root.querySelector('.sp-demo-meter i'), { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: .3, onUpdate: self => value.textContent = Math.round(self.progress * 100) + '%' } });
  const scrollPart = root.querySelector('.sp-demo-scroll');
  const skew = gsap.quickTo(scrollPart, 'skewX', { duration: .4, ease: 'power3.out' });
  gsap.fromTo(scrollPart, { xPercent: -5 }, { xPercent: 5, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 1, onUpdate: self => skew(gsap.utils.clamp(-12, 12, self.getVelocity() / -250)) } });
  root.addEventListener('dm:replay', () => ScrollTrigger.refresh());
})();`,
    hint: "برای Progress سراسری سایت، trigger را بردار و start:0 و end:'max' بگذار؛ دموی داخل کارت عمداً محلی است."
  },
  {
    id: "stats-count", section: "scroll", groups: ["scroll", "entrance"], title: "Count Up + Line Grow + Item Stagger",
    subtitle: "شمارنده اعداد فارسی، رشد خطوط و ورود آیتم‌های آمار.",
    source: "Stats / Skills", tags: ["Counter", "ScaleX", "Stagger"], dependency: "GSAP + ScrollTrigger",
    html: `<div class="stats-demo" data-demo="stats-count"><i class="stats-demo-line top"></i><div><article><strong data-value="150" data-suffix="+">۰</strong><span>پروژه موفق</span></article><article><strong data-value="120" data-suffix="+">۰</strong><span>مشتری راضی</span></article><article><strong data-value="6" data-suffix="">۰</strong><span>سال تجربه</span></article><article><strong data-value="98" data-suffix="٪">۰</strong><span>رضایت مشتری</span></article></div><i class="stats-demo-line bottom"></i></div>`,
    css: `.stats-demo{width:100%;direction:rtl}.stats-demo-line{display:block;height:1px;background:var(--line,rgba(255,255,255,.12));transform:scaleX(0);transform-origin:right}.stats-demo>div{display:grid;grid-template-columns:repeat(4,1fr);padding:28px 0}.stats-demo article{text-align:center;padding:12px 5px;border-left:1px solid var(--line,rgba(255,255,255,.09))}.stats-demo article:last-child{border:0}.stats-demo strong{display:block;font:800 35px Syne,Vazirmatn,sans-serif}.stats-demo strong::after{content:attr(data-suffix);color:var(--accent,#ff6b3d)}.stats-demo span{display:block;margin-top:8px;font-size:9px;color:var(--muted,#9a9aa6)}@media(max-width:480px){.stats-demo strong{font-size:26px}.stats-demo span{font-size:8px}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="stats-count"]');
  let ctx;
  const play = () => {
    if (ctx) ctx.revert();
    ctx = gsap.context(() => {
      root.querySelectorAll('strong[data-value]').forEach(el => {
        const target = Number(el.dataset.value), state = { n: 0 };
        el.textContent = '۰';
        gsap.to(state, { n: target, duration: 1.8, ease: 'power3.out', onUpdate: () => el.textContent = Math.round(state.n).toLocaleString('fa-IR'), scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
      gsap.fromTo(root.querySelectorAll('article'), { y: 45, opacity: 0 }, { y: 0, opacity: 1, stagger: .1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: root, start: 'top 85%', once: true } });
      gsap.to(root.querySelectorAll('.stats-demo-line'), { scaleX: 1, duration: 1.2, stagger: .1, ease: 'power3.inOut', scrollTrigger: { trigger: root, start: 'top 85%', once: true } });
    }, root);
  };
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 84%', once: true, onEnter: play });
})();`,
    hint: "صفت data-suffix روی strong قرار دارد؛ اگر پسوند را داخل متن می‌گذاری ::after را حذف کن."
  },
  {
    id: "statement-sequence", section: "scroll", groups: ["scroll"], title: "Pinned Statement / Star Transition",
    subtitle: "ورود متن‌ها از دو طرف، چرخش ستاره، بزرگ‌شدن و ظاهر شدن پیام نهایی.",
    source: "Statement", tags: ["Timeline", "Scrub", "Pin"], dependency: "GSAP + ScrollTrigger", wide: true, size: "tall",
    html: `<div class="stm-demo" data-demo="statement-sequence"><div class="stm-demo-scene"><span class="stm-demo-label" dir="ltr">devmagic.ir ⌑</span><h3 class="stm-demo-a">طراحی هدفمند</h3><b class="stm-demo-star">✦</b><h3 class="stm-demo-b">نتیجه ماندگار</h3><div class="stm-demo-final"><strong>هر پیکسل دلیلی دارد؛<br>هر انیمیشن داستانی می‌گوید.</strong><span dir="ltr">CRAFTED WITH MAGIC</span></div></div><p>Scrub را با اسکرول ببین · برای Pin واقعی در JS مقدار ENABLE_PIN را true کن.</p></div>`,
    css: `.stm-demo{width:100%;direction:rtl}.stm-demo-scene{height:430px;position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;border-radius:22px;background:var(--bg,#0b0b0f)}.stm-demo-label{font:700 9px Syne,sans-serif;letter-spacing:.25em;color:var(--muted,#9a9aa6)}.stm-demo h3{font-size:52px;line-height:1.1;margin:0;z-index:1}.stm-demo-b{color:transparent;-webkit-text-stroke:1px var(--fg,#f4f4f0)}.stm-demo-star{font-size:64px;line-height:1;color:var(--accent,#ff6b3d);z-index:2}.stm-demo-final{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;text-align:center;color:var(--accent-ink,#0b0b0f);opacity:0;pointer-events:none}.stm-demo-final strong{font-size:28px;line-height:1.6}.stm-demo-final span{font:700 9px Syne,sans-serif;letter-spacing:.2em}.stm-demo>p{text-align:center;color:var(--muted,#9a9aa6);font-size:10px}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="statement-sequence"]');
  const ENABLE_PIN = false; // در صفحه واقعی true کن
  const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 72%', end: 'bottom 20%', scrub: 1, pin: ENABLE_PIN, anticipatePin: 1 } });
  tl.fromTo(root.querySelector('.stm-demo-a'), { xPercent: 60, opacity: 0 }, { xPercent: 0, opacity: 1 }, 0)
    .fromTo(root.querySelector('.stm-demo-b'), { xPercent: -60, opacity: 0 }, { xPercent: 0, opacity: 1 }, 0)
    .fromTo(root.querySelector('.stm-demo-star'), { scale: 0, rotate: -360 }, { scale: 1, rotate: 0 }, 0)
    .to(root.querySelector('.stm-demo-star'), { scale: 18, duration: 1.2, ease: 'power2.in' }, .9)
    .to(root.querySelectorAll('.stm-demo-a, .stm-demo-b, .stm-demo-label'), { opacity: 0, duration: .25 }, 1.15)
    .fromTo(root.querySelector('.stm-demo-final'), { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: .5 }, 1.65);
  root.addEventListener('dm:replay', () => {
    tl.scrollTrigger.disable();
    tl.progress(0);
    gsap.to(tl, { progress: 1, duration: 2.2, ease: 'none', onComplete: () => tl.scrollTrigger.enable() });
  });
})();`,
    hint: "در لابراتوار pin=false است تا صفحه قفل نشود. در سایت اصلی pin:true و end:'+=180%' استفاده کن."
  },
  {
    id: "about-scrub", section: "scroll", groups: ["scroll", "entrance"], title: "About Word Scrub + Orbit + Cards",
    subtitle: "روشن‌شدن کلمات با اسکرول، چرخش حلقه و ورود کارت‌های اطلاعات.",
    source: "About", tags: ["Scrub", "Rotate", "Stagger"], dependency: "GSAP + ScrollTrigger", wide: true,
    html: `<div class="about-demo" data-demo="about-scrub"><i class="about-demo-ring"></i><span>ABOUT ME</span><p><i>من</i> <i>محمدرضا</i> <i>صمدیان</i> <i>هستم؛</i> <i>طراح</i> <i>و</i> <i>توسعه‌دهنده</i> <i>وب</i> <i>با</i> <i>تمرکز</i> <i>بر</i> <i>وردپرس.</i> <i>خلق</i> <i>تجربه‌های</i> <i>مدرن،</i> <i>کاربردی</i> <i>و</i> <i>روان.</i></p><div><article><b>⌖</b><span>موقعیت</span><strong>ایران — دورکاری</strong></article><article><b>▣</b><span>تخصص</span><strong>وردپرس و المنتور</strong></article><article><b>☕</b><span>قهوه</span><strong>+۲٬۴۰۰ فنجان</strong></article><article><b>♥</b><span>علاقه</span><strong>انیمیشن و جزئیات</strong></article></div></div>`,
    css: `.about-demo{width:100%;position:relative;direction:rtl;padding:20px}.about-demo-ring{position:absolute;width:280px;height:280px;left:-100px;top:-60px;border:1px dashed var(--accent,#ff6b3d);border-radius:50%;opacity:.35}.about-demo>span{font:700 9px Syne,sans-serif;letter-spacing:.2em;color:var(--accent,#ff6b3d)}.about-demo>p{position:relative;font-size:25px;font-weight:800;line-height:1.9;margin:18px 0 28px;max-width:900px}.about-demo>p i{font-style:normal}.about-demo>p i:nth-child(6n),.about-demo>p i:nth-child(11){color:var(--accent,#ff6b3d)}.about-demo>div{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.about-demo article{padding:16px;border:1px solid var(--line,rgba(255,255,255,.1));border-radius:16px;background:var(--card,#17171f);display:flex;flex-direction:column;gap:7px}.about-demo article b{color:var(--accent,#ff6b3d);font-size:20px}.about-demo article span{font-size:9px;color:var(--muted,#9a9aa6)}.about-demo article strong{font-size:11px}@media(max-width:650px){.about-demo>div{grid-template-columns:repeat(2,1fr)}.about-demo>p{font-size:20px}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="about-scrub"]');
  let ctx;
  const play = () => {
    if (ctx) ctx.revert();
    ctx = gsap.context(() => {
      gsap.fromTo(root.querySelectorAll('p i'), { opacity: .12 }, { opacity: 1, stagger: .08, ease: 'none', scrollTrigger: { trigger: root.querySelector('p'), start: 'top 80%', end: 'bottom 35%', scrub: true } });
      gsap.to(root.querySelector('.about-demo-ring'), { rotate: 360, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo(root.querySelectorAll('article'), { y: 70, opacity: 0 }, { y: 0, opacity: 1, stagger: .1, duration: .85, ease: 'power3.out', scrollTrigger: { trigger: root.querySelector('div'), start: 'top 88%', once: true } });
    }, root);
  };
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 82%', once: true, onEnter: play });
})();`,
    hint: "افکت hover کارت About در کارت جداگانه Lift + Icon هم وجود دارد."
  },
  {
    id: "process-horizontal", section: "scroll", groups: ["scroll"], title: "Horizontal Process / Scrub Track",
    subtitle: "حرکت افقی کارت‌های فرآیند، نوار پیشرفت و ورود مرحله‌ها.",
    source: "Process", tags: ["Horizontal", "Scrub", "Pin"], dependency: "GSAP + ScrollTrigger", wide: true, size: "xl", flush: true,
    html: `<div class="process-demo" data-demo="process-horizontal"><header><div><span>PROCESS</span><h3>فرآیند همکاری</h3></div><p>اسکرول کن ←</p></header><div class="process-demo-viewport" dir="ltr"><div class="process-demo-track"><article><b>01</b><span>۱–۲ روز</span><h4>کشف و گفتگو</h4><p>شناخت کسب‌وکار، مخاطب و هدف اصلی سایت.</p></article><article><b>02</b><span>۳–۵ روز</span><h4>طراحی رابط کاربری</h4><p>وایرفریم و طراحی بصری در فیگما.</p></article><article><b>03</b><span>۵–۱۰ روز</span><h4>توسعه</h4><p>وردپرس، انیمیشن و ریسپانسیو کامل.</p></article><article><b>04</b><span>۲–۳ روز</span><h4>تست و بهینه‌سازی</h4><p>سرعت، سئو فنی و رفع ایراد.</p></article><article><b>05</b><span>همیشه</span><h4>تحویل و پشتیبانی</h4><p>انتشار، آموزش و پشتیبانی پس از تحویل.</p></article><article class="process-demo-cta"><b>✦</b><h4>آماده‌اید شروع کنیم؟</h4><p>مشاوره اولیه رایگان است.</p></article></div></div><div class="process-demo-progress"><i></i></div></div>`,
    css: `.process-demo{width:100%;padding:28px;direction:rtl}.process-demo header{display:flex;justify-content:space-between;align-items:end;margin-bottom:24px}.process-demo header span{font:700 9px Syne,sans-serif;letter-spacing:.2em;color:var(--accent,#ff6b3d)}.process-demo h3{margin:7px 0 0;font-size:30px}.process-demo header p{font-size:10px;color:var(--muted,#9a9aa6)}.process-demo-viewport{overflow:hidden}.process-demo-track{display:flex;gap:16px;width:max-content;will-change:transform}.process-demo article{width:290px;height:340px;flex:0 0 auto;padding:24px;border:1px solid var(--line,rgba(255,255,255,.1));border-radius:24px;background:var(--card,#17171f);direction:rtl;display:flex;flex-direction:column;position:relative;overflow:hidden}.process-demo article>b{font:800 70px Syne,sans-serif;color:var(--line,rgba(255,255,255,.12));position:absolute;left:12px;bottom:-12px}.process-demo article>span{align-self:flex-start;border:1px solid var(--line,rgba(255,255,255,.12));border-radius:20px;padding:6px 10px;font-size:9px;color:var(--muted,#9a9aa6)}.process-demo article h4{font-size:23px;margin:auto 0 10px;position:relative}.process-demo article p{font-size:12px;line-height:1.9;color:var(--muted,#9a9aa6);position:relative}.process-demo-cta{background:var(--accent,#ff6b3d)!important;color:var(--accent-ink,#0b0b0f);align-items:center;justify-content:center;text-align:center}.process-demo-cta>b{position:static!important;color:inherit!important;font-size:45px!important}.process-demo-cta p{color:inherit!important;opacity:.65}.process-demo-progress{height:4px;background:var(--line,rgba(255,255,255,.1));border-radius:4px;margin-top:24px;overflow:hidden}.process-demo-progress i{display:block;width:100%;height:100%;background:var(--accent,#ff6b3d);transform:scaleX(0);transform-origin:left}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="process-horizontal"]');
  const ENABLE_PIN = false; // برای پین واقعی true کن
  const track = root.querySelector('.process-demo-track');
  const distance = () => Math.max(0, track.scrollWidth - root.querySelector('.process-demo-viewport').clientWidth);
  const st = { trigger: root, start: 'top 65%', end: () => '+=' + Math.max(300, distance()), scrub: 1, pin: ENABLE_PIN, anticipatePin: 1, invalidateOnRefresh: true };
  gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: st });
  gsap.to(root.querySelector('.process-demo-progress i'), { scaleX: 1, ease: 'none', scrollTrigger: st });
  gsap.fromTo(root.querySelectorAll('article'), { y: 80, opacity: 0, rotate: -3 }, { y: 0, opacity: 1, rotate: 0, stagger: .08, duration: .9, ease: 'power4.out', scrollTrigger: { trigger: root, start: 'top 80%', once: true } });
  root.addEventListener('dm:replay', () => { gsap.set(track, { x: 0 }); ScrollTrigger.refresh(); });
})();`,
    hint: "در سایت اصلی pin:true و end بر اساس فاصله واقعی track تنظیم شده؛ اینجا pin=false تا لابراتوار روان بماند."
  },
  {
    id: "works-stack", section: "scroll", groups: ["scroll"], title: "Sticky Works / Stack + Image Scale",
    subtitle: "کارت‌های چسبنده، کوچک و محو شدن کارت قبلی و Parallax تصویر.",
    source: "Works", tags: ["Sticky", "Stack", "Parallax"], dependency: "GSAP + ScrollTrigger", wide: true, allowOverflow: true,
    html: `<div class="works-demo" data-demo="works-stack"><article><div class="works-demo-inner"><div><span>01 / 03</span><small>فروشگاه دکوراسیون</small><h3>خانه‌نو</h3><b>مشاهده پروژه ↗</b></div><img src="assets/work-1.jpg" alt=""></div></article><article><div class="works-demo-inner"><div><span>02 / 03</span><small>فروشگاه ورزشی</small><h3>استپ‌شاپ</h3><b>مشاهده پروژه ↗</b></div><img src="assets/work-2.jpg" alt=""></div></article><article><div class="works-demo-inner"><div><span>03 / 03</span><small>وب‌سایت شرکتی</small><h3>آرتا استودیو</h3><b>مشاهده پروژه ↗</b></div><img src="assets/hero.jpg" alt=""></div></article></div>`,
    css: `.works-demo{width:100%;direction:rtl;padding-bottom:80px}.works-demo>article{height:330px;position:sticky;top:100px;margin-bottom:34px}.works-demo-inner{height:300px;display:grid;grid-template-columns:1fr 1.25fr;overflow:hidden;border:1px solid var(--line,rgba(255,255,255,.12));border-radius:26px;background:var(--card,#17171f);transform-origin:top;box-shadow:0 25px 60px rgba(0,0,0,.25)}.works-demo-inner>div{padding:28px;display:flex;flex-direction:column;justify-content:space-between}.works-demo-inner span{font:700 10px Syne,sans-serif;color:var(--muted,#9a9aa6);direction:ltr;text-align:left}.works-demo-inner small{color:var(--accent,#ff6b3d);font-size:10px}.works-demo-inner h3{font-size:38px;margin:8px 0}.works-demo-inner b{font-size:11px;border-top:1px solid var(--line,rgba(255,255,255,.1));padding-top:18px}.works-demo-inner img{width:100%;height:100%;object-fit:cover;display:block}@media(max-width:650px){.works-demo-inner{grid-template-columns:1fr 1fr}.works-demo-inner>div{padding:18px}.works-demo-inner h3{font-size:27px}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="works-stack"]');
  const cards = gsap.utils.toArray(root.querySelectorAll(':scope > article'));
  cards.forEach((card, i) => {
    const inner = card.querySelector('.works-demo-inner');
    const image = card.querySelector('img');
    if (i < cards.length - 1) gsap.to(inner, { scale: .88, opacity: .35, rotate: i % 2 ? 1.5 : -1.5, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 18%', scrub: true } });
    gsap.fromTo(image, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'top top', scrub: true } });
  });
  root.addEventListener('dm:replay', () => ScrollTrigger.refresh());
})();`,
    hint: "برای Stack واقعی، ancestorها نباید overflow:hidden داشته باشند؛ top کارت‌ها را با offset ناوبار تنظیم کن."
  },
  {
    id: "showcase-motion", section: "scroll", groups: ["scroll", "hover", "entrance"], title: "Showcase Clip + Slider + Controls",
    subtitle: "Clip-frame اسکرولی، تغییر تصویر و متن اسلاید و هاور کنترل‌ها.",
    source: "Showcase", tags: ["Slider", "Clip-path", "Hover"], dependency: "GSAP + ScrollTrigger", wide: true, size: "tall", flush: true,
    html: `<div class="showcase-demo" data-demo="showcase-motion"><div class="showcase-demo-bar" dir="ltr"><i></i><i></i><i></i><span>khanehno.ir</span></div><div class="showcase-demo-frame"><img class="active" src="assets/work-1.jpg" alt=""><img src="assets/work-2.jpg" alt=""><img src="assets/hero.jpg" alt=""><div class="showcase-demo-shade"></div><header><b>خانه‌نو</b><span>دیدن مجموعه</span></header><div class="showcase-demo-copy"><small>خانه، شکلِ آرامش است</small><h3>فضایی برای زندگیِ بهتر.</h3><p>سادگی در جزئیات، حس خوب در هر روز</p><button type="button">کشف مجموعه ↗</button></div><footer><span class="showcase-demo-count" dir="ltr">01 — 03</span><div class="showcase-demo-dots"><i class="active"></i><i></i><i></i></div><button class="showcase-demo-prev" type="button">→</button><button class="showcase-demo-next" type="button">←</button></footer></div></div>`,
    css: `.showcase-demo{width:100%;direction:rtl}.showcase-demo-bar{height:42px;display:flex;align-items:center;gap:7px;padding:0 16px;background:var(--card,#17171f);border:1px solid var(--line,rgba(255,255,255,.1));border-radius:20px 20px 0 0;direction:ltr}.showcase-demo-bar>i{width:9px;height:9px;border-radius:50%;background:#f87171}.showcase-demo-bar>i:nth-child(2){background:#fbbf24}.showcase-demo-bar>i:nth-child(3){background:#4ade80}.showcase-demo-bar span{margin:auto;background:var(--bg2,#121218);color:var(--muted,#9a9aa6);border-radius:15px;padding:4px 30px;font-size:8px}.showcase-demo-frame{height:480px;position:relative;overflow:hidden;border-radius:0 0 20px 20px;color:#fff}.showcase-demo-frame>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0}.showcase-demo-frame>img.active{opacity:1}.showcase-demo-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.15),rgba(0,0,0,.78))}.showcase-demo header{position:absolute;top:0;left:0;right:0;padding:24px;display:flex;justify-content:space-between;align-items:center}.showcase-demo header b{font-size:20px}.showcase-demo header span{border:1px solid rgba(255,255,255,.35);border-radius:20px;padding:7px 12px;font-size:9px}.showcase-demo-copy{position:absolute;right:40px;top:50%;transform:translateY(-50%);max-width:480px}.showcase-demo-copy small{font-size:11px;opacity:.7}.showcase-demo-copy h3{font-size:44px;line-height:1.35;margin:12px 0}.showcase-demo-copy p{font-size:13px;opacity:.8}.showcase-demo-copy button{border:0;border-radius:25px;background:#fff;color:#111;padding:11px 18px;font-size:11px;font-weight:800;margin-top:12px;transition:.25s}.showcase-demo-copy button:hover{transform:scale(1.07);background:var(--accent,#ff6b3d)}.showcase-demo footer{position:absolute;bottom:0;left:0;right:0;padding:22px;display:flex;align-items:center;justify-content:flex-end;gap:12px;direction:ltr}.showcase-demo-count{font:700 10px Syne,sans-serif;margin-right:auto}.showcase-demo-dots{display:flex;gap:5px;direction:ltr}.showcase-demo-dots i{width:28px;height:3px;background:rgba(255,255,255,.3);border-radius:3px}.showcase-demo-dots i.active{background:#fff}.showcase-demo footer button{width:36px;height:36px;border:1px solid rgba(255,255,255,.35);border-radius:50%;background:transparent;color:#fff;transition:.25s}.showcase-demo footer button:hover{background:#fff;color:#111;transform:scale(1.1)}@media(max-width:650px){.showcase-demo-copy{right:22px;max-width:75%}.showcase-demo-copy h3{font-size:32px}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="showcase-motion"]');
  const images = [...root.querySelectorAll('.showcase-demo-frame > img')];
  const dots = [...root.querySelectorAll('.showcase-demo-dots i')];
  const copy = root.querySelector('.showcase-demo-copy');
  const count = root.querySelector('.showcase-demo-count');
  let index = 0, timer;
  const show = next => {
    index = (next + images.length) % images.length;
    images.forEach((img, i) => img.classList.toggle('active', i === index));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    count.textContent = '0' + (index + 1) + ' — 0' + images.length;
    gsap.fromTo(images[index], { scale: 1.15 }, { scale: 1, duration: 1.2, ease: 'power3.out' });
    gsap.fromTo(copy.children, { y: 35, opacity: 0 }, { y: 0, opacity: 1, stagger: .07, duration: .7, ease: 'power3.out' });
  };
  const start = () => { clearInterval(timer); timer = setInterval(() => show(index + 1), 4500); };
  root.querySelector('.showcase-demo-next').addEventListener('click', () => { show(index + 1); start(); });
  root.querySelector('.showcase-demo-prev').addEventListener('click', () => { show(index - 1); start(); });
  root.addEventListener('mouseenter', () => clearInterval(timer));
  root.addEventListener('mouseleave', start);
  root.addEventListener('dm:replay', () => { show(0); start(); });
  gsap.fromTo(root.querySelector('.showcase-demo-frame'), { clipPath: 'inset(15% 10% 15% 10% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: root, start: 'top 88%', end: 'top 35%', scrub: true } });
  gsap.fromTo(root.querySelector('.showcase-demo-bar'), { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: .8, scrollTrigger: { trigger: root, start: 'top 85%', once: true } });
  show(0); start();
})();`,
    hint: "برای کاهش حرکت، autoplay را حذف کن و تغییر اسلاید را فقط به دکمه‌ها بسپار."
  },
  {
    id: "skills-motion", section: "scroll", groups: ["scroll", "entrance"], title: "Skills Bars + Counters + Random Chips",
    subtitle: "رشد نوار مهارت، شمارش درصد و ورود تصادفی چیپ‌های ابزار.",
    source: "Skills", tags: ["Width", "Counter", "Random"], dependency: "GSAP + ScrollTrigger", wide: true,
    html: `<div class="skills-demo" data-demo="skills-motion"><div class="skills-demo-tools"><span>SKILLS</span><h3>مهارت‌ها و ابزارها</h3><div><b>Figma</b><b>WordPress</b><b>GSAP</b><b>Tailwind</b><b>PHP</b><b>JavaScript</b><b>Cloudflare</b><b>LiteSpeed</b></div></div><div class="skills-demo-bars"><article data-value="95"><header><b>WordPress</b><span>۰٪</span></header><div><i></i></div></article><article data-value="92"><header><b>Elementor Pro</b><span>۰٪</span></header><div><i></i></div></article><article data-value="88"><header><b>UI/UX Design</b><span>۰٪</span></header><div><i></i></div></article><article data-value="82"><header><b>JavaScript & GSAP</b><span>۰٪</span></header><div><i></i></div></article></div></div>`,
    css: `.skills-demo{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:50px;direction:rtl;padding:20px}.skills-demo-tools>span{font:700 9px Syne,sans-serif;letter-spacing:.2em;color:var(--accent,#ff6b3d)}.skills-demo-tools h3{font-size:30px;margin:10px 0 25px}.skills-demo-tools>div{display:flex;flex-wrap:wrap;gap:8px;direction:ltr;justify-content:flex-end}.skills-demo-tools b{border:1px solid var(--line,rgba(255,255,255,.12));background:var(--card,#17171f);border-radius:20px;padding:8px 12px;font:600 10px Syne,sans-serif;transition:.25s}.skills-demo-tools b:hover{background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);border-color:var(--accent,#ff6b3d);transform:translateY(-3px)}.skills-demo-bars{display:flex;flex-direction:column;justify-content:center;gap:24px;direction:ltr}.skills-demo-bars header{display:flex;justify-content:space-between;font:600 11px Syne,sans-serif;margin-bottom:9px}.skills-demo-bars header span{color:var(--accent,#ff6b3d)}.skills-demo-bars article>div{height:7px;border-radius:5px;background:var(--line,rgba(255,255,255,.1));overflow:hidden}.skills-demo-bars i{display:block;width:0;height:100%;border-radius:5px;background:var(--accent,#ff6b3d)}@media(max-width:650px){.skills-demo{grid-template-columns:1fr;gap:35px}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="skills-motion"]');
  let ctx;
  const play = () => {
    if (ctx) ctx.revert();
    ctx = gsap.context(() => {
      root.querySelectorAll('.skills-demo-bars article').forEach(row => {
        const value = Number(row.dataset.value), bar = row.querySelector('i'), num = row.querySelector('header span'), state = { n: 0 };
        gsap.fromTo(bar, { width: '0%' }, { width: value + '%', duration: 1.5, ease: 'power3.out', scrollTrigger: { trigger: row, start: 'top 90%', once: true } });
        gsap.to(state, { n: value, duration: 1.5, ease: 'power3.out', onUpdate: () => num.textContent = Math.round(state.n).toLocaleString('fa-IR') + '٪', scrollTrigger: { trigger: row, start: 'top 90%', once: true } });
      });
      gsap.fromTo(root.querySelectorAll('.skills-demo-tools b'), { scale: 0, opacity: 0, rotate: () => gsap.utils.random(-25, 25) }, { scale: 1, opacity: 1, rotate: 0, stagger: { each: .05, from: 'random' }, duration: .65, ease: 'back.out(2)', scrollTrigger: { trigger: root, start: 'top 82%', once: true } });
    }, root);
  };
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 82%', once: true, onEnter: play });
})();`,
    hint: "هاور چیپ ابزارها در همین CSS قرار دارد؛ مقدار نهایی نوار از data-value خوانده می‌شود."
  },
  {
    id: "contact-motion", section: "scroll", groups: ["scroll", "hover", "entrance"], title: "Contact Scale + Form Motion + Success",
    subtitle: "Scale تیتر، Stagger فرم، هاور کنترل‌ها و overlays موفقیت با Back.out.",
    source: "Contact", tags: ["Form", "Success", "Hover"], dependency: "GSAP + ScrollTrigger", wide: true, size: "tall",
    html: `<div class="contact-demo" data-demo="contact-motion"><h3>بیا <span>جادو</span> کنیم.</h3><div class="contact-demo-grid"><div class="contact-demo-info"><p>ایده‌ای در ذهن دارید؟ مشاوره اولیه رایگان است.</p><div class="contact-demo-method"><b>✉</b><span>ایمیل<strong dir="ltr">hello@devmagic.ir</strong></span></div><div class="contact-demo-socials"><a href="#">@</a><a href="#">◎</a><a href="#">↗</a></div><small><i></i> آماده پذیرش پروژه جدید</small></div><form class="contact-demo-form"><label>به چه خدمتی نیاز دارید؟</label><div class="contact-demo-chips"><button type="button" class="active">طراحی سایت</button><button type="button">ریدیزاین</button><button type="button">فروشگاه</button></div><div class="contact-demo-fields"><input required placeholder="نام شما"><input required placeholder="شماره تماس"></div><textarea required placeholder="درباره پروژه‌تان بگویید..."></textarea><button class="contact-demo-submit" type="submit">ارسال درخواست <span>↗</span></button><div class="contact-demo-success"><b>✓</b><strong>درخواست شما ثبت شد!</strong><span>به‌زودی با شما تماس می‌گیرم ✦</span></div></form></div></div>`,
    css: `.contact-demo{width:100%;direction:rtl;padding:15px}.contact-demo>h3{text-align:center;font-size:54px;margin:0 0 35px}.contact-demo>h3 span{color:var(--accent,#ff6b3d)}.contact-demo-grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:28px;align-items:start}.contact-demo-info>p{color:var(--muted,#9a9aa6);font-size:13px;line-height:1.9}.contact-demo-method{display:flex;align-items:center;gap:12px;padding:14px;border:1px solid var(--line,rgba(255,255,255,.1));border-radius:16px;transition:.3s}.contact-demo-method:hover{border-color:var(--accent,#ff6b3d);transform:translateX(-4px)}.contact-demo-method>b{display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:var(--accent-soft,rgba(255,107,61,.12));color:var(--accent,#ff6b3d);transition:.3s}.contact-demo-method:hover>b{background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);transform:rotate(-8deg)}.contact-demo-method span{font-size:9px;color:var(--muted,#9a9aa6)}.contact-demo-method strong{display:block;color:var(--fg,#f4f4f0);font-size:12px;margin-top:4px}.contact-demo-socials{display:flex;gap:8px;margin:18px 0;direction:ltr;justify-content:flex-end}.contact-demo-socials a{display:grid;place-items:center;width:38px;height:38px;border:1px solid var(--line,rgba(255,255,255,.12));border-radius:50%;color:var(--fg,#f4f4f0);text-decoration:none;transition:.25s}.contact-demo-socials a:hover{transform:translateY(-5px);background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);border-color:var(--accent,#ff6b3d)}.contact-demo-info>small{display:flex;align-items:center;gap:7px;border-radius:20px;background:var(--card,#17171f);padding:10px 12px;font-size:9px}.contact-demo-info>small i{width:8px;height:8px;border-radius:50%;background:#4ade80;box-shadow:0 0 0 5px rgba(74,222,128,.12)}.contact-demo-form{position:relative;padding:24px;border:1px solid var(--line,rgba(255,255,255,.1));border-radius:24px;background:var(--card,#17171f)}.contact-demo-form>label{font-size:10px;color:var(--muted,#9a9aa6)}.contact-demo-chips{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 20px}.contact-demo-chips button{border:1px solid var(--line,rgba(255,255,255,.12));background:transparent;color:var(--muted,#9a9aa6);border-radius:18px;padding:7px 10px;font-size:9px;transition:.2s}.contact-demo-chips button.active,.contact-demo-chips button:hover{background:var(--accent,#ff6b3d);border-color:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f)}.contact-demo-fields{display:grid;grid-template-columns:1fr 1fr;gap:14px}.contact-demo input,.contact-demo textarea{width:100%;border:0;border-bottom:1px solid var(--line,rgba(255,255,255,.12));outline:0;background:transparent;color:var(--fg,#f4f4f0);padding:12px 0;font:11px Vazirmatn,sans-serif;transition:border-color .2s}.contact-demo input:focus,.contact-demo textarea:focus{border-color:var(--accent,#ff6b3d)}.contact-demo textarea{height:65px;resize:none;margin-top:8px}.contact-demo-submit{width:100%;margin-top:18px;border:0;border-radius:25px;background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);padding:13px;font-weight:800;font-size:11px;transition:transform .25s}.contact-demo-submit:hover{transform:scale(1.025)}.contact-demo-submit span{display:inline-block;transition:transform .35s}.contact-demo-submit:hover span{transform:translate(-5px,-4px) rotate(-12deg)}.contact-demo-success{position:absolute;inset:0;z-index:3;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;border-radius:24px;background:color-mix(in srgb,var(--card,#17171f) 96%,transparent);text-align:center}.contact-demo-success>b{display:grid;place-items:center;width:60px;height:60px;border-radius:50%;background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);font-size:28px}.contact-demo-success>strong{font-size:20px}.contact-demo-success>span{font-size:11px;color:var(--muted,#9a9aa6)}@media(max-width:650px){.contact-demo-grid{grid-template-columns:1fr}.contact-demo-info{display:none}.contact-demo>h3{font-size:40px}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="contact-motion"]');
  const form = root.querySelector('form');
  const success = root.querySelector('.contact-demo-success');
  let ctx;
  const play = () => {
    if (ctx) ctx.revert();
    gsap.set(success, { display: 'none' });
    ctx = gsap.context(() => {
      gsap.fromTo(root.querySelector(':scope > h3'), { scale: .65, opacity: .2 }, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top 90%', end: 'top 45%', scrub: true } });
      gsap.fromTo(root.querySelectorAll('.contact-demo-info, .contact-demo-form'), { y: 55, opacity: 0 }, { y: 0, opacity: 1, stagger: .1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: root, start: 'top 80%', once: true } });
    }, root);
  };
  root.querySelectorAll('.contact-demo-chips button').forEach(button => button.addEventListener('click', () => {
    root.querySelectorAll('.contact-demo-chips button').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
  }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    gsap.set(success, { display: 'flex' });
    gsap.fromTo(success, { scale: .75, opacity: 0 }, { scale: 1, opacity: 1, duration: .65, ease: 'back.out(1.8)' });
    gsap.fromTo(success.children, { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: .07, delay: .15, duration: .5 });
    setTimeout(() => gsap.to(success, { opacity: 0, duration: .35, onComplete: () => gsap.set(success, { display: 'none' }) }), 2800);
    form.reset();
  });
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 82%', once: true, onEnter: play });
})();`,
    hint: "این دمو فقط UI است و داده ارسال نمی‌کند؛ submit واقعی را به endpoint یا منطق پروژه خودت وصل کن."
  },
  {
    id: "footer-motion", section: "scroll", groups: ["scroll", "hover", "entrance"], title: "Footer Letters + Columns + Hover Links",
    subtitle: "ورود حروف Wordmark، ستون‌ها و هاور لینک‌ها و دکمه بازگشت.",
    source: "Footer", tags: ["Letters", "Stagger", "Hover"], dependency: "GSAP + ScrollTrigger", wide: true,
    html: `<div class="footer-demo" data-demo="footer-motion"><div class="footer-demo-grid"><div class="footer-demo-intro"><h3>بیایید چیزی فراتر از یک سایت بسازیم.</h3><p>طراحی، ریدیزاین و پشتیبانی با تمرکز بر تجربه و جزئیات.</p><div><span>ایمیل شما برای خبرنامه</span><b>عضویت</b></div></div><div class="footer-demo-col"><small>دسترسی سریع</small><a href="#">خدمات</a><a href="#">درباره من</a><a href="#">نمونه‌کارها</a><a href="#">تماس</a></div><div class="footer-demo-col"><small>خدمات</small><a href="#">طراحی سایت</a><a href="#">ریدیزاین</a><a href="#">پشتیبانی</a><a href="#">فروشگاه</a></div></div><div class="footer-demo-word" dir="ltr"><span>D</span><span>e</span><span>v</span><span>M</span><span>a</span><span>g</span><span>i</span><span>c</span></div><footer><span>© ۱۴۰۵ — DevMagic</span><a href="#" class="footer-demo-top">↑</a></footer></div>`,
    css: `.footer-demo{width:100%;overflow:hidden;border-radius:24px;background:var(--fg,#f4f4f0);color:var(--bg,#0b0b0f);padding:30px;direction:rtl}.footer-demo-grid{display:grid;grid-template-columns:1.6fr .7fr .7fr;gap:30px}.footer-demo-intro h3{font-size:24px;margin:0}.footer-demo-intro p{font-size:10px;line-height:1.9;opacity:.6}.footer-demo-intro>div{max-width:360px;display:flex;align-items:center;justify-content:space-between;border:1px solid rgba(0,0,0,.18);border-radius:25px;padding:5px 5px 5px 15px;margin-top:18px;font-size:9px;opacity:.75}.footer-demo-intro>div b{background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);border-radius:20px;padding:8px 14px}.footer-demo-col{display:flex;flex-direction:column;gap:9px}.footer-demo-col small{opacity:.45;margin-bottom:5px}.footer-demo-col a{font-size:10px;color:inherit;text-decoration:none;transition:.25s}.footer-demo-col a:hover{margin-right:7px;color:var(--accent,#ff6b3d)}.footer-demo-word{display:flex;justify-content:center;overflow:hidden;font:800 105px/.95 Syne,sans-serif;letter-spacing:-.06em;margin-top:35px;direction:ltr}.footer-demo-word span{display:inline-block;transition:color .25s,transform .25s}.footer-demo-word span:hover{color:var(--accent,#ff6b3d);transform:translateY(-8px)}.footer-demo footer{display:flex;align-items:center;justify-content:space-between;border-top:1px solid rgba(0,0,0,.12);padding-top:16px;margin-top:20px;font-size:9px}.footer-demo-top{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);text-decoration:none;transition:.25s}.footer-demo-top:hover{transform:translateY(-5px)}@media(max-width:650px){.footer-demo-grid{grid-template-columns:1fr 1fr}.footer-demo-intro{grid-column:1/-1}.footer-demo-word{font-size:65px}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="footer-motion"]');
  let ctx;
  const play = () => {
    if (ctx) ctx.revert();
    ctx = gsap.context(() => {
      gsap.fromTo(root.querySelectorAll('.footer-demo-word span'), { yPercent: 110 }, { yPercent: 0, stagger: .05, duration: .9, ease: 'power4.out', scrollTrigger: { trigger: root.querySelector('.footer-demo-word'), start: 'top 94%', once: true } });
      gsap.fromTo(root.querySelectorAll('.footer-demo-intro, .footer-demo-col'), { y: 35, opacity: 0 }, { y: 0, opacity: 1, stagger: .09, duration: .75, ease: 'power3.out', scrollTrigger: { trigger: root, start: 'top 84%', once: true } });
    }, root);
  };
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 84%', once: true, onEnter: play });
})();`,
    hint: "هاور لینک‌ها، حروف و دکمه بازگشت در CSS همین snippet قرار دارد."
  }
]);
