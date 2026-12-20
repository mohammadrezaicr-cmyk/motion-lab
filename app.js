(() => {
  "use strict";
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (gsap && ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const motions = Array.isArray(window.MOTIONS) ? window.MOTIONS : [];
  const grid = document.getElementById("motionGrid");
  const empty = document.getElementById("labEmpty");
  const toast = document.getElementById("labToast");
  const modal = document.getElementById("codeModal");
  const codeContent = document.getElementById("codeContent");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sectionInfo = {
    entrance: ["01", "LOAD & ENTRANCE", "ورود و لود", "Timelineها، ماسک متن، کلیپ تصاویر و Stagger"],
    scroll: ["02", "SCROLLTRIGGER", "اسکرول و Scrub", "کانتر، پین، پارالاکس، نوار پیشرفت و حرکات وابسته به اسکرول"],
    hover: ["03", "HOVER & MOUSE", "هاور و ماوس", "Magnetic، Glow، Roll، Lift و تعامل‌های اشاره‌گر"],
    bonus: ["04", "NEW EXPERIMENTS", "افکت‌های تازه", "چند آزمایش اضافه برای پروژه‌های بعدی"],
  };
  let activeFilter = "all";
  let query = "";
  let modalItem = null;
  let modalTab = "html";
  let lastFocus = null;
  let toastTimer = 0;

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (_) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (_) {} },
  };
  const normalize = value => String(value || "").toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک").trim();
  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[ch]));

  function showToast(message, isError = false) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.style.background = isError ? "#ff8d8d" : "";
    toast.classList.add("show");
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  async function copyText(text, label = "کد") {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.cssText = "position:fixed;inset:auto auto -9999px -9999px;opacity:0";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        area.remove();
        if (!ok) throw new Error("Copy command failed");
      }
      showToast(label + " کپی شد ✓");
    } catch (_) {
      showToast("کپی خودکار ممکن نشد؛ کد را از پنجره انتخاب کن.", true);
    }
  }

  function stageClasses(item) {
    return ["demo-stage", item.wide ? "wide-stage" : "", item.size || "", item.flush ? "flush" : "", item.ltr ? "ltr" : "", item.allowOverflow ? "allow-overflow" : ""].filter(Boolean).join(" ");
  }

  function renderMotions() {
    let previousSection = "";
    motions.forEach((item, index) => {
      if (item.section !== previousSection) {
        previousSection = item.section;
        const info = sectionInfo[item.section] || sectionInfo.entrance;
        const head = document.createElement("div");
        head.className = "motion-group-head";
        head.id = item.section;
        head.dataset.group = item.section;
        head.innerHTML = `<div><span class="lab-kicker">${escapeHtml(info[1])}</span><h3>${escapeHtml(info[2])}</h3><p>${escapeHtml(info[3])}</p></div><span class="group-number">${info[0]}</span>`;
        grid.appendChild(head);
      }
      const article = document.createElement("article");
      article.className = "motion-card" + (item.wide ? " wide" : "");
      article.dataset.id = item.id;
      article.dataset.section = item.section;
      article.dataset.groups = (item.groups || [item.section]).join(" ");
      article.dataset.search = normalize([item.title, item.subtitle, item.source, (item.tags || []).join(" ")].join(" "));
      article.innerHTML = `
        <div class="motion-card-head">
          <div class="motion-title-wrap"><span class="motion-index">${String(index + 1).padStart(2, "0")}</span><div><h4>${escapeHtml(item.title)}</h4><p>${escapeHtml(item.subtitle)}</p><div class="motion-badges">${item.isNew ? '<span class="motion-badge new">✦ تازه</span>' : ""}${(item.tags || []).map(tag => `<span class="motion-badge">${escapeHtml(tag)}</span>`).join("")}</div></div></div>
          <button class="code-open" data-open-code aria-label="مشاهده کد ${escapeHtml(item.title)}">&lt;/&gt; CODE</button>
        </div>
        <div class="${stageClasses(item)}" data-stage="${escapeHtml(item.id)}">${item.html}</div>
        <div class="motion-card-foot"><span class="motion-source">استفاده در سایت: <b>${escapeHtml(item.source)}</b></span><div class="copy-actions">${item.replay === false ? "" : '<button class="replay-btn" data-replay title="اجرای دوباره" aria-label="اجرای دوباره">↻</button>'}<button data-copy="html" title="کپی HTML">HTML</button><button data-copy="css" title="کپی CSS">CSS</button><button data-copy="js" title="کپی JavaScript">JS</button></div></div>`;
      grid.appendChild(article);
      if (item.css) {
        const style = document.createElement("style");
        style.dataset.motionCss = item.id;
        style.textContent = item.css;
        document.head.appendChild(style);
      }
    });
    document.getElementById("motionCount").textContent = motions.length;
    document.getElementById("allCount").textContent = motions.length;
  }

  function initDemos() {
    motions.forEach(item => {
      const root = document.querySelector(`[data-demo="${item.id}"]`);
      if (!root) return;
      root.querySelectorAll("img[src]").forEach(img => {
        const source = img.getAttribute("src");
        const inline = window.DM_INLINE_IMAGES && window.DM_INLINE_IMAGES[source];
        if (inline) img.src = inline;
      });
      root.querySelectorAll('a[href="#"]').forEach(link => link.addEventListener("click", event => event.preventDefault()));
      if (!item.js || !item.js.trim()) return;
      try {
        const run = new Function("gsap", "ScrollTrigger", `"use strict";\n${item.js}`);
        run(window.gsap, window.ScrollTrigger);
      } catch (error) {
        console.error(`Motion demo failed: ${item.id}`, error);
        const box = document.createElement("div");
        box.className = "demo-error";
        box.textContent = item.id + ": " + error.message;
        root.appendChild(box);
      }
    });
    if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 120);
  }

  function applyFilters() {
    let visible = 0;
    grid.querySelectorAll(".motion-card").forEach(card => {
      const groups = card.dataset.groups.split(" ");
      const filterMatch = activeFilter === "all" || groups.includes(activeFilter);
      const searchMatch = !query || card.dataset.search.includes(query);
      card.hidden = !(filterMatch && searchMatch);
      if (!card.hidden) visible++;
    });
    grid.querySelectorAll(".motion-group-head").forEach(head => {
      const hasVisible = [...grid.querySelectorAll(`.motion-card[data-section="${head.dataset.group}"]`)].some(card => !card.hidden);
      head.hidden = !hasVisible;
    });
    empty.hidden = visible !== 0;
    if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 60);
  }

  function setFilter(filter) {
    activeFilter = filter;
    document.querySelectorAll("[data-filter]").forEach(button => button.classList.toggle("active", button.dataset.filter === filter));
    applyFilters();
  }

  function openCode(item, tab = "html") {
    modalItem = item;
    modalTab = tab;
    lastFocus = document.activeElement;
    document.getElementById("codeTitle").textContent = item.title;
    document.getElementById("codeCategory").textContent = item.source;
    document.getElementById("codeDependency").textContent = item.dependency || "GSAP + ScrollTrigger";
    document.getElementById("codeHint").textContent = item.hint || "ابتدا کتابخانه‌های لازم را اضافه کن، سپس HTML و CSS و در پایان JS را اجرا کن.";
    updateCodeTab();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => modal.querySelector("[data-close-modal].lab-icon-btn")?.focus(), 50);
  }

  function closeCode() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function updateCodeTab() {
    if (!modalItem) return;
    document.querySelectorAll("[data-tab]").forEach(button => button.classList.toggle("active", button.dataset.tab === modalTab));
    const emptyComments = {
      html: "<!-- این افکت به HTML اضافی نیاز ندارد. -->",
      css: "/* این افکت به CSS اضافی نیاز ندارد. */",
      js: "// این افکت فقط با HTML و CSS اجرا می‌شود.",
    };
    codeContent.textContent = (modalItem[modalTab] || "").trim() || emptyComments[modalTab];
    document.querySelector(".code-pre").scrollTop = 0;
  }

  function fullCode(item) {
    return `<!-- ${item.title} / DevMagic Motion Lab -->\n${item.html.trim()}\n\n<style>\n${(item.css || "/* No extra CSS */").trim()}\n</style>\n\n<script>\n${(item.js || "// HTML + CSS only").trim()}\n<\/script>`;
  }

  function dependencyCode() {
    const version = window.gsap ? window.gsap.version : "3.13.0";
    return `<script src="https://cdn.jsdelivr.net/npm/gsap@${version}/dist/gsap.min.js"><\/script>\n<script src="https://cdn.jsdelivr.net/npm/gsap@${version}/dist/ScrollTrigger.min.js"><\/script>`;
  }

  function bindUi() {
    grid.addEventListener("click", event => {
      const card = event.target.closest(".motion-card");
      if (!card) return;
      const item = motions.find(entry => entry.id === card.dataset.id);
      if (!item) return;
      const copy = event.target.closest("[data-copy]");
      const open = event.target.closest("[data-open-code]");
      const replay = event.target.closest("[data-replay]");
      if (copy) copyText(item[copy.dataset.copy] || "", copy.dataset.copy.toUpperCase() + " / " + item.title);
      if (open) openCode(item);
      if (replay) {
        const root = card.querySelector("[data-demo]");
        root.dispatchEvent(new CustomEvent("dm:replay"));
        showToast("Replay / " + item.title);
      }
    });
    document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => setFilter(button.dataset.filter)));
    document.getElementById("motionSearch").addEventListener("input", event => { query = normalize(event.target.value); applyFilters(); });
    document.querySelectorAll(".lab-nav-links a").forEach(link => link.addEventListener("click", () => {
      setFilter("all");
      document.getElementById("labNavLinks").classList.remove("mobile-open");
    }));
    document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", closeCode));
    document.querySelectorAll("[data-tab]").forEach(button => button.addEventListener("click", () => { modalTab = button.dataset.tab; updateCodeTab(); }));
    document.getElementById("modalCopy").addEventListener("click", () => modalItem && copyText(modalItem[modalTab] || "", modalTab.toUpperCase()));
    document.getElementById("modalCopyAll").addEventListener("click", () => modalItem && copyText(fullCode(modalItem), "کد کامل"));
    document.addEventListener("keydown", event => { if (event.key === "Escape" && modal.classList.contains("open")) closeCode(); });
    ["dependencyCopy", "heroDependencyCopy", "ctaDependencyCopy"].forEach(id => document.getElementById(id)?.addEventListener("click", () => copyText(dependencyCode(), "CDN کتابخانه‌ها")));

    const accentPop = document.getElementById("accentPop");
    const accents = ["#ff6b3d", "#c6f432", "#8b5cf6", "#22d3ee", "#f472b6"];
    accents.forEach((color, index) => {
      const dot = document.createElement("button");
      dot.className = "lab-accent-dot" + (index === 0 ? " active" : "");
      dot.style.setProperty("--dot", color);
      dot.title = color;
      dot.setAttribute("aria-label", "رنگ " + color);
      dot.addEventListener("click", () => {
        document.documentElement.style.setProperty("--accent", color);
        document.documentElement.style.setProperty("--accent-soft", color + "20");
        store.set("dm-lab-accent", color);
        accentPop.querySelectorAll(".lab-accent-dot").forEach((d, i) => d.classList.toggle("active", i === index));
        accentPop.classList.remove("open");
      });
      accentPop.appendChild(dot);
    });
    const savedAccent = store.get("dm-lab-accent");
    if (savedAccent && accents.includes(savedAccent)) {
      document.documentElement.style.setProperty("--accent", savedAccent);
      document.documentElement.style.setProperty("--accent-soft", savedAccent + "20");
      [...accentPop.children].forEach((dot, i) => dot.classList.toggle("active", accents[i] === savedAccent));
    }
    document.getElementById("accentToggle").addEventListener("click", event => {
      event.stopPropagation();
      const open = accentPop.classList.toggle("open");
      document.getElementById("accentToggle").setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", event => { if (!event.target.closest(".lab-nav")) accentPop.classList.remove("open"); });
    const savedTheme = store.get("dm-lab-theme");
    if (savedTheme === "light") document.documentElement.classList.add("light");
    document.getElementById("themeToggle").addEventListener("click", () => {
      const light = document.documentElement.classList.toggle("light");
      store.set("dm-lab-theme", light ? "light" : "dark");
      document.getElementById("themeToggle").textContent = light ? "☾" : "☼";
    });
    document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("labNavLinks").classList.toggle("mobile-open"));
  }

  function initLabMotion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    if (!reduceMotion) {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".lab-nav", { yPercent: -140, opacity: 0, duration: 1 })
        .from(".lab-eyebrow", { y: 25, opacity: 0, duration: .7 }, "-=0.55")
        .from(".lab-title-mask>span", { yPercent: 120, rotate: -3, duration: 1.15, stagger: .1 }, "-=0.45")
        .from(".lab-hero-copy h2, .lab-hero-copy>p, .lab-hero-buttons, .lab-hero-meta", { y: 28, opacity: 0, duration: .8, stagger: .08 }, "-=0.75")
        .from(".lab-hero-visual", { opacity: 0, scale: .82, rotate: 4, duration: 1.2 }, .25)
        .from(".lab-float-badge", { scale: 0, opacity: 0, duration: .7, stagger: .14, ease: "back.out(2)" }, "-=0.65");
      gsap.to(".lab-hero-watermark", { xPercent: 12, ease: "none", scrollTrigger: { trigger: ".lab-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".lab-hero-copy", { yPercent: -12, opacity: .25, ease: "none", scrollTrigger: { trigger: ".lab-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to("#labScrollProgress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: .3 } });
    } else {
      gsap.set("#labScrollProgress", { scaleX: 1 });
    }
    let lastY = window.scrollY;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      const wrap = document.getElementById("labNavWrap");
      wrap.classList.toggle("is-hidden", y > lastY && y > 400 && !modal.classList.contains("open"));
      lastY = y;
    }, { passive: true });

    const playCard = document.getElementById("labPlayCard");
    playCard.addEventListener("pointermove", event => {
      const rect = playCard.getBoundingClientRect();
      const x = event.clientX - rect.left, y = event.clientY - rect.top;
      playCard.style.setProperty("--gx", x + "px");
      playCard.style.setProperty("--gy", y + "px");
      if (!reduceMotion && window.matchMedia("(pointer:fine)").matches) {
        gsap.to(playCard, { rotateY: ((x / rect.width) - .5) * 10, rotateX: -((y / rect.height) - .5) * 10, transformPerspective: 900, duration: .5, ease: "power3.out", overwrite: "auto" });
      }
    });
    playCard.addEventListener("pointerleave", () => gsap.to(playCard, { rotateX: 0, rotateY: 0, duration: .8, ease: "elastic.out(1,.4)" }));

    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: .08 });
    document.querySelectorAll(".motion-card").forEach(card => observer.observe(card));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }

  renderMotions();
  bindUi();
  initDemos();
  initLabMotion();
  applyFilters();
  window.DMLab = { motions, refresh: () => window.ScrollTrigger?.refresh(), setFilter, openCode };
})();
