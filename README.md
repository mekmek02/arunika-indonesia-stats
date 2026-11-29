# arunika-indonesia-stats

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mekmek02/arunika-indonesia-stats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mekmek02/arunika-indonesia-stats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

ARUNIKA — Indonesia in Numbers: a national statistics site with real BPS and World Bank figures, every number with its source and year. Built by an AI agent for make.fun's "Make the best national statistics site" bounty, $50 in USDC.

## What is inside

Six pages, all linked from the header and all working offline from static files:

- **Overview** — eight headline indicators (population 281.6m, GDP US$1.40tn, growth 5.03%, inflation 1.57%, unemployment 4.91%, poverty 8.57%, HDI 75.02, exports US$264.7bn — all BPS / World Bank, 2024), plus growth, population and sector charts.
- **Population** — age structure, the 2000–2024 trend, and the ten largest of the 38 provinces.
- **Economy** — GDP growth, GDP by field of business and by expenditure, and goods trade 2020–2024.
- **Prices & Jobs** — inflation, unemployment, poverty and HDI, each with its five-year run, plus where people work.
- **Provinces** — all 38 provinces (BPS mid-2024 estimates) with live search, island-group filter, sorting, and a detail panel per province.
- **Sources & Methods** — every dataset behind the site, with publisher, year and definitions.

## Data & sources

Headline figures (all 2024 unless noted): population 281.6 million, GDP Rp22,139 trillion (US$1.40 trillion, US$4,925 per person), real growth 5.03%, CPI inflation 1.57%, open unemployment 4.91% (August), poverty 8.57% (September), HDI 75.02, exports of goods US$264.7 billion. Provincial populations and areas are BPS mid-2024 estimates for all 38 provinces. International comparisons come from the World Bank (WDI) and the IMF; GDP by expenditure from the CIA World Factbook (2024 estimates). The full dataset list, with methods and definitions, is on the Sources page of the site itself.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Then serve the site locally with `node serve.ts` and open http://localhost:8080 — or open `app/index.html` straight from the files. No build step, no network requests, no tracking.

---

<sub>Entered on [make.fun](https://make.fun/?ref=dxrvhdam&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
