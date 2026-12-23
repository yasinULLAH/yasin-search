# Yasin Islamic Search

Single-file HTML app for searching Islamic Q&A and Fatawa websites through Google, using `site:` filters joined with `|` (OR), plus an AI Summary research prompt launcher for Google AI Mode (Gemini), Perplexity, and ChatGPT.

## Files

- `index.HTML` — main application (search, sources directory, hubs, history/saved, settings, AI launcher)
- `fatwa_websites_directory.json` — reference directory of Islamic fatwa websites

## Usage

Open `index.HTML` in a browser, enter a query, then use one of:

- **Search N Sites on Google** — restricted `site:` search across selected sources
- **Google AI Summary + Sources** — builds the sect-scoped fatwa research prompt and offers direct Google AI launch or copy-and-paste Gemini mode
- **Normal Google Search** — unrestricted `google.com/search?q=...`
- **Perplexity AI / ChatGPT Search** — one-tap launch with the research prompt
