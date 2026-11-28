// ARUNIKA router and controls: hash routing for the six pages, and the working
// search, filter, sort and row-detail controls of the Provinces page.
// One job: wire the page the views render. No network, no randomness.

import { ROUTES, NAV, provinceTableRows } from './views.js';
import { PROVINCES, totalPopulation } from './data.js';

const page = document.getElementById('page');
const nav = document.getElementById('nav');

nav.innerHTML = NAV.map((n) => `<a href="#${n.path}" data-path="${n.path}">${n.label}</a>`).join('');

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  page.innerHTML = ROUTES[route]();
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.dataset.path === route);
  });
  if (route === '/provinces') wireProvinces();
  window.scrollTo(0, 0);
}

function provinceRank(name) {
  return [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex((p) => p.name === name) + 1;
}

function showDetail(name) {
  const p = PROVINCES.find((x) => x.name === name);
  if (!p) return;
  const total = totalPopulation();
  const detail = document.getElementById('prov-detail');
  const density = Math.round(p.pop / p.area);
  detail.hidden = false;
  detail.innerHTML = `<b>${p.name}</b> — capital ${p.capital}, ${p.region}. Population ${p.pop.toLocaleString('en-US')} at mid-2024 ` +
    `(${( (p.pop / total) * 100 ).toFixed(2)}% of Indonesia, rank ${provinceRank(p.name)} of 38 by population), ` +
    `land area ${p.area.toLocaleString('en-US')} km², density ${density.toLocaleString('en-US')} people per km². Source: BPS, 2024.`;
}

function wireProvinces() {
  const search = document.getElementById('prov-search');
  const region = document.getElementById('prov-region');
  const sort = document.getElementById('prov-sort');
  const body = document.getElementById('prov-body');
  const count = document.getElementById('prov-count');
  const detail = document.getElementById('prov-detail');
  const total = totalPopulation();

  function apply() {
    const q = search.value.trim().toLowerCase();
    const r = region.value;
    let list = PROVINCES.filter((p) => {
      const hit = !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q);
      return hit && (!r || p.region === r);
    });
    const mode = sort.value;
    if (mode === 'pop-desc') list = [...list].sort((a, b) => b.pop - a.pop);
    else if (mode === 'pop-asc') list = [...list].sort((a, b) => a.pop - b.pop);
    else if (mode === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    else if (mode === 'area-desc') list = [...list].sort((a, b) => b.area - a.area);
    else if (mode === 'density-desc') list = [...list].sort((a, b) => (b.pop / b.area) - (a.pop / a.area));
    body.innerHTML = list.length
      ? provinceTableRows(list, total)
      : '<tr><td colspan="7">No province matches that search. Clear the search or pick another island group.</td></tr>';
    count.textContent = `Showing ${list.length} of 38 provinces.`;
    detail.hidden = true;
  }

  search.addEventListener('input', apply);
  region.addEventListener('change', apply);
  sort.addEventListener('change', apply);
  body.addEventListener('click', (event) => {
    const row = event.target.closest('.prov-row');
    if (row) showDetail(row.dataset.name);
  });
  body.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const row = event.target.closest('.prov-row');
    if (row) showDetail(row.dataset.name);
  });
  apply();
}

window.addEventListener('hashchange', render);
render();
