# Yasin Fatwa WhatsApp Copy (UserScript v3.2.0)

Adds a **compact, draggable, icon-only floating pill** on **76 Sunni fatwa & ifta websites** to copy Questions, Answers, or Both in clean, professional **WhatsApp format** — with a built-in **With Link / Without Link** toggle.

- Works on **Urdu, Arabic, English, and Hindi** fatwa pages (auto-detects language & labels).
- **Default: copies without link** (toggle the Link icon ON anytime to append the original URL).
- Safe-area aware (`env(safe-area-inset-*)` + WebToApp `--wta-safe-area-inset-*`).
- Zero tracking, zero external dependencies, Shadow DOM isolated.
- Automatically skips Cloudflare challenge screens and never mounts on `/yasin-search`.

---

## Direct Install Link

Open this URL in a browser with **Tampermonkey** or **Violentmonkey** installed:

```text
https://yasinullah.github.io/yasin-search/userscripts/yasin-fatwa-whatsapp-copy.user.js
```

Your userscript manager will automatically detect the `.user.js` header and prompt **Install**.

---

## Manual Install Guide

### 1. Desktop (Chrome, Edge, Brave, Firefox)
1. Install **[Tampermonkey](https://www.tampermonkey.net/)** (or **[Violentmonkey](https://violentmonkey.github.io/)**).
2. Click the direct install link above — **OR** copy the full contents of [`yasin-fatwa-whatsapp-copy.user.js`](yasin-fatwa-whatsapp-copy.user.js).
3. If pasting manually: click the Tampermonkey icon → **Create a new script** → delete the template → paste the script → press **Ctrl + S**.
4. Open any supported fatwa page and refresh once.

### 2. Android Browser (Firefox, Edge, Kiwi)
1. Install **Tampermonkey** or **Violentmonkey** from the browser's extensions menu.
2. Open the direct install link above and tap **Install**.
   *(Or open `yasin-fatwa-whatsapp-copy.user.js`, copy all text, open Tampermonkey Dashboard → **+**, paste, and save.)*

### 3. Native Android APK (Recommended — Pre-installed!)
This userscript is **already built into the official Yasin Islamic Search Android APK** (~211 KB, fullscreen, permanently signed, zero setup needed):
- Download from **[GitHub Releases](https://github.com/yasinULLAH/yasin-search/releases/latest)**.
- Uses a native Android clipboard (`ClipboardManager`) and persistent `SharedPreferences` bridge automatically on all 76 matched domains.

### 4. Alternative: Manual APK with `shiaho777/web-to-app`
1. Copy `yasin-fatwa-whatsapp-copy.user.js` to your phone.
2. Open your project in **WebToApp** → **Extensions / Modules / Userscripts**.
3. Tap **Import / Add UserScript**, select the file, enable it, and allow **Clipboard (`GM_setClipboard`)** permission.
4. See [`../WEB-TO-APP-APK-GUIDE.md`](../WEB-TO-APP-APK-GUIDE.md) for the full APK guide.

---

## The 4 Icons (Compact Floating Pill)

| Icon | Action |
|------|--------|
| **Speech bubble `?`** | Copy **Question** formatted for WhatsApp |
| **Document lines** | Copy **Answer** formatted for WhatsApp |
| **Stacked copy** *(green)* | Copy **Question & Answer** formatted for WhatsApp |
| **Link / Slashed link** | Toggle **With Link / Without Link** (**OFF by default**, saved across pages) |

- **Drag** the pill anywhere to keep it out of the way while reading.
- Hover/tap shows a short confirmation toast (`Question copied`, `Answer copied`, `Q & A copied`, `Link ON/OFF`, or localized Urdu/Arabic message).

---

## Site Coverage Breakdown (76 / 76 Domains Matched)

All **76** fatwa, ifta, fiqh, and Q&A domains from the directory are matched via `@match` (excluding non-fatwa `quran.com`, `sunnah.com`, `archive.org`, and the search app itself `/yasin-search`).

### A. Dedicated Verified Parsers (30 primary domains)
Built directly from real HTML + the corpus scrapers (`deobandScrap` & `Islamic-Fatwa-Corpus`):

| Domain | Scope / Verification |
|--------|---------------------|
| `darulifta-deoband.com` | `ul.answer_detail > li`, `<h2><u>`, `p.fatwa_answer`, `div.fatwa-answer-content` — **9/9 real HTML verified** |
| `banuri.edu.pk` | `h1.fq-title`, `section.fq-question .fq-text`, `section.fq-answer .fq-text`, `#fatwa_number` — **verified** |
| `almuftionline.com` | JSON-LD `QAPage` + `h1.urdu-fatwa-title` + `section.fatwa-question-box` — **verified** |
| `alikhlasonline.com` | `#printthis` (drops `.hidden-print`) — **verified** |
| `aljamiatulashrafia.in` | `.col-sm-9`, `.col-fatwa a`, `.fatwa-detail` (text + scanned `data/ans/` image URL) |
| `askmahad.org` | `#index .section-content.qas`, `#index .recordslist .qas`, `.section_heading_q` — **verified** |
| `assimalhakeem.net` | `article.d5-fatwa`, `h1.t-question`, `div.answer.entry__a` — **verified** |
| `binbaz.org.sa` | `article`, `h1.article-title--primary`, `h2.article-title__question`, `div.article-content` — **verified** |
| `dar-alifta.org` | `.single-post .entry`, `.entry-content` |
| `darulfiqh.com` | `.question-box`, `.answer-box` |
| `fatwaqa.com` | JSON-LD `FAQPage` + `h1.page_heading` + `#captureDiv` — **verified** |
| `darulifta.info` | **All 14 Darul Iftas** (JSON-LD + `h2` `سوال`/`جواب`, strips `"ملتے جلتے"`) — **verified** |
| `fatwa-online.com` | `#primary article`, `.entry-content` |
| `islamqa.info` | **All 17+ language mirrors** (JSON-LD `QAPage`) — **EN & AR verified** |
| `islamqa.org` | **All 47 sub-institutions** (`#qna_only`, `h1.qa-title`) — **verified** |
| `islamweb.net` | `.item-fatwa`, `[itemprop="text"]` / `div.mainitem.quest-fatwa`, `.footer-item` — **verified** |
| `farooqia.com` | `h1.kingster-page-title`, `.gdlr-core-text-box-item-content` |
| `usmaniapsh.com` | `h1.fatwa-title`, `div.sawal-jawab`, `div.sawal_jawab`, `a.fatwa_number` — **verified** |
| `seekersguidance.org` | `article .entry-content` — **verified** |
| `urdufatwa.com` | `section.fatwa-question`, `section.fatwa-answer` — **verified** |
| `thefatwa.com` | `#UmairID` + JSON-LD `FAQPage` — **verified** |
| `hadithanswers.com` | `section.answer-panel--question/answer .answer-panel__content` — **verified** |
| `muftisays.com` | `.card-body` + Q extraction — **verified** |
| `darulihsan.com` | `.itemFullText` — **verified** |
| `fatwa.org.au` | `.WordSection1` — **verified** |
| `forum.mohaddis.com` | `h1.p-title-value`, `article.message .bbWrapper` — **verified** |
| `askourimam.com` | `#content .col-sm-9` — **verified** |
| `themufti.com` | `.the_content_wrapper` (`Q.`/`A.`) — **verified** |
| `binbayyah.net` | `.post .entry` — **verified** |
| `albalagh.net` | `.elementor-widget-theme-post-content` — **verified** |

> **56 / 56 real HTML pages verified in `jsdom`** (9 real `darulifta-deoband.com` HTML files from `deobandScrap` + 47 live fatwa/article pages covering Urdu, Arabic, and English — including `daruliftabirmingham.co.uk`, `jamiat.org.za`, `mathabah.org`, `sabeelurrashad.com`, `dar-alifta.org`, `fatwa-online.com`, `farooqia.com`, `islamweb.net/en`, `aljamiatulashrafia.in`, `darulfiqh.com`, `daruliftaazambia.com`, `fatwa-tt.com`, `fatwa.ca`, `hanbalidisciples.com`, `islamicsolutions.org`, `muftionline.co.za`, `dawateislami.net`, `darultahqiq.com`, `islamicurdubooks.com`, `darululoomkarachi.edu.pk`, `zamzamacademy.com`).

### B. Mirrored on `islamqa.org` or `darulifta.info` (25 remaining domains)
When opened via `islamqa.org` or `darulifta.info`, these use the **dedicated hub parser above** (`#qna_only` / `darulifta.info`). When opened directly on their own origin domain, they use the **4-layer universal fallback** (JSON-LD → DOM labels → multi-language marker splitter → clean container):

- **Live-verified on origin domain:** `daruliftaazambia.com`, `darululoomkarachi.edu.pk`, `fatwa-tt.com`, `fatwa.ca`, `hanbalidisciples.com`, `islamicsolutions.org`, `muftionline.co.za`, `zamzamacademy.com`
- **Other mirrored origins:** `askimam.org`, `askmufti.co.za`, `councilofulama.co.za`, `daruliftaa.com`, `daruliftaa.us`, `daruliftaamw.com`, `darululoomtt.net`, `efiqh.com`, `fatwaa.com`, `fatwacentre.org`, `islamicportal.co.uk`, `muslimacoaching.com`, `onlinefatawa.com`, `qibla.com`, `shafiifiqh.com`, `shariahboard.org`, `thehanbalimadhhab.com`

### C. Standalone / Candidate Domains Using Universal 4-Layer Fallback (21 domains)
Matched and supported via the 4-layer universal fallback (JSON-LD → DOM labels → multi-language marker splitter → clean container):

- **Live-verified with universal fallback:** `daruliftabirmingham.co.uk`, `darultahqiq.com`, `dawateislami.net`, `islamicurdubooks.com`, `jamiat.org.za`, `mathabah.org`, `sabeelurrashad.com`
- **JS SPA (renders client-side in browser/WebView):** `binothaimeen.net`
- **Form-only / archive / unreachable from automated HTTP (still matched in `@match`):** `alifta.net`, `askmufti.co.uk`, `daruliftaa.net`, `daruliftaahlesunnat.net`, `darululoom-deoband.com`, `ifa-india.org`, `islamicfiqh.net`, `jamianaeemia.com`, `jamianizamia.org`, `mazahiruloom.org`, `mohaddis.com`, `onlinedarulifta.com`, `yasinullah.github.io`

---

## Troubleshooting

- **If a site changes layout or shows `Question/Answer not found`:** open an issue with the exact URL so a dedicated selector can be added.
- **Note:** Some sites are PDF-only or image-only fatwas (e.g. parts of `darulifta.info` and `aljamiatulashrafia.in`). On those pages, text extraction can only copy the text/title/image link present in the HTML.
- **Clipboard in HTTP/WebView:** `GM_setClipboard` is used first, falling back to `navigator.clipboard.writeText()` and `document.execCommand('copy')`.

---

## Author

**Yasin Ullah** — [GitHub @yasinULLAH](https://github.com/yasinULLAH)
