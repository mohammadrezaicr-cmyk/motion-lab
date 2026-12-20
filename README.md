# DevMagic Motion Lab

یک سایت مستقل و RTL برای دیدن، تست و کپی کردن **۳۴ انیمیشن HTML / CSS / JavaScript**. ظاهر و افکت‌ها بر اساس DevMagic ساخته شده‌اند: تم تیره، accent نارنجی، Vazirmatn، Syne، GSAP و ScrollTrigger.

## دو راه سریع برای اجرا

### ۱) فایل تک‌صفحه‌ای — بدون نصب و بدون اینترنت

فایل `standalone.html` را در مرورگر باز کن. همه CSS، JavaScript، GSAP، ScrollTrigger، فونت‌ها و تصاویر داخل همین فایل inline هستند. در بسته ترکیبی، یک کپی با نام `devmagic-motion-lab.html` هم وجود دارد.

### ۲) پوشه کامل با سرور Node

برای اجرای سایت به نصب هیچ وابستگی runtime نیاز نیست:

```bash
npm run dev
# یا مستقیم: node server.cjs
```

سپس `http://localhost:3000` را باز کن. برای تغییر پورت: `PORT=4000 npm run dev`.

برای نصب وابستگی تست و اجرای build:

```bash
npm ci
npm run build
```

## چه چیزی داخل سایت است؟

- ۳۴ دموی زنده با Replay
- فیلتر ورود / اسکرول / هاور / تازه‌ها و جستجو
- کپی جداگانه HTML، CSS و JS روی هر کارت
- مودال کد با تب‌ها و دکمه «کپی کد کامل»
- دکمه کپی CDN برای GSAP + ScrollTrigger
- تم روشن/تاریک و پنج رنگ accent
- طراحی واکنش‌گرا و منوی موبایل
- احترام به `prefers-reduced-motion` در پوسته لابراتوار

### افکت‌های موجود از سایت DevMagic

Preloader، Navbar و Circle Menu، Hero Timeline و Parallax، Word Mask، Stagger کارت‌ها، Scroll Progress، Velocity Marquee، Stats Count، Statement، About Scrub، Horizontal Process، Sticky Works، Showcase Slider، Skills Bars، Contact و Success، Footer، Magnetic Button، Nav Roll، Mouse-follow Glow، Card Lift، Work Hover، Blog Reveal/Hover، Custom Cursor، Testimonials Marquee، FAQ Accordion و Pricing Flip.

### ۹ افکت اضافه‌شده

1. Blur-to-Sharp Reveal
2. 3D Character Flip
3. Circular Image Reveal
4. 3D Tilt + Moving Glare
5. Conic Border Beam
6. Text Scramble
7. Elastic Letter Wave
8. Liquid Blob Button
9. Spotlight Border Mask

## کپی کردن یک افکت داخل پروژه

1. اگر افکت GSAP دارد، با دکمه **کپی GSAP CDN** دو کتابخانه را کپی و قبل از JS خودت اضافه کن.
2. HTML را در محل موردنظر بچسبان.
3. CSS را داخل `<style>` یا فایل استایل پروژه بگذار.
4. JS را بعد از HTML اجرا کن.
5. اگر snippet تصویر دارد، `assets/...` را با مسیر تصویر خودت عوض کن.

هر HTML ریشه مستقل `data-demo="..."` دارد و selectorهای JS به همان ریشه محدود هستند. اگر `data-demo` را عوض کردی، مقدار داخل selector JS را هم عوض کن.

## فایل‌های آماده داخل `snippets/`

برای هر افکت چهار فایل وجود دارد:

```text
snippets/<id>.html        فقط HTML
snippets/<id>.css         فقط CSS
snippets/<id>.js          فقط JavaScript
snippets/<id>.full.html   دموی کامل و آماده اجرا
```

فهرست همه فایل‌ها: `snippets/index.html`  
اطلاعات ماشین‌خوان: `snippets/manifest.json`

دموی کامل از فونت، GSAP و تصاویر لوکال پوشه استفاده می‌کند؛ بنابراین داخل ZIP و بدون اینترنت هم اجرا می‌شود.

## نکته‌های Pin و Sticky

- در `statement-sequence` و `process-horizontal` مقدار `ENABLE_PIN` عمداً در لابراتوار `false` است تا اسکرول سایت قفل نشود. در صفحه واقعی آن را `true` کن و `start/end` را متناسب با بخش تنظیم کن.
- برای Sticky Works نباید ancestor کارت `overflow:hidden` داشته باشد.
- Progress داخل کارت، محلی است. برای نوار سراسری از `start:0` و `end:"max"` استفاده کن؛ راهنمایش داخل hint همان کارت است.

## ساختار منبع

```text
index.html                 پوسته سایت
styles.css                 استایل لابراتوار، نه استایل snippetها
app.js                     رندر، فیلتر، کپی، مودال و اجرای دموها
motions/00-core.js         رجیستری افکت‌ها
motions/10-entrance.js     ورود و لود
motions/20-scroll.js       اسکرول
motions/30-hover.js        هاور و تعامل
motions/40-bonus.js        افکت‌های تازه
assets/                    تصاویر دموها
vendor/                    GSAP، ScrollTrigger و فونت‌های لوکال
build.cjs                  ساخت standalone و snippetها
tests/                     تست‌های مرورگر و گزارش‌ها
```

بعد از ویرایش منبع:

```bash
node build.cjs
```

این دستور فقط از ماژول‌های built-in نود استفاده می‌کند و وابستگی npm ندارد.

## تست‌ها

با سرور در حال اجرا:

```bash
node tests/browser-smoke.cjs
node tests/offline-smoke.cjs
```

تست‌ها به Playwright و Chromium نیاز دارند:

```bash
npm ci
npx playwright install chromium
```

برای تست علیه آدرس دیگر، متغیر `BASE_URL` را تنظیم کن؛ مثلاً `BASE_URL=http://localhost:4000 node tests/browser-smoke.cjs`.

آخرین نتایج موفق:

- ۳۴ کارت و ۳۴ دموی مستقل
- بدون JavaScript error، console warning یا request failed در تست دسکتاپ
- کپی، تب‌های کد، فیلتر، جستجو، FAQ، Pricing، Contact، Mouse Glow و Tilt تست شدند
- فایل standalone و هر ۳۴ فایل `.full.html` در حالت offline پاس شدند
- تصاویر و فونت‌ها در حالت offline سالم بودند
- تست موبایل بدون خطای JS و بدون overflow در document انجام شد

## وابستگی‌ها

- GSAP 3.15.1 و ScrollTrigger — لوکال در `vendor/`
- Vazirmatn و Syne — فایل‌های WOFF2 لوکال
- برای افکت‌های Pure CSS یا Vanilla JS هیچ کتابخانه‌ای لازم نیست؛ مقدار dependency روی هر کارت مشخص است.

## انتشار روی GitHub

این پوشه را به‌عنوان مخزن مستقل Public push کن. یک مخزن Public و خالی بساز و اجرا کن:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

`USERNAME` و `REPOSITORY` را جایگزین کن. فایل `.gitignore` وابستگی‌ها، گزارش‌ها و تصاویر موقت تست را exclude می‌کند. برای GitHub Pages فایل‌های ریشه را به‌عنوان سایت ایستا منتشر کن.

## لایسنس و دارایی‌ها

کد اصلی تحت MIT در `LICENSE` است. GSAP، فونت‌ها و تصاویر لایسنس جداگانه دارند و تحت MIT نیستند؛ جزئیات و لینک منابع در `THIRD_PARTY_NOTICES.md` آمده است. قبل از انتشار عمومی، حقوق تصاویر پروژه و نام دارنده Copyright را بررسی کن.
