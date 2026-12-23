# Yasin Islamic Search — Comprehensive Feature Report

| 📋 Module & Features | ✨ Key Capabilities | 🔐 Access & Privacy |
|---------------------|-------------------|-------------------|
| **🏠 App Shell & Navigation**<br>✅ Single-file HTML app (no build, no server)<br>✅ Mobile-first responsive layout<br>✅ Desktop side rail (≥1024px)<br>✅ Mobile bottom tab bar (5 tabs)<br>✅ Non-sticky top header<br>✅ Toast notifications & modals | 📱 Seamless mobile & desktop experience<br>⚡ Instant load (no backend)<br>🎨 Theme-color meta for PWA feel<br>♿ Keyboard & tap friendly | 🔐 All data stays in browser (localStorage)<br>🚫 No account or login required<br>📝 No server-side data collection |
| **🔍 Search Composer**<br>✅ Mas'alah input (Urdu/Arabic/English)<br>✅ Auto RTL/LTR direction detection<br>✅ Clear (X) button<br>✅ Voice input (speech recognition)<br>✅ Voice language cycle (UR/AR/EN)<br>✅ Virtual Urdu/Arabic keypad<br>✅ Quick topic chips<br>✅ Query error validation | 🎙️ Hands-free voice search<br>⌨️ Quick Fiqh terms keypad<br>🎯 One-tap common Mas'alah chips<br>📐 Auto text direction<br>⚡ Instant feedback on empty query | 🔐 Input sanitization<br>✅ Client-side validation<br>📝 Local search history logging |
| **🔎 Multi-Site Google Search**<br>✅ Search up to 70 verified Sunni sources<br>✅ `site:` filters joined with `\|` (OR)<br>✅ Single-site or multi-site query build<br>✅ Exact phrase toggle<br>✅ Exclude words<br>✅ PDF-only filter<br>✅ Time range filter<br>✅ Result language filter<br>✅ Engine choice (Google/DDG/Bing/Yandex)<br>✅ Normal (unrestricted) Google search | 🔍 One query covers many Darul Iftas<br>📄 PDF fatwas & books only<br>⏱️ Time-windowed results<br>🌐 Multi-engine support<br>⚡ Operator budget badge (safe limit) | 🔐 Query built client-side only<br>✅ No query sent to app server<br>📋 History entry per search |
| **🤖 AI Summary & Research Launcher**<br>✅ Sect-locked research prompt builder<br>✅ 4 AI summary styles (Khulasa / Dalail / Comparative / Bilingual)<br>✅ 5 AI response languages (Auto/UR/EN/AR/Both)<br>✅ Google AI Mode launch (2 options)<br>✅ Perplexity AI launch<br>✅ ChatGPT Search launch<br>✅ Copy Full Prompt<br>✅ View Prompt preview<br>✅ Gemini consent-screen guidance | 🤖 AI answers only from selected sources<br>🔗 Exact source URLs & Fatwa numbers<br>📋 Full prompt copy/paste mode<br>🛡️ Consent-screen workaround documented | 🔐 Prompt built locally<br>✅ No API keys stored<br>📝 AI launch recorded in history |
| **🧠 Smart Query Batching**<br>✅ 32-word Google limit guard<br>✅ Batch size slider (10–28)<br>✅ Auto batch card when over limit<br>✅ Per-batch launch buttons<br>✅ Batch size indicator | ⚡ Reliable coverage of all sites<br>🧮 Configurable batch size<br>📊 Live operator budget badge | 🔐 Client-side only<br>✅ No server batching |
| **🕌 Sect / Madhab / Darul Ifta Scoping**<br>✅ Sect pills (Custom, All Sunni 70, Deobandi, Barelvi, Salafi, Multi-Madhab, Traditional Sunni, Quran & Hadith)<br>✅ Madhab pills (All, Hanafi, Shafi'i, Maliki, Hanbali, Athari/Non-madhab)<br>✅ Curated quick packs (Classic 17, Mega Hubs, Top Urdu Deobandi, Top English Hanafi, Salafi pack, Barelvi pack, Arabic classics, Quran & Hadith)<br>✅ Active selected sites strip<br>✅ Pick specific Darul Iftas<br>✅ Show/hide chips | 🎯 One-tap scope by sect/madhab<br>📦 Curated packs for common needs<br>➕ Add individual Darul Iftas<br>📊 Live count of selected sites | 🔐 Scope applied client-side<br>✅ Selection persisted locally |
| **📚 Sources Directory**<br>✅ 70 verified sources (17 classic + 53 grounded)<br>✅ Filter by domain/institution text<br>✅ Filter by sect/school<br>✅ Filter by language<br>✅ Bulk select/deselect filtered<br>✅ Reset to Classic 17<br>✅ Clear all<br>✅ Add custom site modal<br>✅ Save preset modal<br>✅ Source cards with name/domain/sect/madhab/langs/records | 🗂️ Full source catalog browsing<br>➕ Custom Islamic websites<br>💾 Save current selection as preset<br>🔍 Fast filtering & search | 🔐 Custom sites stored locally<br>✅ Domain sanitization & validation<br>📝 Upload/add logging (client) |
| **🏛️ Hubs & Guide**<br>✅ IslamQA.org sub-hub (47 Darul Iftas)<br>✅ Darulifta.info sub-hub (14 institutions)<br>✅ Name-confusion disambiguation (8 notes)<br>✅ Corpus statistics tab<br>✅ Search/filter IslamQA by name/scholar/country<br>✅ Filter by madhab<br>✅ Add individual Darul Ifta to selection | 🌐 47 IslamQA sub-institutions<br>🏥 14 Darulifta.info institutions<br>🧭 Disambiguation for similar names<br>📊 Corpus totals & breakdowns | 🔐 Hub data bundled (read-only)<br>✅ Selection changes persisted locally |
| **💾 History, Bookmarks & Presets**<br>✅ Save (bookmark) queries<br>✅ Saved queries list with count<br>✅ Custom source presets list with count<br>✅ Recent searches (up to 50)<br>✅ Clear history<br>✅ Export JSON backup<br>✅ Import JSON restore | 📑 Reuse saved queries<br>🗂️ Manage custom presets<br>📦 Full data backup/restore<br>🔄 Dedup of identical searches | 🔐 All data in localStorage<br>✅ JSON import validation<br>📝 Backup operation logging (client) |
| **🎨 Themes & Personalization**<br>✅ 4 themes (Emerald, Parchment, Ink, Slate)<br>✅ Theme cycle button (desktop)<br>✅ Theme cards grid (settings)<br>✅ 4 Arabic/Urdu fonts (Noto Naskh, Amiri, IBM Plex, System)<br>✅ Launch mode (New Tab / Popup 880×760)<br>✅ Batch size slider (10–28)<br>✅ Voice language cycle | 🎨 High-contrast legible themes<br>🌙 True dark slate mode<br>🔤 Classical & modern Arabic fonts<br>⚙️ Adjustable search behavior | 🔐 Preferences persisted locally<br>✅ Theme-color meta updated |
| **📊 Corpus & Data Bundle**<br>✅ 887,874+ indexed records<br>✅ 41 datasets (6.02 GB)<br>✅ 58 unique domains<br>✅ 47 IslamQA subs / 14 Darulifta subs<br>✅ Languages: UR/EN/AR/FR/ID/TR/HI<br>✅ Formats: text Q&A, PDF, image answer, full book<br>✅ Sect & madhab breakdowns<br>✅ `fatwa_websites_directory.json` metadata | 📈 Grounded Sunni corpus stats<br>🌍 Multi-language coverage<br>📚 Multi-format records<br>🗂️ Schema v1.0.0 metadata | 🔐 Scope policy: Sunni only<br>🚫 Non-Sunni sources excluded<br>📝 Corpus metadata read-only |
| **📱 Responsive UI/UX**<br>✅ Mobile-first design (Tailwind)<br>✅ Bottom tab bar on mobile<br>✅ Side rail on desktop<br>✅ Modal forms (bottom sheet on mobile)<br>✅ Toast notifications<br>✅ Live query preview<br>✅ Operator budget badge | 📱 Seamless mobile experience<br>⚡ Fast page load<br>♿ Accessible navigation<br>🎨 Professional Islamic theme (green/gold) | 🔐 Secure form handling<br>✅ Input validation client & server (client only) |
| **🌐 Multi-Language Input**<br>✅ Urdu (اردو) input<br>✅ Arabic (العربية) input<br>✅ English input<br>✅ RTL auto-detection<br>✅ Quick Urdu/Arabic Fiqh terms | 🌍 Inclusive input support<br>📐 Proper RTL rendering<br>🔄 Instant direction switching | 🔐 Input sanitization<br>✅ Validation on client |
| **🖨️ Print & Export**<br>✅ Export JSON backup<br>✅ Import JSON restore<br>✅ Copy query / copy link<br>✅ Copy full AI prompt | 📤 One-click backup export<br>🔄 Easy restore workflow<br>📋 Clipboard with fallback | 🔐 Local export only<br>✅ File validation on import |
| **🔍 Search & Discovery**<br>✅ Live query preview<br>✅ Operator budget badge<br>✅ Copy query / copy link<br>✅ Source filter (domain/institution)<br>✅ Sect & language filters | 🔍 Instant search results<br>🎯 Precise filtering<br>📱 Mobile-optimized search UI | 🔐 Search scope limited by selection<br>✅ Input sanitization for search |
| **⚙️ Settings & Reset**<br>✅ General settings (theme, font, launch mode, batch size)<br>✅ Reset to factory defaults<br>✅ Confirmation modal for reset | 🎨 Visual theme customization<br>🔄 Easy reset workflow<br>✅ Configuration validation | 🔐 Admin-like (user) control<br>✅ Reset confirmation required |
| **🔄 Reliability**<br>✅ localStorage persistence<br>✅ Safe ignore in restricted storage<br>✅ Default state fallback<br>✅ Batch size clamping (10–28)<br>✅ Domain sanitization | 🚀 Fast page load<br>📱 Smooth mobile performance<br>🛡️ Robust error handling | 🔐 Secure caching (localStorage)<br>✅ Data consistency validation |

---

### 🏆 System Highlights

| 🌟 Category | 🎯 Key Achievements |
|------------|-------------------|
| **🔐 Privacy** | No server, no account, no login; all data stays in the browser (localStorage); only external search/AI URLs are opened in new tabs |
| **📱 Accessibility** | Fully responsive, mobile-first, RTL Urdu/Arabic support, voice input, keyboard navigation, high-contrast themes |
| **🤖 Innovation** | Sect-locked AI research prompt engine, smart Google query batching, virtual Urdu/Arabic keypad, voice input |
| **🎨 User Experience** | Professional Islamic-themed UI (green/gold), instant feedback (toasts), modals, live query preview |
| **📊 Data Intelligence** | Grounded corpus of 887,874+ records across 41 datasets, 58 domains, 7 languages, 4 formats |
| **🔄 Reliability** | localStorage persistence, JSON backup/restore, factory reset, domain sanitization, error fallbacks |

---

### 👨‍💻 Created By

<div align="center">

**Yasin Ullah** – Bannu Software Solutions  
📱 WhatsApp: 0336-1593533

*Building innovative Islamic technology solutions for Pakistan and beyond*

</div>