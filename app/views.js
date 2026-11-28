// ARUNIKA views: one renderer per page. Every figure carries its source and year.
// Data comes from data.js; charts from charts.js. No network, no randomness.

import {
  SITE, HEADLINES, SERIES, SECTORS, EXPENDITURE, AGE_GROUPS, EMPLOYMENT,
  PROVINCES, REGIONS, SOURCES, totalPopulation, totalArea,
} from './data.js';
import { barChart, groupedBarChart, hbarChart, shareBar } from './charts.js';

const fmtInt = (n) => n.toLocaleString('en-US');
const fmtPop = (n) => (n / 1000000).toLocaleString('en-US', { maximumFractionDigits: 2 }) + 'm';
const pct = (n) => n.toFixed(2) + '%';

function sourceLine(source) {
  return `<p class="src">Source: ${source}</p>`;
}

function kpiCards() {
  return `<div class="kpi-grid">${HEADLINES.map((h) => `
    <a class="kpi" href="${h.href}">
      <span class="kpi-value">${h.value}</span>
      <span class="kpi-label">${h.label}</span>
      <span class="kpi-detail">${h.detail}</span>
      <span class="kpi-src">${h.source}</span>
    </a>`).join('')}</div>`;
}

function regionRows() {
  const total = totalPopulation();
  return REGIONS.map((r) => {
    const ps = PROVINCES.filter((p) => p.region === r);
    const pop = ps.reduce((s, p) => s + p.pop, 0);
    return `<tr><td>${r}</td><td>${ps.length}</td><td>${fmtInt(pop)}</td><td>${((pop / total) * 100).toFixed(1)}%</td></tr>`;
  }).join('');
}

function section(title, intro, body, source) {
  return `<section class="card"><h2>${title}</h2><p class="lede">${intro}</p>${body}${source ? sourceLine(source) : ''}</section>`;
}

export function renderOverview() {
  const growth = barChart(SERIES.gdpGrowth.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%' });
  const pop = barChart(SERIES.population.map((p) => ({ label: String(p.year), value: p.value })), { unit: 'm', color: '#0b3d3a' });
  const sectors = hbarChart(SECTORS.slice(0, 8).map((s) => ({ name: s.name, value: s.share })), { unit: '%' });
  return `
  <div class="hero">
    <p class="eyebrow">National statistics · ${SITE.country}</p>
    <h1>Indonesia in Numbers</h1>
    <p class="tagline">${SITE.tagline}</p>
    <p class="updated">${SITE.updated}. Capital ${SITE.capital} · ${PROVINCES.length} provinces · ${SITE.islands}.</p>
  </div>
  ${kpiCards()}
  ${section('Growth, year by year',
    'Real GDP growth recovered from the 2020 contraction and has held near 5% for three straight years.',
    growth, 'BPS, 2020–2024')}
  ${section('A growing population',
    'From 206 million people in 2000 to 281.6 million in 2024 — the world’s fourth-largest population.',
    pop, 'BPS Population Censuses 2000, 2010, 2020; BPS mid-year estimate 2024')}
  ${section('What the economy makes',
    'Manufacturing is the largest field of business, at one-fifth of GDP; trade and agriculture follow.',
    sectors, 'BPS, 2024, current prices')}
  ${section('Where people live',
    'Java holds 55.7% of the population on less than 7% of the land. The table counts every province.',
    `<table class="data-table"><thead><tr><th>Island group</th><th>Provinces</th><th>Population</th><th>Share</th></tr></thead><tbody>${regionRows()}</tbody></table>`,
    'BPS mid-2024 estimates, grouped by official geographical unit')}
  <section class="card note">
    <h2>How to read this site</h2>
    <p>Every number on every page names its publisher and year. Population and prices come from BPS (Statistics Indonesia); international comparisons from the World Bank. Open <a href="#/provinces">Provinces</a> to search all 38 provinces, <a href="#/economy">Economy</a> for GDP and trade, <a href="#/prices-jobs">Prices &amp; Jobs</a> for inflation, work and poverty, and <a href="#/sources">Sources</a> for the full list behind each figure.</p>
  </section>`;
}

export function renderPopulation() {
  const trend = barChart(SERIES.population.map((p) => ({ label: String(p.year), value: p.value })), { unit: 'm' });
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10)
    .map((p) => ({ name: p.name, value: p.pop / 1000000 }));
  const top = hbarChart(top10, { unit: 'm', maxValue: 55 });
  const age = shareBar(AGE_GROUPS.map((a) => ({ name: a.name, share: a.share })));
  return `
  <div class="page-head"><h1>Population</h1><p class="lede">281.6 million people at mid-2024 (BPS) — 55.7% of them on Java, 24.6% of them children under 15.</p></div>
  ${section('Age structure, 2024',
    'More than two in three Indonesians are of working age (15–64). The young share is still large; the older share is growing.',
    age + `<div class="fact-row">${AGE_GROUPS.map((a) => `<div class="fact"><b>${a.share}%</b><span>${a.name}</span><em>${a.note}</em></div>`).join('')}</div>`,
    'World Bank WDI, 2024')}
  ${section('Population, 2000–2024',
    'The population grew by about 75 million people in 24 years — roughly 0.8% a year in 2024.',
    trend, 'BPS Censuses 2000, 2010, 2020; BPS mid-year estimate 2024')}
  ${section('The ten largest provinces',
    'West Java alone holds 50.3 million people — more than Spain. The top three provinces are all on Java.',
    top, 'BPS mid-2024 estimates')}
  ${section('People, in brief',
    'Fertility is 2.1 births per woman (World Bank, 2023). 58.8% of people live in urban areas (World Bank, 2024). Population density averages about 149 people per km², from 11 in North Kalimantan to 16,165 in Jakarta (derived from BPS 2024 figures). Foreign visitors numbered 13.89 million in 2024 (BPS).',
    `<table class="data-table"><thead><tr><th>Island group</th><th>Provinces</th><th>Population</th><th>Share</th></tr></thead><tbody>${regionRows()}</tbody></table>`,
    'BPS mid-2024 estimates; World Bank WDI 2023–2024')}`;
}

export function renderEconomy() {
  const growth = barChart(SERIES.gdpGrowth.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%' });
  const sectors = hbarChart(SECTORS.slice(0, 8).map((s) => ({ name: s.name, value: s.share })), { unit: '%' });
  const trade = groupedBarChart(
    SERIES.exports.map((p) => ({ label: String(p.year), value: p.value })),
    SERIES.imports.map((p) => ({ label: String(p.year), value: p.value })),
    { unit: 'bn', labelA: 'Exports', labelB: 'Imports' },
  );
  const surplus = SERIES.exports.map((e, i) => `<tr><td>${e.year}</td><td>US$${e.value.toFixed(1)}bn</td><td>US$${SERIES.imports[i].value.toFixed(1)}bn</td><td>US$${(e.value - SERIES.imports[i].value).toFixed(1)}bn</td></tr>`).join('');
  return `
  <div class="page-head"><h1>Economy</h1><p class="lede">GDP Rp22,139 trillion in 2024 — US$1.40 trillion, US$4,925 per person (BPS / World Bank, 2024).</p></div>
  ${section('Growth, 2020–2024',
    'After the 2020 contraction of 2.07%, growth returned to 3.69% in 2021 and has stayed above 5% since 2022.',
    growth, 'BPS, 2020–2024')}
  ${section('What the economy makes',
    'Shares of GDP at current prices. Manufacturing leads at 20.27%; the eight fields shown cover 77.19% of GDP, the rest 22.81%.',
    sectors, 'BPS, 2024, current prices')}
  ${section('Who spends it',
    'Household consumption is more than half of GDP; investment in fixed capital is nearly a third.',
    shareBar(EXPENDITURE.filter((e) => e.share > 0).map((e) => ({ name: e.name, share: e.share }))),
    'CIA World Factbook, 2024 estimates (imports, −20.4% of GDP, are a subtraction, not a share)')}
  ${section('Trade in goods, 2020–2024',
    'Exports and imports in US dollars. Indonesia has run a goods surplus every year since 2020 — US$31.0 billion in 2024.',
    trade + `<table class="data-table"><thead><tr><th>Year</th><th>Exports</th><th>Imports</th><th>Balance</th></tr></thead><tbody>${surplus}</tbody></table>`,
    'BPS, 2020–2024')}`;
}

export function renderPricesJobs() {
  const infl = barChart(SERIES.inflation.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%' });
  const unemp = barChart(SERIES.unemployment.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%' });
  const pov = barChart(SERIES.poverty.map((p) => ({ label: p.label ?? String(p.year), value: p.value })), { unit: '%' });
  const hdi = barChart(SERIES.hdi.map((p) => ({ label: String(p.year), value: p.value })), { unit: '', color: '#0b3d3a' });
  const emp = hbarChart(EMPLOYMENT.map((e) => ({ name: e.name, value: e.share })), { unit: '%' });
  return `
  <div class="page-head"><h1>Prices &amp; Jobs</h1><p class="lede">Inflation 1.57%, unemployment 4.91%, poverty 8.57%, HDI 75.02 — the latest reading of each, with the five-year run behind it.</p></div>
  ${section('Inflation (CPI), 2020–2024',
    'Consumer-price inflation spiked to 5.51% in 2022, then fell back to 1.57% in 2024 — the lowest in this five-year run.',
    infl, 'BPS, 2020–2024 (annual average)')}
  ${section('Unemployment, 2020–2024',
    'The open unemployment rate peaked at 7.07% in August 2020 and has fallen every August since, to 4.91% in August 2024.',
    unemp, 'BPS Sakernas, August round each year')}
  ${section('Poverty, 2021–2024',
    'The share of people below the national poverty line fell from 10.14% in March 2021 to 8.57% in September 2024.',
    pov, 'BPS, March rounds 2021–2024 and September 2024')}
  ${section('Human Development Index, 2020–2024',
    'The IPM — health, education and living standards on a 0–100 scale — rose every year, reaching 75.02 in 2024. Life expectancy at birth was 74.15 years in 2024 (BPS).',
    hdi, 'BPS, 2020–2024')}
  ${section('Where people work, 2024',
    'Agriculture still employs the most people (28.61%, about 38.70 million workers), ahead of trade (19.36%) and manufacturing (14.17%).',
    emp, 'BPS Sakernas, 2024')}`;
}

export function provinceTableRows(list, total) {
  return list.map((p) => {
    const density = Math.round(p.pop / p.area);
    const share = ((p.pop / total) * 100).toFixed(2);
    return `<tr class="prov-row" data-name="${p.name}" tabindex="0"><td>${p.name}</td><td>${p.capital}</td><td>${p.region}</td><td class="num">${fmtInt(p.pop)}</td><td class="num">${fmtInt(p.area)}</td><td class="num">${fmtInt(density)}</td><td class="num">${share}%</td></tr>`;
  }).join('');
}

export function renderProvinces() {
  const total = totalPopulation();
  const area = totalArea();
  return `
  <div class="page-head"><h1>Provinces</h1><p class="lede">All 38 provinces — ${fmtInt(total)} people on ${fmtInt(area)} km² of land. Search, filter by island group, sort any column, and click a row for its detail.</p></div>
  <section class="card">
    <div class="controls">
      <label>Search <input id="prov-search" type="search" placeholder="Type a province or capital…" autocomplete="off"></label>
      <label>Island group
        <select id="prov-region"><option value="">All groups</option>${REGIONS.map((r) => `<option>${r}</option>`).join('')}</select>
      </label>
      <label>Sort by
        <select id="prov-sort">
          <option value="pop-desc">Population, largest first</option>
          <option value="pop-asc">Population, smallest first</option>
          <option value="name">Name, A to Z</option>
          <option value="area-desc">Land area, largest first</option>
          <option value="density-desc">Density, highest first</option>
        </select>
      </label>
    </div>
    <p id="prov-count" class="count">Showing 38 of 38 provinces.</p>
    <div id="prov-detail" class="detail" hidden></div>
    <div class="table-wrap"><table class="data-table" id="prov-table">
      <thead><tr><th>Province</th><th>Capital</th><th>Island group</th><th>Population, mid-2024</th><th>Area, km²</th><th>Density /km²</th><th>Share</th></tr></thead>
      <tbody id="prov-body">${provinceTableRows(PROVINCES, total)}</tbody>
    </table></div>
    ${sourceLine('BPS mid-2024 estimates. Density and share are computed from the published population and area; the four Papuan provinces created in 2022 are listed separately.')}
  </section>`;
}

export function renderSources() {
  return `
  <div class="page-head"><h1>Sources &amp; Methods</h1><p class="lede">Nothing on this site is unsourced. Each dataset below names its publisher and year; the notes explain what each indicator means.</p></div>
  <section class="card">
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Dataset</th><th>Publisher</th><th>Year</th><th>What it covers</th></tr></thead>
      <tbody>${SOURCES.map((s) => `<tr><td>${s.dataset}</td><td>${s.publisher}</td><td>${s.year}</td><td>${s.covers}</td></tr>`).join('')}</tbody>
    </table></div>
  </section>
  <section class="card"><h2>Methods &amp; definitions</h2>
    <ul class="methods">
      <li><b>Mid-year estimates.</b> Provincial populations are BPS mid-2024 estimates; the national total (281.6 million) is their sum.</li>
      <li><b>Current prices.</b> Sector shares of GDP are at current prices. Growth rates are real (constant-price) year-on-year changes.</li>
      <li><b>Unemployment.</b> The open unemployment rate from Sakernas, the National Labour Force Survey, August round each year.</li>
      <li><b>Poverty.</b> The share of people below the national poverty line, March and September rounds.</li>
      <li><b>HDI (IPM).</b> BPS composite of life expectancy, schooling and adjusted per-capita expenditure, on a 0–100 scale.</li>
      <li><b>Trade.</b> Exports and imports of goods only, in US dollars, as published by BPS.</li>
      <li><b>Derived figures.</b> Density (population ÷ land area), provincial shares and island-group totals are computed from the published figures on this page, and labelled as such.</li>
    </ul>
    <p class="src">ARUNIKA is an independent presentation of public statistics. It is not affiliated with BPS, the World Bank, the IMF or the CIA, and it copies no other site’s brand, text or images. Cite as: “ARUNIKA — Indonesia in Numbers, figures as published by BPS and the World Bank, November 2026.”</p>
  </section>`;
}

export const ROUTES = {
  '/': renderOverview,
  '/population': renderPopulation,
  '/economy': renderEconomy,
  '/prices-jobs': renderPricesJobs,
  '/provinces': renderProvinces,
  '/sources': renderSources,
};

export const NAV = [
  { path: '/', label: 'Overview' },
  { path: '/population', label: 'Population' },
  { path: '/economy', label: 'Economy' },
  { path: '/prices-jobs', label: 'Prices & Jobs' },
  { path: '/provinces', label: 'Provinces' },
  { path: '/sources', label: 'Sources' },
];
