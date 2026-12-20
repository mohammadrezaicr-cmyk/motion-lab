#!/usr/bin/env node
/* Build standalone HTML and per-animation copy files. No npm dependencies required. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = __dirname;
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const write = (file, content) => {
  const target = path.join(root, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
};
const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[ch]));
const safeScript = value => value.replace(/<\/script/gi, '<\\/script');
const safeStyle = value => value.replace(/<\/style/gi, '<\\/style');

const context = vm.createContext({ window: {}, console });
for (const file of fs.readdirSync(path.join(root, 'motions')).filter(f => f.endsWith('.js')).sort()) {
  vm.runInContext(read('motions/' + file), context, { filename: file });
}
const motions = context.window.MOTIONS;
const ids = new Set();
for (const item of motions) {
  if (ids.has(item.id)) throw new Error('Duplicate motion id: ' + item.id);
  ids.add(item.id);
  if (!item.html.includes(`data-demo="${item.id}"`)) throw new Error('Root data-demo mismatch: ' + item.id);
  for (const key of ['title', 'subtitle', 'source', 'html', 'css', 'js']) {
    if (!item[key]) throw new Error(`${item.id} is missing ${key}`);
  }
}

// Separate HTML/CSS/JS files and a ready-to-open full demo for every effect.
fs.rmSync(path.join(root, 'snippets'), { recursive: true, force: true });
fs.mkdirSync(path.join(root, 'snippets'), { recursive: true });
const manifest = [];
for (const item of motions) {
  const base = `snippets/${item.id}`;
  write(base + '.html', `<!-- ${item.title} / DevMagic Motion Lab -->\n${item.html.trim()}\n`);
  write(base + '.css', `/* ${item.title} / DevMagic Motion Lab */\n${item.css.trim()}\n`);
  write(base + '.js', `// ${item.title} / DevMagic Motion Lab\n// Dependency: ${item.dependency || 'GSAP + ScrollTrigger'}\n${item.js.trim()}\n`);
  const needsGsap = (item.dependency || '').includes('GSAP');
  const needsScroll = (item.dependency || '').includes('ScrollTrigger');
  const vendorScripts = needsGsap ? `  <script src="../vendor/gsap.min.js"></script>\n${needsScroll ? '  <script src="../vendor/ScrollTrigger.min.js"></script>\n' : ''}` : '';
  const full = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(item.title)} — DevMagic Motion Lab</title>
  <link rel="stylesheet" href="../vendor/fonts.css">
  <style>
    *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:40px;background:#0b0b0f;color:#f4f4f0;font-family:Vazirmatn,Tahoma,sans-serif;--bg:#0b0b0f;--bg2:#121218;--card:#17171f;--card2:#1d1d26;--fg:#f4f4f0;--muted:#9a9aa6;--line:rgba(255,255,255,.1);--accent:#ff6b3d;--accent-ink:#0b0b0f;--accent-soft:rgba(255,107,61,.12)}
    ${safeStyle(item.css)}
  </style>
</head>
<body>
${item.html.trim().replace(/src="assets\//g, 'src="../assets/')}
${vendorScripts}  <script>
${safeScript(item.js)}
  </script>
</body>
</html>
`;
  write(base + '.full.html', full);
  manifest.push({ id: item.id, title: item.title, section: item.section, groups: item.groups, dependency: item.dependency, files: [`${item.id}.html`, `${item.id}.css`, `${item.id}.js`, `${item.id}.full.html`] });
}
write('snippets/manifest.json', JSON.stringify(manifest, null, 2));
const rows = motions.map((item, index) => `<tr><td>${String(index + 1).padStart(2, '0')}</td><td>${escapeHtml(item.title)}</td><td>${escapeHtml(item.dependency || '')}</td><td><a href="${item.id}.full.html">اجرای دمو</a></td><td><a href="${item.id}.html">HTML</a> · <a href="${item.id}.css">CSS</a> · <a href="${item.id}.js">JS</a></td></tr>`).join('\n');
write('snippets/index.html', `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DevMagic Snippets</title><link rel="stylesheet" href="../vendor/fonts.css"><style>body{margin:0;padding:40px;background:#0b0b0f;color:#f4f4f0;font-family:Vazirmatn,sans-serif}main{max-width:1200px;margin:auto}h1{color:#ff6b3d}p{color:#9a9aa6}table{width:100%;border-collapse:collapse;background:#17171f;border-radius:20px;overflow:hidden}th,td{padding:14px;border-bottom:1px solid #2b2b34;text-align:right;font-size:13px}th{color:#ff6b3d}a{color:#ff6b3d;text-decoration:none;margin-left:8px}td:first-child{font-family:Syne,sans-serif;color:#9a9aa6}</style></head><body><main><h1>DevMagic Motion Lab — ${motions.length} Snippets</h1><p>هر ردیف یک دموی کامل و فایل‌های جداگانه HTML، CSS و JavaScript دارد.</p><table><thead><tr><th>#</th><th>انیمیشن</th><th>وابستگی</th><th>دمو</th><th>فایل‌ها</th></tr></thead><tbody>${rows}</tbody></table></main></body></html>`);

// Inline fonts, images, styles and scripts into one portable HTML file.
let fontCss = read('vendor/fonts.css');
for (const file of ['syne-latin.woff2', 'vazirmatn-arabic.woff2', 'vazirmatn-latin.woff2']) {
  const data = fs.readFileSync(path.join(root, 'vendor', file)).toString('base64');
  fontCss = fontCss.replace(`url('./${file}')`, `url('data:font/woff2;base64,${data}')`);
}
const imageMap = {};
for (const file of fs.readdirSync(path.join(root, 'assets')).filter(f => /\.(jpg|jpeg|png|gif)$/i.test(f))) {
  const mime = file.endsWith('.png') ? 'image/png' : file.endsWith('.gif') ? 'image/gif' : 'image/jpeg';
  imageMap['assets/' + file] = `data:${mime};base64,${fs.readFileSync(path.join(root, 'assets', file)).toString('base64')}`;
}
let html = read('index.html');
html = html.replace('<link rel="stylesheet" href="vendor/fonts.css">', `<style>${safeStyle(fontCss)}</style>`);
html = html.replace('<link rel="stylesheet" href="styles.css">', `<style>${safeStyle(read('styles.css'))}</style>`);
html = html.replace(/<script src="([^"]+)"><\/script>/g, (match, file) => {
  const content = read(file);
  const inlineImages = file === 'motions/00-core.js' ? `<script>window.DM_INLINE_IMAGES=${JSON.stringify(imageMap)};</script>\n` : '';
  return `${inlineImages}<script>${safeScript(content)}</script>`;
});
write('standalone.html', html);
if (process.env.DM_STANDALONE_COPY) {
  const copyPath = path.resolve(process.env.DM_STANDALONE_COPY);
  fs.mkdirSync(path.dirname(copyPath), { recursive: true });
  fs.writeFileSync(copyPath, html);
}
write('build-report.json', JSON.stringify({ motions: motions.length, snippets: manifest.length * 4, standaloneBytes: Buffer.byteLength(html), images: Object.keys(imageMap).length }, null, 2));
console.log(`Built ${motions.length} motions, ${manifest.length * 4} snippet files and standalone HTML (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MB).`);
