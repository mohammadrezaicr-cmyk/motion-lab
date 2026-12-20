window.DMAdd([
  {
    id: "magnetic-button", section: "hover", groups: ["hover"], title: "Magnetic Button + Sliding Fill",
    subtitle: "جذب دکمه به ماوس، بازگشت Elastic و پر شدن پس‌زمینه از پایین.",
    source: "Btn / Magnetic", tags: ["Magnetic", "Elastic", "Hover"], dependency: "GSAP",
    html: `<div class="mag-demo" data-demo="magnetic-button"><button class="mag-demo-button mag-demo-magnetic" type="button"><i></i><span>درخواست طراحی سایت ↗</span></button><button class="mag-demo-button ghost mag-demo-magnetic" type="button"><i></i><span>مشاهده خدمات</span></button><p>نشانگر را نزدیک دکمه‌ها حرکت بده</p></div>`,
    css: `.mag-demo{min-height:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;direction:rtl}.mag-demo-button{position:relative;overflow:hidden;min-width:220px;border:0;border-radius:999px;background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);padding:16px 25px;font-weight:800;font-size:12px;will-change:transform}.mag-demo-button.ghost{border:1px solid var(--line,rgba(255,255,255,.15));background:transparent;color:var(--fg,#f4f4f0)}.mag-demo-button i{position:absolute;inset:0;border-radius:inherit;background:var(--fg,#f4f4f0);transform:translateY(101%);transition:transform .45s cubic-bezier(.7,0,.2,1)}.mag-demo-button.ghost i{background:var(--accent,#ff6b3d)}.mag-demo-button span{position:relative;z-index:1;transition:color .3s}.mag-demo-button:hover i{transform:translateY(0)}.mag-demo-button:hover span{color:var(--bg,#0b0b0f)}.mag-demo p{font-size:10px;color:var(--muted,#9a9aa6);margin:12px 0 0}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="magnetic-button"]');
  root.querySelectorAll('.mag-demo-magnetic').forEach(button => {
    const move = event => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      gsap.to(button, { x: x * .35, y: y * .35, duration: .45, ease: 'power3.out', overwrite: 'auto' });
    };
    const leave = () => gsap.to(button, { x: 0, y: 0, duration: .85, ease: 'elastic.out(1,.4)', overwrite: 'auto' });
    button.addEventListener('pointermove', move);
    button.addEventListener('pointerleave', leave);
  });
  root.addEventListener('dm:replay', () => gsap.to(root.querySelectorAll('button'), { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }));
})();`,
    hint: "روی دستگاه لمسی magnetic را غیرفعال کن؛ هاور و Fill با CSS باقی می‌مانند."
  },
  {
    id: "nav-roll", section: "hover", groups: ["hover"], title: "Nav Link Roll + Accent Palette",
    subtitle: "غلتیدن دو متن لینک و بازشدن نرم پالت تغییر رنگ.",
    source: "Navbar", tags: ["Pure CSS", "Palette", "Hover"], dependency: "JavaScript",
    html: `<div class="roll-demo" data-demo="nav-roll"><nav><a href="#"><span>خدمات</span><span>خدمات</span></a><a href="#"><span>درباره من</span><span>درباره من</span></a><a href="#"><span>نمونه‌کارها</span><span>نمونه‌کارها</span></a><div class="roll-demo-palette-wrap"><button class="roll-demo-palette-btn" type="button">◉ تغییر رنگ</button><div class="roll-demo-palette"><button style="--swatch:#ff6b3d" aria-label="نارنجی"></button><button style="--swatch:#c6f432" aria-label="لیمویی"></button><button style="--swatch:#8b5cf6" aria-label="بنفش"></button><button style="--swatch:#22d3ee" aria-label="فیروزه‌ای"></button></div></div></nav><p>روی لینک‌ها هاور کن و پالت را باز کن.</p></div>`,
    css: `.roll-demo{width:100%;direction:rtl}.roll-demo nav{min-height:76px;display:flex;align-items:center;justify-content:center;gap:5px;padding:12px;border:1px solid var(--line,rgba(255,255,255,.1));border-radius:999px;background:var(--card,#17171f)}.roll-demo nav>a{height:34px;position:relative;overflow:hidden;display:block;padding:0 12px;color:var(--muted,#9a9aa6);text-decoration:none;font-size:11px}.roll-demo nav>a span{display:block;padding:8px 0;transition:transform .3s}.roll-demo nav>a span:last-child{position:absolute;inset:0 12px auto;color:var(--accent,#ff6b3d);transform:translateY(100%)}.roll-demo nav>a:hover span{transform:translateY(-100%)}.roll-demo-palette-wrap{position:relative;margin-right:8px}.roll-demo-palette-btn{border:1px solid var(--line,rgba(255,255,255,.12));background:transparent;color:var(--fg,#f4f4f0);border-radius:20px;padding:9px 12px;font-size:10px}.roll-demo-palette{position:absolute;left:0;top:48px;display:flex;gap:7px;padding:10px;border:1px solid var(--line,rgba(255,255,255,.12));border-radius:15px;background:var(--card,#17171f);opacity:0;visibility:hidden;transform:translateY(-8px);transition:.25s;z-index:3}.roll-demo-palette.open{opacity:1;visibility:visible;transform:none}.roll-demo-palette button{width:24px;height:24px;border:0;border-radius:50%;background:var(--swatch);transition:transform .2s}.roll-demo-palette button:hover{transform:scale(1.25)}.roll-demo>p{text-align:center;color:var(--muted,#9a9aa6);font-size:10px;margin-top:22px}@media(max-width:520px){.roll-demo nav>a{padding:0 6px;font-size:9px}.roll-demo-palette-btn{font-size:0}.roll-demo-palette-btn::after{content:'◉';font-size:14px}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="nav-roll"]');
  const button = root.querySelector('.roll-demo-palette-btn');
  const palette = root.querySelector('.roll-demo-palette');
  button.addEventListener('click', event => { event.stopPropagation(); palette.classList.toggle('open'); });
  root.querySelectorAll('.roll-demo-palette button').forEach(dot => dot.addEventListener('click', () => {
    root.style.setProperty('--accent', dot.style.getPropertyValue('--swatch'));
    palette.classList.remove('open');
  }));
  document.addEventListener('click', event => { if (!root.contains(event.target)) palette.classList.remove('open'); });
  root.addEventListener('dm:replay', () => palette.classList.remove('open'));
})();`,
    hint: "برای بستن پالت با کلیک بیرون، listener document را در کامپوننت واقعی هنگام unmount حذف کن."
  },
  {
    id: "mouse-glow", section: "hover", groups: ["hover"], title: "Mouse-follow Shadow / Service Card",
    subtitle: "Glow نرم با دنبال کردن اِنِرسیو ماوس، Radial Gradient و Tilt آیکن.",
    source: "Services", tags: ["Mouse Follow", "Blur", "Radial"], dependency: "JavaScript",
    html: `<div class="glow-demo" data-demo="mouse-glow"><article class="glow-demo-card"><span class="glow-demo-shadow"></span><header><b>&lt;/&gt;</b><span>01</span></header><h3>طراحی انواع وبسایت</h3><p>طراحی شرکتی، فروشگاهی و خدماتی با تجربه کاربری روان و ساختاری آماده توسعه.</p><div><span>شرکتی</span><span>شخصی</span><span>خدماتی</span></div><footer><b>اطلاعات بیشتر</b><i>↑</i></footer></article></div>`,
    css: `.glow-demo{width:100%;display:grid;place-items:center;direction:rtl}.glow-demo-card{--mx:50%;--my:50%;width:min(100%,360px);min-height:280px;position:relative;overflow:hidden;isolation:isolate;padding:24px;border:1px solid var(--line,rgba(255,255,255,.11));border-radius:24px;background:var(--card,#17171f);transition:transform .35s,border-color .35s}.glow-demo-card::before{content:'';position:absolute;inset:0;z-index:-1;opacity:0;background:radial-gradient(300px circle at var(--mx) var(--my),color-mix(in srgb,var(--accent,#ff6b3d) 13%,transparent),transparent 65%);transition:opacity .3s}.glow-demo-shadow{position:absolute;z-index:-1;left:var(--mx);top:var(--my);width:170px;height:170px;transform:translate(-50%,-50%);border-radius:50%;background:var(--accent,#ff6b3d);filter:blur(50px);opacity:0;pointer-events:none;transition:opacity .3s;will-change:left,top}.glow-demo-card:hover{transform:translateY(-5px);border-color:var(--accent,#ff6b3d)}.glow-demo-card:hover::before{opacity:1}.glow-demo-card:hover .glow-demo-shadow{opacity:.32}.glow-demo-card header{display:flex;justify-content:space-between;align-items:start;position:relative}.glow-demo-card header>b{display:grid;place-items:center;width:52px;height:52px;border-radius:15px;background:var(--accent-soft,rgba(255,107,61,.12));color:var(--accent,#ff6b3d);font:800 15px Syne,sans-serif;direction:ltr;transition:.35s}.glow-demo-card:hover header>b{background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);transform:rotate(9deg) scale(1.08)}.glow-demo-card header>span{font:800 40px Syne,sans-serif;color:var(--line,rgba(255,255,255,.16));direction:ltr}.glow-demo-card h3{position:relative;font-size:20px;margin:22px 0 10px}.glow-demo-card p{position:relative;color:var(--muted,#9a9aa6);font-size:11px;line-height:1.9}.glow-demo-card>div{position:relative;display:flex;gap:6px}.glow-demo-card>div span{border:1px solid var(--line,rgba(255,255,255,.12));border-radius:15px;padding:4px 8px;font-size:8px;color:var(--muted,#9a9aa6)}.glow-demo-card footer{position:relative;display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--line,rgba(255,255,255,.1));padding-top:15px;margin-top:18px;font-size:10px}.glow-demo-card footer i{display:grid;place-items:center;width:34px;height:34px;border:1px solid var(--line,rgba(255,255,255,.12));border-radius:50%;font-style:normal;transition:.3s}.glow-demo-card:hover footer i{background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);transform:rotate(45deg)}@media(pointer:coarse){.glow-demo-card::before,.glow-demo-shadow{display:none}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="mouse-glow"]');
  const card = root.querySelector('.glow-demo-card');
  const target = { x: 0, y: 0 }, current = { x: 0, y: 0 };
  let frame = 0, initialized = false;
  const paint = () => {
    current.x += (target.x - current.x) * .16;
    current.y += (target.y - current.y) * .16;
    card.style.setProperty('--mx', current.x + 'px');
    card.style.setProperty('--my', current.y + 'px');
    const distance = Math.abs(target.x - current.x) + Math.abs(target.y - current.y);
    frame = distance > .15 ? requestAnimationFrame(paint) : 0;
  };
  const move = event => {
    const rect = card.getBoundingClientRect();
    target.x = event.clientX - rect.left;
    target.y = event.clientY - rect.top;
    if (!initialized) { current.x = target.x; current.y = target.y; initialized = true; }
    if (!frame) frame = requestAnimationFrame(paint);
  };
  const reset = () => { initialized = false; if (frame) cancelAnimationFrame(frame); frame = 0; };
  card.addEventListener('pointerenter', move);
  card.addEventListener('pointermove', move);
  card.addEventListener('pointerleave', reset);
  root.addEventListener('dm:replay', reset);
})();`,
    hint: "همان منطق requestAnimationFrame سایت است؛ روی pointer:coarse گلو با CSS غیرفعال می‌شود."
  },
  {
    id: "lift-icon", section: "hover", groups: ["hover"], title: "Card Lift + Icon Scale / Pure CSS",
    subtitle: "بلند شدن کارت، تغییر Border و بزرگ‌شدن آیکن بدون JavaScript.",
    source: "About / Pricing", tags: ["Pure CSS", "Lift", "Icon"], dependency: "HTML + CSS", replay: false,
    html: `<div class="lift-demo" data-demo="lift-icon"><article><b>⌖</b><span>موقعیت</span><strong>ایران — دورکاری</strong><small>Hover me ↑</small></article><article class="featured"><b>✦</b><span>پلن حرفه‌ای</span><strong>۲۸ میلیون تومان</strong><small>Hover me ↑</small></article><article><b>♥</b><span>علاقه</span><strong>انیمیشن و جزئیات</strong><small>Hover me ↑</small></article></div>`,
    css: `.lift-demo{width:100%;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;direction:rtl}.lift-demo article{min-height:190px;padding:20px;display:flex;flex-direction:column;border:1px solid var(--line,rgba(255,255,255,.1));border-radius:20px;background:var(--card,#17171f);transition:transform .4s,border-color .4s,box-shadow .4s}.lift-demo article:hover{transform:translateY(-10px);border-color:var(--accent,#ff6b3d);box-shadow:0 20px 40px rgba(0,0,0,.22)}.lift-demo article>b{display:grid;place-items:center;width:44px;height:44px;border-radius:13px;background:var(--accent-soft,rgba(255,107,61,.12));color:var(--accent,#ff6b3d);font-size:20px;transition:transform .4s,background .4s}.lift-demo article:hover>b{transform:scale(1.18) rotate(-8deg);background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f)}.lift-demo article>span{margin-top:auto;font-size:9px;color:var(--muted,#9a9aa6)}.lift-demo article>strong{font-size:12px;margin-top:5px}.lift-demo article>small{margin-top:14px;font:700 8px Syne,sans-serif;color:var(--accent,#ff6b3d);direction:ltr;text-align:left;opacity:0;transform:translateY(5px);transition:.3s}.lift-demo article:hover>small{opacity:1;transform:none}.lift-demo .featured{background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);border-color:var(--accent,#ff6b3d)}.lift-demo .featured>b{background:var(--accent-ink,#0b0b0f);color:var(--accent,#ff6b3d)}.lift-demo .featured>span{color:inherit;opacity:.65}@media(max-width:520px){.lift-demo{grid-template-columns:1fr}.lift-demo article{min-height:150px}}`,
    js: `// این افکت فقط با HTML و CSS اجرا می‌شود؛ JavaScript لازم نیست.`,
    hint: "برای کاهش حرکت، translateY را در prefers-reduced-motion به none تغییر بده."
  },
  {
    id: "work-hover", section: "hover", groups: ["hover"], title: "Work Image Brightness + Arrow Rotate",
    subtitle: "روشن‌شدن تصویر پروژه و چرخش ۴۵ درجه‌ای دکمه مشاهده.",
    source: "Works", tags: ["Pure CSS", "Image", "Arrow"], dependency: "HTML + CSS", replay: false,
    html: `<div class="workh-demo" data-demo="work-hover"><article><div><span>01 / 04</span><small>فروشگاه دکوراسیون داخلی</small><h3>خانه‌نو</h3><p><b>وردپرس</b><b>ووکامرس</b><b>GSAP</b></p><footer><span>سال ۱۴۰۵</span><strong>مشاهده پروژه <i>↗</i></strong></footer></div><img src="assets/work-1.jpg" alt=""></article></div>`,
    css: `.workh-demo{width:100%;direction:rtl}.workh-demo article{display:grid;grid-template-columns:1fr 1.15fr;overflow:hidden;border:1px solid var(--line,rgba(255,255,255,.11));border-radius:22px;background:var(--card,#17171f);transition:border-color .35s,transform .35s}.workh-demo article:hover{border-color:var(--accent,#ff6b3d);transform:translateY(-4px)}.workh-demo article>div{padding:22px;display:flex;flex-direction:column;justify-content:space-between}.workh-demo article>div>span{font:700 9px Syne,sans-serif;color:var(--muted,#9a9aa6);direction:ltr;text-align:left}.workh-demo small{color:var(--accent,#ff6b3d);font-size:9px}.workh-demo h3{font-size:32px;margin:7px 0}.workh-demo p{display:flex;gap:5px;flex-wrap:wrap}.workh-demo p b{border:1px solid var(--line,rgba(255,255,255,.12));border-radius:15px;padding:4px 7px;font-size:8px;font-weight:500;color:var(--muted,#9a9aa6)}.workh-demo footer{display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--line,rgba(255,255,255,.1));padding-top:14px;font-size:9px;color:var(--muted,#9a9aa6)}.workh-demo footer strong{display:flex;align-items:center;gap:8px;color:var(--fg,#f4f4f0)}.workh-demo footer i{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);font-style:normal;transition:transform .45s}.workh-demo article:hover footer i{transform:rotate(45deg)}.workh-demo img{width:100%;height:280px;object-fit:cover;display:block;transition:filter .7s,transform .7s}.workh-demo article:hover img{filter:brightness(1.16);transform:scale(1.045)}@media(max-width:520px){.workh-demo article{grid-template-columns:1fr}.workh-demo img{grid-row:1;height:180px}}`,
    js: `// HTML + CSS فقط؛ اسکرول Parallax تصویر در demos Works Stack جدا است.`,
    hint: "برای حفظ کیفیت، تصویر را با srcset و اندازه مناسب ارائه کن."
  },
  {
    id: "blog-hover", section: "hover", groups: ["hover", "scroll", "entrance"], title: "Blog Clip Reveal + Zoom + Underline",
    subtitle: "ورود کلیپی تصویر در اسکرول و زوم تصویر و خط عنوان در هاور.",
    source: "Blog", tags: ["Clip-path", "Zoom", "Underline"], dependency: "GSAP + ScrollTrigger",
    html: `<div class="blogh-demo" data-demo="blog-hover"><article><div class="blogh-demo-image"><img src="assets/work-2.jpg" alt=""><span>بهینه‌سازی</span></div><div class="blogh-demo-meta"><span>۲۸ آذر ۱۴۰۵</span><span>◷ ۶ دقیقه</span></div><h3><span>۷ ترفند برای افزایش سرعت سایت وردپرسی</span></h3><b>ادامه مطلب ↙</b></article></div>`,
    css: `.blogh-demo{width:100%;max-width:420px;direction:rtl}.blogh-demo article{cursor:pointer}.blogh-demo-image{height:210px;position:relative;overflow:hidden;border-radius:20px}.blogh-demo-image img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1s cubic-bezier(.2,.7,.2,1),filter .5s}.blogh-demo-image>span{position:absolute;right:14px;top:14px;padding:5px 9px;border-radius:15px;background:rgba(11,11,15,.75);color:#fff;font-size:8px;backdrop-filter:blur(8px)}.blogh-demo article:hover .blogh-demo-image img{transform:scale(1.1);filter:brightness(1.08)}.blogh-demo-meta{display:flex;justify-content:space-between;margin-top:14px;color:var(--muted,#9a9aa6);font-size:9px}.blogh-demo h3{font-size:19px;line-height:1.8;margin:10px 0}.blogh-demo h3>span{background-image:linear-gradient(var(--accent,#ff6b3d),var(--accent,#ff6b3d));background-repeat:no-repeat;background-position:right bottom;background-size:0 2px;transition:background-size .45s}.blogh-demo article:hover h3>span{background-size:100% 2px}.blogh-demo article>b{font-size:10px;color:var(--accent,#ff6b3d);opacity:.65;transition:.25s}.blogh-demo article:hover>b{opacity:1;margin-right:5px}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="blog-hover"]');
  let tl;
  const play = () => {
    if (tl) tl.kill();
    tl = gsap.timeline()
      .fromTo(root.querySelector('article'), { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: 'power4.out' })
      .fromTo(root.querySelector('.blogh-demo-image'), { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1, ease: 'power4.inOut' }, .15);
  };
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 86%', once: true, onEnter: play });
})();`,
    hint: "خط عنوان با background-size انیمیت می‌شود؛ برای متن چندخطی از box-decoration-break:clone استفاده کن."
  },
  {
    id: "custom-cursor", section: "hover", groups: ["hover"], title: "Custom Cursor / Dot + Ring + View Label",
    subtitle: "دنبال کردن دو سرعته ماوس و بزرگ‌شدن Ring روی عناصر تعاملی.",
    source: "Cursor", tags: ["quickTo", "Cursor", "Mouse"], dependency: "GSAP", size: "tall", flush: true,
    html: `<div class="cursor-demo" data-demo="custom-cursor"><div class="cursor-demo-dot"></div><div class="cursor-demo-ring"><span>مشاهده</span></div><div class="cursor-demo-content"><span>MOVE INSIDE THIS AREA</span><h3>ماوس را حرکت بده</h3><div><button type="button" data-cursor="hover">Hover</button><button type="button" data-cursor="view">View project</button></div><p>Ring روی View بزرگ و نارنجی می‌شود.</p></div></div>`,
    css: `.cursor-demo{width:100%;height:400px;position:relative;overflow:hidden;cursor:none;direction:rtl;background:radial-gradient(circle at 50% 40%,var(--accent-soft,rgba(255,107,61,.1)),transparent 60%)}.cursor-demo-dot,.cursor-demo-ring{position:absolute;left:0;top:0;pointer-events:none;z-index:5;transform:translate(-50%,-50%)}.cursor-demo-dot{width:6px;height:6px;border-radius:50%;background:var(--accent,#ff6b3d)}.cursor-demo-ring{width:36px;height:36px;display:grid;place-items:center;border:1px solid var(--accent,#ff6b3d);border-radius:50%;color:var(--accent-ink,#0b0b0f)}.cursor-demo-ring span{font-size:9px;font-weight:800;opacity:0;white-space:nowrap}.cursor-demo-content{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.cursor-demo-content>span{font:700 8px Syne,sans-serif;letter-spacing:.2em;color:var(--accent,#ff6b3d);direction:ltr}.cursor-demo-content h3{font-size:30px;margin:14px 0 22px}.cursor-demo-content>div{display:flex;gap:10px;direction:ltr}.cursor-demo-content button{border:1px solid var(--line,rgba(255,255,255,.15));border-radius:25px;background:var(--card,#17171f);color:var(--fg,#f4f4f0);padding:11px 17px;font-size:10px}.cursor-demo-content p{font-size:9px;color:var(--muted,#9a9aa6);margin-top:24px}@media(pointer:coarse){.cursor-demo{cursor:auto}.cursor-demo-dot,.cursor-demo-ring{display:none}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="custom-cursor"]');
  if (window.matchMedia('(pointer:coarse)').matches) return;
  const dot = root.querySelector('.cursor-demo-dot'), ring = root.querySelector('.cursor-demo-ring'), label = ring.querySelector('span');
  const xd = gsap.quickTo(dot, 'x', { duration: .1 }), yd = gsap.quickTo(dot, 'y', { duration: .1 });
  const xr = gsap.quickTo(ring, 'x', { duration: .45, ease: 'power3' }), yr = gsap.quickTo(ring, 'y', { duration: .45, ease: 'power3' });
  root.addEventListener('pointermove', event => {
    const rect = root.getBoundingClientRect(), x = event.clientX - rect.left, y = event.clientY - rect.top;
    xd(x); yd(y); xr(x); yr(y);
    const target = event.target.closest('[data-cursor], a, button');
    const mode = target && target.dataset.cursor;
    if (mode === 'view') {
      gsap.to(ring, { width: 84, height: 84, backgroundColor: 'var(--accent)', duration: .3 });
      label.textContent = 'مشاهده';
      gsap.to(label, { opacity: 1, duration: .2 });
    } else if (target) {
      gsap.to(ring, { width: 58, height: 58, backgroundColor: 'rgba(255,107,61,.18)', duration: .3 });
      gsap.to(label, { opacity: 0, duration: .2 });
    } else {
      gsap.to(ring, { width: 36, height: 36, backgroundColor: 'transparent', duration: .3 });
      gsap.to(label, { opacity: 0, duration: .2 });
    }
  });
  root.addEventListener('pointerleave', () => gsap.to([dot, ring], { x: -100, y: -100, duration: .3 }));
  root.addEventListener('dm:replay', () => gsap.set([dot, ring], { x: -100, y: -100 }));
  gsap.set([dot, ring], { x: -100, y: -100 });
})();`,
    hint: "برای Cursor سراسری، dot و ring را fixed کن و مختصات clientX/clientY را مستقیم بده؛ cursor:none را فقط روی fine-pointer اعمال کن."
  },
  {
    id: "testimonials-marquee", section: "hover", groups: ["hover", "scroll"], title: "Testimonials Marquee / Scrub + Pause",
    subtitle: "دو ردیف مخالف، حرکت وابسته به اسکرول، توقف با هاور و Border کارت.",
    source: "Testimonials", tags: ["Marquee", "Scrub", "Pause"], dependency: "GSAP + ScrollTrigger", wide: true, flush: true,
    html: `<div class="ts-demo" data-demo="testimonials-marquee"><div class="ts-demo-row row-one" dir="ltr"><div class="ts-demo-track"><article><b>★★★★★</b><p>سایت جدید ما زیباتر و فروش ما بیشتر شد.</p><footer><i>SM</i><span>سارا محمدی<small>مدیر برند خانه‌نو</small></span></footer></article><article><b>★★★★★</b><p>سرعت سایت از ۸ ثانیه به زیر ۲ ثانیه رسید.</p><footer><i>AR</i><span>علی رضایی<small>استپ‌شاپ</small></span></footer></article><article><b>★★★★★</b><p>انیمیشن‌ها حس زنده بودن به سایت داده‌اند.</p><footer><i>MK</i><span>مریم کریمی<small>آرتا استودیو</small></span></footer></article><article><b>★★★★★</b><p>سایت جدید ما زیباتر و فروش ما بیشتر شد.</p><footer><i>SM</i><span>سارا محمدی<small>مدیر برند خانه‌نو</small></span></footer></article></div></div><div class="ts-demo-row row-two" dir="ltr"><div class="ts-demo-track"><article><b>★★★★★</b><p>پشتیبانی سریع و کاملاً مسئولانه.</p><footer><i>HA</i><span>حسین احمدی<small>پی‌لند</small></span></footer></article><article><b>★★★★★</b><p>دقیقاً همان چیزی شد که در ذهنم بود.</p><footer><i>NH</i><span>نگار حسینی<small>طراح لباس</small></span></footer></article><article><b>★★★★★</b><p>رزرو آنلاین نوبت‌ها دو برابر شده.</p><footer><i>RM</i><span>رضا موسوی<small>کلینیک دندانپزشکی</small></span></footer></article><article><b>★★★★★</b><p>پشتیبانی سریع و کاملاً مسئولانه.</p><footer><i>HA</i><span>حسین احمدی<small>پی‌لند</small></span></footer></article></div></div><p>هاور روی ردیف‌ها = Pause</p></div>`,
    css: `.ts-demo{width:100%;overflow:hidden;padding:25px 0;direction:rtl;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}.ts-demo-row{overflow:hidden;margin-bottom:14px}.ts-demo-track{display:flex;gap:14px;width:max-content;animation:tsDemoMove 24s linear infinite;will-change:transform}.row-two .ts-demo-track{animation-direction:reverse;animation-duration:28s}.ts-demo:hover .ts-demo-track{animation-play-state:paused}.ts-demo article{width:290px;min-height:170px;padding:20px;border:1px solid var(--line,rgba(255,255,255,.1));border-radius:20px;background:var(--card,#17171f);direction:rtl;transition:border-color .3s,transform .3s}.ts-demo article:hover{border-color:var(--accent,#ff6b3d);transform:translateY(-4px)}.ts-demo article>b{color:var(--accent,#ff6b3d);font-size:11px;letter-spacing:2px}.ts-demo article>p{font-size:12px;line-height:1.9;min-height:48px}.ts-demo article footer{display:flex;align-items:center;gap:10px}.ts-demo article footer>i{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--accent-soft,rgba(255,107,61,.12));color:var(--accent,#ff6b3d);font:800 10px Syne,sans-serif;font-style:normal}.ts-demo article footer>span{font-size:10px;font-weight:700}.ts-demo article footer small{display:block;color:var(--muted,#9a9aa6);font-size:8px;font-weight:400;margin-top:3px}.ts-demo>p{text-align:center;color:var(--muted,#9a9aa6);font-size:9px}@keyframes tsDemoMove{to{transform:translateX(-45%)}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="testimonials-marquee"]');
  gsap.fromTo(root.querySelector('.row-one'), { x: -70 }, { x: 70, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 1 } });
  gsap.fromTo(root.querySelector('.row-two'), { x: 70 }, { x: -70, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 1 } });
  root.addEventListener('dm:replay', () => ScrollTrigger.refresh());
})();`,
    hint: "برای حلقه بدون پرش، محتوای track را دقیقاً دو برابر کن و translateX را روی -50% تنظیم کن."
  },
  {
    id: "faq-accordion", section: "hover", groups: ["hover", "entrance", "scroll"], title: "FAQ Stagger + Accordion + Plus Rotate",
    subtitle: "ورود آیتم‌ها، بازشدن نرم پاسخ و چرخش ۱۳۵ درجه‌ای آیکن.",
    source: "FAQ", tags: ["Accordion", "Grid Rows", "Stagger"], dependency: "GSAP + ScrollTrigger", wide: true,
    html: `<div class="faq-demo" data-demo="faq-accordion"><article class="open"><button type="button" aria-expanded="true"><span><b>01</b>طراحی سایت چقدر زمان می‌برد؟</span><i>+</i></button><div><div><p>یک سایت شرکتی معمولاً ۲ تا ۴ هفته و فروشگاه اینترنتی ۴ تا ۶ هفته زمان می‌برد.</p></div></div></article><article><button type="button" aria-expanded="false"><span><b>02</b>آیا خودم می‌توانم محتوا را تغییر دهم؟</span><i>+</i></button><div><div><p>بله؛ وردپرس و یک جلسه آموزش مدیریت محتوا در اختیار شما قرار می‌گیرد.</p></div></div></article><article><button type="button" aria-expanded="false"><span><b>03</b>پشتیبانی شامل چه مواردی است؟</span><i>+</i></button><div><div><p>رفع ایراد، آپدیت، بکاپ منظم، امنیت و پاسخگویی به سوالات.</p></div></div></article><article><button type="button" aria-expanded="false"><span><b>04</b>نحوه پرداخت چگونه است؟</span><i>+</i></button><div><div><p>۴۰٪ شروع، ۳۰٪ تأیید طراحی و ۳۰٪ هنگام تحویل نهایی.</p></div></div></article></div>`,
    css: `.faq-demo{width:100%;display:grid;gap:10px;direction:rtl}.faq-demo article{overflow:hidden;border:1px solid var(--line,rgba(255,255,255,.1));border-radius:18px;transition:border-color .4s,background .4s}.faq-demo article.open{border-color:var(--accent,#ff6b3d);background:var(--card,#17171f)}.faq-demo button{width:100%;display:flex;align-items:center;justify-content:space-between;gap:15px;padding:17px 19px;border:0;background:transparent;color:var(--fg,#f4f4f0);text-align:right;cursor:pointer}.faq-demo button>span{display:flex;align-items:center;gap:12px;font-size:12px;font-weight:700}.faq-demo button b{font:700 9px Syne,sans-serif;color:var(--accent,#ff6b3d)}.faq-demo button>i{display:grid;place-items:center;flex:0 0 auto;width:34px;height:34px;border:1px solid var(--line,rgba(255,255,255,.12));border-radius:50%;font-style:normal;font-size:17px;transition:transform .45s,background .45s}.faq-demo article.open button>i{transform:rotate(135deg);background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);border-color:var(--accent,#ff6b3d)}.faq-demo article>div{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.7,0,.2,1)}.faq-demo article.open>div{grid-template-rows:1fr}.faq-demo article>div>div{overflow:hidden}.faq-demo p{margin:0;padding:0 55px 18px 20px;color:var(--muted,#9a9aa6);font-size:11px;line-height:1.9}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="faq-accordion"]');
  root.querySelectorAll('article > button').forEach(button => button.addEventListener('click', () => {
    const item = button.parentElement, willOpen = !item.classList.contains('open');
    root.querySelectorAll('article').forEach(other => { other.classList.remove('open'); other.querySelector('button').setAttribute('aria-expanded', 'false'); });
    if (willOpen) { item.classList.add('open'); button.setAttribute('aria-expanded', 'true'); }
    setTimeout(() => ScrollTrigger.refresh(), 500);
  }));
  let tween;
  const play = () => {
    if (tween) tween.kill();
    tween = gsap.fromTo(root.querySelectorAll('article'), { x: -70, opacity: 0 }, { x: 0, opacity: 1, stagger: .08, duration: .8, ease: 'power3.out' });
  };
  root.addEventListener('dm:replay', play);
  ScrollTrigger.create({ trigger: root, start: 'top 84%', once: true, onEnter: play });
})();`,
    hint: "اگر چند آیتم هم‌زمان باید باز بمانند، حلقه بستن سایر articleها را حذف کن."
  },
  {
    id: "pricing-flip", section: "hover", groups: ["hover", "entrance", "scroll"], title: "Pricing Toggle + Price Flip + Card Lift",
    subtitle: "جابجاییToggle، ورق زدن قیمت و هاور کارت و دکمه پلن.",
    source: "Pricing", tags: ["Toggle", "Flip", "Hover"], dependency: "GSAP + ScrollTrigger", wide: true,
    html: `<div class="pricing-demo" data-demo="pricing-flip"><div class="pricing-demo-toggle"><i></i><button class="active" data-mode="new" type="button">سایت جدید</button><button data-mode="redesign" type="button">ریدیزاین</button></div><div class="pricing-demo-grid"><article><span>شروع</span><h3>برای کسب‌وکارهای نوپا</h3><strong class="pricing-demo-price" data-new="۱۲" data-redesign="۹">۱۲</strong><small>میلیون تومان</small><ul><li>✓ تا ۵ صفحه</li><li>✓ طراحی ریسپانسیو</li><li>✓ سئو پایه</li></ul><button type="button">انتخاب پلن</button></article><article class="featured"><span>حرفه‌ای</span><h3>محبوب‌ترین انتخاب</h3><strong class="pricing-demo-price" data-new="۲۸" data-redesign="۲۱">۲۸</strong><small>میلیون تومان</small><ul><li>✓ تا ۱۵ صفحه</li><li>✓ انیمیشن GSAP</li><li>✓ سئو فنی کامل</li></ul><button type="button">انتخاب پلن</button></article><article><span>فروشگاهی</span><h3>فروشگاه کامل ووکامرس</h3><strong class="pricing-demo-price" data-new="۴۵" data-redesign="۳۴">۴۵</strong><small>میلیون تومان</small><ul><li>✓ محصولات نامحدود</li><li>✓ درگاه پرداخت</li><li>✓ ۶ ماه پشتیبانی</li></ul><button type="button">انتخاب پلن</button></article></div></div>`,
    css: `.pricing-demo{width:100%;direction:rtl}.pricing-demo-toggle{width:280px;height:50px;position:relative;display:flex;margin:0 auto 28px;padding:5px;border:1px solid var(--line,rgba(255,255,255,.12));border-radius:25px;background:var(--card,#17171f)}.pricing-demo-toggle>i{position:absolute;right:5px;top:5px;bottom:5px;width:calc(50% - 5px);border-radius:20px;background:var(--accent,#ff6b3d);transition:right .45s cubic-bezier(.7,0,.2,1)}.pricing-demo.redesign .pricing-demo-toggle>i{right:50%}.pricing-demo-toggle button{position:relative;z-index:1;width:50%;border:0;background:transparent;color:var(--muted,#9a9aa6);font-size:10px;font-weight:700;transition:color .3s}.pricing-demo-toggle button.active{color:var(--accent-ink,#0b0b0f)}.pricing-demo-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;align-items:center}.pricing-demo-grid article{padding:20px;border:1px solid var(--line,rgba(255,255,255,.1));border-radius:20px;background:var(--card,#17171f);transition:transform .35s,border-color .35s}.pricing-demo-grid article:hover{transform:translateY(-9px);border-color:var(--accent,#ff6b3d)}.pricing-demo-grid article.featured{background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);border-color:var(--accent,#ff6b3d);transform:scale(1.035)}.pricing-demo-grid article.featured:hover{transform:scale(1.035) translateY(-9px)}.pricing-demo-grid article>span{font-size:18px;font-weight:900}.pricing-demo-grid h3{font-size:9px;font-weight:500;opacity:.65;min-height:28px}.pricing-demo-price{display:block;font:900 42px Syne,Vazirmatn,sans-serif;overflow:hidden;margin-top:12px}.pricing-demo-grid article>small{font-size:8px;opacity:.6}.pricing-demo-grid ul{list-style:none;padding:14px 0;margin:14px 0;border-block:1px solid var(--line,rgba(255,255,255,.1));font-size:9px;line-height:2.2}.pricing-demo-grid article>button{width:100%;border:0;border-radius:20px;padding:10px;background:var(--fg,#f4f4f0);color:var(--bg,#0b0b0f);font-size:9px;font-weight:800;transition:transform .25s}.pricing-demo-grid .featured>button{background:var(--accent-ink,#0b0b0f);color:var(--accent,#ff6b3d)}.pricing-demo-grid article>button:hover{transform:scale(1.04)}@media(max-width:650px){.pricing-demo-grid{grid-template-columns:1fr}.pricing-demo-grid article.featured{transform:none}}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="pricing-flip"]');
  const buttons = root.querySelectorAll('.pricing-demo-toggle button');
  const flip = mode => {
    root.classList.toggle('redesign', mode === 'redesign');
    buttons.forEach(button => button.classList.toggle('active', button.dataset.mode === mode));
    root.querySelectorAll('.pricing-demo-price').forEach(price => price.textContent = price.dataset[mode]);
    gsap.fromTo(root.querySelectorAll('.pricing-demo-price'), { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .45, stagger: .06, ease: 'power3.out' });
  };
  buttons.forEach(button => button.addEventListener('click', () => flip(button.dataset.mode)));
  let tween;
  const play = () => {
    if (tween) tween.kill();
    tween = gsap.fromTo(root.querySelectorAll('.pricing-demo-grid article'), { y: 70, opacity: 0 }, { y: 0, opacity: 1, stagger: .1, duration: .9, ease: 'power4.out' });
  };
  root.addEventListener('dm:replay', () => { flip('new'); play(); });
  ScrollTrigger.create({ trigger: root, start: 'top 84%', once: true, onEnter: play });
})();`,
    hint: "ویژگی featured با transform.scale در CSS است؛ اگر GSAP روی همان کارت y انیمیت کند، از wrapper جدا استفاده کن."
  }
]);
