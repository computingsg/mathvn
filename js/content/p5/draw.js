// Shared P5 drawing kit. Everything is computed from real coordinates, so diagrams match the numbers.
import * as A from '../../art.js';
export const INK = A.ink;
export const { svg } = A;
export const T = (x, y, txt, { size = 15, fill = INK, anchor = 'middle', font = 'Signika, sans-serif', weight = 800 } = {}) =>
  `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" fill="${fill}">${txt}</text>`;

// A figure in "unit" coordinates (y up, like maths). Build with shapes, then render to SVG at a scale.
export function fig({ scale = 20, pad = 46, maxw = 380, label = 'diagram' } = {}) {
  const items = []; let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const see = (x, y) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); };
  const api = {
    poly(pts, { fill = '#fff', stroke = INK, sw = 2.5, dash = '', opacity = 1 } = {}) { pts.forEach(p => see(...p)); items.push(P => `<polygon points="${pts.map(p => P(p).join(',')).join(' ')}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`); return api; },
    line(a, b, { stroke = INK, sw = 2.5, dash = '' } = {}) { see(...a); see(...b); items.push(P => `<line x1="${P(a)[0]}" y1="${P(a)[1]}" x2="${P(b)[0]}" y2="${P(b)[1]}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`); return api; },
    rect(x, y, w, h, o = {}) { return api.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], o); },
    dot(p, { r = 4, fill = INK } = {}) { see(...p); items.push(P => `<circle cx="${P(p)[0]}" cy="${P(p)[1]}" r="${r}" fill="${fill}"/>`); return api; },
    // text at a unit point, offset in pixels
    text(p, txt, { dx = 0, dy = 0, ...o } = {}) { items.push(P => T(P(p)[0] + dx, P(p)[1] + dy + 5, txt, o)); return api; },
    // a length label beside segment a→b, pushed `off` pixels to the left of the direction of travel
    len(a, b, txt, { off = 14, ...o } = {}) {
      items.push(P => { const [x1, y1] = P(a), [x2, y2] = P(b), dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
        const nx = dy / L, ny = -dx / L; return T((x1 + x2) / 2 + nx * off, (y1 + y2) / 2 + ny * off + 5, txt, { size: 14, ...o }); });
      return api;
    },
    // right-angle mark at corner c between rays to a and b
    right(c, a, b, s = 10) {
      items.push(P => { const C = P(c), U = P(a), V = P(b); const u = [U[0] - C[0], U[1] - C[1]], v = [V[0] - C[0], V[1] - C[1]];
        const lu = Math.hypot(...u), lv = Math.hypot(...v); const p1 = [C[0] + u[0] / lu * s, C[1] + u[1] / lu * s], p3 = [C[0] + v[0] / lv * s, C[1] + v[1] / lv * s];
        const p2 = [p1[0] + v[0] / lv * s, p1[1] + v[1] / lv * s];
        return `<path d="M${p1} L${p2} L${p3}" fill="none" stroke="${INK}" stroke-width="1.8"/>`; });
      return api;
    },
    grid(x0, y0, x1, y1) { see(x0, y0); see(x1, y1); items.push(P => { let g = ''; for (let x = x0; x <= x1; x++) g += `<line x1="${P([x, y0])[0]}" y1="${P([x, y0])[1]}" x2="${P([x, y1])[0]}" y2="${P([x, y1])[1]}" stroke="#cfd8e6" stroke-width="1"/>`; for (let y = y0; y <= y1; y++) g += `<line x1="${P([x0, y])[0]}" y1="${P([x0, y])[1]}" x2="${P([x1, y])[0]}" y2="${P([x1, y])[1]}" stroke="#cfd8e6" stroke-width="1"/>`; return g; }); return api; },
    render() {
      const W = (maxX - minX) * scale + 2 * pad, H = (maxY - minY) * scale + 2 * pad;
      const P = ([x, y]) => [+(pad + (x - minX) * scale).toFixed(1), +(pad + (maxY - y) * scale).toFixed(1)];
      return svg(`0 0 ${W.toFixed(0)} ${H.toFixed(0)}`, items.map(f => f(P)).join(''), label, `style="max-width:${Math.min(maxw, W).toFixed(0)}px"`);
    },
  };
  return api;
}

// Isometric stack of unit cubes. cubes: list of [x, y, z]. On screen, x runs right-and-up, y runs left-and-up, z up.
// Visible faces: top (+z), the -x face (left, facing the viewer) and the -y face (right, facing the viewer).
export function isoCubes(cubes, { s = 26, colors = ['#ffd27a', '#ffb347', '#ffe9b3'], label = 'stack of cubes', maxw = 320 } = {}) {
  const set = new Set(cubes.map(c => c.join(',')));
  const has = (x, y, z) => set.has([x, y, z].join(','));
  const cx = s * Math.cos(Math.PI / 6), cy = s * 0.5;
  const proj = (x, y, z) => [(x - y) * cx, -(x + y) * cy - z * s];
  const order = [...cubes].sort((a, b) => ((b[0] + b[1]) - (a[0] + a[1])) || (a[2] - b[2]));
  let g = '', minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const pts = arr => arr.map(p => { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); return p.map(v => v.toFixed(1)).join(','); }).join(' ');
  const face = (ps, c) => `<polygon points="${pts(ps)}" fill="${c}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
  for (const [x, y, z] of order) {
    const c = (a, b, d) => proj(x + a, y + b, z + d);
    if (!has(x - 1, y, z)) g += face([c(0, 0, 0), c(0, 1, 0), c(0, 1, 1), c(0, 0, 1)], colors[0]);
    if (!has(x, y - 1, z)) g += face([c(0, 0, 0), c(1, 0, 0), c(1, 0, 1), c(0, 0, 1)], colors[1]);
    if (!has(x, y, z + 1)) g += face([c(0, 0, 1), c(1, 0, 1), c(1, 1, 1), c(0, 1, 1)], colors[2]);
  }
  const pad = 8;
  return svg(`${(minX - pad).toFixed(0)} ${(minY - pad).toFixed(0)} ${(maxX - minX + 2 * pad).toFixed(0)} ${(maxY - minY + 2 * pad).toFixed(0)}`, g, label, `style="max-width:${maxw}px"`);
}
// Exact surface area (in unit squares) of a set of unit cubes: count faces not touching another cube.
export function cubeSurface(cubes) {
  const set = new Set(cubes.map(c => c.join(',')));
  let n = 0;
  for (const [x, y, z] of cubes) for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) if (!set.has([x + a, y + b, z + c].join(','))) n++;
  return n;
}
// A cuboid drawn in oblique projection with dimension labels.
export function box(l, w, h, { s = 14, fill = '#ffd9a8', label = '', dims = true, maxw = 300 } = {}) {
  const dx = w * s * 0.55, dy = w * s * 0.4, L = l * s, H = h * s;
  const x0 = 52, y0 = 20 + dy;
  const f = [[x0, y0], [x0 + L, y0], [x0 + L, y0 + H], [x0, y0 + H]];
  const top = [[x0, y0], [x0 + dx, y0 - dy], [x0 + L + dx, y0 - dy], [x0 + L, y0]];
  const side = [[x0 + L, y0], [x0 + L + dx, y0 - dy], [x0 + L + dx, y0 - dy + H], [x0 + L, y0 + H]];
  const P = a => a.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
  let g = `<polygon points="${P(top)}" fill="#ffe9c9" stroke="${INK}" stroke-width="2"/><polygon points="${P(side)}" fill="#f2c48a" stroke="${INK}" stroke-width="2"/><polygon points="${P(f)}" fill="${fill}" stroke="${INK}" stroke-width="2"/>`;
  if (dims) g += T(x0 + L / 2, y0 + H + 20, `${l} cm`, { size: 13 }) + T(x0 - 6, y0 + H / 2 + 4, `${h} cm`, { size: 13, anchor: 'end' }) + T(x0 + L + dx / 2 + 6, y0 + H - dy / 2 + 14, `${w} cm`, { size: 13, anchor: 'start' });
  return svg(`0 0 ${(x0 + L + dx + 50).toFixed(0)} ${(y0 + H + 30).toFixed(0)}`, g, label || `cuboid ${l} cm by ${w} cm by ${h} cm`, `style="max-width:${maxw}px"`);
}
