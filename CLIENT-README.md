# Yasin Islamic Search — کلائنٹ گائیڈ (سادہ اردو)

> یہ دستاویز صرف استعمال کرنے والے (کلائنٹ) کے لیے ہے۔ اس میں کوئی ٹیکنیکل چیز نہیں ہے۔ سادہ اردو میں ہر چیز مرحلہ وار بتائی گئی ہے۔

---

## فہرست (Table of Contents)

1. [یہ ایپ کیا ہے؟](#1-یہ-ایپ-کیا-ہے)
2. [یہ ایپ کس لیے ہے؟ (مقصد)](#2-یہ-ایپ-کس-لیے-ہے-مقصد)
3. [کلائنٹ کو کیا فائدہ ہے؟](#3-کلائنٹ-کو-کیا-فائدہ-ہے)
4. [کون استعمال کر سکتا ہے؟](#4-کون-استعمال-کر-سکتا-ہے)
5. [ایپ کیسے کھولیں؟](#5-ایپ-کیسے-کھولیں)
6. [مین اسکرین کی تفصیل](#6-مین-اسکرین-کی-تفصیل)
7. [مرحلہ وار: پہلا سرچ](#7-مرحلہ-وار-پہلا-سرچ)
8. [ٹیب 1: سرچ اور AI خلاصہ](#8-ٹیب-1-سرچ-اور-ai-خلاصہ)
9. [ٹیب 2: ذرائع (Sources)](#9-ٹیب-2-ذرائع-sources)
10. [ٹیب 3: ہبز اور گائیڈ (Hubs)](#10-ٹیب-3-ہبز-اور-گائیڈ-hubs)
11. [ٹیب 4: ہسٹری اور محفوظ (Saved)](#11-ٹیب-4-ہسٹری-اور-محفوظ-saved)
12. [ٹیب 5: ترتیبات اور تھیمز (Settings)](#12-ٹیب-5-ترتیبات-اور-تھیمز-settings)
13. [AI خلاصہ کیسے استعمال کریں؟](#13-ai-خلاصہ-کیسے-استعمال-کریں)
14. [بیک اپ اور ریسٹور](#14-بیک-اپ-اور-ریسٹور)
15. [فہرست سوالات (FAQ)](#15-فہرست-سوالات-faq)
16. [سادہ الفاظ کی ڈکشنری (Glossary)](#16-سادہ-الفاظ-کی-ڈکشنری-glossary)
17. [نئے صارف کے لیے آغاز (Onboarding)](#17-نئے-صارف-کے-لیے-آغاز-onboarding)
18. [روزانہ چیک لسٹ (Daily Checklist)](#18-روزانہ-چیک-لسٹ-daily-checklist)
19. [عام غلطیاں](#19-عام-غلطیاں)
20. [مسائل اور ان کا حل (Troubleshooting)](#20-مسائل-اور-ان-کا-حل-troubleshooting)
21. [عملی مثالیں (Examples)](#21-عملی-مثالیں-examples)
22. [ٹپس اور انتباہات](#22-ٹپس-اور-انتباہات)
23. [خلاصہ: کلیدی فائدے](#23-خلاصہ-کلیدی-فائدے)

---

## 1. یہ ایپ کیا ہے؟

یہ ایپ ایک **سرچ انجن** ہے جو سنی فتاویٰ کی تلاش کے لیے بنایا گیا ہے۔

سادہ الفاظ میں:
- آپ ایک مسئلہ لکھتے ہیں (مثلاً "مسبوق کی نماز")۔
- ایپ گوگل پر صرف تصدیق شدہ سنی دارالافتاء ویب سائٹس سے نتائج لاتی ہے۔
- آپ کو ایک ہی جگہ پر متعدد ذرائع کے فتاویٰ ملتے ہیں۔

یہ ایپ **براؤزر (PWA)** اور **مکمل اینڈرائیڈ APK** دونوں صورتوں میں دستیاب ہے۔ کوئی اکاؤنٹ یا سرور نہیں۔ سب کچھ آپ کے فون یا براؤزر میں محفوظ رہتا ہے۔

- **اینڈرائیڈ APK (تازہ ترین ورژن، فل اسکرین، صرف 211 KB):** https://github.com/yasinULLAH/yasin-search/releases/latest
- **لائیو ویب ایپ (PWA):** https://yasinullah.github.io/yasin-search/
- **WhatsApp کاپی فیچر (UserScript v3.2.0):** APK میں پہلے سے شامل ہے — الگ براؤزر کے لیے: https://yasinullah.github.io/yasin-search/userscripts/yasin-fatwa-whatsapp-copy.user.js

---

## 2. یہ ایپ کس لیے ہے؟ (مقصد)

مقصد: **فتاویٰ کی تلاش آسان اور قابلِ اعتماد بنانا**۔

- صارف کو بہت سی ویب سائٹس الگ الگ کھولنے کی ضرورت نہیں۔
- صرف سنی (دیوبندی، بریلوی، سلفی وغیرہ) ذرائع سے نتائج آتے ہیں۔
- غیر سنی ذرائع خود بخود خارج ہیں۔
- AI (مصنوعی ذہانت) کے ذریعے خلاصہ بھی لیا جا سکتا ہے۔

---

## 3. کلائنٹ کو کیا فائدہ ہے؟

- **وقت کی بچت**: ایک کلک میں 70+ ذرائع پر سرچ۔
- **قابلِ اعتماد ذرائع**: صرف تصدیق شدہ سنی دارالافتاء۔
- **AI خلاصہ**: لمبے فتاویٰ کا مختصر خلاصہ اور exact لنکس۔
- **ذاتی ترتیب**: فرقہ، مذہب، رنگ (تھیم)، فونٹ، بیچ سائز اپنی مرضی۔
- **محفوظ ریکارڈ**: ہسٹری، بک مارکس، کسٹم پریسیٹس لوکل محفوظ۔
- **بیک اپ**: JSON ایکسپورٹ/امپورٹ — ڈیٹا کبھی ضائع نہیں ہوتا۔
- **موبائل فرینڈلی**: فون پر بھی آرام سے چلتی ہے۔
- **آف لائن نہیں**: انٹرنیٹ چاہیے (گوگل/AI کے لیے)۔

---

## 4. کون استعمال کر سکتا ہے؟

- مفتی صاحبان
- دینی طلباء
- عام مسلمان جو فتاویٰ تلاش کرنا چاہتے ہیں
- ادارے/مدرسے جہاں فتاویٰ ریسرچ ہوتی ہے

کوئی اکاؤنٹ یا لاگ ان نہیں۔ بس فائل کھولیں اور استعمال کریں۔

---

## 5. ایپ کیسے کھولیں / انسٹال کریں؟

### طریقہ 1: اینڈرائیڈ APK (موبائل کے لیے بہترین)
1. [تازہ ترین ریلیز](https://github.com/yasinULLAH/yasin-search/releases/latest) سے `Yasin-Islamic-Search-v*.apk` ڈاؤن لوڈ کریں۔
2. فائل کھول کر **Install** دبائیں *(اگر `"Installing..."` پر رک جائے تو انسٹال کے دوران عارضی طور پر **Google Play Protect** بند کر دیں اور انسٹال کے بعد واپس آن کر دیں)*۔
3. یہ **فل اسکرین** ایپ ہے (اوپر اور نیچے کی بار چھپی رہتی ہے؛ دیکھنے کے لیے اوپر یا نیچے کنارے سے اندر کی طرف سوائپ کریں)۔
4. **76 فتاویٰ ویب سائٹس** پر چھوٹا 4 آئیکن والا کاپی بٹن خود بخود آتا ہے: سوال، جواب، دونوں، یا ربط آن/آف *(بطورِ ڈیفالٹ بغیر ربط)*۔
5. آئندہ نئی APK اپ ڈیٹ پرانی ایپ پر **براہِ راست اپ ڈیٹ** ہو جائے گی (ان انسٹال کرنے کی ضرورت نہیں)۔

### طریقہ 2: ویب ایپ / PWA
1. اپنے براؤزر (Chrome/Edge) میں [yasinullah.github.io/yasin-search](https://yasinullah.github.io/yasin-search/) کھولیں۔
2. اوپر **Install App** بٹن دبائیں۔

### طریقہ 3: لوکل فائل
1. `index.html` فائل پر ڈبل کلک کریں، یا Chrome/Edge میں ڈریگ کر کے کھولیں۔

**تجویز**: ویب ورژن کے لیے Chrome یا Edge استعمال کریں (بہترین voice اور copy سپورٹ)۔

---

## 6. مین اسکرین کی تفصیل

اسکرین کے حصے:

- **اوپر (ہیڈر)**: ایپ کا نام "Yasin Islamic Search" اور دو بٹن — "N sites" (ذرائع کی تعداد) اور تھیم (رنگ) بٹن۔
- **بائیں/اوپر نیویگیشن** (ڈیسک ٹاپ): 5 ٹیبز — Search، Sources، Hubs، Saved، Settings۔
- **نیچے نیویگیشن** (موبائل): 5 آئیکنز — Search، Sources، Hubs، Saved، Settings۔
- **مین علاقہ**: منتخب ٹیب کا مواد۔

**5 ٹیبز کا مطلب:**

| ٹیب | کیا کرتا ہے |
|---|---|
| Search | مسئلہ لکھیں اور سرچ/AI خلاصہ لیں |
| Sources | 70 ذرائع دیکھیں/چنیں/کسٹمائز کریں |
| Hubs | IslamQA (47)، Darulifta (14)، کنفیوژن گائیڈ، کورپس اسٹیٹس |
| Saved | بک مارکس، پریسیٹس، ہسٹری، بیک اپ |
| Settings | رنگ (تھیم)، فونٹ، بیچ سائز، ریسیٹ |

---

## 7. مرحلہ وار: پہلا سرچ

1. **Search** ٹیب کھولیں (ڈیفالٹ کھلا ہوتا ہے)۔
2. اوپر کے باکس میں مسئلہ لکھیں، مثلاً: `مسبوق` یا `Zakat on gold`۔
3. (اختیاری) نیچے **Quick** چپس سے عام مسائل چنیں۔
4. **"Search 17 Sites on Google"** بٹن دبائیں۔
5. گوگل ایک نئے ٹیب میں کھلے گا — نتائج صرف منتخب ذرائع سے۔
6. نتائج پڑھیں اور مطلوبہ لنک کھولیں۔

**بٹن کے معنی:**

- **Search N Sites on Google** = گوگل پر سرچ (site filters کے ساتھ)۔
- **Google AI Summary + Sources** = AI خلاصہ + ذرائع کے لنکس۔
- **Normal Google Search** = عام گوگل (کوئی filter نہیں)۔

---

## 8. ٹیب 1: سرچ اور AI خلاصہ

### 8.1 سرچ کمپوزر (Search Composer)

- **باکس**: مسئلہ لکھنے کی جگہ۔ اردو/عربی لکھیں تو خود بخود دائیں سے بائیں (RTL) ہو جاتا ہے؛ انگریزی لکھیں تو بائیں سے دائیں (LTR)۔
- **RTL/LTR بیج**: باکس کے اوپر چھوٹا بیج جو بتاتا ہے کہ ڈائریکشن کیا ہے۔
- **کیپیڈ بٹن**: اردو/عربی فقہی اصطلاحات کا کیپیڈ کھولتا/بند کرتا ہے (نماز، روزہ، زکوۃ، حج، نکاح، طلاق وغیرہ)۔
- **Voice Language بٹن (UR/AR/EN)**: ٹیپ کر کے وائس کی زبان بدلو۔
- **Mic بٹن**: بول کر سرچ کریں۔
- **Clear (X) بٹن**: باکس صاف کریں (صرف تب ظاہر ہوتا ہے جب لکھا ہو)۔
- **Error میسج**: اگر خالی سرچ کریں تو سرخ پیغام آتا ہے۔

### 8.2 کوئیک ٹاپک چپس (Quick Topics)

عام مسائل کے بٹن: مسبوق، سجدہ سہو، زکوۃ کا نصاب، قصر نماز، Zakat on gold، Qasr prayer، الجمع بين الصلاتين۔ ٹیپ کریں تو باکس میں لکھ جاتا ہے۔

### 8.3 سیکنڈری بٹنز

- **Save**: موجودہ کوئری بک مارک میں محفوظ کریں۔
- **Filters**: ایڈوانس فلٹرز کھولیں/بند کریں۔
- **Direct Site Links**: منتخب سائٹس کے ڈائریکٹ لنکس دکھائیں۔

### 8.4 ایڈوانس فلٹرز (Advanced Filters)

- **Exact phrase**: پورا جملہ exact match (quotes)۔
- **Exclude words**: جو الفاظ نتائج سے نکالنے ہوں (مثلاً forum video)۔
- **File Format**: All Web Pages & PDFs یا صرف PDF فتاویٰ/کتب۔
- **Time Range**: Any Time / Past 24 Hours / Week / Month / Year۔
- **Result Language**: Any / Urdu / English / Arabic۔
- **Search Engine**: Google (تجویز کردہ) / DuckDuckGo / Bing / Yandex۔
- **Reset Filters**: سب فلٹرز صاف۔
- **Launch**: New Tab یا Popup (نیچے دکھاتا ہے)۔

### 8.5 فرقہ/مذہب سلیکٹر (Sect & Madhab)

- **1. Sect / Maslak**: Custom/Preset، All Sunni (70)، Deobandi، Barelvi/Ahle Sunnat، Salafi/Ahl-e-Hadees، Multi-Madhab، Traditional Sunni، Quran & Hadith۔
- **2. Fiqh Madhab**: All Madhabs، Hanafi، Shafi'i، Maliki، Hanbali، Athari/Non-madhab۔
- **3. Quick Curated Packs**: تیار شدہ پیکس (Classic 17، Mega Hubs، Top Urdu Deobandi وغیرہ)۔
- **Active Scope**: منتخب ذرائع کی تعداد اور "Show/Hide Chips"۔
- **+ Pick Specific Darul Iftas**: مخصوص دارالافتاء چنیں۔

ٹیپ کریں تو ذرائع خود بخود select ہو جاتے ہیں۔

### 8.6 AI Summary & Research Launcher

- **AI Summary Style**: Concise Khulasa / Detailed with Dalail / Comparative Fiqh / Bilingual Urdu+English۔
- **AI Response Language**: Auto / Urdu / English / Arabic / Both Urdu & English۔
- **لانچ بٹنز**:
  - Google AI Mode
  - Perplexity AI
  - ChatGPT Search
  - Normal Google Search
  - Copy Full Prompt
  - View Prompt (پرامپٹ دیکھیں)
- **Prompt Preview Box**: پرامپٹ کا متن۔

#### 8.6.1 جواب کا معیار (Link + Format Contract)

ہر لانچ میں دو سخت ہدایات شامل ہوتی ہیں:

- **Link Contract**: ہر حوالہ لازماً clickable Markdown لنک کی صورت میں ہوگا —
  `[ادارہ — فتویٰ کا عنوان (Fatwa No. 12345)](https://direct-fatwa-page-url)`۔
  صرف نام یا صرف فتویٰ نمبر لکھنا منع ہے؛ جس حوالے کا working direct link نہ ہو وہ جواب سے حذف ہو جائے گا۔
  تصدیق نہ ہو سکنے والے حوالے آخر میں ایک بار `⚠ unverified / غیر مُتحقَّق` کے طور پر الگ لکھے جائیں گے۔
- **Answer Structure**: طے شدہ ترتیب — خلاصہ (verdict پہلے، bold) → تفصیلِ حکم → شرائط و استثنائیں → دلائل (اگر style میں ہوں) → مصادر و روابط → نوٹ۔
- **Language**:
  - **Auto** پر اردو سوال → اردو headings، عربی سوال → عربی headings، انگریزی سوال → انگریزی headings۔
  - **Both Urdu & English** پر دونوں زبانیں۔

Google AI Mode دبانے پر ایک موڈل کھلتا ہے جس میں دو آپشنز ہیں:
- **Option 1**: Google AI Mode میں پرامپٹ URL کے ساتھ کھولیں (Google کا consent screen آ سکتا ہے — نیچے اسکرول کریں اور "Yes, continue" ٹیپ کریں)۔
- **Option 2**: پرامپٹ خودکار copy ہو جاتا ہے اور Gemini full-screen کھلتا ہے — Ctrl+V سے paste کریں اور Enter دبائیں (کوئی consent warning نہیں)۔

### 8.7 Smart Batching Card

جب منتخب ذرائع بیچ سائز سے زیادہ ہوں تو یہ کارڈ ظاہر ہوتا ہے۔ گوگل ~32 الفاظ سے زیادہ کوئری ٹرنکیٹ کرتا ہے، اس لیے بیچز بنائے جاتے ہیں۔ بٹنز سے ایک ایک بیچ سرچ کریں۔

### 8.8 Live Query Preview

- باکس میں exact کوئری string دکھاتا ہے۔
- **Operator Budget Badge**: مثلاً "17 / 20 safe" — بتاتا ہے کہ کوئری safe ہے۔
- **Copy Query**: کوئری کاپی۔
- **Copy Link**: لنک کاپی۔

---

## 9. ٹیب 2: ذرائع (Sources)

- **ہیڈر**: "Add Site" (نیا سائٹ شامل) اور "Save Preset" (موجودہ سلیکشن محفوظ)۔
- **فلٹرز**: domain/institution text، sect/school، language۔
- **بلک بار**: Select Filtered، Deselect Filtered، Classic 17، Clear All؛ خلاصہ لیبل (showing N sites, M selected)۔
- **سائٹ کارڈز گرڈ**: ہر کارڈ پر name، domain، sect، madhab، languages، record count؛ ٹوگل سے include/exclude۔

**Add Custom Site موڈل**: domain/sub-path/URL، institution name، school/sect، primary language۔

**Save Preset موڈل**: موجودہ سلیکشن کا نام۔

---

## 10. ٹیب 3: ہبز اور گائیڈ (Hubs)

سب ٹیبز:

1. **IslamQA.org (47)**: 47 دارالافتاء تلاش کریں (نام، scholar، ملک)؛ madhab filter (Hanafi/Shafi'i/Maliki/Hanbali)؛ ہر کارڈ پر institution، location، sect، madhab، record count؛ "Add" سے سلیکشن میں شامل۔
2. **Darulifta.info (14)**: 14 institutions।
3. **Name-Confusion Guide (8)**: مشابہ ناموں والے اداروں کی وضاحت۔
4. **Corpus Stats**: کل ذرائع، ریکارڈز، سائز؛ فرقہ، زبان، فارمیٹ کے breakdowns۔

---

## 11. ٹیب 4: ہسٹری اور محفوظ (Saved)

- **Saved Queries**: بک مارک شدہ کوئریز (count)؛ دوبارہ استعمال یا ڈیلیٹ۔
- **Custom Source Presets**: یوزر کے محفوظ پریسیٹس (count)۔
- **Recent Searches**: 50 تک entries (query، site count، engine، time)؛ Clear History۔
- **Backup**: Export JSON / Import JSON۔

---

## 12. ٹیب 5: ترتیبات اور تھیمز (Settings)

- **Visual Themes**: Emerald Daylight، Parchment Classic، Ink Monochrome، Deep Slate Night۔
- **Typography & Search Behavior**:
  - Urdu/Arabic فونٹ (Noto Naskh، Amiri، IBM Plex، System)۔
  - Desktop launch mode (New Tab / Centered Popup 880×760)۔
  - Max sites per Google query batch (slider 10–28)۔
- **Reset App Data**: Classic 17 بحال، custom sites/history/bookmarks صاف۔

---

## 13. AI خلاصہ کیسے استعمال کریں؟

1. باکس میں مسئلہ لکھیں۔
2. فرقہ/مذہب منتخب کریں (اختیاری)۔
3. "Google AI Summary + Sources" دبائیں۔
4. موڈل میں آپشن چنیں:
   - **Option 1 (Consent Screen)**: Google AI Mode کھلے گا؛ اگر consent screen آئے تو نیچے اسکرول کریں اور "Yes, continue" ٹیپ کریں۔
   - **Option 2 (Copy & Paste)**: پرامپٹ copy ہو جائے گا اور Gemini full-screen کھلے گا؛ Ctrl+V سے paste کریں اور Enter۔
5. AI جواب دے گا — صرف منتخب ذرائع سے، exact لنکس اور فتویٰ نمبرز کے ساتھ۔

**AI Summary styles:**
- Concise Khulasa (مختصر خلاصہ)
- Detailed with Dalail (دلائل سمیت)
- Comparative Fiqh (مقابلہ)
- Bilingual Urdu+English

**AI response language:** Auto / Urdu / English / Arabic / Both۔

---

## 14. بیک اپ اور ریسٹور

- **Export JSON**: Saved ٹیب میں "Export JSON" بٹن — فائل ڈاؤن لوڈ ہو گی (تمام ڈیٹا)۔
- **Import JSON**: "Import JSON" بٹن — فائل چنیں اور ڈیٹا بحال۔
- **Reset**: "Reset to Factory Defaults" — Classic 17 بحال، custom sites/history/bookmarks صاف۔

**تجویز**: براؤزر ڈیٹا صاف کرنے یا device بدلنے سے پہلے Export JSON کریں۔

---

## 15. فہرست سوالات (FAQ)

**س: یہ ایپ کیسے کھولوں؟**  
ج: `index.HTML` پر ڈبل کلک کریں یا براؤزر میں فائل کھولیں۔

**س: کیا انٹرنیٹ ضروری ہے؟**  
ج: ہاں۔ گوگل اور AI کے لیے انٹرنیٹ ضروری ہے۔

**س: کیا اکاؤنٹ بنانا پڑتا ہے؟**  
ج: نہیں۔ کوئی لاگ ان نہیں۔

**س: ڈیٹا کہاں محفوظ ہوتا ہے؟**  
ج: آپ کے براؤزر میں (localStorage)۔ کسی سرور پر نہیں۔

**س: اگر براؤزر ڈیٹا صاف کر دیں تو کیا ہو گا؟**  
ج: ڈیٹا ضائع ہو جائے گا۔ اس لیے پہلے Export JSON کریں۔

**س: گوگل کوئری ٹرنکیٹ ہو جائے تو؟**  
ج: بیچ سائز 18–22 رکھیں؛ بیچنگ کارڈ استعمال کریں۔

**س: Popup بلاک ہو جائے تو؟**  
ج: Fallback موڈل کا ڈائریکٹ لنک بٹن استعمال کریں۔

**س: Google AI Mode میں consent screen کیوں آتا ہے؟**  
ج: Google ہر نئی سرچ URL الگ scan کرتا ہے۔ Option 2 (copy & paste) استعمال کریں تاکہ warning نہ آئے۔

**س: کیا non-Sunni ذرائع شامل ہیں؟**  
ج: نہیں۔ صرف Sunni ذرائع۔

**س: کتنے ذرائع ہیں؟**  
ج: 70 (17 classic + 53 grounded)۔

**س: کتنے ریکارڈز ہیں؟**  
ج: 887,874+ across 41 datasets۔

**س: کیا custom سائٹ شامل کر سکتے ہیں؟**  
ج: ہاں — Sources ٹیب → Add Site۔

**س: کیا پریسیٹ محفوظ کر سکتے ہیں؟**  
ج: ہاں — Save Preset۔

**س: ہسٹری کہاں دیکھیں؟**  
ج: Saved ٹیب → Recent Searches۔

**س: بک مارک کیسے کریں؟**  
ج: Search ٹیب → Save بٹن۔

**س: تھیم کیسے بدلوں؟**  
ج: Settings ٹیب → تھیم چنیں، یا ہیڈر کا palette بٹن۔

**س: فونٹ کیسے بدلوں؟**  
ج: Settings → Typography → فونٹ چنیں۔

**س: Voice input کیسے کام کرتا ہے؟**  
ج: Mic بٹن دبائیں اور بولیں؛ زبان UR/AR/EN cycle بٹن سے بدلو۔

**س: کیپیڈ کیا ہے؟**  
ج: اردو/عربی فقہی اصطلاحات کا کیپیڈ — Keypad بٹن سے کھولیں۔

**س: AI خلاصہ کی زبان کیسے بدلوں؟**  
ج: AI Response Language ڈراپ ڈاؤن۔

**س: AI خلاصہ کا style کیسے بدلوں؟**  
ج: AI Summary Style ڈراپ ڈاؤن۔

**س: Perplexity/ChatGPT کیسے لانچ کریں؟**  
ج: AI Launcher میں بٹن دبائیں۔

**س: Normal Google Search کب استعمال کریں؟**  
ج: جب site filters نہ چاہیے ہوں۔

**س: فرقہ/مذہب scope کیا ہے؟**  
ج: صرف منتخب فرقہ/مذہب کے ذرائع سے نتائج۔

**س: Mega Hubs پیک کیا ہے؟**  
ج: 4 بڑے hubs (280k+ فتاویٰ) — تیز سرچ۔

**س: Corpus Stats کیا دکھاتا ہے؟**  
ج: کل ریکارڈز، زبانیں، فارمیٹس، فرقے۔

**س: Name-Confusion Guide کیا ہے؟**  
ج: مشابہ ناموں والے اداروں کی وضاحت۔

**س: اگر ذرائع کی تعداد 0 ہو تو؟**  
ج: Classic 17 بٹن دبائیں یا reset کریں۔

**س: کیا موبائل پر کام کرتا ہے؟**  
ج: ہاں — bottom tab bar۔

**س: کیا آف لائن کام کرتا ہے؟**  
ج: نہیں — انٹرنیٹ چاہیے۔

**س: کیا یہ مفت ہے؟**  
ج: ہاں۔

**س: کون بناتا ہے؟**  
ج: Yasin Ullah — Bannu Software Solutions (WhatsApp: 0336-1593533)۔

---

## 16. سادہ الفاظ کی ڈکشنری (Glossary)

- **سرچ**: تلاش۔
- **کوئری**: جو سوال/الفاظ آپ لکھتے ہیں۔
- **ذراائع (Sources)**: ویب سائٹس جہاں سے فتاویٰ آتے ہیں۔
- **فرقہ (Sect)**: دیوبندی، بریلوی، سلفی وغیرہ۔
- **مذہب (Madhab)**: حنفی، شافعی، مالکی، حنبلی۔
- **دارالافتاء**: جہاں مفتی صاحبان فتاویٰ دیتے ہیں۔
- **پریسیٹ**: محفوظ شدہ ذرائع کا مجموعہ۔
- **بیک اپ**: ڈیٹا کی کاپی (JSON فائل)۔
- **تھیم**: رنگ/ظاہری شکل۔
- **RTL/LTR**: دائیں سے بائیں / بائیں سے دائیں لکھائی۔
- **بیچ**: کوئری کا ایک حصہ (گوگل حد کی وجہ سے)۔
- **AI خلاصہ**: مصنوعی ذہانت کا مختصر جواب۔
- **پرامپٹ**: AI کو دیا جانے والا ہدایت نامہ۔
- **ہسٹری**: حالیہ سرچز۔
- **بک مارک**: محفوظ کوئری۔
- **ٹوسٹ**: چھوٹا پاپ اپ پیغام۔
- **موڈل**: اسکرین پر آنے والی چھوٹی ونڈو۔

---

## 17. نئے صارف کے لیے آغاز (Onboarding)

**پہلا دن:**
1. ایپ کھولیں۔
2. Search ٹیب میں `مسبوق` لکھیں۔
3. "Search 17 Sites on Google" دبائیں۔
4. گوگل میں نتائج دیکھیں۔
5. Settings میں تھیم/فونٹ اپنی پسند کا چنیں۔

**دوسری دن:**
1. Sources ٹیب کھولیں؛ ذرائع دیکھیں۔
2. ایک فرقہ (مثلاً Deobandi) منتخب کریں — ذرائع خود update ہوں گے۔
3. Save بٹن سے ایک کوئری محفوظ کریں۔
4. Saved ٹیب میں Export JSON سے بیک اپ لیں۔

**تیسری دن:**
1. AI Summary ٹرائی کریں (Google AI Mode / Perplexity)۔
2. Hubs ٹیب میں IslamQA (47) براؤز کریں۔
3. ایک custom site شامل کریں (Add Site)۔

---

## 18. روزانہ چیک لسٹ (Daily Checklist)

- [ ] ایپ کھولیں (Chrome/Edge)۔
- [ ] مسئلہ لکھیں یا Quick chip چنیں۔
- [ ] فرقہ/مذہب scope چیک کریں (درست ذرائع selected ہوں)۔
- [ ] بیچ سائز چیک کریں (18–22 تجویز)۔
- [ ] Search یا AI Summary دبائیں۔
- [ ] نتائج/جواب پڑھیں اور لنکس verify کریں۔
- [ ] مفید کوئری Save کریں۔
- [ ] ہفتہ وار Export JSON بیک اپ لیں۔

---

## 19. عام غلطیاں

1. **خالی سرچ**: بٹن دبائیں تو error آتا ہے — پہلے لکھیں۔
2. **غلط فرقہ selected**: نتائج galat ذرائع سے آتے ہیں — scope چیک کریں۔
3. **بیچ سائز بہت زیادہ**: گوگل ٹرنکیٹ کرتا ہے — 18–22 رکھیں۔
4. **Popup بلاک**: براؤزر popup block کرتا ہے — fallback بٹن استعمال کریں۔
5. **براؤزر ڈیٹا صاف کرنا**: بیک اپ نہ لیا تو ڈیٹا ضائع — پہلے Export۔
6. **Consent screen ignore کرنا**: Google AI Mode میں "Yes, continue" ٹیپ کرنا ضروری ہے (Option 1)؛ یا Option 2 استعمال کریں۔
7. **Voice language غلط**: UR/AR/EN cycle بٹن سے درست کریں۔
8. **RTL/LTR confuse**: اردو لکھیں تو خود RTL ہو جاتا ہے — فکر نہ کریں۔

---

## 20. مسائل اور ان کا حل (Troubleshooting)

| مسئلہ | حل |
|---|---|
| ایپ نہیں کھلتی | Chrome/Edge استعمال کریں؛ فائل پر ڈبل کلک۔ |
| سرچ نہیں ہوتی | انٹرنیٹ چیک کریں؛ باکس میں لکھیں۔ |
| گوگل نتائج نہیں | ذرائع selected ہیں یا نہیں چیک کریں؛ Classic 17 بٹن۔ |
| Popup بلاک | Fallback موڈل کا ڈائریکٹ لنک۔ |
| AI خلاصہ نہیں آتا | انٹرنیٹ چیک؛ consent screen پر "Yes, continue" یا Option 2۔ |
| Voice کام نہیں کرتا | Chrome استعمال کریں؛ permission دیں۔ |
| کاپی نہیں ہوتا | Manual select + Ctrl+C؛ یا Copy Full Prompt بٹن۔ |
| ڈیٹا ضائع | Import JSON سے بحال۔ |
| تھیم/فونٹ save نہیں | localStorage enabled ہونا چاہیے (private mode نہیں)۔ |
| بیچنگ کارڈ نہیں آتا | ذرائع بیچ سائز سے زیادہ select کریں۔ |
| صفحہ ٹوٹا ہوا | براؤزر refresh (F5)۔ |
| APK `"Installing..."` پر رکی رہے | عارضی طور پر Play Protect بند کر کے انسٹال کریں، پھر آن کر دیں۔ |
| APK میں اوپر/نیچے بار دیکھنی ہو | اسکرین کے اوپر یا نیچے کنارے سے اندر کی طرف سوائپ کریں۔ |
| گوگل سرچ میں reCAPTCHA آئے | خود checkbox حل کریں؛ یا Chrome میں کھول کر سرچ کریں (کوکیز آن رہتی ہیں)۔ |

---

## 21. عملی مثالیں (Examples)

**مثال 1: مسبوق کی نماز**
1. باکس میں `مسبوق` لکھیں۔
2. Deobandi + Hanafi scope چنیں۔
3. "Search 17 Sites on Google" دبائیں۔
4. گوگل میں selected ذرائع کے نتائج دیکھیں۔

**مثال 2: Zakat on gold (AI Summary)**
1. باکس میں `Zakat on gold` لکھیں۔
2. "Google AI Summary + Sources" دبائیں۔
3. موڈل میں Option 2 چنیں → Gemini full-screen کھلے گا۔
4. Ctrl+V paste کریں اور Enter۔
5. AI جواب دے گا — exact لنکس کے ساتھ۔

**مثال 3: صرف PDF فتاویٰ**
1. باکس میں مسئلہ لکھیں۔
2. Filters → File Format → "PDF Fatwas & Books Only"۔
3. Search دبائیں۔

**مثال 4: بیک اپ**
1. Saved ٹیب → "Export JSON"۔
2. فائل محفوظ ہو گی۔
3. device بدلنے پر "Import JSON" سے بحال۔

---

## 22. ٹپس اور انتباہات

**ٹپس:**
- Chrome/Edge استعمال کریں۔
- بیچ سائز 18–22 رکھیں۔
- ہفتہ وار Export JSON۔
- Quick chips سے عام مسائل جلدی سرچ کریں۔
- Voice input سے hands-free سرچ۔

**انتباہات:**
- انٹرنیٹ ضروری ہے۔
- براؤزر ڈیٹا صاف کرنے سے پہلے Export۔
- Private/incognito mode میں ڈیٹا save نہیں ہوتا۔
- Google AI Mode میں consent screen پر "Yes, continue" ٹیپ کرنا ضروری ہے (Option 1)۔
- صرف Sunni ذرائع — non-Sunni خود بخود خارج۔

---

## 23. خلاصہ: کلیدی فائدے

- 70+ تصدیق شدہ سنی ذرائع پر ایک کلک سرچ۔
- فرقہ/مذہب کے مطابق filter۔
- AI خلاصہ with exact لنکس اور فتویٰ نمبرز۔
- Voice input، کیپیڈ، quick chips۔
- 4 تھیمز، 4 فونٹس۔
- ہسٹری، بک مارکس، پریسیٹس۔
- JSON بیک اپ/ریسٹور۔
- موبائل + ڈیسک ٹاپ رسپانسو۔
- کوئی اکاؤنٹ/سرور نہیں — 100% براؤزر۔

---

**رابطہ / سپورٹ:**  
Yasin Ullah — Bannu Software Solutions  
📱 WhatsApp: 0336-1593533

*یہ گائیڈ کلائنٹ کے لیے تیار کیا گیا ہے۔ سادہ اردو، بغیر ٹیکنیکل اصطلاحات۔*