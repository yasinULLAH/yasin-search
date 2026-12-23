# Yasin Islamic Search

Single-file HTML app for searching Islamic Q&A and Fatawa websites through Google, using `site:` filters joined with `|` (OR), plus an AI Summary research prompt launcher for Google AI Mode (Gemini), Perplexity, and ChatGPT. It is also an installable offline-capable PWA.

## Files

- `index.html` — main application (search, sources directory, hubs, history/saved, settings, AI launcher, PWA install UI)
- `fatwa_websites_directory.json` — reference directory of Islamic fatwa websites
- `build pwa make html app offline and installable yasin best working re-run this for updates best for html only Yasin best.pyw` — PWA builder (icons, manifest, service worker, offline page, version bump)

Generated PWA files (do not edit by hand): `manifest.json`, `sw.js`, `pwa-register.js`, `offline.html`, `version.json`, `favicon.ico`, `apple-touch-icon.png`, `icon-*.png`.

## Usage

Open `index.html` in a browser, enter a query, then use one of:

- **Search N Sites on Google** — restricted `site:` search across selected sources
- **Google AI Summary + Sources** — builds the sect-scoped fatwa research prompt and offers direct Google AI launch or copy-and-paste Gemini mode
- **Normal Google Search** — unrestricted `google.com/search?q=...`
- **Perplexity AI / ChatGPT Search** — one-tap launch with the research prompt
- **Install App** (header or Settings → Install as App) — installs the PWA on supported browsers

## PWA build / updates

The PWA is built with the bundled `.pyw` script. After changing `index.html` or the app, double-click the script inside this project folder (or run `python "<script-name>.pyw"`). It will:

- bump `version.json` and `sw.js` so installed clients receive the update,
- refresh the precache file list, icons, manifest, offline page, and `pwa-register.js`,
- preserve your custom `manifest.json` branding on future rebuilds,
- inject the manifest and service-worker registration tags into `index.html` once.

Note: install prompts and service workers require **HTTPS** or **localhost**. On plain HTTP only the manual install guide is shown.
