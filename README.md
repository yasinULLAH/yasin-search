# Yasin Islamic Search

Single-file HTML apps for searching Islamic Q&A and Fatawa websites through Google, using `site:` filters joined with the `|` (OR) operator.

## Files

- `YasinSearch.HTML` — core version
- `YasinSearch2.HTML` — extended site list
- `YasinSearch3.HTML` — latest variant

## Usage

Open any of the `.HTML` files in a browser, enter a query, and click **Search**. The app opens a centered Google popup using a query like:

```text
(query) AND (site:site1.com | site:site2.com | site:site3.com)
```
