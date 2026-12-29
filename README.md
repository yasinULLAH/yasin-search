# Yasin Islamic Search

<p align="center">
  <img src="assets/social-preview.png" alt="Yasin Islamic Search — Sect-Filtered Fatawa Search & AI Summary Engine" width="100%">
</p>

[![Live App](https://img.shields.io/badge/Live_App-yasinullah.github.io-047857?style=flat-square&logo=githubpages&logoColor=white)](https://yasinullah.github.io/yasin-search/)
[![Android APK](https://img.shields.io/badge/Android_APK-Latest_Release-3DDC84?style=flat-square&logo=android&logoColor=white)](https://github.com/yasinULLAH/yasin-search/releases/latest)
[![PWA](https://img.shields.io/badge/PWA-Installable_&_Offline-5A0FC8?style=flat-square&logo=pwa&logoColor=white)](https://yasinullah.github.io/yasin-search/)
[![HTML](https://img.shields.io/badge/Single--File-HTML_App-E34F26?style=flat-square&logo=html5&logoColor=white)](index.html)

A single-file, mobile-first Islamic fatwa search PWA. Search **70+ authentic Sunni Islamic sources** through Google with `site:` filters joined by `|` (OR), scope results by **sect, madhab, and Darul Ifta**, and generate a **sect-locked AI research prompt** for Google AI Mode (Gemini), Perplexity, and ChatGPT.

## Live App & Android APK

- **Live Web App (PWA):** https://yasinullah.github.io/yasin-search/
- **Android APK (Latest Release, ~211 KB):** https://github.com/yasinULLAH/yasin-search/releases/latest
- **Fatwa WhatsApp Copy UserScript (v3.2.0):** https://yasinullah.github.io/yasin-search/userscripts/yasin-fatwa-whatsapp-copy.user.js

Open the web link in Chrome/Edge (HTTPS) and tap **Install App** for the PWA — **or** download the permanently signed, sticky-fullscreen **Android APK** from GitHub Releases (built automatically by GitHub Actions, with the WhatsApp Copy userscript already pre-installed for 76 fatwa sites).

> **Android install tip:** If your phone stays stuck on `"Installing..."` (seen on some OEM installers such as Infinix XOS), temporarily turn off **Google Play Protect** while installing, then turn it back on. Future APK versions update directly over the old app without uninstalling.

## Features

- **Multi-site Google Search** — search up to 70 verified Sunni sources in batched `site:` queries (32-word Google limit guard with configurable batch size).
- **Sect / Madhab / Source Scoping** — quick packs (Classic 17, All Sunni, Deobandi, Barelvi, Salafi, etc.) plus a searchable Sources Directory and custom sites/presets.
- **AI Summary Launcher** — builds a strict, sect-scoped research prompt with selected source URLs plus a non-negotiable link + formatting contract (every citation must be a clickable direct fatwa URL, fixed bilingual answer skeleton), then launches **Google AI Mode**, **Perplexity**, or **ChatGPT**, or copies the prompt for Gemini paste mode.
- **Normal Google Search** — unrestricted Google search in one click.
- **Hubs & Guide** — IslamQA.org and Darulifta.info sub-hub browsers plus corpus statistics.
- **History & Bookmarks** — grouped, deduplicated recent searches with per-action re-run, saved queries, presets, and JSON backup/restore.
- **Urdu / Arabic / English input** — auto RTL/LTR detection, voice input, and an on-screen Fiqh keypad.
- **Installable PWA & Native Android APK** — offline fallback, permanently signed fullscreen Android APK (~211 KB, zero white top bar, edge-to-edge layout, voice mic support, downloads, swipe-to-reveal system bars), built automatically via GitHub Actions.
- **Built-in Fatwa WhatsApp Copy Tool (v3.2.0)** — compact draggable icon-only pill on **76 Sunni fatwa & ifta sites** (Urdu, Arabic, English & Hindi) to copy Question, Answer, or Both in WhatsApp format (**without link by default**, toggleable). Pre-installed in the Android APK and also available standalone for Tampermonkey/Violentmonkey.
- **Zero backend** — all data stays locally in `localStorage`; no account, no tracking, no API keys.

## Files

- `index.html` — main application (search, sources directory, hubs, history/saved, settings, AI launcher, PWA install UI)
- `android/` & `.github/workflows/build-apk.yml` — pure Android SDK fullscreen WebView APK & automated GitHub Actions release pipeline
- `userscripts/yasin-fatwa-whatsapp-copy.user.js` & `userscripts/README.md` — Fatwa WhatsApp Copy userscript v3.2.0 (76 domains) and manual install guide
- `fatwa_websites_directory.json` — reference directory of Islamic fatwa websites
- `build pwa make html app offline and installable yasin best working re-run this for updates best for html only Yasin best.pyw` — PWA builder (icons, manifest, service worker, offline page, version bump)
- `WEB-TO-APP-APK-GUIDE.md` — APK guide & ready-to-share WhatsApp/Facebook messages
- `CLIENT-README.md`, `FEATURES-REPORT.md` — detailed client documentation and feature report

Generated PWA files (do not edit by hand): `manifest.json`, `sw.js`, `pwa-register.js`, `offline.html`, `version.json`, `favicon.ico`, `apple-touch-icon.png`, `icon-*.png`.

## Usage

Open the [live app](https://yasinullah.github.io/yasin-search/) (or `index.html` locally), enter a query, then use one of:

- **Search N Sites on Google** — restricted `site:` search across selected sources
- **Google AI Summary + Sources** — builds the sect-scoped fatwa research prompt and offers direct Google AI launch or copy-and-paste Gemini mode
- **Normal Google Search** — unrestricted `google.com/search?q=...`
- **Perplexity AI / ChatGPT Search** — one-tap launch with the research prompt
- **Install App** (header or Settings → Install as App) — installs the PWA on supported browsers

## PWA build / updates

The PWA is built with the bundled `.pyw` script. After changing `index.html` or the app, double-click the script inside this project folder (or run `python "<script-name>.pyw"`). It will:

- bump `version.json` and `sw.js` so installed clients receive the update,
- refresh the precache file list, icons, manifest, offline page, and `pwa-register.js`,
- preserve the custom `manifest.json` branding on future rebuilds,
- inject the manifest and service-worker registration tags into `index.html` once.

> **Note:** Install prompts and service workers require **HTTPS** or **localhost**. On plain HTTP, the app shows the manual install guide instead.

## Tech Stack

Plain HTML + Tailwind CSS (CDN) + vanilla JavaScript. No framework, no build step, no server. Icons via Lucide, fonts via Google Fonts (with local PWA caching).

## Author

**Yasin Ullah** — [GitHub @yasinULLAH](https://github.com/yasinULLAH)


---

## 🤲 Dua for Acceptance | دعائے قبولیت و التجا

> **وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ**
>
> *"Wa idh yarfa'u Ibrāhīmu al-qawā'ida mina al-bayti wa Ismā'īl, Rabbanā taqabbal minnā innaka anta as-Samī'u al-'Alīm."*
>
> **English Translation:** "And [mention] when Ibrāhīm was raising the foundations of the House and Ismā'īl, [saying], 'Our Lord, accept [this] from us. Indeed, You are the Hearing, the Knowing.'" — **Surah Al-Baqarah 2:127**
>
> **اردو ترجمہ:** "اور (وہ وقت بھی یاد کرو) جب ابراہیم (علیہ السلام) اور اسماعیل (علیہ السلام) بیت اللہ کی بنیادیں اٹھا رہے تھے (اور دعا مانگ رہے تھے کہ) **اے ہمارے رب! ہم سے (یہ خدمت) قبول فرما لے، بے شک تو ہی خوب سننے والا، خوب جاننے والا ہے۔**" — **سورۃ البقرۃ ۲:۱۲۷**

**عاجزانہ التجا و دعا (Urdu):**

یا اللہ! یا ارحم الراحمین! یا اکرم الاکرمین! اے ہمارے خالق و مالک، اے بے سہاروں کے سہارے اور اے ٹوٹے دلوں کے ملجا و ماویٰ!

ہم نہایت عاجزی، انکساری، شرمندگی اور شکستہ دلی کے ساتھ تیرے درِ اقدس پر ہاتھ پھیلائے کھڑے ہیں۔ ہماری کوئی اوقات نہیں، ہماری کوئی حیثیت نہیں، نہ ہمارا علم تیرے لائق ہے اور نہ ہماری یہ ٹوٹی پھوٹی محنت تیری عظمت کے شایانِ شان ہے — اگر تیرا فضل و کرم شاملِ حال نہ ہو تو ہم کچھ بھی نہیں۔ یا اللہ! جیسے تو نے سیدنا ابراہیم اور سیدنا اسماعیل علیہما السلام کی اس دعا کو شرفِ قبولیت بخشا تھا، آج اسی سنتِ ابراہیمی کے صدقے، اپنے پیارے حبیب حضرت محمد مصطفیٰ ﷺ کے طفیل، اپنی بے پایاں رحمت سے ہماری اس ناچیز سی کوشش، اس پروجیکٹ اور اس ادنیٰ سی خدمت کو اپنی بارگاہِ عالیہ میں شرفِ قبولیت عطا فرما۔

یا اللہ! اس کام کو ہم سے **قبولِ عامہ، قبولِ تامہ اور قبولِ دائمہ** عطا فرما۔ اسے ہر قسم کے ریا، دکھاوے، عُجب، تکبر، فخر اور نفسانی آمیزش سے پاک رکھ، اور اسے صرف اور صرف اپنی خالص رضا کے لیے خالص بنا دے۔ یا اللہ! ہم سے اس کام کے دوران جو بھی کوتاہیاں، غلطیاں، لغزشیں اور کمی رہ گئی ہوں، تو اپنے عفو و درگزر سے انہیں معاف فرما اور اپنی قدرتِ کاملہ سے انہیں خیر اور نفع سے بدل دے۔

یا اللہ! اس کاوش کو قیامت تک آنے والی پوری امتِ مسلمہ کے لیے علمِ نافع، ہدایت، خیر اور برکت کا ذریعہ بنا دے۔ اسے ہمارے لیے، ہمارے والدین کے لیے، ہمارے اساتذہ، مشائخ، اہلِ خانہ، احباب اور ہر اس شخص کے لیے جس نے اس کام میں ذرہ برابر بھی حصہ لیا یا اس سے فائدہ اٹھایا، **صدقۂ جاریہ، ذخیرۂ آخرت، نجات کا سبب اور تیری رضا و جنت الفردوس میں بلندیِ درجات کا ذریعہ** بنا دے۔ یا اللہ! اس کی وجہ سے ہمیں کبھی مایوسی، تکلیف یا رسوائی نہ دکھا، بلکہ اس کے نور کو دنیا کے کونے کونے تک پہنچا دے اور مرنے کے بعد بھی ہماری قبروں میں اس کی ٹھنڈک اور روشنی پہنچاتا رہ۔

یا اللہ! ہمارے دلوں کو توڑ دے مگر اپنی یاد اور محبت سے جوڑ دے، ہمارے ہاتھوں سے صرف وہی کام لے جو تجھے پسند ہو، اور ہمارا خاتمہ ایمان، عافیت اور تیری مکمل رضا پر فرما۔ یا اللہ! تو ہی سننے والا ہے، تو ہی جاننے والا ہے، تیرے سوا ہمارا کوئی نہیں — پس تو اسے قبول فرما لے، قبول فرما لے، قبول فرما لے!

**آمِین، ثم آمِین، یا رب العالمین، برحمتک یا ارحم الراحمین۔**

**Heartfelt Arabic Supplication:**

*اللَّهُمَّ إِنَّا نَسْأَلُكَ بِذِلَّتِنَا وَعَجْزِنَا وَافْتِقَارِنَا إِلَيْكَ، وَبِاسْمِكَ الْأَعْظَمِ وَرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ، أَنْ تَتَقَبَّلَ مِنَّا هَذَا الْعَمَلَ الْيَسِيرَ قَبُولًا عَامًّا تَامًّا دَائِمًا خَالِصًا لِوَجْهِكَ الْكَرِيمِ. اللَّهُمَّ اجْعَلْهُ عِلْمًا نَافِعًا، وَصَدَقَةً جَارِيَةً، وَذُخْرًا لَنَا وَلِوَالِدَيْنَا وَلِمَشَايِخِنَا وَلِلْمُسْلِمِينَ أَجْمَعِينَ يَوْمَ لَا يَنْفَعُ مَالٌ وَلَا بَنُونَ إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ. اللَّهُمَّ طَهِّرْ نِيَّاتِنَا مِنَ الرِّيَاءِ وَالْعُجْبِ وَالسُّمْعَةِ، وَاغْفِرْ تَقْصِيرَنَا وَزَلَّاتِنَا، وَانْفَعْ بِهِ عِبَادَكَ إِلَى يَوْمِ الدِّينِ، إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ. آمِينَ يَا رَبَّ الْعَالَمِينَ.*

**Humble English Dua:**

*O Allah, Most Merciful of all who show mercy, we stand before You in utter humility, helplessness, and need — fully aware that our knowledge is small, our effort is imperfect, and we have nothing worthy of Your Majesty except Your boundless grace. Just as You accepted the supplication of Prophet Ibrahim and Prophet Ismail (peace be upon them), we beg You, for the sake of Your beloved Messenger ﷺ and Your infinite mercy, to accept this humble work from us with **complete, universal, and everlasting acceptance (Qabool-e-Aama, Taama, and Daima)**.*

*Purify our intentions from every trace of showing off, pride, or self-admiration, and make it purely for Your noble Countenance. Forgive every shortcoming, mistake, and oversight in it. Make it beneficial knowledge, a source of guidance for the Ummah until the Day of Judgment, and an enduring charity (Sadaqah Jariyah), a treasure for the Hereafter, and a means of forgiveness and elevation for us, our parents, our teachers, our elders, our families, and everyone who contributed to or benefited from it. Indeed, You alone are the All-Hearing, the All-Knowing. **Ameen, thumma Ameen, Ya Rabbal Alameen.***
