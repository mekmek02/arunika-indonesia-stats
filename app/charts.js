// ARUNIKA charts: small, dependency-free SVG charts drawn from data.js.
// One job: turn numbers into readable SVG. No network, no randomness, no dates.

const INK = '#0b3d3a';
const TEAL = '#147a72';
const AMBER = '#e8a33d';
const RUST = '#c65f3d';
const GREY = '#8a9a97';
const LIGHT = '#dce8e4';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function fmt(n, decimals = 2) {
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

// Vertical bar chart. points: [{label, value}], unit shown on the axis note.
// Negative values draw below the zero line, like the 2020 growth dip.
export function barChart(points, { width = 560, height = 240, unit = '', color = TEAL, negativeColor = RUST } = {}) {
  const padL = 44;
  const padB = 28;
  const padT = 12;
  const plotW = width - padL - 8;
  const plotH = height - padT - padB;
  const values = points.map((p) => p.value);
  const max = Math.max(0, ...values);
  const min = Math.min(0, ...values);
  const range = max - min || 1;
  const zeroY = padT + (max / range) * plotH;
  const bw = plotW / points.length;
  let bars = '';
  let labels = '';
  points.forEach((p, i) => {
    const x = padL + i * bw + bw * 0.18;
    const w = bw * 0.64;
    const yTop = padT + ((max - Math.max(p.value, 0)) / range) * plotH;
    const yBot = padT + ((max - Math.min(p.value, 0)) / range) * plotH;
    const h = Math.max(2, yBot - yTop);
    const fill = p.value < 0 ? negativeColor : color;
    bars += `<rect x="${x.toFixed(1)}" y="${yTop.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}"><title>${esc(p.label)}: ${fmt(p.value)}${unit}</title></rect>`;
    bars += `<text x="${(x + w / 2).toFixed(1)}" y="${(yTop - 5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${fmt(p.value)}${unit}</text>`;
    labels += `<text x="${(x + w / 2).toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="#4c5f5b">${esc(p.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" style="width:100%;height:auto;display:block">
    <line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${width - 8}" y2="${zeroY.toFixed(1)}" stroke="${INK}" stroke-width="1"/>
    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${height - padB}" stroke="${LIGHT}" stroke-width="1"/>
    ${bars}${labels}</svg>`;
}

// Grouped bars: two series side by side per year (e.g. exports vs imports).
export function groupedBarChart(seriesA, seriesB, { width = 560, height = 260, unit = '', labelA = 'A', labelB = 'B' } = {}) {
  const padL = 44;
  const padB = 28;
  const padT = 26;
  const plotW = width - padL - 8;
  const plotH = height - padT - padB;
  const max = Math.max(...seriesA.map((p) => p.value), ...seriesB.map((p) => p.value), 1);
  const bw = plotW / seriesA.length;
  let bars = '';
  let labels = '';
  seriesA.forEach((p, i) => {
    const q = seriesB[i];
    const x = padL + i * bw;
    const w = bw * 0.36;
    const hA = (p.value / max) * plotH;
    const hB = (q.value / max) * plotH;
    bars += `<rect x="${(x + bw * 0.08).toFixed(1)}" y="${(padT + plotH - hA).toFixed(1)}" width="${w.toFixed(1)}" height="${hA.toFixed(1)}" rx="3" fill="${TEAL}"><title>${esc(p.label)} exports: ${fmt(p.value, 1)}${unit}</title></rect>`;
    bars += `<rect x="${(x + bw * 0.52).toFixed(1)}" y="${(padT + plotH - hB).toFixed(1)}" width="${w.toFixed(1)}" height="${hB.toFixed(1)}" rx="3" fill="${AMBER}"><title>${esc(q.label)} imports: ${fmt(q.value, 1)}${unit}</title></rect>`;
    bars += `<text x="${(x + bw * 0.26).toFixed(1)}" y="${(padT + plotH - hA - 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}">${fmt(p.value, 1)}</text>`;
    labels += `<text x="${(x + bw / 2).toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="#4c5f5b">${esc(p.label)}</text>`;
  });
  const legend = `<g font-size="12" fill="#4c5f5b"><rect x="${padL}" y="4" width="12" height="12" rx="2" fill="${TEAL}"/><text x="${padL + 17}" y="14">${esc(labelA)}</text><rect x="${padL + 110}" y="4" width="12" height="12" rx="2" fill="${AMBER}"/><text x="${padL + 127}" y="14">${esc(labelB)}</text></g>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grouped bar chart" style="width:100%;height:auto;display:block">${legend}${bars}${labels}</svg>`;
}

// Horizontal bars for ranked lists and shares. rows: [{name, value, suffix}]
export function hbarChart(rows, { width = 560, barHeight = 26, unit = '', color = TEAL, maxValue = null } = {}) {
  const max = maxValue ?? Math.max(...rows.map((r) => r.value), 1);
  const labelW = 168;
  const valueW = 64;
  const height = rows.length * barHeight + 8;
  const plotW = width - labelW - valueW;
  let out = '';
  rows.forEach((r, i) => {
    const y = 8 + i * barHeight;
    const w = Math.max(2, (r.value / max) * plotW);
    out += `<text x="${labelW - 10}" y="${y + 17}" text-anchor="end" font-size="12.5" fill="${INK}">${esc(r.name)}</text>`;
    out += `<rect x="${labelW}" y="${y + 4}" width="${w.toFixed(1)}" height="16" rx="3" fill="${i === 0 ? AMBER : color}"><title>${esc(r.name)}: ${fmt(r.value)}${unit}</title></rect>`;
    out += `<text x="${labelW + w + 8}" y="${y + 17}" font-size="12.5" font-weight="700" fill="${INK}">${fmt(r.value)}${unit}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Horizontal bar chart" style="width:100%;height:auto;display:block">${out}</svg>`;
}

// A single proportional bar (100% stacked) for shares that sum to 100.
export function shareBar(parts, { width = 560, height = 34 } = {}) {
  const colors = [TEAL, AMBER, RUST, '#5b8c7a', '#7a9cc6', '#b08968', GREY];
  let x = 0;
  let rects = '';
  parts.forEach((p, i) => {
    const w = (p.share / 100) * width;
    rects += `<rect x="${x.toFixed(1)}" y="0" width="${w.toFixed(1)}" height="${height}" fill="${colors[i % colors.length]}"><title>${esc(p.name)}: ${fmt(p.share, 1)}%</title></rect>`;
    x += w;
  });
  const legend = parts.map((p, i) => `<span class="legend-item"><span class="swatch" style="background:${colors[i % colors.length]}"></span>${esc(p.name)} — <b>${fmt(p.share, 1)}%</b></span>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Share bar" style="width:100%;height:auto;display:block">${rects}</svg><div class="legend">${legend}</div>`;
}
