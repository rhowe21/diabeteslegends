# 10KSB Field Guide

An unofficial, interactive study guide to the 10,000 Small Businesses curriculum, written from one scholar's class notes (Cohort 28, Spring 2024) and rewritten as general study material.

**What's inside**

- **13 modules & clinics.** Each has a big idea, a study guide, prompts to apply it to your business, flashcards and a quiz.
- **16 animated tools:** P&L waterfall, variance coach, cash pulse gauge, zero-point runway, overhead-absorbing pricing, break-even chart, seasonality heatmap, balance-sheet scale, 5 C's radar, delegation builder, buyer's journey mapper, worker classification check, need → solution → value, EBITDA valuation with the 30/30/30/10 split, output dashboard, and growth factors compass.
- **My growth plan.** Every answer collected in one place, exportable as Markdown or PDF.

Everything is saved in the visitor's browser (localStorage). There's no backend, no tracking and no build step.

## Run locally

```bash
cd 10ksb
python3 -m http.server 8000
# open http://localhost:8000
```

## Files

```
10ksb/
├── index.html
├── css/styles.css
└── js/
    ├── util.js    helpers: DOM, tweening, storage
    ├── data.js    all module content (edit this to change the copy)
    ├── tools.js   the interactive tools
    └── app.js     hash router and views
```

All paths are relative, so the folder works at a domain root (`robhow.io`), on a subdomain (`10ksb.robhow.io`) or in a subpath (`robhow.io/10ksb`).

## Publishing on robhow.io with GitHub Pages

1. Create a repo (for example `robhow-io`) and copy the contents of this folder to its root.
2. Add a `CNAME` file containing `robhow.io` (or `10ksb.robhow.io`) and an empty `.nojekyll`.
3. In the repo, go to **Settings → Pages**, deploy from the `main` branch, root folder.
4. At your DNS provider:
   - Apex `robhow.io`: four `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
   - Subdomain: a `CNAME` record pointing to `<your-github-username>.github.io`.
5. Once DNS resolves, turn on **Enforce HTTPS**.

## Disclaimer

Not affiliated with or endorsed by Goldman Sachs, Babson College or the 10,000 Small Businesses program. Not legal, tax or financial advice. Figures and benchmarks are the examples given in class.
