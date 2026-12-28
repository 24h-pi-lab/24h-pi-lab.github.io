# 24h-pi-lab.github.io

Official static site for **24h_pi_lab / 24h.pi.lab** — GitHub Pages, zero build step, zero external requests.
Live: <https://24h-pi-lab.github.io/>

## Pages

| Path | What it is |
|---|---|
| `index.html` | Main landing & funnel (EN default + KR/EN toggle). L0 free (GitHub script, `/sample/`) → L1 paid guide (Gumroad EN $9 / KR ₩12,000). |
| `sample/index.html` | Free sample chapter — Part 1 & 2 of the English Edition (role separation + Raspberry Pi 5 starter kit). |
| `blog/index.html` | Blog index (lab logs & build notes). |
| `blog/pi-5-24-7-cron-ai-digest.html` | Post #1 — the Lab #1 code, cron, failures, cost structure (1,500+ words EN). |
| `gear/index.html` | Gear / parts list placeholder (EN/KR toggle). Affiliate link slots + disclosure placeholders ready for Amazon Associates / Coupang Partners. |
| `about/index.html` | About the lab (brand independence, rules, AI involvement). |
| `privacy/index.html` | Privacy Policy (static site, GitHub Pages logs, future Google AdSense cookies, affiliate links). |
| `contact/index.html` | Contact channels (GitHub Issues, Gumroad product page, social). No personal email published. |
| `404.html` | Not-found page. |
| `assets/` | `style.css`, `site.js`, `avatar-v1`, `cover-en`, `cover-kr` (PNG + WebP). |
| `sitemap.xml`, `robots.txt` | Search engine indexing. |

## Editing

- **Language toggle (index & gear):** elements carry `data-en` / `data-ko` (text) or `data-en-html` / `data-ko-html` (markup). Default is English; choice is stored in `localStorage["24h_lang"]`. `?lang=ko` also works.
- **Affiliate links (gear):** replace `<span class="slot">Amazon · TBD</span>` cells with `<a href="…" target="_blank" rel="sponsored noopener">Amazon ↗</a>` and switch the placeholder notice in `#affiliate-disclosure` to the live disclosure lines (Amazon Associates + 쿠팡 파트너스 wording is already reserved in the box). Update `sitemap.xml` lastmod.
- **Google AdSense:** every page has a comment in `<head>`: `<!-- Google AdSense: paste the AdSense script here once the site is approved. Not configured yet. -->`. Paste the AdSense snippet there (and add `ads.txt` with your publisher ID) after approval. The Privacy Policy already covers AdSense cookies.
- **New blog posts:** add `blog/<slug>.html` (copy the structure of the first post), add a card to `blog/index.html`, and add the URL to `sitemap.xml`.
- **Prices / links:** Gumroad EN = `https://lab24h.gumroad.com/l/uybkzi`, KR = `https://lab24h.gumroad.com/l/24h-pi-lab-ai-team-setup-kr-v1`; script repo = `https://github.com/24h-pi-lab/pi-news-digest`.

## Local preview

```bash
cd 24h-pi-lab.github.io
python3 -m http.server 8000
# open http://localhost:8000/
```

All links are root-relative (`/sample/`, `/assets/style.css`), matching the GitHub Pages user-site root.

## Rules kept

- No personal email, API keys, passwords, or account numbers anywhere.
- No other account/brand names — 24h_pi_lab only.
- No income promises or inflated price claims; numbers tagged Measured / Estimate / Self-reported / Planned.
