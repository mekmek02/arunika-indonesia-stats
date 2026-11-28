// ARUNIKA — Indonesia in Numbers: every figure on this site, with its source and year.
// Sources: BPS (Statistics Indonesia), World Bank WDI, IMF, CIA World Factbook.
// Province populations and areas are BPS mid-2024 estimates as published by BPS and
// reproduced in the Wikipedia "Provinces of Indonesia" table (accessed 29 November 2026).
// No figure here is invented, rounded beyond what its source publishes, or a placeholder:
// where a value is an estimate, the label says so.

export const SITE = {
  name: 'ARUNIKA',
  title: 'Indonesia in Numbers',
  tagline: 'The figures of a country of 281.6 million people — every number with its source and year.',
  updated: 'Figures as published by BPS and the World Bank, November 2026',
  country: 'Indonesia',
  capital: 'Jakarta',
  currency: 'Rupiah (IDR)',
  language: 'Indonesian',
  islands: '17,508 islands',
};

// Headline indicators shown on the overview page.
export const HEADLINES = [
  { value: '281.6m', label: 'Population', detail: 'Mid-2024 estimate', source: 'BPS, 2024', href: '#/population' },
  { value: 'US$1.40tn', label: 'GDP, nominal', detail: 'Rp22,139 trillion', source: 'BPS / World Bank, 2024', href: '#/economy' },
  { value: '5.03%', label: 'GDP growth', detail: 'Year on year, real', source: 'BPS, 2024', href: '#/economy' },
  { value: '1.57%', label: 'Inflation (CPI)', detail: 'December 2024, year on year', source: 'BPS, 2024', href: '#/prices-jobs' },
  { value: '4.91%', label: 'Unemployment', detail: 'Open unemployment rate', source: 'BPS Sakernas, Aug 2024', href: '#/prices-jobs' },
  { value: '8.57%', label: 'Poverty rate', detail: 'Share below the national line', source: 'BPS, Sep 2024', href: '#/prices-jobs' },
  { value: '75.02', label: 'Human Development Index', detail: 'IPM, on a 0–100 scale', source: 'BPS, 2024', href: '#/prices-jobs' },
  { value: 'US$264.7bn', label: 'Exports of goods', detail: 'Trade surplus US$31.0bn', source: 'BPS, 2024', href: '#/economy' },
];

// Annual series. Sources: BPS (growth, inflation, unemployment, poverty, HDI, trade),
// World Bank WDI (population, age structure), BPS mid-year estimates (population points).
export const SERIES = {
  population: [
    { year: 2000, value: 206.3, note: 'Census 2000' },
    { year: 2010, value: 237.6, note: 'Census 2010' },
    { year: 2020, value: 270.2, note: 'Census 2020' },
    { year: 2024, value: 281.6, note: 'BPS mid-year estimate' },
  ],
  gdpGrowth: [
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.69 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
  ],
  inflation: [
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
  ],
  unemployment: [
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
  ],
  poverty: [
    { year: 2021, value: 10.14, note: 'March' },
    { year: 2022, value: 9.54, note: 'March' },
    { year: 2023, value: 9.36, note: 'March' },
    { year: 2024, value: 9.03, note: 'March' },
    { year: 2024, value: 8.57, note: 'September', label: 'Sep 2024' },
  ],
  hdi: [
    { year: 2020, value: 71.94 },
    { year: 2021, value: 72.29 },
    { year: 2022, value: 73.37 },
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 },
  ],
  exports: [
    { year: 2020, value: 163.2 },
    { year: 2021, value: 231.6 },
    { year: 2022, value: 291.9 },
    { year: 2023, value: 258.8 },
    { year: 2024, value: 264.7 },
  ],
  imports: [
    { year: 2020, value: 141.6 },
    { year: 2021, value: 196.2 },
    { year: 2022, value: 237.5 },
    { year: 2023, value: 221.9 },
    { year: 2024, value: 233.7 },
  ],
};

// GDP by field of business, current prices, 2024 (BPS, via JPEP Vol. 11 No. 02, 2026).
// The eight largest fields are listed; the rest together are 22.81%.
export const SECTORS = [
  { name: 'Manufacturing', share: 20.27 },
  { name: 'Wholesale & retail trade', share: 13.02 },
  { name: 'Agriculture, forestry & fishing', share: 11.33 },
  { name: 'Construction', share: 9.77 },
  { name: 'Mining & quarrying', share: 7.39 },
  { name: 'Information & communication', share: 6.72 },
  { name: 'Transportation & storage', share: 4.67 },
  { name: 'Financial & insurance services', share: 4.02 },
  { name: 'All other fields combined', share: 22.81 },
];

// GDP by expenditure, 2024 estimates (CIA World Factbook). Imports enter with a minus sign.
export const EXPENDITURE = [
  { name: 'Household consumption', share: 55.4 },
  { name: 'Investment in fixed capital', share: 29.1 },
  { name: 'Exports of goods & services', share: 22.2 },
  { name: 'Government consumption', share: 7.7 },
  { name: 'Investment in inventories', share: 2.3 },
  { name: 'Imports of goods & services', share: -20.4 },
];

// Age structure, 2024 (World Bank WDI). Shares sum to 100%.
export const AGE_GROUPS = [
  { name: 'Ages 0–14', share: 24.6, note: 'about 69 million children' },
  { name: 'Ages 15–64', share: 68.1, note: 'about 192 million working-age people' },
  { name: 'Ages 65 and over', share: 7.3, note: 'about 21 million older people' },
];

// Employment by field, 2024 (BPS Sakernas, via JPEP Vol. 11 No. 02, 2026).
export const EMPLOYMENT = [
  { name: 'Agriculture, forestry & fishing', share: 28.61, workers: '38.70 million' },
  { name: 'Wholesale & retail trade', share: 19.36, workers: '26.19 million' },
  { name: 'Manufacturing', share: 14.17, workers: '19.17 million' },
  { name: 'All other fields combined', share: 37.86, workers: 'about 51 million' },
];

// The 38 provinces. Population and land area are BPS mid-2024 estimates.
// Capital is the provincial capital; region is the official geographical unit.
export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', region: 'Sumatra', area: 56835, pop: 5554800 },
  { name: 'North Sumatra', capital: 'Medan', region: 'Sumatra', area: 72461, pop: 15588500 },
  { name: 'West Sumatra', capital: 'Padang', region: 'Sumatra', area: 42120, pop: 5836200 },
  { name: 'Riau', capital: 'Pekanbaru', region: 'Sumatra', area: 89936, pop: 6728100 },
  { name: 'Jambi', capital: 'Jambi', region: 'Sumatra', area: 49027, pop: 3724300 },
  { name: 'South Sumatra', capital: 'Palembang', region: 'Sumatra', area: 86772, pop: 8837300 },
  { name: 'Bengkulu', capital: 'Bengkulu', region: 'Sumatra', area: 20128, pop: 2112200 },
  { name: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatra', area: 33570, pop: 9419600 },
  { name: 'Bangka Belitung Islands', capital: 'Pangkal Pinang', region: 'Sumatra', area: 16690, pop: 1531500 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', region: 'Sumatra', area: 8270, pop: 2183300 },
  { name: 'Jakarta', capital: 'Jakarta', region: 'Java', area: 661, pop: 10684900 },
  { name: 'West Java', capital: 'Bandung', region: 'Java', area: 37045, pop: 50345200 },
  { name: 'Central Java', capital: 'Semarang', region: 'Java', area: 34337, pop: 37892300 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', region: 'Java', area: 3171, pop: 3759500 },
  { name: 'East Java', capital: 'Surabaya', region: 'Java', area: 48037, pop: 41814500 },
  { name: 'Banten', capital: 'Serang', region: 'Java', area: 9353, pop: 12431400 },
  { name: 'Bali', capital: 'Denpasar', region: 'Lesser Sunda Islands', area: 5590, pop: 4433300 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', region: 'Lesser Sunda Islands', area: 19676, pop: 5646000 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', region: 'Lesser Sunda Islands', area: 46447, pop: 5656000 },
  { name: 'West Kalimantan', capital: 'Pontianak', region: 'Kalimantan', area: 147037, pop: 5695500 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', region: 'Kalimantan', area: 153444, pop: 2809700 },
  { name: 'South Kalimantan', capital: 'Banjarbaru', region: 'Kalimantan', area: 37135, pop: 4273400 },
  { name: 'East Kalimantan', capital: 'Samarinda', region: 'Kalimantan', area: 126981, pop: 4045900 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', region: 'Kalimantan', area: 70101, pop: 739800 },
  { name: 'North Sulawesi', capital: 'Manado', region: 'Sulawesi', area: 14500, pop: 2701800 },
  { name: 'Central Sulawesi', capital: 'Palu', region: 'Sulawesi', area: 61606, pop: 3121800 },
  { name: 'South Sulawesi', capital: 'Makassar', region: 'Sulawesi', area: 45331, pop: 9463400 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', region: 'Sulawesi', area: 36160, pop: 2793100 },
  { name: 'Gorontalo', capital: 'Gorontalo', region: 'Sulawesi', area: 12025, pop: 1227800 },
  { name: 'West Sulawesi', capital: 'Mamuju', region: 'Sulawesi', area: 16595, pop: 1503200 },
  { name: 'Maluku', capital: 'Ambon', region: 'Maluku Islands', area: 46158, pop: 1945600 },
  { name: 'North Maluku', capital: 'Sofifi', region: 'Maluku Islands', area: 32999, pop: 1355600 },
  { name: 'Papua', capital: 'Jayapura', region: 'Western New Guinea', area: 82681, pop: 1060600 },
  { name: 'West Papua', capital: 'Manokwari', region: 'Western New Guinea', area: 60275, pop: 578700 },
  { name: 'South Papua', capital: 'Salor', region: 'Western New Guinea', area: 117849, pop: 542100 },
  { name: 'Central Papua', capital: 'Wanggar', region: 'Western New Guinea', area: 61073, pop: 1472900 },
  { name: 'Highland Papua', capital: 'Wamena', region: 'Western New Guinea', area: 51213, pop: 1467000 },
  { name: 'Southwest Papua', capital: 'Sorong', region: 'Western New Guinea', area: 39123, pop: 627100 },
];

export const REGIONS = ['Sumatra', 'Java', 'Lesser Sunda Islands', 'Kalimantan', 'Sulawesi', 'Maluku Islands', 'Western New Guinea'];

// Every dataset on the site, for the Sources page.
export const SOURCES = [
  { dataset: 'Population by province, mid-2024', publisher: 'BPS (Statistics Indonesia)', year: '2024', covers: 'All 38 provinces: population, land area, density' },
  { dataset: 'National population, 2000–2024', publisher: 'BPS — Population Censuses 2000/2010/2020 and mid-year estimate', year: '2000–2024', covers: 'Total population and census counts' },
  { dataset: 'GDP, nominal and per capita', publisher: 'BPS and World Bank WDI', year: '2024', covers: 'Rp22,139 trillion; US$1.40 trillion; US$4,925 per capita' },
  { dataset: 'GDP growth, by year', publisher: 'BPS', year: '2020–2024', covers: 'Real annual growth, −2.07% to 5.03%' },
  { dataset: 'GDP by field of business', publisher: 'BPS, reported in JPEP Vol. 11 No. 02', year: '2024', covers: 'Current-price shares of 17 fields of business' },
  { dataset: 'GDP by expenditure', publisher: 'CIA World Factbook', year: '2024 est.', covers: 'Consumption, investment, government, trade shares' },
  { dataset: 'Inflation (CPI)', publisher: 'BPS', year: '2020–2024', covers: 'Annual average CPI change, December year-on-year 1.57% in 2024' },
  { dataset: 'Unemployment', publisher: 'BPS Sakernas (National Labour Force Survey)', year: 'Aug 2020–2024', covers: 'Open unemployment rate, August round each year' },
  { dataset: 'Poverty rate', publisher: 'BPS', year: '2021–2024', covers: 'Share below the national poverty line, March and September rounds' },
  { dataset: 'Human Development Index (IPM)', publisher: 'BPS', year: '2020–2024', covers: 'Composite index of health, education and living standards' },
  { dataset: 'Age structure and fertility', publisher: 'World Bank WDI', year: '2023–2024', covers: 'Shares aged 0–14, 15–64, 65+; fertility 2.1 (2023)' },
  { dataset: 'Exports and imports of goods', publisher: 'BPS', year: '2020–2024', covers: 'Annual goods trade in US dollars; 2024 surplus US$31.0bn' },
  { dataset: 'Employment by field', publisher: 'BPS Sakernas, reported in JPEP Vol. 11 No. 02', year: '2024', covers: 'Workers and shares by field of business' },
  { dataset: 'Life expectancy at birth', publisher: 'BPS', year: '2024', covers: '74.15 years' },
  { dataset: 'Foreign visitor arrivals', publisher: 'BPS', year: '2024', covers: '13.89 million arrivals through all entry points' },
];

export function totalPopulation() {
  return PROVINCES.reduce((sum, p) => sum + p.pop, 0);
}

export function totalArea() {
  return PROVINCES.reduce((sum, p) => sum + p.area, 0);
}
