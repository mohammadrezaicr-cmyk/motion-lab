# Third-Party Notices — DevMagic Motion Lab

The MIT license in `LICENSE` applies only to the original project source code and original animation snippets. Third-party materials retain their own licenses.

## Bundled runtime files

### GSAP 3.15.1 and ScrollTrigger

- Files: `vendor/gsap.min.js` and `vendor/ScrollTrigger.min.js`
- Copyright and license headers are preserved in the unmodified minified files.
- License: GSAP Standard “No Charge” License — https://gsap.com/standard-license/
- License reference copy: `vendor/GSAP-LICENSE.md`
- GSAP is **not** relicensed under MIT. Do not remove its proprietary notices or use it for prohibited competing products described in its license.

### Vazirmatn and Syne

- Files: `vendor/vazirmatn-arabic.woff2`, `vendor/vazirmatn-latin.woff2`, `vendor/syne-latin.woff2`
- Vazirmatn: SIL OFL 1.1; see `vendor/OFL-Vazirmatn.txt` and https://github.com/rastikerdar/vazirmatn
- Syne: SIL OFL 1.1; see `vendor/OFL-Syne.txt` and https://gitlab.com/bonjour-monde/fonderie/syne-typeface
- The font files are unmodified Google Fonts distributions and are served locally.

## Images

The original source URLs and embedded license metadata for `assets/hero.jpg`, `assets/work-1.jpg` and `assets/work-2.jpg` were not preserved in the workspace, so this package does **not** assert a verified license for those three demo images. The same files are embedded as data URIs in `standalone.html` for offline use. Before public redistribution, confirm that you have the required rights or replace them with images you own or have licensed.

## Development-only test dependency

- **Playwright 1.66.1** — Apache-2.0 — https://github.com/microsoft/playwright
- Playwright is used only by `tests/*.cjs`; it is not required to run the website or the snippets.

## Demo content

Project names, testimonials, contact details and other copy in the demos are illustrative. Replace them before using the snippets in production.
