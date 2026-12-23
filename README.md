# Yasin Islamic Search

Single-file HTML app for searching Islamic Q&A and Fatawa websites through Google, using `site:` filters joined with the `|` (OR) operator.

## File

- `YasinSearch.HTML` — core version (kept as the best variant)

## Usage

Open `YasinSearch.HTML` in a browser, enter a query, and click **Search**. The app opens a centered Google popup using a query like:

```text
(query) AND (site:site1.com | site:site2.com | site:site3.com)
```
