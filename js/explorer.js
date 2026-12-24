// Interactive explorers: a slider (and, on graphs, drag on the picture) drives a live drawing and readout.
// A content file describes one as:
//   { title, intro, slider: { min, max, step, value, label, unit }, view: x => ({ svg, readout, note }) }
// view() returns HTML strings; `note` (optional) is a short message shown when x hits something worth noticing.
// The drawing helpers below (lineGraph, track, fillBar) keep every explorer in the site's flat style.
import { t } from './i18n.js?v=20261224e';
const INK = '#2b211b';
const F = 'font-family="Signika, sans-serif" font-weight="800"';
const txt = (x, y, s, { size = 14, fill = INK, anchor = 'middle' } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${F}>${s}</text>`;
const round = v => Math.round(v * 100) / 100;
export const money = v => 'RM' + (Number.isInteger(round(v)) ? round(v) : round(v).toFixed(2));

export function mountExplorer(root, ex) {
  const s = ex.slider;
  root.classList.add('explorer');
  root.innerHTML = `
    <div class="ex-head"><span class="ex-badge">${t('Explore')}</span> <b>${ex.title || t('Play with it')}</b></div>
    ${ex.intro ? `<p class="ex-intro">${ex.intro}</p>` : ''}
    <div class="ex-pic"></div>
    <label class="ex-slider"><span class="ex-lab">${s.label}</span>
      <input type="range" min="${s.min}" max="${s.max}" step="${s.step || 1}" value="${s.value ?? s.min}" aria-label="${s.label}">
      <output class="ex-val"></output></label>
    <div class="ex-read" aria-live="polite"></div>
    <div class="ex-note" aria-live="polite" hidden></div>`;
  const range = root.querySelector('input'), pic = root.querySelector('.ex-pic'), val = root.querySelector('.ex-val');
  const read = root.querySelector('.ex-read'), note = root.querySelector('.ex-note');
  const step = +(s.step || 1);
  const snap = v => Math.min(s.max, Math.max(s.min, Math.round((v - s.min) / step) * step + s.min));
  const draw = () => {
    const x = +range.value, v = ex.view(x);
    pic.innerHTML = v.svg || '';
    read.innerHTML = v.readout || '';
    val.textContent = (s.fmt ? s.fmt(x) : round(x)) + (s.unit ? ' ' + s.unit : '');
    note.hidden = !v.note; note.innerHTML = v.note ? `<span class="ex-star">★</span> ${v.note}` : '';
  };
  range.addEventListener('input', draw);
  // Drag on a graph: the drawing marks its plot area with data-px0/data-px1 (viewBox units).
  let dragging = false;
  const fromPointer = e => {
    const g = pic.querySelector('svg[data-px0]'); if (!g) return;
    const r = g.getBoundingClientRect(), vbw = g.viewBox.baseVal.width;
    const px = (e.clientX - r.left) / r.width * vbw, p0 = +g.dataset.px0, p1 = +g.dataset.px1;
    range.value = snap(s.min + (px - p0) / (p1 - p0) * (s.max - s.min)); draw();
  };
  // Touch: the graph allows vertical page scrolling (touch-action:pan-y), so a finger only sets the value
  // once it moves sideways or lifts after a tap; a vertical swipe scrolls the page and fires pointercancel.
  pic.addEventListener('pointerdown', e => { if (!pic.querySelector('svg[data-px0]')) return; dragging = true; if (e.pointerType !== 'touch') { pic.setPointerCapture(e.pointerId); fromPointer(e); } });
  pic.addEventListener('pointermove', e => { if (dragging) fromPointer(e); });
  pic.addEventListener('pointerup', e => { if (dragging && e.pointerType === 'touch') fromPointer(e); dragging = false; });
  pic.addEventListener('pointercancel', () => { dragging = false; });
  draw();
  return { set: v => { range.value = v; draw(); } };
}

// Cost (or distance) against x for several straight lines, with a marker at the current x.
// lines: [{ label, color, f }]; fmtY formats the dot labels (default money).
export function lineGraph({ x, xMax, yMax, xStep, yStep, xLabel, yLabel, lines, fmtY = money, label = t('Graph') }) {
  const W = 540, H = 336, L = 70, R = 515, T0 = 22, B = 272;
  const sx = v => L + v / xMax * (R - L), sy = v => B - v / yMax * (B - T0);
  let g = '';
  for (let v = 0; v <= yMax + 1e-9; v += yStep) g += `<path d="M${L} ${sy(v)} H${R}" stroke="#e3e9f2" stroke-width="1.5"/>` + txt(L - 8, sy(v) + 5, fmtY(v), { size: 16, anchor: 'end', fill: '#56627a' });
  for (let v = 0; v <= xMax + 1e-9; v += xStep) g += `<path d="M${sx(v)} ${B} v6" stroke="${INK}" stroke-width="2"/>` + txt(sx(v), B + 22, round(v), { size: 16, fill: '#56627a' });
  g += `<path d="M${L} ${T0 - 6} V${B} H${R + 8}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;
  g += txt((L + R) / 2, H - 6, xLabel, { size: 17 }) + `<text transform="translate(16 ${(T0 + B) / 2}) rotate(-90)" font-size="17" fill="${INK}" text-anchor="middle" ${F}>${yLabel}</text>`;
  lines.forEach((ln, i) => {
    const y0 = ln.f(0), y1 = ln.f(xMax);
    g += `<path d="M${sx(0)} ${sy(y0)} L${sx(xMax)} ${sy(y1)}" stroke="${ln.color}" stroke-width="4" stroke-linecap="round"/>`;
    g += `<rect x="${L + 12}" y="${T0 + 1 + i * 26}" width="18" height="7" rx="3" fill="${ln.color}"/>` + txt(L + 36, T0 + 11 + i * 26, ln.label, { size: 16, anchor: 'start' });
  });
  g += `<path d="M${sx(x)} ${T0} V${B}" stroke="#7b61ff" stroke-width="2" stroke-dasharray="6 5"/>`;
  const ys = lines.map(ln => ln.f(x));
  if (ys.every(v => Math.abs(v - ys[0]) < 1e-9)) {
    const cy = sy(ys[0]), right = sx(x) < R - 120;
    g += `<circle cx="${sx(x)}" cy="${cy}" r="9" fill="#ffc94a" stroke="${INK}" stroke-width="2.5"/>` + txt(sx(x) + (right ? 14 : -14), cy + 26, t('Both {0}', fmtY(ys[0])), { size: 18, anchor: right ? 'start' : 'end' });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}" data-px0="${L}" data-px1="${R}" style="max-width:560px;width:100%;height:auto;display:block;touch-action:pan-y;cursor:ew-resize">${g}</svg>`;
  }
  lines.forEach((ln, i) => {
    const y = ys[i], cy = sy(y);
    const other = ys.find((o, j) => j !== i), near = Math.abs(sy(other) - cy) < 22;
    const right = sx(x) < R - 90, dy = near ? (cy <= sy(other) ? -12 : 22) : 5;
    g += `<circle cx="${sx(x)}" cy="${cy}" r="7" fill="${ln.color}" stroke="#fff" stroke-width="2.5"/>`;
    g += txt(sx(x) + (right ? 12 : -12), cy + dy, fmtY(y), { size: 18, fill: ln.color, anchor: right ? 'start' : 'end' });
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}" data-px0="${L}" data-px1="${R}" style="max-width:560px;width:100%;height:auto;display:block;touch-action:pan-y;cursor:ew-resize">${g}</svg>`;
}

// A straight path with a start point and movers: marks = [{ at, label, color }]; length in the path's units.
export function track({ length, step, unit, marks, start = t('School'), label = t('Track') }) {
  const W = 540, L = 40, R = 505, y = 70, sx = v => L + Math.min(v, length) / length * (R - L);
  let g = `<rect x="${L}" y="${y - 9}" width="${R - L}" height="18" rx="9" fill="#e8eef6"/>`;
  for (let v = 0; v <= length + 1e-9; v += step) g += `<path d="M${sx(v)} ${y + 12} v8" stroke="${INK}" stroke-width="2"/>` + txt(sx(v), y + 38, round(v) + ' ' + unit, { size: 15, fill: '#56627a' });
  g += txt(L, y - 22, start, { size: 15, fill: '#56627a' });
  marks.forEach((m, i) => {
    const cx = sx(m.at), up = i % 2 === 0;
    g += `<circle cx="${cx}" cy="${y}" r="11" fill="${m.color}" stroke="#fff" stroke-width="3"/>`;
    g += txt(cx, up ? y - 22 : y + 58, m.label, { size: 16, fill: m.color });
  });
  return `<svg viewBox="0 0 ${W} 136" role="img" aria-label="${label}" style="max-width:560px;width:100%;height:auto;display:block">${g}</svg>`;
}

// One whole job as a bar of equal parts, coloured by who did them: parts = [{ n, color, label }].
export function fillBar({ total, parts, label = t('Progress bar') }) {
  const W = 540, L = 20, R = 520, y = 24, h = 46, w = (R - L) / total;
  let g = '', at = 0;
  parts.forEach(p => {
    if (p.n > 0) g += `<rect x="${L + at * w}" y="${y}" width="${p.n * w}" height="${h}" fill="${p.color}"/>`;
    at += p.n;
  });
  for (let i = 1; i < total; i++) g += `<path d="M${L + i * w} ${y} v${h}" stroke="#fff" stroke-width="2"/>`;
  g += `<rect x="${L}" y="${y}" width="${R - L}" height="${h}" rx="6" fill="none" stroke="${INK}" stroke-width="3"/>`;
  let lx = L;
  parts.filter(p => p.n > 0).forEach(p => { g += `<rect x="${lx}" y="${y + h + 16}" width="14" height="14" rx="3" fill="${p.color}"/>` + txt(lx + 20, y + h + 28, p.label, { size: 16, anchor: 'start' }); lx += 34 + p.label.length * 9; });
  return `<svg viewBox="0 0 ${W} ${y + h + 40}" role="img" aria-label="${label}" style="max-width:560px;width:100%;height:auto;display:block">${g}</svg>`;
}
