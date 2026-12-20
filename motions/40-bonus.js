window.DMAdd([
  {
    id: "tilt-glare", isNew: true, section: "bonus", groups: ["hover", "bonus"], title: "NEW / 3D Tilt + Moving Glare",
    subtitle: "چرخش سه‌بعدی کارت با Perspective و درخشش وابسته به ماوس.",
    source: "افکت اضافه‌شده", tags: ["NEW", "3D", "Glare"], dependency: "GSAP",
    html: `<div class="tilt-demo" data-demo="tilt-glare"><article class="tilt-demo-card"><div class="tilt-demo-glare"></div><div class="tilt-demo-content"><span>INTERACTIVE / 3D</span><b>✦</b><h3>Tilt & Glare</h3><p>ماوس را روی کارت حرکت بده</p><footer><i>HTML</i><i>CSS</i><i>GSAP</i></footer></div></article></div>`,
    css: `.tilt-demo{width:100%;display:grid;place-items:center;perspective:1000px;direction:rtl}.tilt-demo-card{width:min(100%,330px);height:250px;position:relative;overflow:hidden;border:1px solid var(--line,rgba(255,255,255,.14));border-radius:26px;background:linear-gradient(145deg,var(--card2,#1d1d26),var(--card,#17171f));box-shadow:0 25px 60px rgba(0,0,0,.3);transform-style:preserve-3d;will-change:transform}.tilt-demo-glare{position:absolute;inset:0;background:radial-gradient(280px circle at var(--tx,50%) var(--ty,50%),rgba(255,255,255,.22),transparent 55%);opacity:0;transition:opacity .3s;pointer-events:none}.tilt-demo-card:hover .tilt-demo-glare{opacity:1}.tilt-demo-content{position:absolute;inset:0;padding:26px;transform:translateZ(35px);transform-style:preserve-3d}.tilt-demo-content>span{font:700 8px Syne,sans-serif;letter-spacing:.18em;color:var(--muted,#9a9aa6);direction:ltr}.tilt-demo-content>b{position:absolute;left:25px;top:22px;color:var(--accent,#ff6b3d);font-size:28px;transform:translateZ(35px)}.tilt-demo-content h3{font:800 32px Syne,sans-serif;direction:ltr;text-align:left;margin:70px 0 5px;transform:translateZ(45px)}.tilt-demo-content p{font-size:11px;color:var(--muted,#9a9aa6)}.tilt-demo-content footer{position:absolute;bottom:24px;left:26px;display:flex;gap:6px;direction:ltr;transform:translateZ(55px)}.tilt-demo-content i{border:1px solid var(--line,rgba(255,255,255,.13));border-radius:15px;padding:5px 8px;font:600 8px Syne,sans-serif;font-style:normal;color:var(--muted,#9a9aa6)}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="tilt-glare"]');
  const card = root.querySelector('.tilt-demo-card');
  const move = event => {
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    card.style.setProperty('--tx', (px * 100) + '%');
    card.style.setProperty('--ty', (py * 100) + '%');
    gsap.to(card, { rotationY: (px - .5) * 18, rotationX: -(py - .5) * 18, transformPerspective: 1000, duration: .45, ease: 'power3.out', overwrite: 'auto' });
  };
  const leave = () => gsap.to(card, { rotationX: 0, rotationY: 0, duration: .9, ease: 'elastic.out(1,.45)', overwrite: 'auto' });
  card.addEventListener('pointermove', move);
  card.addEventListener('pointerleave', leave);
  root.addEventListener('dm:replay', leave);
})();`,
    hint: "روی pointer:coarse این listenerها را اجرا نکن؛ transform-style و translateZ برای عمق محتوا لازم هستند."
  },
  {
    id: "border-beam", isNew: true, section: "bonus", groups: ["hover", "bonus"], title: "NEW / Conic Border Beam",
    subtitle: "نور معلق دور Border کارت با Conic Gradient؛ فقط HTML و CSS.",
    source: "افکت اضافه‌شده", tags: ["NEW", "Pure CSS", "Conic"], dependency: "HTML + CSS", replay: false,
    html: `<div class="beam-demo" data-demo="border-beam"><article class="beam-demo-card"><div class="beam-demo-inner"><span>BORDER BEAM</span><b>✦</b><h3>Hover the edge</h3><p>یک پرتو نور دور کارت می‌چرخد.</p><button type="button">Explore ↗</button></div></article></div>`,
    css: `.beam-demo{width:100%;display:grid;place-items:center;direction:rtl}.beam-demo-card{width:min(100%,340px);position:relative;overflow:hidden;padding:1.5px;border-radius:25px;background:var(--line,rgba(255,255,255,.12));isolation:isolate}.beam-demo-card::before{content:'';position:absolute;z-index:-1;left:-60%;top:-120%;width:220%;aspect-ratio:1;background:conic-gradient(from 0deg,transparent 0 68%,var(--accent,#ff6b3d) 82%,#fff 88%,transparent 96%);opacity:0;animation:beamDemoSpin 3.5s linear infinite;animation-play-state:paused;transition:opacity .3s}.beam-demo-card:hover::before{opacity:1;animation-play-state:running}.beam-demo-inner{position:relative;z-index:1;min-height:250px;padding:28px;border-radius:23px;background:var(--card,#17171f)}.beam-demo-inner>span{font:700 8px Syne,sans-serif;letter-spacing:.2em;color:var(--muted,#9a9aa6);direction:ltr}.beam-demo-inner>b{position:absolute;left:25px;top:22px;color:var(--accent,#ff6b3d);font-size:26px}.beam-demo-inner h3{font:800 28px Syne,sans-serif;direction:ltr;text-align:left;margin:70px 0 8px}.beam-demo-inner p{font-size:11px;color:var(--muted,#9a9aa6)}.beam-demo-inner button{margin-top:18px;border:1px solid var(--line,rgba(255,255,255,.14));border-radius:20px;background:transparent;color:var(--fg,#f4f4f0);padding:9px 14px;font-size:10px;transition:.25s}.beam-demo-inner button:hover{background:var(--accent,#ff6b3d);color:var(--accent-ink,#0b0b0f);border-color:var(--accent,#ff6b3d)}@keyframes beamDemoSpin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.beam-demo-card::before{animation:none}}`,
    js: `// Pure CSS: انیمیشن معلق با Conic Gradient و animation-play-state کنترل می‌شود.`,
    hint: "برای نمایش دائم Beam، hover را بردار و animation-play-state:running را پیش‌فرض کن."
  },
  {
    id: "text-scramble", isNew: true, section: "bonus", groups: ["hover", "bonus"], title: "NEW / Text Scramble on Hover",
    subtitle: "رمزگشایی تدریجی حروف با کاراکترهای تصادفی و بدون کتابخانه.",
    source: "افکت اضافه‌شده", tags: ["NEW", "Vanilla JS", "Text"], dependency: "JavaScript",
    html: `<div class="scramble-demo" data-demo="text-scramble"><span>HOVER TO DECRYPT</span><h3 data-text="DEVMAGIC">DEVMAGIC</h3><p data-text="MOTION WITH MEANING">MOTION WITH MEANING</p><button type="button">Scramble again ↻</button></div>`,
    css: `.scramble-demo{min-height:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;direction:ltr;cursor:default}.scramble-demo>span{font:700 8px Syne,sans-serif;letter-spacing:.22em;color:var(--muted,#9a9aa6)}.scramble-demo h3{font:800 45px Syne,sans-serif;letter-spacing:.04em;margin:18px 0 8px;color:var(--accent,#ff6b3d);min-height:1.2em}.scramble-demo p{font:700 12px Syne,sans-serif;letter-spacing:.18em;color:var(--fg,#f4f4f0);min-height:1.5em}.scramble-demo button{margin-top:25px;border:1px solid var(--line,rgba(255,255,255,.13));border-radius:20px;background:transparent;color:var(--muted,#9a9aa6);padding:8px 13px;font-size:9px;transition:.25s}.scramble-demo button:hover{border-color:var(--accent,#ff6b3d);color:var(--accent,#ff6b3d)}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="text-scramble"]');
  const glyphs = '!<>-_\\/[]{}—=+*^?#________';
  const scramble = el => {
    const finalText = el.dataset.text;
    const length = finalText.length;
    let frame = 0, iteration = 0;
    cancelAnimationFrame(el._scrambleFrame);
    const tick = () => {
      el.textContent = finalText.split('').map((char, index) => {
        if (char === ' ') return ' ';
        if (index < iteration) return finalText[index];
        return glyphs[Math.floor(Math.random() * glyphs.length)];
      }).join('');
      if (iteration >= length) { el.textContent = finalText; return; }
      iteration += 1 / 2;
      el._scrambleFrame = requestAnimationFrame(tick);
    };
    tick();
  };
  const play = () => root.querySelectorAll('[data-text]').forEach((el, i) => setTimeout(() => scramble(el), i * 120));
  root.addEventListener('pointerenter', play);
  root.querySelector('button').addEventListener('click', play);
  root.addEventListener('dm:replay', play);
})();`,
    hint: "برای متن فارسی بهتر است افکت را روی کلمات کوتاه یا حروف لاتین استفاده کنی تا shaping به هم نریزد."
  },
  {
    id: "letter-wave", isNew: true, section: "bonus", groups: ["hover", "bonus"], title: "NEW / Elastic Letter Wave",
    subtitle: "موج الاستیک حروف با Stagger روی هاور متن.",
    source: "افکت اضافه‌شده", tags: ["NEW", "GSAP", "Letters"], dependency: "GSAP",
    html: `<div class="wave-demo" data-demo="letter-wave"><span>HOVER THE WORD</span><h3 aria-label="Motion"><i>M</i><i>o</i><i>t</i><i>i</i><i>o</i><i>n</i></h3><p>هر حرف با تأخیر کم بالا می‌پرد و برمی‌گردد.</p></div>`,
    css: `.wave-demo{min-height:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;direction:ltr}.wave-demo>span{font:700 8px Syne,sans-serif;letter-spacing:.2em;color:var(--muted,#9a9aa6)}.wave-demo h3{display:flex;gap:3px;font:800 64px Syne,sans-serif;margin:20px 0 12px;cursor:default;direction:ltr}.wave-demo h3 i{display:inline-block;font-style:normal;will-change:transform}.wave-demo h3 i:nth-child(2n){color:var(--accent,#ff6b3d)}.wave-demo p{font-size:10px;color:var(--muted,#9a9aa6);direction:rtl}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="letter-wave"]');
  const title = root.querySelector('h3');
  const letters = root.querySelectorAll('h3 i');
  let tl;
  const play = () => {
    if (tl) tl.kill();
    tl = gsap.timeline()
      .to(letters, { y: -22, rotate: () => gsap.utils.random(-8, 8), duration: .24, stagger: .045, ease: 'power2.out' })
      .to(letters, { y: 0, rotate: 0, duration: .7, stagger: .045, ease: 'elastic.out(1,.45)' }, .28);
  };
  title.addEventListener('pointerenter', play);
  title.addEventListener('focus', play);
  root.addEventListener('dm:replay', play);
})();`,
    hint: "برای دسترس‌پذیری aria-label روی تیتر giữ شده تا screen reader حروف جدا را بد بخواند."
  },
  {
    id: "liquid-button", isNew: true, section: "bonus", groups: ["hover", "bonus"], title: "NEW / Liquid Blob Button",
    subtitle: "دو Blob نرم که با تأخیر مختلف دنبال ماوس می‌آیند و دکمه را پر می‌کنند.",
    source: "افکت اضافه‌شده", tags: ["NEW", "Blob", "Magnetic"], dependency: "GSAP",
    html: `<div class="liquid-demo" data-demo="liquid-button"><button class="liquid-demo-button" type="button"><i class="liquid-demo-blob one"></i><i class="liquid-demo-blob two"></i><span>Liquid hover ↗</span></button><p>داخل دکمه حرکت کن</p></div>`,
    css: `.liquid-demo{min-height:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:ltr}.liquid-demo-button{width:250px;height:74px;position:relative;overflow:hidden;border:1px solid var(--accent,#ff6b3d);border-radius:999px;background:var(--card,#17171f);color:var(--fg,#f4f4f0);font:800 14px Syne,Vazirmatn,sans-serif;isolation:isolate}.liquid-demo-button>span{position:relative;z-index:2;transition:color .3s}.liquid-demo-button:hover>span{color:var(--accent-ink,#0b0b0f)}.liquid-demo-blob{position:absolute;z-index:1;left:0;top:0;width:100px;height:100px;margin:-50px 0 0 -50px;border-radius:45% 55% 60% 40%;background:var(--accent,#ff6b3d);filter:blur(12px);opacity:0;pointer-events:none;will-change:transform}.liquid-demo-blob.two{width:75px;height:75px;margin:-37px 0 0 -37px;filter:blur(18px);opacity:0}.liquid-demo-button:hover .liquid-demo-blob{opacity:.95}.liquid-demo p{font-size:10px;color:var(--muted,#9a9aa6);direction:rtl;margin-top:18px}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="liquid-button"]');
  const button = root.querySelector('button');
  const one = root.querySelector('.one'), two = root.querySelector('.two');
  const x1 = gsap.quickTo(one, 'x', { duration: .35, ease: 'power3.out' }), y1 = gsap.quickTo(one, 'y', { duration: .35, ease: 'power3.out' });
  const x2 = gsap.quickTo(two, 'x', { duration: .65, ease: 'power3.out' }), y2 = gsap.quickTo(two, 'y', { duration: .65, ease: 'power3.out' });
  button.addEventListener('pointermove', event => {
    const rect = button.getBoundingClientRect(), x = event.clientX - rect.left, y = event.clientY - rect.top;
    x1(x); y1(y); x2(x); y2(y);
  });
  button.addEventListener('pointerenter', () => {
    gsap.to([one, two], { scale: 2.4, rotate: 120, borderRadius: '60% 40% 35% 65%', duration: .55, stagger: .06, ease: 'power3.out' });
  });
  button.addEventListener('pointerleave', () => gsap.to([one, two], { scale: 0, rotate: 0, duration: .55, ease: 'power3.in' }));
  root.addEventListener('dm:replay', () => gsap.set([one, two], { scale: 0, x: 0, y: 0 }));
  gsap.set([one, two], { scale: 0 });
})();`,
    hint: "برای افکت Gooey واقعی می‌توانی filter:blur + contrast را روی wrapper والد اعمال کنی؛ مراقب readability متن باش."
  },
  {
    id: "spotlight-border", isNew: true, section: "bonus", groups: ["hover", "bonus"], title: "NEW / Spotlight Border Mask",
    subtitle: "نور فقط روی Border حرکت می‌کند؛ با Mask و بدون تصویر.",
    source: "افکت اضافه‌شده", tags: ["NEW", "Mask", "Spotlight"], dependency: "GSAP",
    html: `<div class="spot-demo" data-demo="spotlight-border"><article class="spot-demo-card"><span>SPOTLIGHT BORDER</span><b>⌁</b><h3>Follow the light</h3><p>برخلاف Mouse Glow، این افکت فقط لبه کارت را روشن می‌کند.</p><footer><i></i><span>Move your mouse</span></footer></article></div>`,
    css: `.spot-demo{width:100%;display:grid;place-items:center;direction:rtl}.spot-demo-card{--sx:50%;--sy:50%;width:min(100%,350px);min-height:250px;position:relative;padding:28px;border:1px solid var(--line,rgba(255,255,255,.12));border-radius:25px;background:var(--card,#17171f);overflow:hidden}.spot-demo-card::before{content:'';position:absolute;inset:-1px;border-radius:inherit;padding:2px;background:radial-gradient(180px circle at var(--sx) var(--sy),#fff 0,var(--accent,#ff6b3d) 35%,transparent 72%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;opacity:0;transition:opacity .3s;pointer-events:none}.spot-demo-card::after{content:'';position:absolute;inset:0;background:radial-gradient(220px circle at var(--sx) var(--sy),color-mix(in srgb,var(--accent,#ff6b3d) 8%,transparent),transparent 70%);opacity:0;transition:opacity .3s;pointer-events:none}.spot-demo-card:hover::before,.spot-demo-card:hover::after{opacity:1}.spot-demo-card>span{position:relative;z-index:1;font:700 8px Syne,sans-serif;letter-spacing:.18em;color:var(--muted,#9a9aa6);direction:ltr}.spot-demo-card>b{position:absolute;left:25px;top:20px;color:var(--accent,#ff6b3d);font-size:28px}.spot-demo-card h3{position:relative;z-index:1;font:800 28px Syne,sans-serif;direction:ltr;text-align:left;margin:65px 0 8px}.spot-demo-card p{position:relative;z-index:1;font-size:11px;line-height:1.9;color:var(--muted,#9a9aa6)}.spot-demo-card footer{position:relative;z-index:1;display:flex;align-items:center;gap:8px;margin-top:22px;font:600 9px Syne,sans-serif;color:var(--muted,#9a9aa6);direction:ltr}.spot-demo-card footer i{width:7px;height:7px;border-radius:50%;background:var(--accent,#ff6b3d);box-shadow:0 0 0 5px var(--accent-soft,rgba(255,107,61,.12))}`,
    js: `(() => {
  const root = document.querySelector('[data-demo="spotlight-border"]');
  const card = root.querySelector('.spot-demo-card');
  const point = { x: 0, y: 0 };
  const update = () => {
    card.style.setProperty('--sx', point.x + 'px');
    card.style.setProperty('--sy', point.y + 'px');
  };
  card.addEventListener('pointermove', event => {
    const rect = card.getBoundingClientRect();
    gsap.to(point, { x: event.clientX - rect.left, y: event.clientY - rect.top, duration: .3, ease: 'power3.out', overwrite: 'auto', onUpdate: update });
  });
  root.addEventListener('dm:replay', () => { point.x = 0; point.y = 0; update(); });
})();`,
    hint: "mask-composite برای نمایش فقط border ضروری است؛ در مرورگرهای قدیمی یک Fallback ساده border-color بگذار."
  }
]);
