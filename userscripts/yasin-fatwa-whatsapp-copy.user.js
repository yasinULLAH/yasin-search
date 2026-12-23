// ==UserScript==
// @name         Yasin Fatwa WhatsApp Copy
// @namespace    https://yasinullah.github.io/yasin-search/
// @version      3.2.0
// @description  Compact icon-only WhatsApp formatted copy buttons (Question, Answer, Both + Link toggle) using exact verified parsers for all Sunni fatwa and ifta sites.
// @author       Yasin Ullah
// @match        *://albalagh.net/*
// @match        *://*.albalagh.net/*
// @match        *://alifta.net/*
// @match        *://*.alifta.net/*
// @match        *://alikhlasonline.com/*
// @match        *://*.alikhlasonline.com/*
// @match        *://aljamiatulashrafia.in/*
// @match        *://*.aljamiatulashrafia.in/*
// @match        *://almuftionline.com/*
// @match        *://*.almuftionline.com/*
// @match        *://askimam.org/*
// @match        *://*.askimam.org/*
// @match        *://askmahad.org/*
// @match        *://*.askmahad.org/*
// @match        *://askmufti.co.uk/*
// @match        *://*.askmufti.co.uk/*
// @match        *://askmufti.co.za/*
// @match        *://*.askmufti.co.za/*
// @match        *://askourimam.com/*
// @match        *://*.askourimam.com/*
// @match        *://assimalhakeem.net/*
// @match        *://*.assimalhakeem.net/*
// @match        *://banuri.edu.pk/*
// @match        *://*.banuri.edu.pk/*
// @match        *://binbayyah.net/*
// @match        *://*.binbayyah.net/*
// @match        *://binbaz.org.sa/*
// @match        *://*.binbaz.org.sa/*
// @match        *://binothaimeen.net/*
// @match        *://*.binothaimeen.net/*
// @match        *://councilofulama.co.za/*
// @match        *://*.councilofulama.co.za/*
// @match        *://dar-alifta.org/*
// @match        *://*.dar-alifta.org/*
// @match        *://darulfiqh.com/*
// @match        *://*.darulfiqh.com/*
// @match        *://darulifta-deoband.com/*
// @match        *://*.darulifta-deoband.com/*
// @match        *://darulifta.info/*
// @match        *://*.darulifta.info/*
// @match        *://daruliftaa.com/*
// @match        *://*.daruliftaa.com/*
// @match        *://daruliftaa.net/*
// @match        *://*.daruliftaa.net/*
// @match        *://daruliftaa.us/*
// @match        *://*.daruliftaa.us/*
// @match        *://daruliftaahlesunnat.net/*
// @match        *://*.daruliftaahlesunnat.net/*
// @match        *://daruliftaamw.com/*
// @match        *://*.daruliftaamw.com/*
// @match        *://daruliftaazambia.com/*
// @match        *://*.daruliftaazambia.com/*
// @match        *://daruliftabirmingham.co.uk/*
// @match        *://*.daruliftabirmingham.co.uk/*
// @match        *://darulihsan.com/*
// @match        *://*.darulihsan.com/*
// @match        *://darultahqiq.com/*
// @match        *://*.darultahqiq.com/*
// @match        *://darululoom-deoband.com/*
// @match        *://*.darululoom-deoband.com/*
// @match        *://darululoomkarachi.edu.pk/*
// @match        *://*.darululoomkarachi.edu.pk/*
// @match        *://darululoomtt.net/*
// @match        *://*.darululoomtt.net/*
// @match        *://dawateislami.net/*
// @match        *://*.dawateislami.net/*
// @match        *://efiqh.com/*
// @match        *://*.efiqh.com/*
// @match        *://farooqia.com/*
// @match        *://*.farooqia.com/*
// @match        *://fatwa-online.com/*
// @match        *://*.fatwa-online.com/*
// @match        *://fatwa-tt.com/*
// @match        *://*.fatwa-tt.com/*
// @match        *://fatwa.ca/*
// @match        *://*.fatwa.ca/*
// @match        *://fatwa.org.au/*
// @match        *://*.fatwa.org.au/*
// @match        *://fatwaa.com/*
// @match        *://*.fatwaa.com/*
// @match        *://fatwacentre.org/*
// @match        *://*.fatwacentre.org/*
// @match        *://fatwaqa.com/*
// @match        *://*.fatwaqa.com/*
// @match        *://forum.mohaddis.com/*
// @match        *://hadithanswers.com/*
// @match        *://*.hadithanswers.com/*
// @match        *://hanbalidisciples.com/*
// @match        *://*.hanbalidisciples.com/*
// @match        *://ifa-india.org/*
// @match        *://*.ifa-india.org/*
// @match        *://islamicfiqh.net/*
// @match        *://*.islamicfiqh.net/*
// @match        *://islamicportal.co.uk/*
// @match        *://*.islamicportal.co.uk/*
// @match        *://islamicsolutions.org/*
// @match        *://*.islamicsolutions.org/*
// @match        *://islamicurdubooks.com/*
// @match        *://*.islamicurdubooks.com/*
// @match        *://islamqa.info/*
// @match        *://*.islamqa.info/*
// @match        *://islamqa.org/*
// @match        *://*.islamqa.org/*
// @match        *://islamweb.net/*
// @match        *://*.islamweb.net/*
// @match        *://jamianaeemia.com/*
// @match        *://*.jamianaeemia.com/*
// @match        *://jamianizamia.org/*
// @match        *://*.jamianizamia.org/*
// @match        *://jamiat.org.za/*
// @match        *://*.jamiat.org.za/*
// @match        *://mathabah.org/*
// @match        *://*.mathabah.org/*
// @match        *://mazahiruloom.org/*
// @match        *://*.mazahiruloom.org/*
// @match        *://mohaddis.com/*
// @match        *://*.mohaddis.com/*
// @match        *://muftionline.co.za/*
// @match        *://*.muftionline.co.za/*
// @match        *://muftisays.com/*
// @match        *://*.muftisays.com/*
// @match        *://muslimacoaching.com/*
// @match        *://*.muslimacoaching.com/*
// @match        *://onlinedarulifta.com/*
// @match        *://*.onlinedarulifta.com/*
// @match        *://onlinefatawa.com/*
// @match        *://*.onlinefatawa.com/*
// @match        *://qibla.com/*
// @match        *://*.qibla.com/*
// @match        *://sabeelurrashad.com/*
// @match        *://*.sabeelurrashad.com/*
// @match        *://seekersguidance.org/*
// @match        *://*.seekersguidance.org/*
// @match        *://shafiifiqh.com/*
// @match        *://*.shafiifiqh.com/*
// @match        *://shariahboard.org/*
// @match        *://*.shariahboard.org/*
// @match        *://thefatwa.com/*
// @match        *://*.thefatwa.com/*
// @match        *://thehanbalimadhhab.com/*
// @match        *://*.thehanbalimadhhab.com/*
// @match        *://themufti.com/*
// @match        *://*.themufti.com/*
// @match        *://urdufatwa.com/*
// @match        *://*.urdufatwa.com/*
// @match        *://usmaniapsh.com/*
// @match        *://*.usmaniapsh.com/*
// @match        *://yasinullah.github.io/*
// @match        *://zamzamacademy.com/*
// @match        *://*.zamzamacademy.com/*
// @exclude      *://yasinullah.github.io/yasin-search*
// @grant        GM_setClipboard
// @grant        GM_getValue
// @grant        GM_setValue
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  const HOST_ID = 'yasin-wa-copy-host';
  if (document.getElementById(HOST_ID)) return;

  const rawHost = String(location.hostname || '').toLowerCase().replace(/^www\./, '');
  if (rawHost === 'yasinullah.github.io' && /^\/yasin-search(\/|$)/i.test(location.pathname || '')) return;

  function isCloudflareChallenge() {
    const t = String(document.title || '').toLowerCase();
    if (t.indexOf('just a moment') !== -1 || t.indexOf('attention required') !== -1) return true;
    return Boolean(document.querySelector('#challenge-form, #cf-wrapper, .cf-browser-verification'));
  }

  const PREF_LINK_KEY = 'yasin_wa_include_link_v2';
  const SEP_LINE = '━━━━━━━━━━━━━━';

  const SITE_NAMES = {
    'albalagh.net': 'Albalagh.net',
    'alifta.net': 'Permanent Committee for Scholarly Research and Ifta',
    'alikhlasonline.com': 'Darulifta Al-Ikhlas',
    'aljamiatulashrafia.in': 'Darul Ifta Al-Jamiatul Ashrafia, Mubarakpur',
    'almuftionline.com': 'Al Mufti Online — Jamiatur Rasheed',
    'askimam.org': 'Askimam.org',
    'askmahad.org': 'Ask Mahad — Mahad-ul-Faqeer Al-Islami',
    'askmufti.co.uk': 'AskMufti UK',
    'askmufti.co.za': 'Askmufti.co.za',
    'askourimam.com': 'AskOurImam.com',
    'assimalhakeem.net': 'Sheikh Assim Al-Hakeem',
    'banuri.edu.pk': 'Jamia Uloom-ul-Islamia Banuri Town',
    'binbayyah.net': 'BinBayyah.net',
    'binbaz.org.sa': 'Shaykh Ibn Baz Official Archive',
    'binothaimeen.net': 'Shaykh Ibn Uthaymeen Official Archive',
    'councilofulama.co.za': 'CouncilofUlama.co.za',
    'dar-alifta.org': 'Dar al-Ifta al-Misriyyah',
    'darulfiqh.com': 'Darul Fiqh',
    'darulifta-deoband.com': 'Darul Uloom Deoband — Darul Ifta',
    'darulifta.info': 'Darulifta.info',
    'daruliftaa.com': 'Daruliftaa.com',
    'daruliftaa.net': 'Daruliftaa.net',
    'daruliftaa.us': 'Darul Iftaa Chicago',
    'daruliftaahlesunnat.net': 'Darul Ifta Ahlesunnat (Dawat-e-Islami)',
    'daruliftaamw.com': 'DaruliftaaMW.com',
    'daruliftaazambia.com': 'DaruliftaaZambia.com',
    'daruliftabirmingham.co.uk': 'Darul Ifta Birmingham',
    'darulihsan.com': 'Darulihsan.com',
    'darultahqiq.com': 'Darul Tahqiq',
    'darululoom-deoband.com': 'Darul Uloom Deoband',
    'darululoomkarachi.edu.pk': 'Darul Ifta Jamia Darul Uloom Karachi',
    'darululoomtt.net': 'DarulUloomTT.net',
    'dawateislami.net': 'Dawat-e-Islami',
    'efiqh.com': 'eFiqh.com',
    'farooqia.com': 'Darul Ifta Jamia Farooqia',
    'fatwa-online.com': 'Fatwa-Online',
    'fatwa-tt.com': 'Fatwa-TT.com',
    'fatwa.ca': 'Fatwa.ca',
    'fatwa.org.au': 'Fatwa.org.au',
    'fatwaa.com': 'Fatwaa.com',
    'fatwacentre.org': 'FatwaCentre.org',
    'fatwaqa.com': 'Darul Ifta Ahlesunnat (Dawat-e-Islami)',
    'forum.mohaddis.com': 'Mohaddis Forum',
    'hadithanswers.com': 'HadithAnswers.com',
    'hanbalidisciples.com': 'HanbaliDisciples.com',
    'ifa-india.org': 'Islamic Fiqh Academy (India)',
    'islamicfiqh.net': 'International Islamic Fiqh Academy (Jeddah)',
    'islamicportal.co.uk': 'IslamicPortal.co.uk',
    'islamicsolutions.org': 'IslamicSolutions.org',
    'islamicurdubooks.com': 'Islamic Urdu Books',
    'islamqa.info': 'IslamQA.info',
    'islamqa.org': 'IslamQA.org',
    'islamweb.net': 'IslamWeb Fatwa Center',
    'jamianaeemia.com': 'Jamia Naeemia Lahore',
    'jamianizamia.org': 'Jamia Nizamia Hyderabad',
    'jamiat.org.za': 'Jamiatul Ulama KZN — Fatwa Department',
    'mathabah.org': 'Mathabah Institute',
    'mazahiruloom.org': 'Mazahir Uloom Saharanpur',
    'mohaddis.com': 'Mohaddis.com',
    'muftionline.co.za': 'Muftionline.co.za',
    'muftisays.com': 'Muftisays.com',
    'muslimacoaching.com': 'MuslimaCoaching.com',
    'onlinedarulifta.com': 'Darul Ifta Jamia Darul Uloom Karachi',
    'onlinefatawa.com': 'Darul Ifta Jamia Binoria Aalamia',
    'qibla.com': 'Qibla.com',
    'sabeelurrashad.com': 'Darul Uloom Sabeel-ur-Rashad',
    'seekersguidance.org': 'SeekersGuidance Answers',
    'shafiifiqh.com': 'Shafiifiqh.com',
    'shariahboard.org': 'ShariahBoard.org',
    'thefatwa.com': 'TheFatwa.com',
    'thehanbalimadhhab.com': 'TheHanbaliMadhhab.com',
    'themufti.com': 'TheMufti.com',
    'urdufatwa.com': 'UrduFatwa.com',
    'usmaniapsh.com': 'Darul Ifta Jamia Usmania',
    'yasinullah.github.io': 'Maktaba Jibreel — Fatawa & Fiqh Index',
    'zamzamacademy.com': 'ZamzamAcademy.com'
  };

  const NOISE_SELECTORS = [
    'script', 'style', 'noscript', 'iframe', 'svg', 'canvas', 'form', 'input', 'button', 'select', 'textarea',
    'nav', 'footer', 'aside', '[role="navigation"]', '[role="banner"]', '[aria-hidden="true"]',
    '.share', '.sharing', '.social', '.social-share', '.share-buttons', '.si-share',
    '.addtoany_share_save_container', '.a2a_kit', '.sharedaddy', '.jp-relatedposts',
    '.related', '.related-posts', '.related-fatwa', '.related-answers', '.related-questions',
    '.similar-fatwas', '.yarpp-related', '.linkedtab', '#Question_list_related', '.heading_related_ques',
    '.ques_list_items', '.questions_list', '.users_urviews', '.fatwa-print-title',
    '.comments', '#comments', '.comment-respond', '.breadcrumb', '.breadcrumbs', '.pagination',
    '.nav-links', '.post-navigation', '.ad', '.ads', '.adsbygoogle', '.print-only', '.no-print',
    '.hidden-print', '.copy-btn', '.copy-button', '.btn-copy', '.feedback', '.rating', '.tags',
    '.post-tags', '.newsletter', '.subscribe', '.sidebar', '.side-menu', '.widget', '.rail',
    '.d5-fatwa__rail', '.modal', '.popup', '.cookie', '.elementor-share-buttons',
    '.heateor_sss_sharing_container', '.post-meta-share', '.fatwa-actions', '.action-buttons',
    '.fatwa-external-tools', '.fatwa-tools-dock', '.fatwa-scholar-card', '.fatwa-back-top',
    '.reader-tools', '.screen-reader-text', '.logo', '.row.audio', '.jp-audio', '.col-fatwa',
    '#' + HOST_ID
  ].join(',');

  const BAD_ANCESTOR_RE = /(?:^|[\s\-_])(related|similar|recent|popular|trending|latest|side-menu|breadcrumb|footer|linkedtab|share|social|comment|modal|popup|cookie|newsletter|adsbygoogle|tools-dock|external-tools|hidden-print|no-print|question_list_related|ques_list_items|questions_list)(?:$|[\s\-_])/i;
  const SAFE_LAYOUT_RE = /\b(?:no-sidebar|has-sidebar|with-sidebar|sidebar[-_](?:right|left|a|b)|tm-sidebar|right-nav|left-nav)\b/i;

  const BAD_TITLE_RE = /^(?:related\s+(?:questions?|fatwas?|articles?|posts?)|similar\s+(?:questions?|fatwas?)|latest\s+(?:questions?|fatwas?)|recent\s+(?:questions?|fatwas?)|popular\s+(?:questions?|fatwas?)|ask\s+(?:a\s+)?question|categories|websites|home|search|contact|about|menu|فتاویٰ|الفتوى|الفتاوى|متعلقہ\s*(?:سوالات|فتاویٰ)|ملتے\s*جلتے\s*(?:سوالات|فتاویٰ)|مزید\s*(?:سوالات|فتاویٰ)|فتاوى\s*ذات\s*صلة|أسئلة\s*ذات\s*صلة|مواد\s*ذات\s*صلة|سوال\s*پوچھیں)$/i;

  function resolveBaseDomain(host) {
    if (SITE_NAMES[host]) return host;
    const parts = host.split('.');
    for (let i = 1; i < parts.length - 1; i++) {
      const cand = parts.slice(i).join('.');
      if (SITE_NAMES[cand]) return cand;
    }
    return host;
  }

  const baseDomain = resolveBaseDomain(rawHost);
  const defaultSourceName = SITE_NAMES[rawHost] || SITE_NAMES[baseDomain] || rawHost;

  function normalizeMarkers(s) {
    return String(s || '').replace(/\u0640+/g, '').replace(/[\u200b\ufeff]/g, '');
  }

  function cleanSpaces(s) {
    return String(s || '')
      .replace(/\u00a0/g, ' ')
      .replace(/[\u200b\ufeff]/g, '')
      .replace(/\r\n?/g, '\n')
      .replace(/[ \t\f\v]+/g, ' ')
      .replace(/ *\n */g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function waSafeInline(s) {
    return cleanSpaces(s).replace(/\*/g, '').replace(/\n+/g, ' ').trim();
  }

  function looksLikeRelatedList(text) {
    const t = cleanSpaces(text);
    if (!t) return false;
    if (/^(?:\*|_)?(?:related\s+(?:questions?|fatwas?)|similar\s+(?:questions?|fatwas?)|متعلقہ\s*(?:سوالات|فتاویٰ)|ملتے\s*جلتے|فتاوى\s*ذات\s*صلة|أسئلة\s*ذات\s*صلة)/i.test(t)) {
      return true;
    }
    const viewsCount = (t.match(/\b\d[\d,]*\s+(?:views?|مناظر)\b/gi) || []).length;
    if (viewsCount >= 2) return true;
    const qBullets = (t.match(/(?:^|\n)\s*[•\-*]\s*Q\./g) || []).length;
    if (qBullets >= 2) return true;
    if (/^(?:\*|_)?(?:this page is available in the following languages|یہ صفحہ درج ذیل زبانوں میں موجود ہے|هذه الصفحة متوفرة باللغات التالية|halaman ini tersedia dalam bahasa|bu sayfa,?\s*aşağıdaki dillerde|cette page est disponible dans)/i.test(t)) {
      return true;
    }
    return false;
  }

  function isBadTitle(t) {
    const c = waSafeInline(t);
    if (!c || c.length < 3 || c.length > 260) return true;
    if (BAD_TITLE_RE.test(c)) return true;
    if (/^(?:related|similar|latest|recent|popular)\s+/i.test(c)) return true;
    return false;
  }

  function hasBadAncestor(el) {
    let cur = el;
    let depth = 0;
    while (cur && cur.nodeType === 1 && depth < 12) {
      const tag = cur.tagName.toLowerCase();
      if (tag === 'body' || tag === 'html') return false;
      if (tag === 'nav' || tag === 'aside' || tag === 'footer') return true;
      const idCls = ((cur.id || '') + ' ' + (typeof cur.className === 'string' ? cur.className : '')).trim();
      if (idCls) {
        const cleaned = idCls.replace(SAFE_LAYOUT_RE, ' ');
        if (BAD_ANCESTOR_RE.test(cleaned)) return true;
        if (/(?:^|\s)(?:sidebar|widget|d5-fatwa__rail)(?:\s|$)/i.test(cleaned)) return true;
      }
      cur = cur.parentElement;
      depth++;
    }
    return false;
  }

  function isNoiseElement(el) {
    if (!el || el.nodeType !== 1) return false;
    try {
      if (el.matches(NOISE_SELECTORS)) return true;
    } catch (e) {}
    return false;
  }

  function nodeToWa(node) {
    if (!node) return '';
    if (node.nodeType === 3) return node.nodeValue || '';
    if (node.nodeType !== 1) return '';
    if (isNoiseElement(node)) return '';

    const tag = node.tagName.toLowerCase();
    if (tag === 'br') return '\n';
    if (tag === 'hr') return '\n\n' + SEP_LINE + '\n\n';
    if (tag === 'img') return '';

    if (tag === 'ul' || tag === 'ol') {
      const items = [];
      let idx = 1;
      for (let i = 0; i < node.children.length; i++) {
        const ch = node.children[i];
        if (ch.tagName && ch.tagName.toLowerCase() === 'li') {
          const inner = cleanSpaces(nodeChildrenToWa(ch));
          if (inner) {
            const prefix = tag === 'ol' ? (idx++) + '. ' : '• ';
            items.push(prefix + inner.replace(/\n+/g, '\n  '));
          }
        }
      }
      return items.length ? '\n' + items.join('\n') + '\n\n' : '';
    }

    if (tag === 'blockquote') {
      const inner = cleanSpaces(nodeChildrenToWa(node));
      if (!inner) return '';
      const quoted = inner.split('\n').map(function (line) {
        return line.trim() ? '> ' + line.trim() : '>';
      }).join('\n');
      return '\n\n' + quoted + '\n\n';
    }

    if (/^h[1-6]$/.test(tag)) {
      const h = waSafeInline(nodeChildrenToWa(node));
      if (!h || BAD_TITLE_RE.test(h)) return '';
      return '\n\n*' + h + '*\n';
    }

    if (tag === 'strong' || tag === 'b') {
      const raw = cleanSpaces(nodeChildrenToWa(node));
      if (!raw) return '';
      if (raw.length > 220 || raw.indexOf('\n') !== -1) return raw;
      const inner = raw.replace(/\*/g, '').trim();
      return inner ? '*' + inner + '*' : '';
    }

    if (tag === 'em' || tag === 'i') {
      const raw = cleanSpaces(nodeChildrenToWa(node));
      if (!raw) return '';
      if (raw.length > 140 || raw.indexOf('\n') !== -1) return raw;
      const inner = raw.replace(/_/g, '').trim();
      return inner ? '_' + inner + '_' : '';
    }

    if (tag === 'tr') {
      const cells = [];
      for (let i = 0; i < node.children.length; i++) {
        const t = cleanSpaces(nodeChildrenToWa(node.children[i]));
        if (t) cells.push(t);
      }
      return cells.length ? cells.join(' | ') + '\n' : '';
    }

    const inner = nodeChildrenToWa(node);
    if (tag === 'p' || tag === 'div' || tag === 'section' || tag === 'article' || tag === 'li' || tag === 'dd' || tag === 'dt' || tag === 'table') {
      const trimmed = cleanSpaces(inner);
      if (!trimmed) return '';
      if (tag === 'p' || tag === 'section' || tag === 'article' || tag === 'table') {
        return '\n\n' + trimmed + '\n\n';
      }
      return '\n' + trimmed + '\n';
    }
    return inner;
  }

  function nodeChildrenToWa(node) {
    let out = '';
    for (let i = 0; i < node.childNodes.length; i++) {
      out += nodeToWa(node.childNodes[i]);
    }
    return out;
  }

  function elementToWaText(el) {
    if (!el) return '';
    const clone = el.cloneNode(true);
    const junk = clone.querySelectorAll(NOISE_SELECTORS);
    for (let i = 0; i < junk.length; i++) {
      if (junk[i] && junk[i].parentNode) junk[i].parentNode.removeChild(junk[i]);
    }
    let text = nodeToWa(clone);
    text = text
      .replace(/\*{2,}/g, '*')
      .replace(/_{2,}/g, '_')
      .replace(/\*[ \t]+\*/g, ' ')
      .replace(/_[ \t]+_/g, ' ');
    return cleanSpaces(text);
  }

  function trimUnmatchedStartStar(s) {
    const lines = String(s || '').split('\n');
    if (lines.length && /^\s*\*\s*/.test(lines[0])) {
      const cnt = (lines[0].match(/\*/g) || []).length;
      if (cnt % 2 === 1) lines[0] = lines[0].replace(/^\s*\*\s*/, '');
    }
    const last = lines.length - 1;
    if (last >= 0 && /\*\s*$/.test(lines[last])) {
      const totalCnt = (lines.join('\n').match(/\*/g) || []).length;
      if (totalCnt % 2 === 1) lines[last] = lines[last].replace(/\*\s*$/, '');
    }
    return cleanSpaces(lines.join('\n'));
  }

  function stripLeadingLabel(text, type) {
    let s = cleanSpaces(text);
    if (!s) return '';
    s = s.replace(/^https?%3A%2F%2F\S+(?:\s+\d+)?\s*/i, '');
    s = s.replace(/^https?:\/\/\S+(?:\s+\d+)?\s*/i, '');
    const norm = normalizeMarkers(s);
    const reQ = /^(?:[\*_\s]*)(?:السؤال|نص\s*السؤال|السوال|سوال(?:\s*نمبر[\*_]*\s*[:：\-]?\s*[\d۰-۹٠-٩]+)?|الاستفتاء|استفتاء|Question(?:\s*(?:#|No\.?|ID)?\s*[:：]?\s*\d+)?|Inquiry|Q|س)(?:[\*_\s]*(?:[:：.\-–—]+|\n|\s|$)[\*_\s]*)/i;
    const reA = /^(?:[\*_\s]*)(?:الجواب|نص\s*الجواب|الاجابة|الإجابة|جواب(?:\s*نمبر[\*_]*\s*[:：\-]?\s*[\d۰-۹٠-٩]+)?|Answer(?:\s*(?:#|No\.?|ID)?\s*[:：]?\s*\d+)?|Response|Fatwa|A|ج)(?:[\*_\s]*(?:[:：.\-–—]+|\n|$)[\*_\s]*)/i;
    const re = type === 'question' ? reQ : reA;
    const m = norm.match(re);
    if (m) {
      let i = 0;
      let stripped = 0;
      const target = m[0].length;
      while (i < s.length && stripped < target) {
        if (s[i] !== '\u0640' && s[i] !== '\u200b' && s[i] !== '\ufeff') stripped++;
        i++;
      }
      s = s.slice(i);
    }
    return trimUnmatchedStartStar(s);
  }

  function stripTrailingNoise(text) {
    let s = cleanSpaces(text);
    const cutPatterns = [
      /\n+(?:\*|_)?(?:Share this|Was this helpful|Related\s+(?:Fatwas?|Questions?|Articles?|Answers?)|Similar\s+(?:Fatwas?|Questions?)|More\s+Fatwas?|Leave a Reply|Comments?|Tags?|Print\s+this|Download\s+PDF|Answer\s+last\s+updated|View\s+All)(?:\*|_)?[:：]?\s*[\s\S]{0,1800}$/i,
      /\n+(?:\*|_)?(?:متعلقہ\s*(?:فتاویٰ|سوالات)|ملتے\s*جلتے\s*(?:فتاویٰ|سوالات)|مزید\s*(?:فتاویٰ|سوالات)|اس\s*فتویٰ\s*کو\s*شیئر\s*کریں|فتاویٰ\s*شیئر\s*کریں|رائے\s*دیں|ٹیگز|پرنٹ)(?:\*|_)?[:：]?\s*[\s\S]{0,1800}$/,
      /\n+(?:\*|_)?(?:فتاوى\s*ذات\s*صلة|مواضيع\s*ذات\s*صلة|مواد\s*ذات\s*صلة|أسئلة\s*ذات\s*صلة|شارك\s*الفتوى|هل\s*أفادتك\s*هذه\s*الفتوى)(?:\*|_)?[:：]?\s*[\s\S]{0,1800}$/
    ];
    for (let i = 0; i < cutPatterns.length; i++) {
      s = s.replace(cutPatterns[i], '');
    }
    return cleanSpaces(s);
  }

  function splitQAByMarkers(text) {
    const clean = cleanSpaces(text);
    if (!clean || looksLikeRelatedList(clean)) return { question: '', answer: '' };

    const norm = normalizeMarkers(clean);
    const qRegex = /(?:^|\n)\s*[\*_#•\-]*\s*(?:السؤال|نص\s*السؤال|السوال|سوال(?:\s*نمبر[\*_]*\s*[:：\-]?\s*[\d۰-۹٠-٩]+(?=\s|[\*_]*$))?|الاستفتاء|استفتاء|Question(?:\s*(?:#|No\.?|ID)\s*[:：]?\s*\d+)?|Inquiry|Q(?=\s*[\*_]*[:：.])|س(?=\s*[\*_]*[:：]))\s*[\*_]*\s*(?:[:：.\-–—]+[\*_]*|\n|\s|$)/im;
    const aRegex = /(?:^|\n)\s*[\*_#•\-]*\s*(?:الجواب(?:\s+(?:وبالله|وباللہ|حامدا|حامداً|بعون)\b[^\n]{0,40})?|نص\s*الجواب|الإجابة|الاجابة|جواب(?:\s+(?:حامدا|حامداً|وباللہ)\b[^\n]{0,40})?|Answer(?:\s*(?:#|No\.?|ID)\s*[:：]?\s*\d+)?|Response|A(?=\s*[\*_]*[:：.])|ج(?=\s*[\*_]*[:：]))\s*[\*_]*\s*(?:[:：.\-–—]+[\*_]*|\n|$)/im;

    const qMatch = qRegex.exec(norm);
    const tailAfterQ = qMatch ? norm.slice(qMatch.index + qMatch[0].length) : norm;
    let aMatch = aRegex.exec(tailAfterQ);
    if (!aMatch && qMatch) {
      const inlineARegex = /\s[\*_]*(?:الجواب|جواب|الإجابة|الاجابة|Answer|Response)[\*_]*\s*[:：]/i;
      aMatch = inlineARegex.exec(tailAfterQ);
    }

    function mapSlice(orig, normStart, normEnd) {
      if (Math.abs(orig.length - norm.length) === 0) return cleanSpaces(orig.slice(normStart, normEnd));
      const parts = [];
      let ni = 0;
      for (let i = 0; i < orig.length; i++) {
        if (ni >= normStart && ni < normEnd) parts.push(orig[i]);
        if (orig[i] !== '\u0640' && orig[i] !== '\u200b' && orig[i] !== '\ufeff') ni++;
      }
      return cleanSpaces(parts.join(''));
    }

    if (qMatch && aMatch) {
      const qEnd = qMatch.index + qMatch[0].length + aMatch.index;
      const aStart = qEnd + aMatch[0].length;
      const qPart = mapSlice(clean, qMatch.index + qMatch[0].length, qEnd);
      const aPart = mapSlice(clean, aStart, norm.length);
      if (qPart.length >= 6 && aPart.length >= 10 && !looksLikeRelatedList(qPart) && !looksLikeRelatedList(aPart)) {
        return {
          question: stripLeadingLabel(qPart, 'question'),
          answer: stripTrailingNoise(stripLeadingLabel(aPart, 'answer'))
        };
      }
    }

    if (!qMatch && aMatch) {
      const beforeA = mapSlice(clean, 0, aMatch.index);
      const aPart = mapSlice(clean, aMatch.index + aMatch[0].length, norm.length);
      if (beforeA.length >= 10 && aPart.length >= 15 && !looksLikeRelatedList(beforeA) && !looksLikeRelatedList(aPart)) {
        return {
          question: stripLeadingLabel(beforeA, 'question'),
          answer: stripTrailingNoise(stripLeadingLabel(aPart, 'answer'))
        };
      }
    }

    const bismillahAns = /(?:^|\n)\s*(?:\*|#)?\s*(?:In\s+the\s+[Nn]ame\s+of\s+All[aā]h|باسمہ\s*تعالیٰ?|بسم\s*الله\s*الرحمن\s*الرحيم|حامداً?\s*و\s*مصلیاً?|الحمد\s*لله\s+والصلاة)/m;
    const bMatch = bismillahAns.exec(norm);
    if (bMatch && bMatch.index > 20 && bMatch.index < norm.length - 30) {
      const qPart = mapSlice(clean, 0, bMatch.index);
      const aPart = mapSlice(clean, bMatch.index, norm.length);
      if (qPart.length >= 10 && aPart.length >= 20 && !looksLikeRelatedList(qPart) && !looksLikeRelatedList(aPart)) {
        return {
          question: stripLeadingLabel(qPart, 'question'),
          answer: stripTrailingNoise(aPart)
        };
      }
    }

    return { question: '', answer: '' };
  }

  function flattenJsonLd(obj, out) {
    if (!obj) return;
    if (Array.isArray(obj)) {
      for (let i = 0; i < obj.length; i++) flattenJsonLd(obj[i], out);
      return;
    }
    if (typeof obj === 'object') {
      out.push(obj);
      if (obj['@graph']) flattenJsonLd(obj['@graph'], out);
    }
  }

  function stripHtmlToWa(html) {
    if (!html) return '';
    const s = String(html);
    if (s.indexOf('<') === -1) return cleanSpaces(s);
    const tpl = document.createElement('template');
    tpl.innerHTML = s;
    const div = document.createElement('div');
    div.appendChild(tpl.content.cloneNode(true));
    return elementToWaText(div);
  }

  function extractFromJsonLd() {
    const result = { title: '', question: '', answer: '', date: '', source: '' };
    const scripts = document.querySelectorAll('script[type="application/ld+json"]');
    const items = [];
    for (let i = 0; i < scripts.length; i++) {
      const raw = scripts[i].textContent || '';
      try {
        flattenJsonLd(JSON.parse(raw), items);
      } catch (e) {
        try {
          flattenJsonLd(JSON.parse(raw.replace(/[\u0000-\u001f]+/g, ' ')), items);
        } catch (e2) {}
      }
    }
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const t = String(it['@type'] || '').toLowerCase();
      if (!result.title && (it.headline || it.name)) {
        const cand = waSafeInline(it.headline || it.name);
        if (!isBadTitle(cand)) result.title = cand;
      }
      if (!result.date && it.datePublished) {
        result.date = String(it.datePublished).slice(0, 10);
      }
      if (!result.source && it.author && typeof it.author === 'object' && it.author.name) {
        result.source = waSafeInline(it.author.name);
      }
      if (t.indexOf('qapage') !== -1 && it.mainEntity) {
        const q = Array.isArray(it.mainEntity) ? it.mainEntity[0] : it.mainEntity;
        if (q) {
          if (!result.title && q.name && !isBadTitle(q.name)) result.title = waSafeInline(q.name);
          if (!result.question && (q.text || q.name)) result.question = stripHtmlToWa(q.text || q.name);
          const acc = q.acceptedAnswer || (Array.isArray(q.suggestedAnswer) ? q.suggestedAnswer[0] : q.suggestedAnswer);
          if (!result.answer && acc && acc.text) result.answer = stripHtmlToWa(acc.text);
        }
      } else if (t.indexOf('faqpage') !== -1 && Array.isArray(it.mainEntity) && it.mainEntity.length > 0) {
        const first = it.mainEntity[0];
        if (!result.question && first.name) result.question = stripHtmlToWa(first.name);
        if (!result.answer && first.acceptedAnswer && first.acceptedAnswer.text) {
          result.answer = stripHtmlToWa(first.acceptedAnswer.text);
        }
      }
    }
    if (looksLikeRelatedList(result.question)) result.question = '';
    if (looksLikeRelatedList(result.answer)) result.answer = '';
    return result;
  }

  function parseDeoband() {
    const item = document.querySelector('ul.answer_detail > li') || document.querySelector('ul.answer_detail li');
    if (!item) return null;
    const clone = item.cloneNode(true);
    const dups = clone.querySelectorAll('.fatwa-print-title');
    for (let i = 0; i < dups.length; i++) dups[i].remove();

    const h2s = Array.prototype.slice.call(clone.querySelectorAll(':scope > h2'));
    const headings = h2s.length ? h2s : Array.prototype.slice.call(clone.querySelectorAll('h2'));

    let title = '';
    const qParts = [];
    for (let i = 0; i < headings.length; i++) {
      const h = headings[i].cloneNode(true);
      let label = '';
      const us = h.querySelectorAll('u');
      for (let j = 0; j < us.length; j++) {
        label = cleanSpaces(us[j].textContent || '').toLowerCase();
        us[j].remove();
      }
      let txt = cleanSpaces(elementToWaText(h));
      if (!txt) continue;
      if (/^\*[^*]+\*$/.test(txt)) txt = txt.slice(1, -1).trim();
      if (label.indexOf('title') !== -1 || label.indexOf('عنوان') !== -1 || label.indexOf('शीर्षक') !== -1) {
        title = waSafeInline(txt);
      } else if (label.indexOf('question') !== -1 || label.indexOf('سوال') !== -1 || label.indexOf('सवाल') !== -1 || label.indexOf('प्रश्न') !== -1) {
        qParts.push(stripLeadingLabel(txt, 'question'));
      } else if (!title) {
        title = waSafeInline(txt);
      } else {
        qParts.push(stripLeadingLabel(txt, 'question'));
      }
    }

    let answer = '';
    const marker = clone.querySelector('p.fatwa_answer');
    if (marker) {
      const aParts = [];
      let sib = marker.nextSibling;
      while (sib) {
        if (sib.nodeType === 1) {
          const tn = sib.tagName.toLowerCase();
          if (tn === 'ul' || tn === 'ol' || tn === 'table' || tn === 'section' || tn === 'h1' || tn === 'h2' || tn === 'h3') {
            break;
          }
          const t = elementToWaText(sib);
          if (t) aParts.push(t);
        }
        sib = sib.nextSibling;
      }
      answer = cleanSpaces(aParts.join('\n\n'));
    }
    if (!answer) {
      const ansDiv = clone.querySelector('div.fatwa-answer-content');
      if (ansDiv) answer = elementToWaText(ansDiv);
    }

    const question = cleanSpaces(qParts.join('\n'));
    if (!title && !question && !answer) return null;

    const qidEl = item.querySelector('p.quesid');
    const aidEl = item.querySelector('span.ans_urdu_id, span.answer_id, span.ans_id');
    const dateEl = item.querySelector('span.answer_date_urdu, span.answer_date, span.ans_date');
    const fatwaMatch = answer.match(/(?:Fatwa|فتو[یىٰ]?|फ़तवा|फतवा)\s*(?:\([^)\n]{1,10}\))?\s*[:：]?\s*(?=[A-Za-z0-9\-/\.=۰-۹]*[0-9۰-۹])([0-9A-Za-z\-/\.=۰-۹]+)/i);
    let fatwaNo = fatwaMatch ? fatwaMatch[1] : '';
    if (!fatwaNo && aidEl) {
      const m = (aidEl.textContent || '').match(/\d{3,}/);
      if (m) fatwaNo = m[0];
    }
    if (!fatwaNo && qidEl) {
      const m = (qidEl.textContent || '').match(/\d{3,}/);
      if (m) fatwaNo = m[0];
    }
    if (!fatwaNo) {
      const mu = location.pathname.match(/\/home\/(?:en|ur|hi)\/[^\/]+\/(\d+)/i);
      if (mu) fatwaNo = mu[1];
    }

    let date = '';
    if (dateEl) {
      const dt = cleanSpaces(dateEl.textContent || '');
      const md = dt.match(/\d{1,2}-[A-Za-z]{3}-\d{4}|[A-Z][a-z]{2}\s+\d{1,2},\s*\d{4}|\d{1,2}\s+[A-Za-z]{3}\s+\d{4}|\d{4}-\d{2}-\d{2}/);
      date = md ? md[0] : '';
    }

    return {
      title,
      question,
      answer: stripTrailingNoise(answer),
      fatwaNo,
      date
    };
  }

  function parseBanuri() {
    const tEl = document.querySelector('h1.fq-title');
    const qEl = document.querySelector('section.fq-question .fq-text') || document.querySelector('section.fq-question');
    const aEl = document.querySelector('section.fq-answer .fq-text') || document.querySelector('section.fq-answer');
    const noEl = document.querySelector('#fatwa_number');
    const dtEl = document.querySelector('.fq-ref-date span');
    if (!qEl && !aEl) return null;
    return {
      title: tEl ? waSafeInline(tEl.textContent || '') : '',
      question: qEl ? stripLeadingLabel(elementToWaText(qEl), 'question') : '',
      answer: aEl ? stripTrailingNoise(stripLeadingLabel(elementToWaText(aEl), 'answer')) : '',
      fatwaNo: noEl ? cleanSpaces(noEl.textContent || '').replace(/[^\d۰-۹٠-٩\-\/]/g, '') : '',
      date: dtEl ? waSafeInline(dtEl.textContent || '') : ''
    };
  }

  function parseAlIkhlas() {
    const pt = document.querySelector('#printthis');
    if (!pt) return null;
    const clone = pt.cloneNode(true);
    const hidden = clone.querySelectorAll('.hidden-print');
    for (let i = 0; i < hidden.length; i++) hidden[i].remove();
    const h1 = clone.querySelector('h1');
    let title = h1 ? waSafeInline(h1.textContent || '') : '';
    title = title.replace(/^(?:عنوان|Topic)\s*[:：]\s*/i, '').trim();
    let fatwaNo = '';
    const spans = clone.querySelectorAll(':scope > span');
    for (let i = 0; i < spans.length; i++) {
      const m = (spans[i].textContent || '').match(/(\d{2,})/);
      if (m) {
        fatwaNo = m[1];
        break;
      }
    }
    const blocks = Array.prototype.slice.call(clone.querySelectorAll(':scope > div, :scope > p'))
      .filter(function (el) { return cleanSpaces(el.textContent || '').length > 0; });
    let question = '';
    let answer = '';
    if (blocks.length >= 2) {
      question = stripLeadingLabel(elementToWaText(blocks[0]), 'question');
      answer = stripTrailingNoise(stripLeadingLabel(elementToWaText(blocks[1]), 'answer'));
    } else {
      const sp = splitQAByMarkers(elementToWaText(clone));
      question = sp.question;
      answer = sp.answer;
    }
    return { title, question, answer, fatwaNo, date: '' };
  }

  function parseAlJamiatulAshrafia() {
    const col = document.querySelector('.col-sm-9');
    if (!col) return null;
    let fatwaNo = '';
    const badge = col.querySelector('.col-fatwa a');
    if (badge) {
      const m = (badge.textContent || '').match(/#?\s*(\d+)/);
      if (m) fatwaNo = m[1];
    }
    const details = col.querySelectorAll('.fatwa-detail');
    let question = '';
    let answer = '';
    if (details.length >= 1) {
      const qc = details[0].cloneNode(true);
      const cf = qc.querySelectorAll('.col-fatwa');
      for (let i = 0; i < cf.length; i++) cf[i].remove();
      const h6 = qc.querySelector('h6');
      if (h6) {
        const inner = h6.querySelector('h6');
        if (inner) inner.remove();
        question = elementToWaText(h6);
      } else {
        question = elementToWaText(qc);
      }
    }
    if (details.length >= 2) {
      answer = elementToWaText(details[1]);
    }
    if (!answer) {
      const imgs = col.querySelectorAll('img[src*="data/ans/"]');
      if (imgs.length) {
        const imgSrc = imgs[0].src || imgs[0].getAttribute('src') || '';
        if (imgSrc) answer = '🖼️ ' + imgSrc;
      }
    }
    if (!question && !answer) return null;
    return { title: '', question: stripLeadingLabel(question, 'question'), answer: answer.indexOf('🖼️ ') === 0 ? answer : stripLeadingLabel(answer, 'answer'), fatwaNo, date: '' };
  }

  function parseAskMahad() {
    const idx = document.querySelector('#index');
    if (!idx) return null;
    const qEl = idx.querySelector('.section-content.qas');
    const aEl = idx.querySelector('.recordslist .qas');
    const allQas = idx.querySelectorAll('.qas');
    const qNode = qEl || allQas[0];
    const aNode = aEl || allQas[1];
    const hq = idx.querySelector('.section_heading_q');
    let fatwaNo = '';
    let date = '';
    if (hq) {
      const ht = cleanSpaces(hq.textContent || '');
      const mn = ht.match(/(?:#|No\.?|Question)\s*[:#]?\s*(\d{2,})/i);
      if (mn) fatwaNo = mn[1];
      const md = ht.match(/\b([A-Za-z]+\s+\d{1,2},?\s+\d{4}|\d{1,2}\s+[A-Za-z]+\s+\d{4}|\d{4}-\d{2}-\d{2})\b/);
      if (md) date = md[1];
    }
    if (!qNode && !aNode) return null;
    return {
      title: '',
      question: qNode ? stripLeadingLabel(elementToWaText(qNode), 'question') : '',
      answer: aNode ? stripTrailingNoise(stripLeadingLabel(elementToWaText(aNode), 'answer')) : '',
      fatwaNo,
      date
    };
  }

  function parseAssim() {
    const art = document.querySelector('article.d5-fatwa') || document.querySelector('article');
    if (!art) return null;
    const qEl = art.querySelector('.entry__q') || art.querySelector('h1.t-question') || art.querySelector('h1');
    const aEl = art.querySelector('div.answer.entry__a') || art.querySelector('div.answer');
    const tEl = art.querySelector('time.meta') || art.querySelector('time');
    if (!qEl && !aEl) return null;
    let fatwaNo = '';
    if (qEl) {
      const m = (qEl.textContent || '').match(/No\.?\s*(\d+)/i);
      if (m) fatwaNo = m[1];
    }
    return {
      title: '',
      question: qEl ? stripLeadingLabel(elementToWaText(qEl).replace(/^No\.?\s*\d+\s*/i, ''), 'question') : '',
      answer: aEl ? stripTrailingNoise(stripLeadingLabel(elementToWaText(aEl), 'answer')) : '',
      fatwaNo,
      date: tEl ? (tEl.getAttribute('datetime') || waSafeInline(tEl.textContent || '')).slice(0, 20) : ''
    };
  }

  function parseBinBaz() {
    const art = document.querySelector('article');
    if (!art) return null;
    const h1 = art.querySelector('h1.article-title--primary, h1');
    const qEl = art.querySelector('h2.article-title__question');
    const aEl = art.querySelector('div.article-content');
    if (!qEl && !aEl) return null;
    let question = qEl ? elementToWaText(qEl) : '';
    let answer = '';
    if (aEl) {
      const ac = aEl.cloneNode(true);
      const rm = ac.querySelectorAll('.row.audio, .jp-audio, section.footnotes, sup');
      for (let i = 0; i < rm.length; i++) rm[i].remove();
      answer = elementToWaText(ac);
    }
    if (!question && answer) {
      const sp = splitQAByMarkers(answer);
      if (sp.question && sp.answer) {
        question = sp.question;
        answer = sp.answer;
      }
    }
    return {
      title: h1 ? waSafeInline(h1.textContent || '') : '',
      question: stripLeadingLabel(question, 'question'),
      answer: stripTrailingNoise(stripLeadingLabel(answer, 'answer')),
      fatwaNo: '',
      date: ''
    };
  }

  function parseDarAlIfta() {
    const post = document.querySelector('.single-post .entry, .postcontent .entry, .single-post');
    if (!post) return null;
    const h1 = post.querySelector('.entry-title h1, h1');
    const content = post.querySelector('.entry-content');
    if (!content) return null;
    const sp = splitQAByMarkers(elementToWaText(content));
    return {
      title: h1 ? waSafeInline(h1.textContent || '') : '',
      question: sp.question,
      answer: sp.answer || stripTrailingNoise(elementToWaText(content)),
      fatwaNo: '',
      date: ''
    };
  }

  function parseDarulFiqh() {
    const h1 = document.querySelector('h1');
    const qEl = document.querySelector('.question-box');
    const aEl = document.querySelector('.answer-box');
    if (!qEl && !aEl) return null;
    const title = h1 ? waSafeInline(h1.textContent || '') : '';
    const q = qEl ? stripLeadingLabel(elementToWaText(qEl), 'question') : title;
    return {
      title,
      question: q,
      answer: aEl ? stripTrailingNoise(stripLeadingLabel(elementToWaText(aEl), 'answer')) : '',
      fatwaNo: '',
      date: ''
    };
  }

  function parseFatwaQA(ld) {
    const h1 = document.querySelector('h1.page_heading') || document.querySelector('h1');
    let question = ld.question || '';
    let answer = ld.answer || '';
    let fatwaNo = '';
    let date = ld.date || '';
    const cap = document.querySelector('#captureDiv');
    if (cap) {
      const capText = elementToWaText(cap);
      if (!question || !answer) {
        const sp = splitQAByMarkers(capText);
        if (!question && sp.question) question = sp.question;
        if (!answer && sp.answer) answer = sp.answer;
      }
      const mn = capText.match(/فتوی\s*نمبر\s*[:：\*]*\s*(?:pin\s*[:：]\s*)?([A-Za-z0-9\-]*\d[A-Za-z0-9\-]*)/i);
      if (mn) fatwaNo = mn[1];
    }
    if (!question && !answer) return null;
    return {
      title: h1 ? waSafeInline(h1.textContent || '') : ld.title,
      question: stripLeadingLabel(question, 'question'),
      answer: stripTrailingNoise(stripLeadingLabel(answer, 'answer')),
      fatwaNo,
      date
    };
  }

  function parseIslamWeb() {
    const item = document.querySelector('.item-fatwa');
    const h2 = item ? item.querySelector('h2') : null;
    const props = document.querySelectorAll('[itemprop="text"]');
    let question = '';
    let answer = '';
    if (props.length >= 2) {
      question = elementToWaText(props[0]);
      answer = elementToWaText(props[1]);
    }
    if (!question || !answer) {
      const blocks = Array.prototype.slice.call(document.querySelectorAll('div.mainitem.quest-fatwa'))
        .filter(function (el) { return cleanSpaces(el.textContent || '').length >= 15; });
      if (blocks.length >= 2) {
        if (!question) question = elementToWaText(blocks[0]);
        if (!answer) answer = elementToWaText(blocks[1]);
      }
    }
    if (!question && !answer) return null;
    let fatwaNo = '';
    let date = '';
    if (item) {
      const ft = Array.prototype.map.call(item.querySelectorAll('.footer-item'), function (s) {
        return cleanSpaces(s.textContent || '');
      }).join(' ');
      const md = ft.match(/\b(\d{1,2}-\d{1,2}-\d{4})\b/);
      if (md) date = md[1];
      const mn = ft.match(/^(\d{3,})/);
      if (mn) fatwaNo = mn[1];
    }
    return {
      title: h2 ? waSafeInline(h2.textContent || '') : '',
      question: stripLeadingLabel(question, 'question'),
      answer: stripTrailingNoise(stripLeadingLabel(answer, 'answer')),
      fatwaNo,
      date
    };
  }

  function parseIslamQaOrg() {
    const c = document.querySelector('#qna_only');
    if (!c) return null;
    const h1 = document.querySelector('h1.qa-title') || document.querySelector('h1');
    const sp = splitQAByMarkers(elementToWaText(c));
    return {
      title: h1 ? waSafeInline(h1.textContent || '') : '',
      question: sp.question,
      answer: sp.answer || stripTrailingNoise(elementToWaText(c)),
      fatwaNo: '',
      date: ''
    };
  }

  function parseFarooqia() {
    const h1 = document.querySelector('h1.kingster-page-title') || document.querySelector('h1.kingster-single-article-title') || document.querySelector('h1');
    const c = document.querySelector('.gdlr-core-text-box-item-content');
    if (!c) return null;
    const sp = splitQAByMarkers(elementToWaText(c));
    return {
      title: h1 ? waSafeInline(h1.textContent || '') : '',
      question: sp.question,
      answer: sp.answer || stripTrailingNoise(elementToWaText(c)),
      fatwaNo: '',
      date: ''
    };
  }

  function parseUsmania() {
    const h1 = document.querySelector('h1.fatwa-title');
    const c = document.querySelector('div.sawal-jawab');
    if (!c) return null;
    const sp = splitQAByMarkers(elementToWaText(c));
    const ansDiv = c.querySelector('div.sawal_jawab');
    const noEl = c.querySelector('a.fatwa_number');
    return {
      title: h1 ? waSafeInline(h1.textContent || '') : '',
      question: sp.question,
      answer: ansDiv ? stripTrailingNoise(elementToWaText(ansDiv)) : sp.answer,
      fatwaNo: noEl ? cleanSpaces(noEl.textContent || '').replace(/[^\d۰-۹٠-٩]/g, '') : '',
      date: ''
    };
  }

  function parseDarulIftaInfo(ld) {
    let question = ld.question || '';
    let answer = ld.answer || '';
    if (!question || !answer) {
      const h2s = document.querySelectorAll('h2');
      for (let i = 0; i < h2s.length; i++) {
        const h = cleanSpaces(h2s[i].textContent || '');
        if (h === 'سوال' || h === 'جواب') {
          const box = h2s[i].parentElement;
          const cont = box ? box.parentElement : null;
          if (!cont) continue;
          const raw = stripLeadingLabel(elementToWaText(cont), h === 'سوال' ? 'question' : 'answer');
          if (h === 'سوال' && !question) question = raw;
          if (h === 'جواب' && !answer) answer = stripTrailingNoise(raw);
        }
      }
    }
    const mainEl = document.querySelector('main') || document.body;
    let mainFlat = mainEl ? cleanSpaces(mainEl.textContent || '').replace(/\s+/g, ' ') : '';
    const relIdx = mainFlat.indexOf('ملتے جلتے');
    if (relIdx !== -1) mainFlat = mainFlat.slice(0, relIdx);
    const mn = mainFlat.match(/فتویٰ\s*نمبر\s*:\s*([^\s|]+)/);
    const md = mainFlat.match(/تاریخ\s*فتویٰ\s*:\s*([0-9A-Za-z\-]+)/);
    const mi = mainFlat.match(/دار\s*الافتاء\s*:\s*(.+?)(?=\s*فتویٰ\s*نمبر|$)/);
    let source = ld.source || (mi ? mi[1].trim() : '');
    if (!source) {
      const sm = location.pathname.match(/^\/d\/([^\/]+)/i);
      const map = {
        onlinefatawa: 'Darul Ifta Jamia Binoria Aalamia',
        darululoomkarachi: 'Darul Ifta Jamia Darul Uloom Karachi',
        ashrafia: 'Darul Ifta Jamia Ashrafia Lahore',
        deobandw: 'Darul Ifta Darul Uloom Waqf Deoband',
        deoband: 'Darul Uloom Deoband — Darul Ifta',
        jamiaturrasheed: 'Al Mufti Online — Jamiatur Rasheed',
        alikhlas: 'Darulifta Al-Ikhlas',
        farooqia: 'Darul Ifta Jamia Farooqia',
        usmaniapsh: 'Darul Ifta Jamia Usmania',
        haqqania: 'Darul Ifta Darul Uloom Haqqania',
        khairulmadaris: 'Darul Ifta Jamia Khair-ul-Madaris',
        ashrafulmadaris: 'Darul Ifta Jamia Ashraful Madaris',
        yaseenulquran: 'Darul Ifta Jamia Darul Uloom Yaseenul Quran',
        daruliftasadiqabad: 'Darul Ifta Sadiqabad'
      };
      if (sm && map[sm[1].toLowerCase()]) source = map[sm[1].toLowerCase()];
    }
    if (!question && !answer) return null;
    return { title: ld.title, question, answer, fatwaNo: mn ? mn[1] : '', date: ld.date || (md ? md[1] : ''), source };
  }

  function parseUrduFatwa() {
    const h1 = document.querySelector('h1');
    const qEl = document.querySelector('section.fatwa-question');
    const aEl = document.querySelector('section.fatwa-answer');
    if (!qEl && !aEl) return null;
    return {
      title: h1 ? waSafeInline(h1.textContent || '') : '',
      question: qEl ? stripLeadingLabel(elementToWaText(qEl), 'question') : '',
      answer: aEl ? stripTrailingNoise(stripLeadingLabel(elementToWaText(aEl), 'answer')) : '',
      fatwaNo: '',
      date: ''
    };
  }

  function parseHadithAnswers() {
    const h1 = document.querySelector('main h1') || document.querySelector('h1');
    const qEl = document.querySelector('section.answer-panel--question .answer-panel__content') || document.querySelector('section.answer-panel--question');
    const aEl = document.querySelector('section.answer-panel--answer .answer-panel__content') || document.querySelector('section.answer-panel--answer');
    if (!qEl && !aEl) return null;
    return {
      title: h1 ? waSafeInline(h1.textContent || '') : '',
      question: qEl ? stripLeadingLabel(elementToWaText(qEl), 'question') : '',
      answer: aEl ? stripTrailingNoise(stripLeadingLabel(elementToWaText(aEl), 'answer')) : '',
      fatwaNo: '',
      date: ''
    };
  }

  function parseSiteSpecific(ld) {
    if (baseDomain === 'darulifta-deoband.com') return parseDeoband();
    if (baseDomain === 'banuri.edu.pk') return parseBanuri();
    if (baseDomain === 'alikhlasonline.com') return parseAlIkhlas();
    if (baseDomain === 'aljamiatulashrafia.in') return parseAlJamiatulAshrafia();
    if (baseDomain === 'askmahad.org') return parseAskMahad();
    if (baseDomain === 'assimalhakeem.net') return parseAssim();
    if (baseDomain === 'binbaz.org.sa') return parseBinBaz();
    if (baseDomain === 'dar-alifta.org') return parseDarAlIfta();
    if (baseDomain === 'darulfiqh.com') return parseDarulFiqh();
    if (baseDomain === 'fatwaqa.com') return parseFatwaQA(ld);
    if (baseDomain === 'islamweb.net') return parseIslamWeb();
    if (baseDomain === 'islamqa.org') return parseIslamQaOrg();
    if (baseDomain === 'farooqia.com') return parseFarooqia();
    if (baseDomain === 'usmaniapsh.com') return parseUsmania();
    if (baseDomain === 'darulifta.info') return parseDarulIftaInfo(ld);
    if (baseDomain === 'urdufatwa.com') return parseUrduFatwa();
    if (baseDomain === 'hadithanswers.com') return parseHadithAnswers();
    if (baseDomain === 'almuftionline.com') {
      const h1 = document.querySelector('h1.urdu-fatwa-title') || document.querySelector('h1');
      if (ld.question && ld.answer) {
        return { title: h1 ? waSafeInline(h1.textContent || '') : ld.title, question: ld.question, answer: ld.answer, fatwaNo: '', date: ld.date };
      }
      const qBox = document.querySelector('section.fatwa-question-box');
      const docBody = document.querySelector('div.fatwa-doc-body');
      if (qBox && docBody) {
        const q = stripLeadingLabel(elementToWaText(qBox), 'question');
        const sp = splitQAByMarkers(elementToWaText(docBody));
        if (q && sp.answer) return { title: h1 ? waSafeInline(h1.textContent || '') : '', question: q, answer: sp.answer, fatwaNo: '', date: ld.date };
      }
      const tbls = document.querySelectorAll('table');
      if (tbls.length >= 2) {
        const q = stripLeadingLabel(elementToWaText(tbls[0]), 'question');
        const a = stripTrailingNoise(stripLeadingLabel(elementToWaText(tbls[tbls.length - 1]), 'answer'));
        if (q.length >= 10 && a.length >= 15) return { title: h1 ? waSafeInline(h1.textContent || '') : ld.title, question: q, answer: a, fatwaNo: '', date: ld.date };
      }
    }
    if (baseDomain === 'thefatwa.com') {
      const u = document.querySelector('#UmairID');
      if (u) {
        const sp = splitQAByMarkers(elementToWaText(u));
        if (sp.question && sp.answer) return { title: ld.title, question: sp.question, answer: sp.answer, fatwaNo: '', date: ld.date };
      }
    }
    if (baseDomain === 'forum.mohaddis.com') {
      const h1 = document.querySelector('h1.p-title-value');
      const msgs = document.querySelectorAll('article.message .bbWrapper');
      if (msgs.length >= 2) {
        return { title: h1 ? waSafeInline(h1.textContent || '') : '', question: elementToWaText(msgs[0]), answer: elementToWaText(msgs[1]), fatwaNo: '', date: '' };
      }
    }
    if (baseDomain === 'seekersguidance.org') {
      const c = document.querySelector('article .entry-content') || document.querySelector('.entry-content');
      const h1 = document.querySelector('h1.post-title.entry-title') || document.querySelector('h1');
      if (c) {
        const sp = splitQAByMarkers(elementToWaText(c));
        return { title: h1 ? waSafeInline(h1.textContent || '') : '', question: sp.question, answer: sp.answer || stripTrailingNoise(elementToWaText(c)), fatwaNo: '', date: ld.date };
      }
    }
    if (baseDomain === 'fatwa-online.com') {
      const art = document.querySelector('#primary article') || document.querySelector('main article');
      if (art) {
        const h1 = art.querySelector('h1.entry-title, header h1, h1');
        const c = art.querySelector('.entry-content');
        if (c) {
          const sp = splitQAByMarkers(elementToWaText(c));
          return { title: h1 ? waSafeInline(h1.textContent || '') : '', question: sp.question, answer: sp.answer || stripTrailingNoise(elementToWaText(c)), fatwaNo: '', date: ld.date };
        }
      }
    }
    if (baseDomain === 'muftisays.com') {
      const h1 = document.querySelector('h1.my-3') || document.querySelector('h1');
      const cardBody = document.querySelector('.card-body');
      const wrap = document.querySelector('main') || (cardBody && cardBody.parentElement ? cardBody.parentElement.parentElement : null) || document.body;
      let q = '';
      if (wrap) {
        const sp = splitQAByMarkers(elementToWaText(wrap));
        q = sp.question;
        if (!q) {
          const tbls = document.querySelectorAll('table');
          for (let i = 0; i < tbls.length; i++) {
            const tx = elementToWaText(tbls[i]);
            if (tx.length >= 40 && !/Categories|Death - Janaazah/i.test(tx)) {
              q = tx;
              break;
            }
          }
        }
      }
      if (cardBody || q) {
        return { title: h1 ? waSafeInline(h1.textContent || '') : '', question: q, answer: cardBody ? elementToWaText(cardBody) : '', fatwaNo: '', date: '' };
      }
    }
    if (baseDomain === 'darulihsan.com') {
      const c = document.querySelector('.itemFullText');
      if (c) {
        const sp = splitQAByMarkers(elementToWaText(c));
        return { title: ld.title, question: sp.question, answer: sp.answer || stripTrailingNoise(elementToWaText(c)), fatwaNo: '', date: ld.date };
      }
    }
    if (baseDomain === 'fatwa.org.au') {
      const c = document.querySelector('.WordSection1');
      if (c) {
        const sp = splitQAByMarkers(elementToWaText(c));
        return { title: ld.title, question: sp.question, answer: sp.answer, fatwaNo: '', date: '' };
      }
    }
    if (baseDomain === 'askourimam.com') {
      const c = document.querySelector('#content .col-sm-9') || document.querySelector('.col-sm-9');
      const h1 = document.querySelector('#content h1, h1');
      if (c) {
        const sp = splitQAByMarkers(elementToWaText(c));
        return { title: h1 ? waSafeInline(h1.textContent || '') : '', question: sp.question, answer: sp.answer || stripTrailingNoise(elementToWaText(c)), fatwaNo: '', date: '' };
      }
    }
    if (baseDomain === 'themufti.com') {
      const c = document.querySelector('.the_content_wrapper') || document.querySelector('.post-wrapper-content');
      const h1 = document.querySelector('h1.entry-title, h1');
      if (c) {
        const sp = splitQAByMarkers(elementToWaText(c));
        return { title: h1 ? waSafeInline(h1.textContent || '') : ld.title, question: sp.question, answer: sp.answer || stripTrailingNoise(elementToWaText(c)), fatwaNo: '', date: ld.date };
      }
    }
    if (baseDomain === 'binbayyah.net') {
      const c = document.querySelector('.post .entry') || document.querySelector('.entry');
      const h = document.querySelector('.post h2, .post h1, h1');
      if (c) {
        const sp = splitQAByMarkers(elementToWaText(c));
        return { title: h ? waSafeInline(h.textContent || '') : '', question: sp.question, answer: sp.answer || stripTrailingNoise(elementToWaText(c)), fatwaNo: '', date: '' };
      }
    }
    if (baseDomain === 'albalagh.net') {
      const c = document.querySelector('.elementor-widget-theme-post-content') || document.querySelector('.entry-content');
      const h1 = document.querySelector('h1.elementor-heading-title, h1');
      if (c) {
        const sp = splitQAByMarkers(elementToWaText(c));
        return { title: h1 ? waSafeInline(h1.textContent || '') : ld.title, question: sp.question, answer: sp.answer || stripTrailingNoise(elementToWaText(c)), fatwaNo: '', date: ld.date };
      }
    }
    return null;
  }

  function extractByDomLabels() {
    const out = { question: '', answer: '' };
    const qLblRe = /^(?:السؤال|نص\s*السؤال|السوال|سوال|الاستفتاء|استفتاء|Question(?:\s*(?:#|No\.?|ID)\s*[:：]?\s*\d+)?|Inquiry)\s*[:：\-–—]*$/i;
    const aLblRe = /^(?:الجواب|نص\s*الجواب|الاجابة|الإجابة|جواب|Answer(?:\s*(?:#|No\.?|ID)\s*[:：]?\s*\d+)?|Response)\s*[:：\-–—]*$/i;

    const nodes = document.querySelectorAll('h2, h3, h4, h5, strong, b, td, th, span, div');
    let qEl = null;
    let aEl = null;
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (!el || isNoiseElement(el) || hasBadAncestor(el)) continue;
      if (el.children.length > 2) continue;
      const t = normalizeMarkers(cleanSpaces(el.textContent || '')).replace(/[\*_]/g, '').trim();
      if (!t || t.length > 35) continue;
      if (!qEl && qLblRe.test(t)) qEl = el;
      else if (qEl && !aEl && aLblRe.test(t)) {
        aEl = el;
        break;
      } else if (!qEl && !aEl && aLblRe.test(t)) {
        aEl = el;
      }
    }

    function sectionTextForLabel(lblEl, stopEl, otherEl) {
      if (!lblEl) return '';
      let cur = lblEl;
      for (let up = 0; up < 3 && cur && cur.parentElement; up++) {
        const par = cur.parentElement;
        const hitsStop = stopEl && par.contains(stopEl);
        const hitsOther = otherEl && par.contains(otherEl);
        if (hitsStop || hitsOther) {
          const collected = [];
          let sib = cur.nextElementSibling;
          while (sib && (!stopEl || (sib !== stopEl && !sib.contains(stopEl)))) {
            if (!isNoiseElement(sib) && !hasBadAncestor(sib)) {
              const st = elementToWaText(sib);
              if (st && !looksLikeRelatedList(st)) collected.push(st);
            }
            sib = sib.nextElementSibling;
          }
          const joined = cleanSpaces(collected.join('\n\n'));
          if (joined.length >= 12) return joined;
          break;
        }
        const parText = elementToWaText(par);
        if (parText.length >= 25 && parText.length < 18000 && !looksLikeRelatedList(parText)) {
          if (up >= 1) return parText;
        }
        cur = par;
      }
      if (lblEl.tagName.toLowerCase() === 'td') {
        const tr = lblEl.parentElement;
        if (tr && tr.nextElementSibling) {
          const nt = elementToWaText(tr.nextElementSibling);
          if (nt.length >= 12 && !looksLikeRelatedList(nt)) return nt;
        }
      }
      const nextSib = lblEl.nextElementSibling;
      if (nextSib && !isNoiseElement(nextSib)) {
        const nt = elementToWaText(nextSib);
        if (nt.length >= 12 && !looksLikeRelatedList(nt)) return nt;
      }
      return '';
    }

    if (qEl) out.question = stripLeadingLabel(sectionTextForLabel(qEl, aEl, null), 'question');
    if (aEl) out.answer = stripTrailingNoise(stripLeadingLabel(sectionTextForLabel(aEl, null, qEl), 'answer'));
    return out;
  }

  function extractTitle(preferred, jsonTitle) {
    if (preferred && !isBadTitle(preferred)) return waSafeInline(preferred);
    const hSels = ['h1.fq-title', 'h1.urdu-fatwa-title', 'h1.fatwa-title', 'h1.qa-title', 'h1.entry-title', 'h1.post-title', 'h1.article-title', 'article h1', 'main h1', 'h1'];
    for (let i = 0; i < hSels.length; i++) {
      const nodes = document.querySelectorAll(hSels[i]);
      for (let j = 0; j < nodes.length; j++) {
        const el = nodes[j];
        if (!el || isNoiseElement(el) || hasBadAncestor(el)) continue;
        const t = waSafeInline(el.textContent || '');
        if (!isBadTitle(t)) return t;
      }
    }
    if (jsonTitle && !isBadTitle(jsonTitle)) return jsonTitle;
    const og = document.querySelector('meta[property="og:title"]');
    if (og && og.content) {
      const t = waSafeInline(og.content.split(/\s*[|\-–—]\s*/)[0]);
      if (!isBadTitle(t)) return t;
    }
    const dt = waSafeInline(String(document.title || '').split(/\s*[|\-–—]\s*/)[0]);
    if (!isBadTitle(dt)) return dt;
    return '';
  }

  function extractFatwaNo(preferred, fullText) {
    if (preferred) return preferred;
    const textPatterns = [
      /(?:فتویٰ\s*نمبر|فتوی\s*نمبر|سوال\s*نمبر|حوالہ\s*نمبر)\s*[:：\-–—]?\s*([\d۰-۹٠-٩][\d۰-۹٠-٩\-\/]{1,18})/i,
      /(?:رقم\s*الفتوى|الفتوى\s*رقم|رقم\s*السؤال)\s*[:：\-–—]?\s*([\d۰-۹٠-٩][\d۰-۹٠-٩\-\/]{1,18})/i,
      /(?:Fatwa\s*(?:No\.?|Number|ID|#)|Question\s*(?:No\.?|ID|#)|Answer\s*ID)\s*[:：\-–—]?\s*(\d[\d\-\/]{1,18})/i
    ];
    for (let i = 0; i < textPatterns.length; i++) {
      const m = String(fullText || '').match(textPatterns[i]);
      if (m && m[1]) return m[1];
    }
    const urlMatch = (location.pathname + location.search).match(/(?:fatwa|question|questionID|answer|answers|readquestion|node|id|qas_id|qid|f)[\/=_-](\d{2,14})/i)
      || location.pathname.match(/\/(\d{3,14})(?:\/|$)/);
    return urlMatch ? urlMatch[1] : '';
  }

  function extractDate(preferred, jsonDate) {
    if (preferred) return preferred;
    const el = document.querySelector('time[datetime], .entry-date, .post-date, .fatwa-date, .published, [itemprop="datePublished"]');
    if (el && !hasBadAncestor(el)) {
      const dt = el.getAttribute('datetime');
      if (dt && /^\d{4}-\d{2}-\d{2}/.test(dt)) return dt.slice(0, 10);
      const txt = waSafeInline(el.textContent || '');
      const md = txt.match(/\b(\d{4}-\d{2}-\d{2}|\d{1,2}\s+[A-Za-z]+\s+\d{4}|[A-Za-z]+\s+\d{1,2},?\s+\d{4}|\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})\b/);
      if (md) return md[1];
    }
    return jsonDate || '';
  }

  function detectLang(sample, title) {
    const s = String(sample || '');
    const t = String(title || '');
    const devaChars = (s.match(/[\u0900-\u097F]/g) || []).length;
    const tArabic = (t.match(/[\u0600-\u06FF]/g) || []).length;
    const tLatin = (t.match(/[A-Za-z]/g) || []).length;
    const arabicChars = (s.match(/[\u0600-\u06FF]/g) || []).length;
    const latinChars = (s.match(/[A-Za-z]/g) || []).length;
    if (devaChars >= 12 && devaChars >= latinChars * 0.5 && devaChars >= arabicChars) return 'hi';
    const titleIsEnglish = tLatin >= 8 && tArabic < 3;
    const threshold = titleIsEnglish ? 2.0 : 0.7;
    if (arabicChars > 10 && arabicChars >= latinChars * threshold) {
      const urduOnly = (s.match(/[ٹڈڑںےگچپژکۂھۓہ]/g) || []).length;
      const urduWords = (s.match(/(?:^|\s)(?:ہے|ہیں|نہیں|اور|کو|کا|کی|کے|میں|سوال|جواب|فتویٰ|فتوی|دارالافتاء|ہوتے|کرنے|والے|صاحب|گیا)(?=\s|$|[۔،؟])/g) || []).length;
      if (urduOnly >= 3 || urduWords >= 2) return 'ur';
      return 'ar';
    }
    return 'en';
  }

  function getLabels(lang) {
    if (lang === 'hi') {
      return {
        q: 'सवाल', a: 'जवाब', no: 'फ़तवा नंबर', src: 'दारुल इफ़्ता', date: 'तारीख़', link: 'असल लिंक',
        copiedQ: 'सवाल कॉपी हो गया', copiedA: 'जवाब कॉपी हो गया', copiedBoth: 'सवाल व जवाब कॉपी हो गए',
        missingQ: 'सवाल नहीं मिला', missingA: 'जवाब नहीं मिला', copyFail: 'कॉपी नहीं हो सका',
        linkOn: 'लिंक शामिल है', linkOff: 'लिंक बंद है'
      };
    }
    if (lang === 'ur') {
      return {
        q: 'سوال', a: 'جواب', no: 'فتویٰ نمبر', src: 'دارالافتاء', date: 'تاریخ', link: 'اصل ربط',
        copiedQ: 'سوال کاپی ہو گیا', copiedA: 'جواب کاپی ہو گیا', copiedBoth: 'سوال و جواب کاپی ہو گئے',
        missingQ: 'سوال نہیں ملا', missingA: 'جواب نہیں ملا', copyFail: 'کاپی نہیں ہو سکا',
        linkOn: 'ربط شامل ہے', linkOff: 'ربط بند ہے'
      };
    }
    if (lang === 'ar') {
      return {
        q: 'السؤال', a: 'الجواب', no: 'رقم الفتوى', src: 'المصدر', date: 'التاريخ', link: 'الرابط الأصلي',
        copiedQ: 'تم نسخ السؤال', copiedA: 'تم نسخ الجواب', copiedBoth: 'تم نسخ السؤال والجواب',
        missingQ: 'السؤال غير موجود', missingA: 'الجواب غير موجود', copyFail: 'تعذّر النسخ',
        linkOn: 'مع الرابط', linkOff: 'بدون رابط'
      };
    }
    return {
      q: 'Question', a: 'Answer', no: 'Fatwa No', src: 'Source', date: 'Date', link: 'Original Link',
      copiedQ: 'Question copied', copiedA: 'Answer copied', copiedBoth: 'Q & A copied',
      missingQ: 'Question not found', missingA: 'Answer not found', copyFail: 'Copy failed',
      linkOn: 'Link ON', linkOff: 'Link OFF'
    };
  }

  function extractFatwaData() {
    const ld = extractFromJsonLd();
    const spec = parseSiteSpecific(ld) || {};

    let title = spec.title || '';
    let question = spec.question || '';
    let answer = spec.answer || '';
    let source = spec.source || defaultSourceName;

    if (!question && ld.question) question = ld.question;
    if (!answer && ld.answer) answer = ld.answer;

    if (!question || !answer) {
      const domLbl = extractByDomLabels();
      if (!question && domLbl.question) question = domLbl.question;
      if (!answer && domLbl.answer) answer = domLbl.answer;
    }

    let containerText = '';
    if (!question || !answer) {
      const cSels = ['#qna_only', '.entry-content', '.the_content_wrapper', '.elementor-widget-theme-post-content', '.post-content', '.article-content', '.fatwa-content', '.fatwa-detail', '.post .entry', '.post-inner', '[itemprop="articleBody"]', 'article', 'main', '[role="main"]'];
      for (let i = 0; i < cSels.length; i++) {
        const nodes = document.querySelectorAll(cSels[i]);
        for (let j = 0; j < nodes.length; j++) {
          const el = nodes[j];
          if (!el || isNoiseElement(el) || hasBadAncestor(el)) continue;
          const txt = elementToWaText(el);
          if (txt.length >= 40 && !looksLikeRelatedList(txt)) {
            if (!containerText) containerText = txt;
            const sp = splitQAByMarkers(txt);
            if (!question && sp.question) question = sp.question;
            if (!answer && sp.answer) answer = sp.answer;
            if (question && answer) break;
          }
        }
        if (question && answer) break;
      }
    }

    question = stripLeadingLabel(question, 'question');
    answer = stripTrailingNoise(stripLeadingLabel(answer, 'answer'));
    if (looksLikeRelatedList(question)) question = '';
    if (looksLikeRelatedList(answer)) answer = '';
    if (!question && !answer && containerText && !looksLikeRelatedList(containerText)) {
      answer = stripTrailingNoise(containerText);
    }

    title = extractTitle(title, ld.title);
    const bodyText = document.body ? (document.body.innerText || document.body.textContent || '').slice(0, 1500) : '';
    const fatwaNo = extractFatwaNo(spec.fatwaNo || '', [title, containerText.slice(0, 600), bodyText].join(' '));
    const date = extractDate(spec.date || '', ld.date);
    const lang = detectLang([title, question, answer, containerText].join(' '), title);

    return { title, source, fatwaNo, date, question, answer, lang, url: location.href };
  }

  function normCompare(s) {
    return String(s || '').replace(/[\*_:\s،۔؟?!.,;:\-–—]+/g, '').toLowerCase();
  }

  function formatWhatsApp(data, mode, includeLink) {
    const L = getLabels(data.lang);
    const lines = [];
    const showTitle = data.title && !isBadTitle(data.title) && (
      mode === 'answer' || normCompare(data.title) !== normCompare(data.question)
    );
    if (showTitle) {
      lines.push('📜 *' + waSafeInline(data.title) + '*');
      lines.push(SEP_LINE);
    }
    const meta = [];
    if (data.fatwaNo) meta.push('🔢 *' + L.no + ':* ' + data.fatwaNo);
    if (data.source) meta.push('🕌 *' + L.src + ':* ' + data.source);
    if (data.date && mode !== 'question') meta.push('📅 *' + L.date + ':* ' + data.date);
    if (meta.length) lines.push(meta.join('\n'));

    if (mode === 'question') {
      if (!data.question) return '';
      if (lines.length) lines.push('');
      lines.push('*❓ ' + L.q + ':*');
      lines.push(data.question);
    } else if (mode === 'answer') {
      if (!data.answer) return '';
      if (lines.length) lines.push('');
      lines.push('*📝 ' + L.a + ':*');
      lines.push(data.answer);
    } else {
      if (!data.question && !data.answer) return '';
      if (data.question) {
        if (lines.length) lines.push('');
        lines.push('*❓ ' + L.q + ':*');
        lines.push(data.question);
      }
      if (data.question && data.answer) {
        lines.push('');
        lines.push(SEP_LINE);
      }
      if (data.answer) {
        lines.push('');
        lines.push('*📝 ' + L.a + ':*');
        lines.push(data.answer);
      }
    }

    if (includeLink) {
      lines.push('');
      lines.push(SEP_LINE);
      lines.push('🔗 *' + L.link + ':*\n' + data.url);
    }
    return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  function readIncludeLink() {
    try {
      if (typeof GM_getValue === 'function') return GM_getValue(PREF_LINK_KEY, false) === true;
    } catch (e) {}
    try {
      const s = localStorage.getItem(PREF_LINK_KEY);
      if (s === '1' || s === 'true') return true;
    } catch (e) {}
    return false;
  }

  function saveIncludeLink(val) {
    try {
      if (typeof GM_setValue === 'function') {
        GM_setValue(PREF_LINK_KEY, Boolean(val));
        return;
      }
    } catch (e) {}
    try {
      localStorage.setItem(PREF_LINK_KEY, val ? '1' : '0');
    } catch (e) {}
  }

  function legacyCopy(text) {
    try {
      const prev = document.activeElement;
      const sx = window.scrollX || 0;
      const sy = window.scrollY || 0;
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0;font-size:16px;';
      document.body.appendChild(ta);
      try { ta.focus({ preventScroll: true }); } catch (e) { ta.focus(); }
      ta.select();
      ta.setSelectionRange(0, text.length);
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      if (prev && typeof prev.focus === 'function' && prev !== document.body) {
        try { prev.focus({ preventScroll: true }); } catch (e) {}
      }
      window.scrollTo(sx, sy);
      return ok;
    } catch (e) {
      return false;
    }
  }

  async function writeClipboard(text) {
    if (!text) return false;
    try {
      if (typeof GM_setClipboard === 'function') {
        GM_setClipboard(text, 'text');
        return true;
      }
    } catch (e) {}
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {}
    }
    return legacyCopy(text);
  }

  const ICONS = {
    question: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M9.5 9a2.5 2.5 0 0 1 4.9.7c0 1.4-2.4 1.8-2.4 3.3"/><line x1="12" y1="15.5" x2="12.01" y2="15.5"/></svg>',
    answer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
    both: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    linkOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    linkOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/><line x1="3" y1="3" x2="21" y2="21"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    fail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
  };

  function mountDock() {
    if (!document.body || document.getElementById(HOST_ID) || isCloudflareChallenge()) return;

    const host = document.createElement('div');
    host.id = HOST_ID;
    host.style.cssText = 'all:initial;position:fixed;inset:0;pointer-events:none;z-index:2147483646;';
    const shadow = host.attachShadow({ mode: 'open' });

    const style = document.createElement('style');
    style.textContent = [
      ':host{all:initial;--safe-bottom:env(safe-area-inset-bottom,0px);--safe-bottom:max(env(safe-area-inset-bottom,0px),var(--wta-safe-area-inset-bottom,0px));--safe-right:env(safe-area-inset-right,0px);--safe-right:max(env(safe-area-inset-right,0px),var(--wta-safe-area-inset-right,0px));--bg:rgba(255,255,255,0.92);--bd:rgba(4,120,87,0.28);--fg:#064E3B;--muted:#64748B;--hover:rgba(4,120,87,0.12);--div:rgba(4,120,87,0.16);--accent:#047857;--toast-bg:#0D1B14;--toast-fg:#FFFFFF;--shadow:0 4px 14px rgba(6,78,59,0.2)}',
      '@media(prefers-color-scheme:dark){:host{--bg:rgba(19,28,49,0.92);--bd:rgba(16,185,129,0.38);--fg:#A7F3D0;--muted:#94A3B8;--hover:rgba(16,185,129,0.18);--div:rgba(16,185,129,0.22);--accent:#10B981;--toast-bg:#F8FAFC;--toast-fg:#0B1120;--shadow:0 4px 16px rgba(0,0,0,0.45)}}',
      '.wrap{position:fixed;right:max(10px,var(--safe-right));bottom:max(12px,var(--safe-bottom));display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:none;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Naskh Arabic",Arial,sans-serif}',
      '.dock{pointer-events:auto;display:flex;flex-direction:column;align-items:center;gap:1px;padding:3px;border-radius:9999px;background:var(--bg);border:1px solid var(--bd);box-shadow:var(--shadow);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);touch-action:none;user-select:none;-webkit-user-select:none;opacity:0.86;transition:opacity .16s ease}',
      '.dock:hover,.dock:focus-within,.dock.dragging{opacity:1}',
      '.btn{appearance:none;border:0;background:transparent;color:var(--fg);width:30px;height:30px;min-width:30px;min-height:30px;border-radius:9999px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;transition:background-color .14s ease,transform .1s ease,color .14s ease}',
      '.btn svg{width:15px;height:15px;display:block;pointer-events:none}',
      '.btn:hover{background:var(--hover)}',
      '.btn:active{transform:scale(0.9)}',
      '.btn:focus-visible{outline:2px solid var(--accent);outline-offset:1px}',
      '.btn-both{background:var(--accent);color:#FFFFFF}',
      '.btn-both:hover{background:#065F46}',
      '.btn-link-on{color:var(--accent);background:rgba(4,120,87,0.1)}',
      '.btn-link-off{color:var(--muted);opacity:0.75}',
      '.btn[data-state="ok"]{background:#059669;color:#FFFFFF}',
      '.btn[data-state="err"]{background:#B91C1C;color:#FFFFFF}',
      '.sep{width:16px;height:1px;background:var(--div);pointer-events:none}',
      '.toast{pointer-events:none;max-width:210px;padding:5px 9px;border-radius:8px;background:var(--toast-bg);color:var(--toast-fg);font-size:11px;font-weight:700;line-height:1.3;box-shadow:0 3px 10px rgba(0,0,0,0.22);opacity:0;transform:translateY(3px);transition:opacity .16s ease,transform .16s ease;text-align:center}',
      '.toast.show{opacity:1;transform:translateY(0)}',
      '.toast.err{background:#B91C1C;color:#FFFFFF}',
      '@media(pointer:coarse){.btn{width:32px;height:32px;min-width:32px;min-height:32px}.btn svg{width:15px;height:15px}}',
      '@media(prefers-reduced-motion:reduce){.btn,.dock,.toast{transition:none}}'
    ].join('');

    const wrap = document.createElement('div');
    wrap.className = 'wrap';
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');

    const dock = document.createElement('div');
    dock.className = 'dock';
    dock.setAttribute('role', 'toolbar');
    dock.setAttribute('aria-label', 'WhatsApp Fatwa Copy');

    const makeBtn = function (mode, label, iconKey, extraClass) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn' + (extraClass ? ' ' + extraClass : '');
      b.setAttribute('data-mode', mode);
      b.setAttribute('aria-label', label);
      b.setAttribute('title', label);
      b.innerHTML = ICONS[iconKey];
      return b;
    };

    const btnQ = makeBtn('question', 'Copy Question (WhatsApp)', 'question', '');
    const btnA = makeBtn('answer', 'Copy Answer (WhatsApp)', 'answer', '');
    const btnBoth = makeBtn('both', 'Copy Q & A (WhatsApp)', 'both', 'btn-both');

    let includeLink = readIncludeLink();
    const btnLink = makeBtn('toggle-link', includeLink ? 'Include Link: ON' : 'Include Link: OFF', includeLink ? 'linkOn' : 'linkOff', includeLink ? 'btn-link-on' : 'btn-link-off');
    btnLink.setAttribute('aria-pressed', includeLink ? 'true' : 'false');

    const syncLinkBtn = function () {
      btnLink.innerHTML = includeLink ? ICONS.linkOn : ICONS.linkOff;
      btnLink.className = 'btn ' + (includeLink ? 'btn-link-on' : 'btn-link-off');
      btnLink.setAttribute('aria-pressed', includeLink ? 'true' : 'false');
      const lbl = includeLink ? 'Include Link: ON' : 'Include Link: OFF';
      btnLink.setAttribute('aria-label', lbl);
      btnLink.setAttribute('title', lbl);
    };

    const makeSep = function () {
      const s = document.createElement('div');
      s.className = 'sep';
      return s;
    };

    dock.appendChild(btnQ);
    dock.appendChild(makeSep());
    dock.appendChild(btnA);
    dock.appendChild(makeSep());
    dock.appendChild(btnBoth);
    dock.appendChild(makeSep());
    dock.appendChild(btnLink);

    wrap.appendChild(toast);
    wrap.appendChild(dock);
    shadow.appendChild(style);
    shadow.appendChild(wrap);
    document.body.appendChild(host);

    const posKey = 'yasin-wa-dock-pos';
    function clampWrap(rightPx, bottomPx) {
      const vw = window.innerWidth || 360;
      const vh = window.innerHeight || 640;
      const r = Math.max(6, Math.min(vw - 44, rightPx));
      const b = Math.max(8, Math.min(vh - 150, bottomPx));
      wrap.style.right = 'max(' + Math.round(r) + 'px, var(--safe-right))';
      wrap.style.bottom = 'max(' + Math.round(b) + 'px, var(--safe-bottom))';
      return { r: Math.round(r), b: Math.round(b) };
    }

    try {
      const saved = JSON.parse(sessionStorage.getItem(posKey) || 'null');
      if (saved && typeof saved.r === 'number' && typeof saved.b === 'number') {
        clampWrap(saved.r, saved.b);
      }
    } catch (e) {}

    let dragState = null;
    let suppressClick = false;
    dock.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const rect = wrap.getBoundingClientRect();
      dragState = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startRight: (window.innerWidth || 360) - rect.right,
        startBottom: (window.innerHeight || 640) - rect.bottom,
        moved: false
      };
    });

    window.addEventListener('pointermove', function (e) {
      if (!dragState || e.pointerId !== dragState.id) return;
      const dx = dragState.startX - e.clientX;
      const dy = dragState.startY - e.clientY;
      if (!dragState.moved && Math.hypot(dx, dy) > 8) {
        dragState.moved = true;
        dock.classList.add('dragging');
      }
      if (dragState.moved) clampWrap(dragState.startRight + dx, dragState.startBottom + dy);
    }, { passive: true });

    window.addEventListener('pointerup', function (e) {
      if (!dragState || e.pointerId !== dragState.id) return;
      if (dragState.moved) {
        suppressClick = true;
        setTimeout(function () { suppressClick = false; }, 120);
        const rect = wrap.getBoundingClientRect();
        const saved = clampWrap((window.innerWidth || 360) - rect.right, (window.innerHeight || 640) - rect.bottom);
        try { sessionStorage.setItem(posKey, JSON.stringify(saved)); } catch (err) {}
      }
      dock.classList.remove('dragging');
      dragState = null;
    });

    window.addEventListener('pointercancel', function () {
      dock.classList.remove('dragging');
      dragState = null;
    });

    let toastTimer = null;
    const btnTimers = new WeakMap();

    function showToast(msg, isErr) {
      clearTimeout(toastTimer);
      toast.textContent = msg;
      toast.classList.toggle('err', Boolean(isErr));
      toast.classList.add('show');
      toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1700);
    }

    function flashButton(btn, iconKey, ok) {
      clearTimeout(btnTimers.get(btn));
      btn.setAttribute('data-state', ok ? 'ok' : 'err');
      btn.innerHTML = ok ? ICONS.check : ICONS.fail;
      btnTimers.set(btn, setTimeout(function () {
        btn.removeAttribute('data-state');
        btn.innerHTML = ICONS[iconKey];
      }, 1400));
    }

    btnLink.addEventListener('click', function () {
      if (suppressClick) return;
      includeLink = !includeLink;
      saveIncludeLink(includeLink);
      syncLinkBtn();
      const lang = detectLang(document.body ? (document.body.innerText || document.body.textContent || '').slice(0, 400) : '');
      const L = getLabels(lang);
      showToast(includeLink ? L.linkOn : L.linkOff, false);
    });

    [btnQ, btnA, btnBoth].forEach(function (btn) {
      const mode = btn.getAttribute('data-mode');
      btn.addEventListener('click', async function () {
        if (suppressClick) return;
        const data = extractFatwaData();
        const L = getLabels(data.lang);
        const formatted = formatWhatsApp(data, mode, includeLink);
        if (!formatted) {
          flashButton(btn, mode, false);
          showToast(mode === 'question' ? L.missingQ : L.missingA, true);
          return;
        }
        const ok = await writeClipboard(formatted);
        if (ok) {
          flashButton(btn, mode, true);
          showToast(mode === 'question' ? L.copiedQ : mode === 'answer' ? L.copiedA : L.copiedBoth, false);
        } else {
          flashButton(btn, mode, false);
          showToast(L.copyFail, true);
        }
      });
    });
  }

  mountDock();

  let remountQueued = false;
  const obs = new MutationObserver(function () {
    if (remountQueued || document.getElementById(HOST_ID)) return;
    remountQueued = true;
    requestAnimationFrame(function () {
      remountQueued = false;
      mountDock();
    });
  });
  if (document.documentElement) {
    obs.observe(document.documentElement, { childList: true });
  }
})();
