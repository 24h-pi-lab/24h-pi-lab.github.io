# 24h-pi-lab.github.io

Official static site for **24h_pi_lab / 24h.pi.lab** — GitHub Pages, zero build step, zero external requests.
Live: <https://24h-pi-lab.github.io/>

## Pages

| Path | What it is |
|---|---|
| `index.html` | Main landing & funnel (EN default + KR/EN toggle). L0 free ($0+ checklist, GitHub script, `/sample/`) → L1 paid guide (Gumroad EN $9 / KR ₩12,000). |
| `sample/index.html` | Free sample chapter — Part 1 & 2 of the English Edition (role separation + Raspberry Pi 5 starter kit). |
| `resources/index.html` | Free Resource Hub (EN/KR toggle) — single landing page for comment-keyword traffic (`CHECK` / `PI` / `DIGEST`): L0 $0+ checklist (Gumroad with `utm_source=github&utm_medium=resources&utm_campaign=lead_hub`), `/sample/`, MIT script, both blog posts; L1 guide ($9 / ₩12,000); `/gear/` + Make affiliate link with disclosure; "Coming Soon" keyword-request table (no fake download buttons — planned items stay PLANNED until the file exists). |
| `blog/index.html` | Blog index (lab logs & build notes). |
| `blog/pi-5-24-7-cron-ai-digest.html` | Post #1 — the Lab #1 code, cron, failures, cost structure (1,500+ words EN). |
| `blog/silent-cloud-fallback-local-llm-pi.html` | Post #2 — the silent cloud fallback trap: local Qwen3.5 2B on a Pi 500, the missing `--provider custom`, and three checks that catch a silent cloud fallback (~1,450 words EN). Links the free `$0+` checklist (`utm_source=github`) and the Make affiliate link with disclosure. |
| `gear/index.html` | Gear / parts list (EN/KR toggle). Live affiliate link for Make (`https://www.make.com/en/register?pc=hpilab24h`, `rel="sponsored noopener"`) with an affiliate disclosure at the top and under the link. Hardware slots for Amazon Associates / Coupang Partners are still TBD placeholders. |
| `about/index.html` | About the lab (brand independence, rules, AI involvement). |
| `privacy/index.html` | Privacy Policy (static site, GitHub Pages logs, future Google AdSense cookies, affiliate links). |
| `contact/index.html` | Contact channels (GitHub Issues, Gumroad product page, social). No personal email published. |
| `404.html` | Not-found page. |
| `assets/` | `style.css`, `site.js`, `avatar-v1`, `cover-en`, `cover-kr` (PNG + WebP). |
| `sitemap.xml`, `robots.txt` | Search engine indexing. |

## Editing

- **Language toggle (index & gear):** elements carry `data-en` / `data-ko` (text) or `data-en-html` / `data-ko-html` (markup). Default is English; choice is stored in `localStorage["24h_lang"]`. `?lang=ko` also works.
- **Affiliate links (gear):** Make is live (`https://www.make.com/en/register?pc=hpilab24h`, `rel="sponsored noopener"`) — keep its disclosure (EN "Affiliate disclosure:" / KR "제휴 링크 안내:") in `#affiliate-disclosure` and under the link. Hardware links are still TBD: replace `<span class="slot">Amazon · TBD</span>` cells with `<a href="…" target="_blank" rel="sponsored noopener">Amazon ↗</a>` and update the hardware note in `#affiliate-disclosure` (Amazon Associates + 쿠팡 파트너스 wording is already reserved in the box). Update `sitemap.xml` lastmod.
- **Google AdSense:** every page has a comment in `<head>`: `<!-- Google AdSense: paste the AdSense script here once the site is approved. Not configured yet. -->`. Paste the AdSense snippet there (and add `ads.txt` with your publisher ID) after approval. The Privacy Policy already covers AdSense cookies.
- **New blog posts:** add `blog/<slug>.html` (copy the structure of the first post), add a card to `blog/index.html`, and add the URL to `sitemap.xml`.
- **Prices / links:** Gumroad free checklist = `https://lab24h.gumroad.com/l/pi-setup-checklist`; EN = `https://lab24h.gumroad.com/l/uybkzi`, KR = `https://lab24h.gumroad.com/l/24h-pi-lab-ai-team-setup-kr-v1`; script repo = `https://github.com/24h-pi-lab/pi-news-digest`.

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
