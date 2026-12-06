// Shared P6 drawing kit: reuses the P5 kit and adds helpers for P6 topics.
// Everything is computed from real values, so diagrams always match the numbers.
export * from '../p5/draw.js';
import { svg, T, INK } from '../p5/draw.js';

const neg = v => (v < 0 ? '−' + String(-v) : String(v));
export const signed = neg;

// Number line from a to b (whole-number ticks every `step`), with labelled points.
// points: [{ v, label, color, below }] · arrows: [{ from, to, color, text }] · blot: [x0, x1] (an ink stain covering part of the line)
export function numberLine(a, b, { step = 1, width = 400, points = [], arrows = [], blot = null, tickLabels = true, minor = 0, label = '', maxw = 460, labelEnds = null } = {}) {
  const L = 26, R = width - 26, y = 78;
  const sx = v => L + (v - a) * (R - L) / (b - a);
  let g = `<path d="M${L - 14} ${y} H${R + 16}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M${R + 8} ${y - 7} L${R + 18} ${y} L${R + 8} ${y + 7}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (minor) for (let v = a; v <= b + 1e-9; v += minor) if (Math.abs(v / step - Math.round(v / step)) > 1e-6) g += `<path d="M${sx(v).toFixed(1)} ${y - 4} v8" stroke="${INK}" stroke-width="1.5" opacity=".55"/>`;
  for (let v = a; v <= b + 1e-9; v += step) {
    const vv = Math.round(v * 1000) / 1000;
    g += `<path d="M${sx(vv).toFixed(1)} ${y - 8} v16" stroke="${INK}" stroke-width="2.5"/>`;
    if (tickLabels) g += T(sx(vv), y + 30, neg(vv), { size: 15, fill: vv === 0 ? '#0b7a73' : INK });
  }
  if (blot) {
    const [x0, x1] = blot.map(sx);
    g += `<path d="M${x0} ${y} C${x0 + 10} ${y - 13}, ${x0 + (x1 - x0) * .3} ${y - 9}, ${(x0 + x1) / 2} ${y - 11} S${x1 - 12} ${y - 12}, ${x1} ${y} C${x1 - 14} ${y + 12}, ${(x0 + x1) / 2} ${y + 10}, ${x0 + (x1 - x0) * .25} ${y + 12} S${x0 + 6} ${y + 10}, ${x0} ${y}Z" fill="#6b4a2b" opacity=".92"/>`;
    if (labelEnds) { g += T(x0, y + 32, labelEnds[0], { size: 15 }) + T(x1, y + 32, labelEnds[1], { size: 15 }); g += `<path d="M${x0} ${y - 10} v20 M${x1} ${y - 10} v20" stroke="${INK}" stroke-width="2.5"/>`; }
  }
  arrows.forEach(({ from, to, color = '#ff6b5b', text = '', lift = 0 }) => {
    const x1 = sx(from), x2 = sx(to), h = 26 + lift, mid = (x1 + x2) / 2;
    g += `<path d="M${x1} ${y - 10} Q${mid} ${y - 10 - 2 * h} ${x2} ${y - 10}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`;
    const dir = Math.sign(x2 - x1) || 1;
    g += `<path d="M${x2 - dir * 9} ${y - 20} L${x2} ${y - 10} L${x2 - dir * 12} ${y - 9}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (text) g += T(mid, y - 14 - h, text, { size: 14, fill: color === '#ff6b5b' ? '#d6453a' : color });
  });
  points.forEach(({ v, label: lb = '', color = '#ff6b5b', below = false, dy = 0 }) => {
    const x = sx(v);
    g += `<circle cx="${x.toFixed(1)}" cy="${y}" r="7" fill="${color}" stroke="${INK}" stroke-width="2.5"/>`;
    if (lb) g += below ? T(x, y + 52 + dy, lb, { size: 16, font: 'Baloo 2, sans-serif' }) : T(x, y - 18 - dy, lb, { size: 16, font: 'Baloo 2, sans-serif' });
  });
  const top = Math.min(0, ...arrows.map(a => 78 - 30 - 2 * (26 + (a.lift || 0)) - 10));
  const H = 126 + (points.some(p => p.below) ? 16 : 0);
  return svg(`0 ${top} ${width} ${H - top}`, g, label || `Number line from ${neg(a)} to ${neg(b)}`, `style="max-width:${maxw}px"`);
}
