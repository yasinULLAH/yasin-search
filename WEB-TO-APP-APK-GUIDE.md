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

عام طور پر کسی ایک شرعی مسئلے کا مستند حوالہ تلاش کرنے کے لیے درجنوں ویب سائٹس الگ الگ کھولنی پڑتی ہیں، اور عام گوگل سرچ میں غیر مستند یا غیر سنی جوابات بھی آ جاتے ہیں۔ پھر موبائل پر فتویٰ کاپی کر کے واٹس ایپ پر صاف ستھرا بھیجنا بھی الگ محنت ہوتا ہے — اس میں ویب سائٹ کے مینو، اشتہارات اور غیر ضروری تحریر ساتھ کاپی ہو جاتی ہے۔

اسی ضرورت کو حل کرنے کے لیے طلبہ، علماء کرام اور عوام الناس کے لیے پیش ہے ایک بالکل مفت، تیز اور ہلکی اسلامی تحقیقی ایپ:

📜 *Yasin Islamic Search — یاسین اسلامک سرچ*
*مستند اہلِ سنت فتاویٰ، سوال و جواب اور AI خلاصہ انجن*

━━━━━━━━━━━━━━
🎯 *اس ایپ کا فائدہ اور ضرورت:*
• *وقت کی بڑی بچت:* 70+ مستند سنی دارالافتاء اور علمی ویب سائٹس میں ایک ہی کلک میں تلاش
  *(دارالعلوم دیوبند، جامعہ بنوری ٹاؤن، دارالعلوم کراچی، المفتی آن لائن، فتاویٰ اہلِ سنت، IslamQA، IslamWeb وغیرہ)*
• *صحیح اور محفوظ نتائج:* صرف منتخب مسلک اور فقہی مذہب سے تلاش *(دیوبندی، بریلوی، سلفی/اہلِ حدیث، حنفی، شافعی، مالکی، حنبلی)* — غیر سنی ذرائع خود بخود خارج
• *علماء و طلبہ کے لیے تحقیقی آسانی:* Google AI Mode / Gemini، Perplexity اور ChatGPT کے لیے مستند حوالوں والا AI Research Prompt ایک ٹیپ میں تیار
• *آسان استعمال:* اردو، عربی اور انگلش میں تلاش + وائس سرچ اور فقہی کی پیڈ
• *مکمل مفت اور محفوظ:* صرف *211 KB* فل اسکرین اینڈرائیڈ ایپ — کوئی اکاؤنٹ نہیں، کوئی اشتہار نہیں، کوئی ٹریکنگ نہیں

━━━━━━━━━━━━━━
📋 *فتویٰ کاپی کرنے والے 4 چھوٹے آئیکنز کا فائدہ (76 ویب سائٹس پر خودکار):*
اب کسی بھی فتویٰ پیج پر ہاتھ سے ٹیکسٹ سلیکٹ کرنے یا ایڈیٹنگ کی ضرورت نہیں! اسکرین کے کونے میں ایک چھوٹا ڈریگ ایبل پِل (4 آئیکن) آتا ہے جو فتویٰ نمبر اور دارالافتاء کے نام کے ساتھ صاف ستھرا *واٹس ایپ فارمیٹ* میں کاپی کر دیتا ہے:
• *❓ سوال والا آئیکن (Speech Bubble):* صرف *سوال* کاپی کریں
• *📄 لائنوں والا آئیکن (Document):* صرف *جواب* کاپی کریں
• *🟩 سبز ڈبل کاپی آئیکن (Stacked Copy):* *سوال اور جواب دونوں* ایک ساتھ کاپی کریں
• *🔗 لنک آئیکن (Link Toggle):* اصل ویب سائٹ کا لنک ساتھ شامل کریں یا ہٹائیں *(بطورِ ڈیفالٹ لنک بند ہوتا ہے اور آپ کی پسند محفوظ رہتی ہے)*

فائدہ: گروپس، شاگردوں یا سائلین کو چند سیکنڈ میں صاف، مکمل اور پیشہ ورانہ انداز میں فتویٰ بھیجیں!

━━━━━━━━━━━━━━
📲 *اینڈرائیڈ APK ڈاؤن لوڈ کریں (فل اسکرین، صرف 211 KB — کاپی آئیکنز پہلے سے شامل!):*
https://github.com/yasinULLAH/yasin-search/releases/latest

🌐 *یا براؤزر میں ابھی استعمال کریں / ویب ایپ (PWA) انسٹال کریں:*
https://yasinullah.github.io/yasin-search/

🖥️ *ڈیسک ٹاپ / براؤزر کے لیے الگ UserScript (Tampermonkey):*
https://yasinullah.github.io/yasin-search/userscripts/yasin-fatwa-whatsapp-copy.user.js

💡 *انسٹالیشن نوٹ:* اگر فون پر "Installing..." پر رک جائے تو انسٹال کے دوران عارضی طور پر *Google Play Protect* بند کر کے انسٹال کریں اور بعد میں واپس آن کر دیں۔

جزاکم اللہ خیراً — صدقہ جاریہ سمجھ کر علماء، طلبہ اور دینی گروپس کے ساتھ ضرور شیئر کریں۔ 🤲
```

---

### 2. English — WhatsApp & Facebook (General Public, Ulama & Students)

```text
Assalamu Alaikum wa Rahmatullahi wa Barakatuh 🌙

Searching for an authentic fatwa usually means opening dozens of websites one by one — while normal Google searches mix in unreliable or non-Sunni sources. And copying a fatwa on mobile to share on WhatsApp often grabs menus, ads, and broken formatting along with it.

Built to solve both problems for *Ulama, Tulaba (students of knowledge), and the general public*:

📜 *Yasin Islamic Search*
_Multi-Site Sunni Fatawa Search & AI Summary Engine_

━━━━━━━━━━━━━━
🎯 *Why it matters & what you gain:*
• *Saves huge research time:* Search *70+ verified Sunni fatwa & Q&A sites* at once (887,874+ indexed records across 41 datasets)
• *Trusted, scoped results:* Filter by *Sect & Madhab* — Deobandi, Barelvi (Ahle Sunnat), Salafi / Ahl-e-Hadees, Hanafi, Shafi'i, Maliki, Hanbali, or specific Darul Iftas
• *Faster scholarly research:* One-tap *sect-locked AI prompts* for Google AI Mode (Gemini), Perplexity & ChatGPT with exact source links
• *Easy on every device:* Urdu, Arabic & English with auto RTL/LTR, voice search & quick Fiqh keypad
• *Lightweight & private:* Tiny *~211 KB fullscreen Android APK* (plus offline-capable PWA) — *free, zero ads, zero login, zero tracking*

━━━━━━━━━━━━━━
📋 *Why the 4 Built-in Copy Icons Are a Game-Changer (76 Fatwa Sites):*
No more manually selecting text or cleaning up messy copies on your phone! On supported fatwa pages, a tiny draggable pill with 4 icons extracts the exact content with clean WhatsApp formatting, Fatwa No., and source name:
• *❓ Question Bubble Icon:* Copy *only the Question*
• *📄 Document Lines Icon:* Copy *only the Answer*
• *🟩 Green Stacked Copy Icon:* Copy *Question & Answer together*
• *🔗 Link Toggle Icon:* Turn the original URL *ON or OFF* *(default is OFF, and your choice is saved automatically)*

Result: Forward clean, verified fatwas to family, students, or WhatsApp groups in seconds!

━━━━━━━━━━━━━━
📲 *Download Android APK (Fullscreen, ~211 KB, Copy Icons Built In!):*
https://github.com/yasinULLAH/yasin-search/releases/latest

🌐 *Or Open / Install Web App (PWA):*
https://yasinullah.github.io/yasin-search/

🖥️ *Standalone UserScript (Desktop / Browser Tampermonkey):*
https://yasinullah.github.io/yasin-search/userscripts/yasin-fatwa-whatsapp-copy.user.js

💡 *Android install tip:* If installation stalls on "Installing...", temporarily turn off *Google Play Protect* during install, then turn it back on.

Please share with scholars, students, and anyone seeking authentic Islamic guidance. JazakAllahu Khairan! 🤲
```

---

### 3. Short Facebook Post (Bilingual — Urdu + English)

```text
🌙 Yasin Islamic Search — Free Sunni Fatawa Search & AI Research App

Tired of opening 20 sites for one fatwa or manually copying messy text to WhatsApp? Search 70+ authentic Sunni Darul Iftas in one click (scoped by sect & madhab), generate sect-locked AI prompts (Gemini, Perplexity, ChatGPT), and copy clean WhatsApp-ready fatwas using 4 tiny icons on 76 sites:
• ❓ Question only  • 📄 Answer only  • 🟩 Both Q&A  • 🔗 Link ON/OFF (OFF by default)

ایک ہی مسئلے کے لیے درجنوں ویب سائٹس کھولنے کی ضرورت ختم! 70+ مستند سنی دارالافتاء میں ایک ساتھ تلاش (دیوبندی، بریلوی، سلفی، حنفی، شافعی، مالکی، حنبلی فلٹرز)، AI خلاصہ، اور 76 فتاویٰ سائٹس پر 4 چھوٹے آئیکنز سے ایک کلک میں صاف واٹس ایپ کاپی (سوال، جواب، دونوں، یا لنک آن/آف)!
مکمل طور پر مفت، بغیر اشتہارات، اور صرف ~211 KB فل اسکرین اینڈرائیڈ ایپ!

📲 Download Android APK (Fullscreen, Built-in Copy Icons):
https://github.com/yasinULLAH/yasin-search/releases/latest

✅ Open / Install Web App (PWA):
https://yasinullah.github.io/yasin-search/

🖥️ Standalone UserScript (Tampermonkey, 76 fatwa sites):
https://yasinullah.github.io/yasin-search/userscripts/yasin-fatwa-whatsapp-copy.user.js

Built for Ulama, Tulaba & the general public. Share as Sadaqah Jariyah! 🤲
#IslamicSearch #Fatawa #DarulIfta #Ulama #Tulaba #SunniSources #Fiqh #IslamicApp #AndroidAPK
```
