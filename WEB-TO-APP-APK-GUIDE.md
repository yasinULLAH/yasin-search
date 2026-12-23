# Build the Yasin Islamic Search APK with WebToApp

Short, easy guide to convert **Yasin Islamic Search** into an Android APK using **[shiaho777/web-to-app](https://github.com/shiaho777/web-to-app)** — including the WhatsApp Copy userscript for all 76 fatwa & ifta sites.

---

## 1. Install WebToApp on Your Android Phone

1. Open [github.com/shiaho777/web-to-app/releases](https://github.com/shiaho777/web-to-app/releases) on your phone.
2. Download the latest `.apk` file and install it (allow **Install from unknown sources** if asked).
3. Requires **Android 7.0+** (API 24 or newer).

---

## 2. Create the App Project

1. Open **WebToApp** → on **My Apps**, tap **Create App**.
2. Choose **Web App** (URL wrapper).
3. Fill in the details:
   - **App Name:** `Yasin Islamic Search`
   - **Website URL:** `https://yasinullah.github.io/yasin-search/`
   - **Package Name:** `com.yasinullah.islamicsearch` (or your own unique ID)
   - **App Icon:** Pick `icon-512.png` from this repo (or `icon-maskable-512.png`)
4. Save the project.

> **Tip:** To bundle it fully offline instead of pointing to GitHub Pages, choose **HTML / Offline App** and import this project folder (or a ZIP containing `index.html`, `fatwa_websites_directory.json`, `manifest.json`, and the icons). Using the live URL is recommended so updates appear automatically without rebuilding the APK.

---

## 3. Recommended WebView & Safe-Area Settings

Inside your project settings in WebToApp:

- **JavaScript:** ON
- **DOM Storage (`localStorage`):** ON (required to save themes, selected sources, presets, and history)
- **Clipboard / Copy permission:** Allow
- **Safe Area / Edge-to-Edge:** Enabled (this app already reads both `env(safe-area-inset-*)` and WebToApp's `--wta-safe-area-inset-*` CSS variables, so notches, status bars, and gesture bars will not hide buttons or the bottom tab bar)
- **External Links / Popups:** Allow opening Google Search, AI Mode, Perplexity, ChatGPT, and fatwa sites (in-app or system browser — keep **in-app WebView** if you want the WhatsApp Copy script to run inside fatwa pages!)
- **Zoom / Pinch:** Optional (leave text scaling at 100%)
- **Splash Screen / Theme Color:** `#047857` (Emerald)

---

## 4. Add the Fatwa WhatsApp Copy Userscript

File included in this repo:
[`userscripts/yasin-fatwa-whatsapp-copy.user.js`](userscripts/yasin-fatwa-whatsapp-copy.user.js)

1. Copy `yasin-fatwa-whatsapp-copy.user.js` to your phone (or download it from your GitHub repo / live URL).
2. In **WebToApp**, open your project → **Extensions / Modules / Userscripts**.
3. Tap **Import / Add UserScript** and select `yasin-fatwa-whatsapp-copy.user.js`.
4. Enable the script and make sure **Clipboard (`GM_setClipboard`)** permission is allowed.

What it adds on **all 76 fatwa & ifta websites** (Deobandi, Barelvi, Salafi, Multi-Madhab, IslamQA.info, IslamQA.org, Darulifta.info, etc.):

- A compact, draggable, **icon-only** pill in the bottom-right corner (safe-area aware):
  - **Question icon** → Copies formatted Question for WhatsApp
  - **Answer icon** → Copies formatted Answer for WhatsApp
  - **Copy Both icon** (green) → Copies Title + Fatwa No + Source + Question + Answer (and optional Link) for WhatsApp
  - **Link toggle icon** → Switch **with link / without link** (**OFF by default**, saved automatically across pages)
- Auto-detects **Urdu, Arabic, and English** labels and formatting.
- Also works directly in **Tampermonkey / Violentmonkey** on desktop and Android browsers (Firefox / Kiwi / Edge).

> **Note:** If a fatwa site opens in an *external* browser (Chrome) instead of inside the WebToApp WebView, the WebToApp userscript won't run there. Keep fatwa links opening inside the app's WebView for the floating copy icons to appear.

---

## 5. Preview, Build & Sign the APK

1. Tap your project card to **Preview** and check:
   - Top header clears the notch / status bar
   - Bottom navigation bar clears the gesture bar / buttons
   - Search, themes, and saving work
   - Opening a fatwa site shows the 3 floating copy icons
2. Go back → tap the menu (**⋮**) on your project → **Build APK**.
3. Wait a few seconds for WebToApp to build and sign the APK directly on your phone (V1/V2/V3 signing supported).
4. **Important:** Save/back up your signing keystore if you create a custom one. Android requires the same key to install future updates over an existing APK.
5. Tap **Install** to test on your phone, or **Share** the `.apk` file with tulaba, ulama, and users!

---

## 6. Quick Checklist Before Sharing to Production

- [ ] Tested on a phone with notch / punch-hole camera (portrait & landscape)
- [ ] Tested on gesture navigation AND 3-button Android navigation
- [ ] Tested Search, AI Mode launcher, Sources, Hubs, Saved, and Settings
- [ ] Tested WhatsApp Copy icons (Q, A, Both) on Urdu, Arabic, and English fatwa pages
- [ ] Confirmed APK installs cleanly and keeps a backup of the signing key
