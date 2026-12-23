# Build the Yasin Islamic Search APK

> **Recommended — Clean Native Android APK (GitHub Actions, Fullscreen & Zero White Bar!):**
> This repo builds a **tiny (~211 KB), permanently signed, sticky-fullscreen native Android APK** automatically on GitHub Actions — **no PC specs needed, no white top bar / close button, no empty cutout strip, proper keyboard padding, and built-in Fatwa WhatsApp Copy userscript v3.2.0** (native Android clipboard & persistent link toggle across all 76 fatwa sites).
> - **Latest APK download:** **[Yasin Islamic Search APK (Latest Release)](https://github.com/yasinULLAH/yasin-search/releases/latest)** *(current: `v1.0.8` — future releases update directly over the old app)*
> - **Rebuild anytime:** GitHub → **Actions** → **Build Android APK & Release** → **Run workflow**.
> - **Install tip (Infinix / XOS / Android 13):** If the installer stays stuck on `"Installing..."`, temporarily turn off **Google Play Protect** during installation, then turn it back on after.
> - **Fullscreen tip:** Swipe inward from the top or bottom edge anytime to peek at the status bar or navigation buttons; they auto-hide again.

---

## Alternative: Manual Build with WebToApp

Short, accurate, step-by-step guide if you still want to build using **[shiaho777/web-to-app](https://github.com/shiaho777/web-to-app)** — with the **WhatsApp Copy userscript (v3.2.0)** and ready-to-share messages for **WhatsApp & Facebook**.

---

## 1. Install WebToApp (Android 7.0+)

1. Open [github.com/shiaho777/web-to-app/releases](https://github.com/shiaho777/web-to-app/releases) on your Android phone.
2. Download and install the latest `.apk` (allow **Install from unknown sources** if prompted).

---

## 2. Create the App

1. Open **WebToApp** → **My Apps** → **Create App** → choose **Web App** (URL wrapper).
2. Enter:
   - **App Name:** `Yasin Islamic Search`
   - **URL:** `https://yasinullah.github.io/yasin-search/`
   - **Package Name:** `com.yasinullah.islamicsearch` *(or your own unique ID)*
   - **Icon:** `icon-512.png` *(or `icon-maskable-512.png`)*
   - **Theme / Status Bar Color:** `#047857`
3. Save the project.

> **Live URL vs Offline Pack:** Using the live URL keeps the app automatically updated without rebuilding the APK. If you want a fully offline bundle instead, pick **HTML / Offline App** and import this repo folder/ZIP.

---

## 3. Where to Find the Settings in WebToApp

1. Go to the **My Apps** home screen.
2. Find your **Yasin Islamic Search** project card and tap **`⋮`** → **Edit** (to reopen the project editor).
   *(You can also set these right while creating the app in Step 2 before tapping **Save**.)*
3. Inside the project editor cards, configure:
   - **Browser / WebView & Advanced Settings:**
     - **JavaScript:** ON
     - **DOM Storage (`localStorage`):** ON *(saves themes, sources, presets, and history)*
     - **Clipboard permission:** Allow
     - **WebView Engine:** Keep **System WebView** (default)
     - **External / Fatwa Links:** Keep opening **inside WebToApp's WebView** so the WhatsApp Copy pill appears on fatwa pages *(links opened in external Chrome won't run WebToApp userscripts)*
   - **Fullscreen & Orientation / Status & Nav Bar:**
     - Keep status bar / navigation bar color `#047857` (or enable edge-to-edge — this app already reads both `env(safe-area-inset-*)` and WebToApp's `--wta-safe-area-inset-*` CSS variables)
   - *(Global WebToApp preferences like UI language, runtime binaries, and proxy/hosts live in the app's **Tools / Settings / More** section — separate from your project card.)*

> **Looking for Yasin Islamic Search's own app settings (themes, fonts, batch size, launch mode)?** Inside the running web app, tap **Settings** (bottom navigation bar on mobile, or **Settings & Themes** on the left sidebar on desktop).

---

## 4. Import the Fatwa WhatsApp Copy Userscript (v3.2.0)

File: [`userscripts/yasin-fatwa-whatsapp-copy.user.js`](userscripts/yasin-fatwa-whatsapp-copy.user.js)
Direct URL: `https://yasinullah.github.io/yasin-search/userscripts/yasin-fatwa-whatsapp-copy.user.js`

1. Download or copy `yasin-fatwa-whatsapp-copy.user.js` to your phone.
2. In **WebToApp**, go to **My Apps** → tap **`⋮`** on your project card → **Edit** → open the **Extensions / Modules / Plugins** card (or **Userscripts**).
3. Tap **Import / Add UserScript** → select `yasin-fatwa-whatsapp-copy.user.js` → enable it and allow **`GM_setClipboard`** permission.

What it adds on **76 Sunni fatwa & ifta sites** *(Urdu, Arabic, English & Hindi — 30 dedicated verified parsers + universal 4-layer fallback; covers all 14 `darulifta.info` institutions, 47 `islamqa.org` sub-institutions, and 17+ `islamqa.info` mirrors)*:

- Compact, draggable **icon-only pill** in the bottom-right corner (`30–32px` buttons, safe-area aware):
  - **`?` bubble** → Copy **Question**
  - **Document lines** → Copy **Answer**
  - **Stacked copy** *(green)* → Copy **Question & Answer**
  - **Link icon** → Toggle **With Link / Without Link** (**OFF by default** — saved across pages)
- Also works directly in **Tampermonkey / Violentmonkey** on desktop & Android browsers — see [`userscripts/README.md`](userscripts/README.md).

---

## 5. Preview, Build & Sign

1. Tap your project to **Preview** and check:
   - Header clears the notch / status bar; bottom nav clears the gesture / 3-button bar.
   - Search, themes, sources, and saved history work.
   - Opening a fatwa page (e.g. Deoband, Banuri, IslamQA) shows the compact 4-icon copy pill.
2. Go back → tap **⋮** → **Build APK** (signs locally on-device with V1/V2/V3 signing).
3. **Back up your signing keystore** so future APK updates can install over the previous version.
4. Tap **Install** or **Share** the `.apk`.

---

## Ready-to-Share Messages (WhatsApp & Facebook)

### 1. Urdu — WhatsApp (Ulama, Tulaba & Islamic Groups)

```text
السلام علیکم ورحمۃ اللہ وبرکاتہ 🌙

طلبہ، علماء کرام اور عوام الناس کے لیے ایک مفید اور بالکل مفت اسلامی تحقيقی ایپ:

📜 *Yasin Islamic Search — یاسین اسلامک سرچ*
*مستند اہلِ سنت فتاویٰ، سوال و جواب اور AI خلاصہ انجن*

━━━━━━━━━━━━━━
✨ *اہم خصوصیات:*
• 70+ مستند سنی دارالافتاء اور علمی ویب سائٹس میں ایک ساتھ تلاش
  *(دارالعلوم دیوبند، جامعہ بنوری ٹاؤن، دارالعلوم کراچی، المفتی آن لائن، فتاویٰ اہلِ سنت، IslamQA، IslamWeb وغیرہ)*
• مسلک اور فقہی مذہب کے مطابق فلٹر *(دیوبندی، بریلوی، سلفی/اہلِ حدیث، حنفی، شافعی، مالکی، حنبلی)*
• AI Research Prompt *(Google AI Mode / Gemini، Perplexity اور ChatGPT کے لیے مستند حوالوں کے ساتھ)*
• اردو، عربی اور انگلش میں تلاش + وائس ان پٹ اور فقہی کی پیڈ
• *100% مفت، کوئی اکاؤنٹ نہیں، کوئی اشتہار نہیں — انسٹال ایبل PWA*

📲 *اینڈرائیڈ APK ڈاؤن لوڈ کریں (فل اسکرین، صرف 211 KB — WhatsApp کاپی فیچر پہلے سے شامل!):*
https://github.com/yasinULLAH/yasin-search/releases/latest

🌐 *یا براؤزر میں ابھی استعمال کریں / PWA انسٹال کریں:*
https://yasinullah.github.io/yasin-search/

📋 *ڈیسک ٹاپ / براؤزر کے لیے الگ UserScript (Tampermonkey):*
76 فتاویٰ ویب سائٹس سے *سوال، جواب یا دونوں* ایک کلک میں واٹس ایپ فارمیٹ میں کاپی کریں *(ربط کے ساتھ یا بغیر ربط — بطورِ ڈیفالٹ بغیر ربط)*:
https://yasinullah.github.io/yasin-search/userscripts/yasin-fatwa-whatsapp-copy.user.js

💡 *انسٹالیشن نوٹ:* اگر فون پر `"Installing..."` پر رک جائے تو انسٹال کے دوران عارضی طور پر **Play Protect** بند کر دیں اور انسٹال ہونے کے بعد واپس آن کر دیں۔

جزاکم اللہ خیراً — صدقہ جاریہ سمجھ کر علماء و طلبہ کے ساتھ شیئر کریں۔ 🤲
```

---

### 2. English — WhatsApp & Facebook (General Public, Ulama & Students)

```text
Assalamu Alaikum wa Rahmatullahi wa Barakatuh 🌙

A free, ad-free Islamic research app built for *Ulama, Tulaba (students of knowledge), and the general public*:

📜 *Yasin Islamic Search*
_Multi-Site Sunni Fatawa Search & AI Summary Engine_

━━━━━━━━━━━━━━
✨ *What it does:*
• Search *70+ verified Sunni fatwa & Q&A websites* at once (887,874+ indexed records across 41 datasets)
• Scope by *Sect & Madhab* — Deobandi, Barelvi (Ahle Sunnat), Salafi / Ahl-e-Hadees, Hanafi, Shafi'i, Maliki, Hanbali, or custom Darul Iftas
• One-tap *sect-locked AI research prompts* for Google AI Mode (Gemini), Perplexity, and ChatGPT
• Urdu, Arabic & English support with auto RTL/LTR, voice search & quick Fiqh keypad
• *Installable offline-capable PWA* — zero ads, zero login, zero tracking

📲 *Download Android APK (Fullscreen, ~211 KB, Built-in WhatsApp Copy Pill!):*
https://github.com/yasinULLAH/yasin-search/releases/latest

🌐 *Or Open / Install Web App (PWA):*
https://yasinullah.github.io/yasin-search/

📋 *Standalone UserScript (Desktop / Browser Tampermonkey):*
Adds a compact icon-only pill on *76 fatwa & ifta sites* to copy the Question, Answer, or Both in clean WhatsApp format (with or without link — default is *without link*):
https://yasinullah.github.io/yasin-search/userscripts/yasin-fatwa-whatsapp-copy.user.js

💡 *Android install tip:* If installation stalls on `"Installing..."`, temporarily turn off Play Protect during install, then turn it back on.

Please share with scholars, students, and anyone seeking authentic Islamic guidance. JazakAllahu Khairan! 🤲
```

---

### 3. Short Facebook Post (Bilingual — Urdu + English)

```text
🌙 Yasin Islamic Search — Free Sunni Fatawa Search & AI Research Tool

Search 70+ authentic Sunni fatwa websites in one click — scoped by sect, madhab & specific Darul Iftas — with Urdu, Arabic & English support, voice search, and sect-locked AI prompts (Gemini, Perplexity, ChatGPT).

70 سے زائد مستند اہلِ سنت دارالافتاء اور علمی ویب سائٹس میں ایک ساتھ تلاش — دیوبندی، بریلوی، سلفی، حنفی، شافعی، مالکی، حنبلی فلٹرز کے ساتھ۔ مکمل طور پر مفت اور بغیر اشتہارات!

📲 Download Android APK (Fullscreen, Built-in WhatsApp Copy Tool):
https://github.com/yasinULLAH/yasin-search/releases/latest

✅ Open / Install Web App (PWA):
https://yasinullah.github.io/yasin-search/

📋 Standalone UserScript (Tampermonkey, 76 fatwa sites):
https://yasinullah.github.io/yasin-search/userscripts/yasin-fatwa-whatsapp-copy.user.js

Built for Ulama, Tulaba & the general public. Share as Sadaqah Jariyah! 🤲
#IslamicSearch #Fatawa #DarulIfta #Ulama #Tulaba #SunniSources #Fiqh #IslamicApp #AndroidAPK
```
