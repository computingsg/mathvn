// P6 Unit 3 · Seeing Shapes — original content, Vietnamese context.
// Topics: circle perimeters (I, II), circle areas (I, II), surface area and volume of cylinders and cones; Maths in Life: rooftop sprinklers.
// All curved shapes are drawn from sampled points, so every diagram is to scale.
import { frac } from '../../format.js';
import { svg, T, INK } from './draw.js';

const F = (a, b) => frac(a, b);
const A1 = '#cdeffd', A2 = '#ffd3cc', A3 = '#ffe6a6', A4 = '#d8f5e1';
const PI = 'π';

// ---------- drawing kit ----------
// arc points around (cx, cy), maths angles in degrees (anticlockwise, y up), screen y down
const arc = (cx, cy, r, a0, a1, n = 48) => { const p = []; for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; p.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]); } return p; };
const D = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + ' Z';
const poly = (pts, fill = A1, { sw = 2.5, stroke = INK, op = 1, dash = '' } = {}) => `<path d="${D(pts)}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
const line = (x1, y1, x2, y2, { sw = 2.5, stroke = INK, dash = '' } = {}) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
const circ = (cx, cy, r, fill = A1, o = {}) => poly(arc(cx, cy, r, 0, 360, 72), fill, o);
const dot = (x, y, r = 3.5) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${INK}"/>`;
const L = (x, y, t, o = {}) => T(x, y, t, { size: 14, ...o });
const pic = (w, h, inner, label, maxw = 300) => svg(`0 0 ${w} ${h}`, inner, label, `style="max-width:${maxw}px"`);
// dimension arrow line with label
const dim = (x1, y1, x2, y2, t, { dx = 0, dy = -8 } = {}) => line(x1, y1, x2, y2, { sw: 1.6, dash: '5 4' }) + L((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy, t);

// stadium-shaped track
function track(len, d, { lane = 0, labels = true } = {}) {
  const k = 260 / (len + d + 2 * lane), r = d / 2 * k, x1 = 30 + r + lane * k, x2 = x1 + len * k, cy = 25 + r + lane * k;
  const shape = rr => [...arc(x1, cy, rr, 90, 270), ...arc(x2, cy, rr, 270, 450)];
  let g = '';
  if (lane) g += poly(shape(r + lane * k), '#ffb99c');
  g += poly(shape(r), lane ? A4 : '#ffb99c', { sw: 2.5 });
  if (!lane) g += poly(shape(r - 10), A4, { sw: 1.5 });
  if (labels) {
    g += L((x1 + x2) / 2, cy - r - 8 - lane * k, `${len} m`) + line(x2, cy - r, x2, cy + r, { sw: 1.6, dash: '5 4' }) + L(x2 + r + lane * k + 8, cy + 5, `${d} m`, { anchor: 'start' });
  }
  const W = x2 + r + lane * k + 62, H = cy + r + lane * k + 22;
  return pic(W, H, g, lane ? `Running track with an inner lane whose semicircular ends have diameter ${d} m and an outer lane ${lane} m further out` : `Running track with two straights of ${len} m and semicircular ends of diameter ${d} m`, 340);
}
// semicircle on a horizontal diameter
function semiFig(d, unit = 'cm') {
  const r = 120, cx = 150, cy = 150;
  return pic(300, 180, poly(arc(cx, cy, r, 0, 180), A1) + L(cx, cy + 20, `${d} ${unit}`) + dot(cx, cy), `Semicircle with diameter ${d} ${unit}`, 240);
}
function quarterFig(r0, unit = 'cm') {
  const r = 140, x = 75, y = 165;
  return pic(245, 190, poly([[x, y], ...arc(x, y, r, 0, 90)], A3) + L(x + r / 2, y + 18, `${r0} ${unit}`) + L(x - 8, y - r / 2, `${r0} ${unit}`, { anchor: 'end' }), `Quarter circle with radius ${r0} ${unit}`, 230);
}
// square with semicircles on left and right (outward)
function squareSemis(s) {
  const a = 120, x = 70, y = 20, r = a / 2;
  const pts = [[x, y], [x + a, y], ...arc(x + a, y + r, r, 90, -90), [x + a, y + a], [x, y + a], ...arc(x, y + r, r, 270, 90)];
  return pic(x + a + r + 20, y + a + 30, poly(pts, A3) + line(x, y, x, y + a, { sw: 1.5, dash: '5 4' }) + line(x + a, y, x + a, y + a, { sw: 1.5, dash: '5 4' }) + L(x + a / 2, y - 6 + a + 26, `${s} cm`) + L(x + a / 2, y + a / 2 + 5, `${s} cm square`, { size: 13 }), `A ${s} cm square with a semicircle on its left side and its right side`, 260);
}
// big semicircle with two smaller semicircles on its diameter (shaded region between)
function arbelos(a, b, { area = false } = {}) {
  const D0 = a + b, k = 260 / D0, R = D0 / 2 * k, x0 = 20, cy = 20 + R;
  const ra = a / 2 * k, rb = b / 2 * k;
  const pts = [...arc(x0 + R, cy, R, 180, 0), ...arc(x0 + 2 * ra + rb, cy, rb, 0, 180), ...arc(x0 + ra, cy, ra, 0, 180)];
  return pic(300, cy + 30, poly(pts, area ? A2 : A1) + line(x0, cy, x0 + 2 * R, cy, { sw: 1.5 }) + L(x0 + ra, cy + 20, `${a} cm`) + L(x0 + 2 * ra + rb, cy + 20, `${b} cm`), `A semicircle of diameter ${D0} cm with two smaller semicircles of diameters ${a} cm and ${b} cm along its diameter; the region between them is shaded`, 300);
}
// circles in a bundle with a rope around them. centres in screen units (clockwise order)
function bundle(cs, d, label, { maxw = 300 } = {}) {
  const k = 34, r = k / 2;
  const P = cs.map(([x, y]) => [x * k, y * k]);
  const hull = hullOf(P);
  let rope = [];
  for (let i = 0; i < hull.length; i++) {
    const p = hull[i], q = hull[(i + 1) % hull.length], s = hull[(i + 2) % hull.length];
    const n1 = norm(p, q), n2 = norm(q, s);
    const a1 = Math.atan2(-n1[1], n1[0]) * 180 / Math.PI, a2r = Math.atan2(-n2[1], n2[0]) * 180 / Math.PI;
    let a2 = a2r; while (a2 > a1) a2 -= 360;
    rope.push(...arc(q[0], q[1], r + 3, a1, a2, 24));
  }
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const ox = -Math.min(...xs) + r + 14, oy = -Math.min(...ys) + r + 14;
  const sh = pts => pts.map(([x, y]) => [x + ox, y + oy]);
  let g = poly(sh(rope), 'none', { sw: 3, stroke: '#8a5a2b' });
  P.forEach(([x, y]) => { g += circ(x + ox, y + oy, r, '#9fd8f5', { sw: 2 }) + circ(x + ox, y + oy, r * 0.55, '#d8f1fd', { sw: 1.2 }); });
  return pic(Math.max(...xs) - Math.min(...xs) + 2 * r + 28, Math.max(...ys) - Math.min(...ys) + 2 * r + 28, g, label, maxw);
}
function norm(p, q) { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return [dy / l, -dx / l]; }
function hullOf(P) { // monotone chain, returns clockwise on screen
  const pts = [...P].sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (pts.length < 3) return pts;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of [...pts].reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  const h = lo.slice(0, -1).concat(up.slice(0, -1));
  let sa = 0; h.forEach((p, i) => { const q = h[(i + 1) % h.length]; sa += p[0] * q[1] - q[0] * p[1]; });
  return sa > 0 ? h : h.reverse(); // visually clockwise on screen (y down)
}
// path of a coin's centre around a rectangle
function coinRect(w, h, r) {
  const k = 30, W = w * k, H = h * k, R = r * k, x = 50, y = 40;
  const path = [...arc(x + W, y + H, R, 0, -90), ...arc(x, y + H, R, 270, 180), ...arc(x, y, R, 180, 90), ...arc(x + W, y, R, 90, 0)];
  let g = poly([[x, y], [x + W, y], [x + W, y + H], [x, y + H]], A3) + poly(path, 'none', { sw: 2, dash: '7 5', stroke: '#d6453a' });
  g += circ(x + W + R, y + H / 2, R, '#ffc94a', { sw: 2 }) + dot(x + W + R, y + H / 2, 3);
  g += L(x + W / 2, y + H / 2 - 4, `${w} cm`) + L(x + W / 2, y + H / 2 + 14, `by ${h} cm`);
  return pic(x + W + 2 * R + 40, y + H + R + 30, g, `A round bottle cap of radius ${r} cm rolls around the outside of a ${w} cm by ${h} cm rectangle; the dashed line is the path of its centre`, 300);
}
// square with semicircles on all four sides, outward
function squareFlower(s) {
  const a = 110, x = 70, y = 70, r = a / 2;
  const pts = [...arc(x + r, y, r, 180, 0), ...arc(x + a, y + r, r, 90, -90), ...arc(x + r, y + a, r, 0, -180), ...arc(x, y + r, r, 270, 90)];
  return pic(x + a + 70, y + a + 70, poly(pts, A2) + poly([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], A3, { sw: 1.5, dash: '5 4' }) + L(x + r, y + r + 5, `${s} cm`), `A ${s} cm square with a semicircle drawn outward on each of its four sides`, 240);
}
// polygon with sectors of radius rr at each corner
function cornerSectors(pts, rr, label, { area = false } = {}) {
  let g = poly(pts, '#fff');
  pts.forEach((p, i) => {
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
    let t1 = Math.atan2(-(a[1] - p[1]), a[0] - p[0]) * 180 / Math.PI, t2 = Math.atan2(-(b[1] - p[1]), b[0] - p[0]) * 180 / Math.PI;
    let d = t2 - t1; while (d > 180) d -= 360; while (d < -180) d += 360;
    g += poly([p, ...arc(p[0], p[1], rr, t1, t1 + d, 20)], area ? A2 : A1, { sw: area ? 2 : 1.5 });
    if (!area) g += `<path d="M${arc(p[0], p[1], rr, t1, t1 + d, 20).map(q => q.map(v => v.toFixed(1)).join(' ')).join(' L')}" fill="none" stroke="#d6453a" stroke-width="4"/>`;
  });
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return pic(Math.max(...xs) + 30, Math.max(...ys) + 30, g, label, 300);
}
// leaf in a square
function leaf(s, unit = 'cm') {
  const a = 150, x = 25, y = 20;
  const pts = [...arc(x, y + a, a, 90, 0), ...arc(x + a, y, a, 270, 180)];
  return pic(a + 60, a + 50, poly([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], '#fff') + poly(pts, A4) + L(x + a / 2, y + a + 20, `${s} ${unit}`) + dot(x, y + a) + dot(x + a, y), `A ${s} ${unit} square with two quarter circles centred at opposite corners; the leaf where they overlap is shaded`, 220);
}
function ring(R0, r0, unit = 'cm') {
  const k = 110 / R0, R = R0 * k, r = r0 * k, c = R + 15;
  return pic(2 * c, 2 * c + 10, `<path d="${D(arc(c, c, R, 0, 360, 90))} ${D(arc(c, c, r, 0, 360, 90))}" fill="${A3}" fill-rule="evenodd" stroke="${INK}" stroke-width="2.5"/>` + dot(c, c) + line(c, c, c + R, c, { sw: 1.6 }) + line(c, c, c - r * 0.71, c - r * 0.71, { sw: 1.6 }) + L(c + (r + R) / 2, c + 20, `${R0} ${unit}`) + L(c - r * 0.42, c - r * 0.2, `${r0} ${unit}`, { anchor: 'end' }), `A ring between two circles with the same centre: outer radius ${R0} ${unit}, inner radius ${r0} ${unit}`, 230);
}
function squareCircle(s) {
  const a = 160, x = 20, y = 20, r = a / 2;
  return pic(a + 40, a + 50, `<path d="${D([[x, y], [x + a, y], [x + a, y + a], [x, y + a]])} ${D(arc(x + r, y + r, r, 0, 360, 90))}" fill="${A2}" fill-rule="evenodd" stroke="${INK}" stroke-width="2.5"/>` + L(x + r, y + a + 20, `${s} cm`), `A circle that just fits inside a ${s} cm square; the four corner pieces outside the circle are shaded`, 220);
}
function petals(s) {
  const a = 160, x = 20, y = 20, r = a / 2, C = [x + r, y + r];
  const rot = (p, k) => { let [px, py] = [p[0] - C[0], p[1] - C[1]]; for (let i = 0; i < k; i++) [px, py] = [-py, px]; return [px + C[0], py + C[1]]; };
  const base = [...arc(x + r, y, r, 360, 270, 30), ...arc(x + a, y + r, r, 180, 90, 30)];
  let g = poly([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], '#fff');
  [[x + r, y, 180, 360], [x + a, y + r, 90, 270], [x + r, y + a, 0, 180], [x, y + r, -90, 90]].forEach(([cx, cy, a0, a1]) => { g += `<path d="M${arc(cx, cy, r, a0, a1, 40).map(q => q.map(v => v.toFixed(1)).join(' ')).join(' L')}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="4 4"/>`; });
  for (let k = 0; k < 4; k++) g += poly(base.map(p => rot(p, k)), A2, { sw: 2 });
  return pic(a + 40, a + 50, g + L(x + r, y + a + 20, `${s} cm`), `A ${s} cm square with a semicircle drawn inward on each side; the four petals where the semicircles overlap are shaded`, 220);
}
// quarter circle and rectangle sharing a corner (equal-area trick)
function quarterRect(r0, w0, unit = 'm') {
  const k = 170 / r0, r = r0 * k, w = w0 * k, x = 30, y = 20 + r;
  let g = poly([[x, y], ...arc(x, y, r, 0, 90)], A4, { op: .85 }) + poly([[x, y], [x + r, y], [x + r, y - w], [x, y - w]], A3, { op: .6 });
  g += L(x + r / 2, y + 20, `${r0} ${unit}`) + L(x + r + 8, y - w / 2 + 5, 'width ?', { anchor: 'start' });
  return pic(x + r + 85, y + 30, g, `A quarter-circle lawn of radius ${r0} ${unit} and a rectangular bed ${r0} ${unit} long, sharing a corner; the bed's width is unknown`, 260);
}
function semiRect(d0) {
  const k = 240 / d0, r = d0 / 2 * k, x = 25, y = 20 + r, h = 7.85 * k;
  let g = poly(arc(x + r, y, r, 0, 180), A4, { op: .85 }) + poly([[x, y], [x + 2 * r, y], [x + 2 * r, y - h], [x, y - h]], A3, { op: .6 });
  return pic(2 * r + 70, y + 30, g + L(x + r, y + 20, `${d0} cm`) + L(x + 2 * r + 8, y - h / 2 + 5, '?', { anchor: 'start', size: 16 }), `A semicircle with diameter ${d0} cm and a rectangle on the same base; the parts of each outside the other are equal in area`, 280);
}
function yinyang(r0) {
  const R = 100, c = 115;
  const pts = [...arc(c, c, R, 90, -90, 60), ...arc(c, c + R / 2, R / 2, -90, 90, 40), ...arc(c, c - R / 2, R / 2, -90, -270, 40)];
  return pic(2 * c, 2 * c + 10, circ(c, c, R, '#fff') + poly(pts, '#7b61ff', { op: .55 }) + dot(c, c) + line(c, c, c - R, c, { sw: 1.5 }) + L(c - R / 2, c - 6, `${r0} cm`), `A circle of radius ${r0} cm split into two equal swirled halves by two small semicircles; one half is shaded`, 220);
}
function squareInCircle(r0) {
  const R = 100, c = 115, sq = [45, 135, 225, 315].map(a => arc(c, c, R, a, a, 1)[0]);
  return pic(2 * c, 2 * c + 10, `<path d="${D(arc(c, c, R, 0, 360, 90))} ${D(sq)}" fill="${A1}" fill-rule="evenodd" stroke="${INK}" stroke-width="2.5"/>` + dot(c, c) + line(c, c, c + R, c, { sw: 1.5 }) + L(c + R / 2, c - 6, `${r0} cm`) + line(sq[1][0], sq[1][1], sq[3][0], sq[3][1], { sw: 1.4, dash: '5 4' }), `A square with its four corners on a circle of radius ${r0} cm; the four pieces of the circle outside the square are shaded`, 220);
}
function cornerCut(s, r0) {
  const a = 160, x = 20, y = 20, r = a * r0 / s;
  let pts = [...arc(x, y, r, 0, -90, 20), ...arc(x, y + a, r, 90, 0, 20), ...arc(x + a, y + a, r, 180, 90, 20), ...arc(x + a, y, r, 270, 180, 20)];
  return pic(a + 40, a + 50, poly([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], '#fff', { sw: 1.5, dash: '5 4' }) + poly(pts, A2) + L(x + a / 2, y + a + 20, `${s} cm`), `A ${s} cm square with a quarter circle of radius ${r0} cm cut away at each corner; the remaining piece is shaded`, 220);
}
// oblique cylinder
function cylFig(r0, h0, { show = 'r', unit = 'cm', open = false, fill = '#ffd27a' } = {}) {
  const k = Math.min(90 / r0, 160 / h0), rx = r0 * k, ry = rx * .32, H = h0 * k, cx = 30 + rx, top = 15 + ry;
  let g = `<path d="M${cx - rx} ${top} V${top + H} A${rx} ${ry} 0 0 0 ${cx + rx} ${top + H} V${top}" fill="${fill}" stroke="${INK}" stroke-width="2.5"/>`;
  g += `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="${open ? '#fff6dc' : '#ffe9b3'}" stroke="${INK}" stroke-width="2.5"/>`;
  g += `<path d="M${cx - rx} ${top + H} A${rx} ${ry} 0 0 1 ${cx + rx} ${top + H}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  g += dot(cx, top + H) + (show === 'r' ? line(cx, top + H, cx + rx, top + H, { sw: 1.6 }) + L(cx + rx / 2, top + H + ry + 18, `${r0} ${unit}`) : line(cx - rx, top + H, cx + rx, top + H, { sw: 1.6 }) + L(cx, top + H + ry + 18, `${r0} ${unit}`));
  g += L(cx + rx + 8, top + H / 2 + 5, `${h0} ${unit}`, { anchor: 'start' });
  return pic(cx + rx + 70, top + H + ry + 30, g, `Cylinder with ${show === 'r' ? 'radius' : 'diameter'} ${r0} ${unit} and height ${h0} ${unit}${open ? ', open at the top' : ''}`, 220);
}
function coneFig(r0, h0, unit = 'cm') {
  const k = Math.min(90 / r0, 150 / h0), rx = r0 * k, ry = rx * .32, H = h0 * k, cx = 30 + rx, base = 20 + H;
  let g = `<path d="M${cx - rx} ${base} L${cx} ${base - H} L${cx + rx} ${base} A${rx} ${ry} 0 0 1 ${cx - rx} ${base} Z" fill="#ffb3a8" stroke="${INK}" stroke-width="2.5"/>`;
  g += `<path d="M${cx - rx} ${base} A${rx} ${ry} 0 0 1 ${cx + rx} ${base}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="5 4"/>` + line(cx, base, cx, base - H, { sw: 1.5, dash: '5 4' }) + dot(cx, base) + line(cx, base, cx + rx, base, { sw: 1.6 });
  g += L(cx + rx / 2, base + 18 + ry, `${r0} ${unit}`) + L(cx + rx + 8, base - H / 2, `${h0} ${unit}`, { anchor: 'start' });
  return pic(cx + rx + 70, base + ry + 34, g, `Cone with base radius ${r0} ${unit} and height ${h0} ${unit}`, 200);
}
function cylNet(r0, h0) {
  const k = 9, C = 2 * Math.PI * r0 * k, H = h0 * k, r = r0 * k, x = 20, y = 2 * r + 20;
  let g = poly([[x, y], [x + C, y], [x + C, y + H], [x, y + H]], '#ffd27a') + circ(x + C / 2, y - r, r, '#ffe9b3') + circ(x + C / 2, y + H + r, r, '#ffe9b3');
  g += L(x + C / 2, y + H / 2 + 5, `${h0} cm`) + L(x + C / 2, y + 16, `${(2 * 3.14 * r0).toFixed(1)} cm`, { size: 13 }) + L(x + C / 2 + r + 6, y - r + 5, `r = ${r0} cm`, { anchor: 'start', size: 13 });
  return pic(x + C + 20, y + H + 2 * r + 20, g, `The net of a cylinder: a ${(2 * 3.14 * r0).toFixed(1)} cm by ${h0} cm rectangle and two circles of radius ${r0} cm`, 320);
}
// rooftop farm with circular sprinkler zones
function farm(w0, h0, sprinklers, { label = '', maxw = 320 } = {}) {
  const k = 270 / w0, x = 52, y = 20, W = w0 * k, H = h0 * k;
  let g = poly([[x, y], [x + W, y], [x + W, y + H], [x, y + H]], '#e9d6b8');
  g += `<defs><clipPath id="fc${w0}${h0}${sprinklers.length}"><rect x="${x}" y="${y}" width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#fc${w0}${h0}${sprinklers.length})">`;
  sprinklers.forEach(([sx, sy, r]) => { g += circ(x + sx * k, y + sy * k, r * k, '#4aa8ff', { op: .45, sw: 1.5 }); });
  g += '</g>';
  sprinklers.forEach(([sx, sy]) => { g += dot(x + sx * k, y + sy * k, 4); });
  g += L(x + W / 2, y + H + 18, `${w0} m`) + L(x - 6, y + H / 2, `${h0} m`, { anchor: 'end' });
  return pic(W + 80, H + 40, g, label, maxw);
}
function shedFig() {
  const k = 22, O = [150, 140], s = 4 * k;
  let g = '';
  g += poly([O, ...arc(O[0], O[1], 6 * k, 0, 270, 60)], '#4aa8ff', { op: .45, sw: 1.5 });
  g += poly([[O[0] + s, O[1]], ...arc(O[0] + s, O[1], 2 * k, 0, -90, 20)], '#4aa8ff', { op: .45, sw: 1.5 });
  g += poly([[O[0], O[1] + s], ...arc(O[0], O[1] + s, 2 * k, 270, 360, 20)], '#4aa8ff', { op: .45, sw: 1.5 });
  g += poly([O, [O[0] + s, O[1]], [O[0] + s, O[1] + s], [O[0], O[1] + s]], '#b9b2a6');
  g += dot(O[0], O[1], 5) + L(O[0] + s / 2, O[1] + s / 2 + 5, 'store', { size: 13 }) + L(O[0] + s / 2, O[1] - 8, '4 m', { size: 13 }) + line(O[0], O[1], O[0] - 6 * k * .71, O[1] - 6 * k * .71, { sw: 1.5 }) + L(O[0] - 70, O[1] - 52, '6 m', { size: 13 });
  return pic(310, 290, g, 'A sprinkler on a 6 m hose at the corner of a 4 m by 4 m store; the area it can reach is three-quarters of a circle plus two small quarter circles round the far corners', 300);
}
function sectorFig(r0, deg) {
  const R = 100, c = [115, 115];
  return pic(230, 240, circ(c[0], c[1], R, '#fff', { sw: 1.5, dash: '5 4' }) + poly([c, ...arc(c[0], c[1], R, 90, 90 - deg, 40)], A3) + dot(...c) + L(c[0] + 30, c[1] - 30, `${deg}°`) + L(c[0] - 4, c[1] - R / 2, `${r0} cm`, { anchor: 'end' }), `A sector of a circle of radius ${r0} cm with angle ${deg}°`, 210);
}

// ---------- t07 ----------
const t07 = {
  id: 'p6t07',
  title: 'Clever Circle Perimeters I',
  intro: 'The curved parts of a shape can look messy, but they often join up into whole circles or semicircles. Spot that, and the perimeter is easy.',
  skills: ['Circumference', 'Semicircles and quarter circles', 'Arcs that join up'],
  img: { src: 'img/p6/t07-banner.webp', alt: 'Runners in coloured T-shirts crouch at staggered starting lines on a curved school running track while classmates cheer' },
  explore: {
    setup: 'The school round of the Phù Đổng sports festival (Hội khỏe Phù Đổng) is coming! Minh\'s school track has two straights of <b>85 m</b> and two semicircular ends with diameter <b>50 m</b> (π = 3.14). Why do runners in the outer lane start further ahead?',
    img: { src: 'img/p6/t07-explore.webp', alt: 'Minh, Mai, Y Đăm and Mỷ in sports clothes on the curved end of the running track, pointing at the staggered lane lines' },
    art: () => track(85, 50),
    steps: [
      { who: 'weiming', mood: 'think', text: 'One lap: two straights is 2 × 85 = 170 m. And the curved ends?' },
      { who: 'leo', mood: 'teach', text: 'Put the two semicircular ends together and they make <b>one whole circle</b> of diameter 50 m. Circumference = π × diameter = 3.14 × 50 = 157 m. So one lap = 170 + 157 = <b>327 m</b>.' },
      { who: 'aisyah', text: 'Lane 2 is 1.2 m further out all round, so its ends make a circle of diameter 50 + 1.2 + 1.2 = 52.4 m.' },
      { who: 'arjun', text: 'Its curve is 3.14 × 52.4 = 164.536 m. That\'s 7.536 m more than lane 1, but the straights are the same length.' },
      { who: 'leo', mood: 'happy', text: 'Notice: 7.536 = 3.14 × 2.4. The extra distance is just π × (2 × lane width). It does not depend on the size of the track at all! That is why the lane 2 runner starts <b>about 7.5 m ahead</b>.' },
      { who: 'chloe', mood: 'think', text: 'So the trick is to look for curved pieces that join into whole circles before calculating anything.' },
    ],
  },
  keys: [
    { title: 'Circumference', text: 'Circumference = π × diameter = 2 × π × radius. Use π = 3.14 or ' + F(22, 7) + ' as the question says.' },
    { title: 'Parts of a circle', text: 'A semicircle\'s curved edge is half the circumference; a quarter circle\'s is a quarter. For the <b>perimeter</b>, remember to add the straight edges too.' },
    { title: 'Join the arcs', text: 'Two semicircles of the same size make one circle. The arcs at the corners of a triangle make a semicircle (angles add to 180°); at the corners of a four-sided shape they make a whole circle (360°).' },
    { title: 'Small circles in a row', text: 'Circles lined up along a diameter of a big circle have the same total circumference as the big circle, because their diameters add up to the big diameter.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the perimeter of this semicircle. (π = 3.14)', art: semiFig(10),
      template: 'Perimeter = {0} cm', blanks: [{ answer: 25.7 }],
      hint: 'Curved part = half of π × 10. Do not forget the straight edge.',
      solution: ['Curved part = 3.14 × 10 ÷ 2 = 15.7 cm', 'Straight edge = 10 cm', 'Perimeter = 15.7 + 10 = <b>25.7 cm</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the perimeter of this quarter circle. (π = 3.14)', art: quarterFig(8),
      template: 'Perimeter = {0} cm', blanks: [{ answer: 28.56 }],
      hint: 'The curve is a quarter of the circumference 2 × 3.14 × 8. There are two straight radii.',
      solution: ['Curve = 2 × 3.14 × 8 ÷ 4 = 12.56 cm', 'Two radii = 8 + 8 = 16 cm', 'Perimeter = 12.56 + 16 = <b>28.56 cm</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'A big circle has a circumference of <b>62.8 cm</b>. Three smaller circles fit inside it with their centres on one diameter, touching end to end from one side of the big circle to the other. What is the total circumference of the three small circles?',
      options: ['Less than 62.8 cm', 'Exactly 62.8 cm', 'More than 62.8 cm', 'We need their sizes to tell'], answer: 1,
      hint: 'Call the small diameters a, b and c. What do they add up to? Then π × a + π × b + π × c = π × (a + b + c).',
      solution: ['The small diameters together stretch right across the big circle: a + b + c = big diameter.', 'Total = π × a + π × b + π × c = π × (a + b + c) = π × big diameter.', 'So the total is <b>exactly 62.8 cm</b>, whatever the sizes of the small circles.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A garden bed is a <b>14 cm</b> square with a semicircle on its left side and on its right side (as in the plan). Find its perimeter. (π = ' + F(22, 7) + ')', art: squareSemis(14),
      template: 'Perimeter = {0} cm', blanks: [{ answer: 72 }],
      hint: 'The two semicircles join to make one circle of diameter 14 cm. The dashed lines are inside the shape, so they do not count.',
      solution: ['Two semicircles = one circle: ' + F(22, 7) + ' × 14 = 44 cm', 'Straight edges: top and bottom = 14 + 14 = 28 cm', 'Perimeter = 44 + 28 = <b>72 cm</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A triangular plot in a town park has a curved flower bed at each corner. Each bed is part of a circle of radius <b>3 m</b> centred at the corner. What is the total length of the three curved edges (shown in red)? (π = 3.14)',
      art: cornerSectors([[40, 190], [270, 175], [120, 30]], 34, 'A triangle with a small sector of radius 3 m at each corner; the three curved edges are marked in red'),
      template: 'Total = {0} m', blanks: [{ answer: 9.42 }],
      hint: 'The three corner angles of a triangle add up to 180°. So the three arcs together make what fraction of a circle?',
      solution: ['The angles add up to 180°, which is half of 360°.', 'So the three arcs join up into a <b>semicircle</b> of radius 3 m.', 'Length = 2 × 3.14 × 3 ÷ 2 = <b>9.42 m</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The running track at a stadium has two straights of <b>100 m</b> and two semicircular ends with diameter <b>60 m</b>. How far is one lap (along the inside edge)? (π = 3.14)', art: track(100, 60),
      template: 'One lap = {0} m', blanks: [{ answer: 388.4 }],
      hint: 'The two curved ends make one whole circle.',
      solution: ['Straights: 2 × 100 = 200 m', 'Ends: one circle, 3.14 × 60 = 188.4 m', 'One lap = 200 + 188.4 = <b>388.4 m</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'The wheel of a luggage trolley at Tân Sơn Nhất airport has a diameter of <b>0.7 m</b>. How far does the trolley travel when the wheel turns <b>500</b> times? (π = ' + F(22, 7) + ')',
      template: '{0} m', blanks: [{ answer: 1100 }],
      hint: 'In one turn, the wheel rolls a distance equal to its circumference.',
      solution: ['One turn = ' + F(22, 7) + ' × 0.7 = 2.2 m', '500 turns = 500 × 2.2 = <b>1100 m</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'On the track in question 6, lane 2 is <b>1.25 m</b> further out than lane 1 all the way round. How much longer is one lap of lane 2 than one lap of lane 1? (π = 3.14)',
      template: '{0} m longer', blanks: [{ answer: 7.85 }],
      hint: 'The straights are the same. The ends of lane 2 make a circle whose diameter is 1.25 m bigger on <b>each</b> side.',
      solution: ['Lane 2 ends: diameter 60 + 1.25 + 1.25 = 62.5 m', 'Difference in curved parts = 3.14 × 62.5 − 3.14 × 60 = 3.14 × 2.5', '= <b>7.85 m</b> (only the lane width matters, not the track size!)'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A logo is made from a big semicircle of diameter <b>12 cm</b> with two smaller semicircles of diameters <b>4 cm</b> and <b>8 cm</b> inside it. Find the perimeter of the shaded logo. (π = 3.14)', art: arbelos(4, 8),
      template: 'Perimeter = {0} cm', blanks: [{ answer: 37.68 }],
      hint: 'The perimeter is made of three curves only: one big half-circle and two small half-circles. Compare the two small ones with the big one.',
      solution: ['Big curve: 3.14 × 12 ÷ 2 = 18.84 cm', 'Small curves: 3.14 × 4 ÷ 2 + 3.14 × 8 ÷ 2 = 6.28 + 12.56 = 18.84 cm (the same as the big curve!)', 'Perimeter = 18.84 + 18.84 = <b>37.68 cm</b>'] },
  ],
  adult: '<b>GDPT 2018 link:</b> the circumference of a circle (C = d × 3.14) is <b>core Grade 5</b> content in the GDPT 2018 programme; Grade 6 (the first year of lower secondary) adds no new circle formulas, and arc lengths come in Grade 9. Semicircles, quarter circles and composite figures are common in Grade 5 extension work, and the "joining arcs" ideas (corner arcs make a semicircle or a circle; small circles along a diameter) are <b>Enrichment</b>: they use the facts that the angles of a triangle add to 180° (formally Grade 7) and of a four-sided figure to 360°. Vietnamese textbooks use π = 3.14 (written 3,14); the ' + F(22, 7) + ' questions are extra practice.<br><b>Common mistakes:</b> forgetting the straight edges of a semicircle or quarter circle; counting dashed lines that lie inside a shape; using the radius where the formula needs the diameter.<br><b>Tip:</b> at the next school sports day, look at the staggered start lines. The gap between lanes is about π × 2 × lane width.',
};

// ---------- t08 ----------
const t08 = {
  id: 'p6t08',
  title: 'Clever Circle Perimeters II',
  intro: 'How much string to tie up a bundle of tins? How far does the centre of a rolling bottle cap travel? Split the path into straight parts and curved parts, and the curved parts always add up to whole circles.',
  skills: ['Straight parts + curved parts', 'Rope round a bundle', 'Rolling paths'],
  img: { src: 'img/p6/t08-banner.webp', alt: 'Shelves in a tạp hóa (corner grocery) stacked with plain tins tied together with string, beside rolls of string on the counter' },
  explore: {
    setup: 'Mr Tuấn at the tạp hóa (corner grocery) ties tins of milk powder together with string for a promotion. Each tin has a diameter of <b>10 cm</b>. How much string does he need to go once round a row of <b>4 tins</b>? (π = 3.14, ignore the knot)',
    img: { src: 'img/p6/t08-explore.webp', alt: 'Mr Tuấn ties a row of milk-powder tins together with string at his corner grocery while Mỷ watches' },
    art: () => bundle([[0, 0], [1, 0], [2, 0], [3, 0]], 10, 'Four tins in a row with a string tied tightly round them'),
    steps: [
      { who: 'chloe', mood: 'think', text: 'The string has straight bits along the top and bottom, and curvy bits at the two ends.' },
      { who: 'leo', mood: 'teach', text: 'Each straight bit goes from the centre of the first tin to the centre of the last: 3 gaps of 10 cm = 30 cm. Top and bottom: 2 × 30 = <b>60 cm</b>.' },
      { who: 'arjun', text: 'The curvy bits are two half-circles of the tin, one at each end. Together they make one whole tin circumference: 3.14 × 10 = <b>31.4 cm</b>.' },
      { who: 'weiming', text: 'So the string is 60 + 31.4 = <b>91.4 cm</b>.' },
      { who: 'leo', mood: 'think', text: 'Now try 3 tins in a triangle. The straight parts are 3 sides of 10 cm = 30 cm. The curved parts are three bends, and as the string goes once round, they turn through a full 360° altogether. So they make one whole circle again: 30 + 31.4 = 61.4 cm.',
        art: () => bundle([[0, 0], [1, 0], [0.5, -0.866]], 10, 'Three tins in a triangle with a string round them') },
      { who: 'aisyah', mood: 'happy', text: 'So for <b>any</b> bundle: string = straight parts (the shape joining the outside centres) + one tin\'s circumference!' },
    ],
  },
  keys: [
    { title: 'Split the path', text: 'Break a curved boundary into straight pieces and curved pieces. Work out each kind separately.' },
    { title: 'Rope round a bundle', text: 'Rope = perimeter of the shape joining the centres of the outside circles + the circumference of <b>one</b> circle.' },
    { title: 'Rolling round a shape', text: 'When a bottle cap rolls round the outside of a rectangle, its centre travels the rectangle\'s perimeter plus one circle of radius = the cap\'s radius.' },
    { title: 'Wheels and hands', text: 'One turn of a wheel = one circumference. The tip of a clock hand travels part of a circle whose radius is the hand\'s length.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Two cans, each <b>8 cm</b> across, are tied with a band. How long is the band? (π = 3.14)', art: bundle([[0, 0], [1, 0]], 8, 'Two cans side by side with a band round them'),
      template: '{0} cm', blanks: [{ answer: 41.12 }],
      hint: 'Two straight parts, each from centre to centre. The two ends make one whole circle.',
      solution: ['Straight parts: 2 × 8 = 16 cm', 'Curved parts: 3.14 × 8 = 25.12 cm', 'Band = 16 + 25.12 = <b>41.12 cm</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: '<b>5</b> tins of coconut milk, each <b>10 cm</b> across, are tied in a row. How long is the string? (π = 3.14)', art: bundle([[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], 10, 'Five tins in a row with a string round them'),
      template: '{0} cm', blanks: [{ answer: 111.4 }],
      hint: 'From the first centre to the last centre is 4 gaps of 10 cm.',
      solution: ['Each straight part: 4 × 10 = 40 cm; two of them: 80 cm', 'Curved parts: 3.14 × 10 = 31.4 cm', 'String = 80 + 31.4 = <b>111.4 cm</b>'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Six pipes, each with a diameter of <b>10 cm</b>, are stacked in 2 rows of 3 and tied with a wire. How long is the wire? (π = 3.14)', art: bundle([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], 10, 'Six pipe ends in two rows of three with a wire round them'),
      template: '{0} cm', blanks: [{ answer: 91.4 }],
      hint: 'Join the centres of the outside pipes: a rectangle 20 cm by 10 cm. Then add one circle.',
      solution: ['Rectangle of centres: 20 cm by 10 cm, perimeter = 2 × (20 + 10) = 60 cm', 'Curved parts = one circle: 3.14 × 10 = 31.4 cm', 'Wire = 60 + 31.4 = <b>91.4 cm</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A round bottle cap of radius <b>1 cm</b> rolls once round the outside of a <b>6 cm</b> by <b>4 cm</b> card, always touching it. How far does the centre of the bottle cap travel? (π = 3.14)', art: coinRect(6, 4, 1),
      template: '{0} cm', blanks: [{ answer: 26.28 }],
      hint: 'Along each side the centre moves the length of the side. At each corner it swings round a quarter circle of radius 1 cm.',
      solution: ['Straight parts: 2 × (6 + 4) = 20 cm', 'Four quarter circles of radius 1 cm = one circle: 2 × 3.14 × 1 = 6.28 cm', 'Total = 20 + 6.28 = <b>26.28 cm</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A badge is made from a <b>10 cm</b> square with a semicircle on each side, all pointing outward. Find the perimeter of the badge. (π = 3.14)', art: squareFlower(10),
      template: '{0} cm', blanks: [{ answer: 62.8 }],
      hint: 'The edge of the badge is made only of the four semicircles. How many whole circles is that?',
      solution: ['The square\'s sides are inside the badge, so they do not count.', 'Four semicircles of diameter 10 cm = 2 whole circles.', 'Perimeter = 2 × 3.14 × 10 = <b>62.8 cm</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A bicycle wheel has a diameter of <b>56 cm</b>. How many complete turns does it make when Huy rides <b>352 m</b> along the riverside path beside the Perfume River in Huế? (π = ' + F(22, 7) + ')',
      template: '{0} turns', blanks: [{ answer: 200 }],
      hint: 'Find the circumference in cm, and change 352 m into cm.',
      solution: ['One turn = ' + F(22, 7) + ' × 56 = 176 cm', '352 m = 35 200 cm', '35 200 ÷ 176 = <b>200 turns</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Three logs, each of radius <b>7 cm</b>, are stacked in a triangle and tied with rope. How long is the rope? (π = ' + F(22, 7) + ')', art: bundle([[0, 0], [1, 0], [0.5, -0.866]], 14, 'Three logs stacked in a triangle with a rope round them'),
      template: '{0} cm', blanks: [{ answer: 86 }],
      hint: 'The centres form a triangle. Each side is 2 radii long. The bends add up to one whole circle.',
      solution: ['Each side of the centre triangle = 7 + 7 = 14 cm; three sides = 42 cm', 'Bends = one circle: 2 × ' + F(22, 7) + ' × 7 = 44 cm', 'Rope = 42 + 44 = <b>86 cm</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>7</b> cans, each <b>8 cm</b> across, are packed with one in the middle and six round it, then tied with a band. How long is the band? (π = 3.14)', art: bundle([[0, 0], ...[0, 60, 120, 180, 240, 300].map(a => [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)])], 8, 'Seven cans: one in the middle and six around it, with a band round the outside'),
      template: '{0} cm', blanks: [{ answer: 73.12 }],
      hint: 'The centres of the six outside cans form a hexagon. Each side is one can\'s diameter.',
      solution: ['Hexagon of outside centres: 6 sides × 8 cm = 48 cm', 'Bends = one circle: 3.14 × 8 = 25.12 cm', 'Band = 48 + 25.12 = <b>73.12 cm</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The minute hand of the clock at a phở shop is <b>10 cm</b> long. How far does its tip travel in <b>45 minutes</b>? (π = 3.14)',
      template: '{0} cm', blanks: [{ answer: 47.1 }],
      hint: 'In 60 minutes the tip goes once round a circle of radius 10 cm. 45 minutes is what fraction of that?',
      solution: ['Full circle: 2 × 3.14 × 10 = 62.8 cm', '45 minutes = ' + F(3, 4) + ' of an hour', 'Distance = ' + F(3, 4) + ' × 62.8 = <b>47.1 cm</b>'] },
  ],
  adult: '<b>GDPT 2018 link:</b> uses the Grade 5 circumference formula (C = d × 3.14) in less routine settings. The "rope round a bundle" and "rolling bottle cap" ideas are <b>Enrichment</b>: they rely on the fact that the turns at the corners of a closed path add up to 360°.<br><b>Common mistakes:</b> measuring straight parts from edge to edge instead of centre to centre; adding a curved part at every can instead of one circle in total; mixing cm and m.<br><b>Tip:</b> try it with real cans and a piece of string. Measure, then compare with the calculation.',
};

// ---------- t09 ----------
const t09 = {
  id: 'p6t09',
  title: 'Clever Circle Areas I',
  intro: 'Many curvy shapes are just circles, semicircles or quarter circles with pieces added or taken away. Find the simple shapes hiding inside, then add or subtract.',
  skills: ['Area of a circle', 'Add and subtract shapes', 'The leaf shape'],
  img: { src: 'img/p6/t09-banner.webp', alt: 'Four patterned cloths with circle, petal, ring and leaf patterns lie below a window with green shutters' },
  explore: {
    setup: 'For Vietnamese Teachers\' Day (20 November), Mỷ is designing a tile inspired by the beeswax batik patterns of her H\'Mông village in Hà Giang. It is a <b>10 cm</b> square with two quarter circles, centred at opposite corners. Where they overlap is a leaf shape, which she will paint green. What is the area of the leaf? (π = 3.14)',
    img: { src: 'img/p6/t09-explore.webp', alt: 'Mỷ paints a green leaf shape on a square tile at an art lesson, with H\'Mông batik cloth beside her' },
    art: () => leaf(10),
    steps: [
      { who: 'chloe', mood: 'think', text: 'The leaf is curvy on both sides. There is no formula for a leaf!' },
      { who: 'leo', mood: 'teach', text: 'Find shapes you <b>do</b> know. Each quarter circle has radius 10 cm, so its area is 3.14 × 10 × 10 ÷ 4 = <b>78.5 cm²</b>.' },
      { who: 'weiming', text: 'Two quarter circles together: 78.5 + 78.5 = 157 cm². That is more than the whole square (100 cm²)!' },
      { who: 'leo', mood: 'think', text: 'Exactly! The two quarter circles cover the whole square, but they cover the leaf <b>twice</b>. So the extra 157 − 100 = 57 cm² is the leaf counted a second time.' },
      { who: 'aisyah', mood: 'happy', text: 'So the leaf is <b>57 cm²</b>. Leaf = 2 quarter circles − square.' },
      { who: 'arjun', text: 'Other shapes work the same way. A ring is a big circle minus a small circle. The corners outside a circle in a square are the square minus the circle.' },
    ],
  },
  keys: [
    { title: 'Area of a circle', text: 'Area = π × radius × radius. A semicircle is half of that; a quarter circle is a quarter.' },
    { title: 'Add or subtract', text: 'Look for whole shapes inside: a ring = big circle − small circle; square corners = square − circle.' },
    { title: 'Counted twice', text: 'If two shapes overlap, adding them counts the overlap twice. Leaf = 2 quarter circles − square.' },
    { title: 'Corner pieces add up', text: 'Sectors with the same radius at the three corners of a triangle make half a circle, because the angles add up to 180°.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A round dining table at Grandma Tư\'s house has a radius of <b>6 dm</b>. Find the area of its top. (π = 3.14)',
      template: '{0} dm²', blanks: [{ answer: 113.04 }],
      hint: 'Area = π × r × r.',
      solution: ['3.14 × 6 × 6 = <b>113.04 dm²</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the area of this semicircle. (π = 3.14)', art: semiFig(20),
      template: '{0} cm²', blanks: [{ answer: 157 }],
      hint: 'The diameter is 20 cm, so the radius is 10 cm.',
      solution: ['Whole circle: 3.14 × 10 × 10 = 314 cm²', 'Semicircle: 314 ÷ 2 = <b>157 cm²</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find the area of this quarter circle. (π = ' + F(22, 7) + ')', art: quarterFig(14),
      template: '{0} cm²', blanks: [{ answer: 154 }],
      hint: 'Find the area of the whole circle of radius 14 cm, then take a quarter.',
      solution: [F(22, 7) + ' × 14 × 14 = 616 cm²', '616 ÷ 4 = <b>154 cm²</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A circular fountain at a town park is surrounded by a stone ring. The outer radius is <b>10 m</b> and the inner radius is <b>6 m</b>. Find the area of the stone ring. (π = 3.14)', art: ring(10, 6, 'm'),
      template: '{0} m²', blanks: [{ answer: 200.96 }],
      hint: 'Ring = big circle − small circle.',
      solution: ['Big circle: 3.14 × 10 × 10 = 314 m²', 'Small circle: 3.14 × 6 × 6 = 113.04 m²', 'Ring = 314 − 113.04 = <b>200.96 m²</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A square tile of side <b>8 cm</b> has a quarter circle of radius <b>8 cm</b> cut out from one corner. What area is left? (π = 3.14)',
      template: '{0} cm²', blanks: [{ answer: 13.76 }],
      hint: 'Square − quarter circle.',
      solution: ['Square: 8 × 8 = 64 cm²', 'Quarter circle: 3.14 × 8 × 8 ÷ 4 = 50.24 cm²', 'Left: 64 − 50.24 = <b>13.76 cm²</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A circle fits exactly inside a <b>20 cm</b> square. Find the total area of the four shaded corners. (π = 3.14)', art: squareCircle(20),
      template: '{0} cm²', blanks: [{ answer: 86 }],
      hint: 'The circle\'s diameter equals the side of the square.',
      solution: ['Square: 20 × 20 = 400 cm²', 'Circle (radius 10 cm): 3.14 × 10 × 10 = 314 cm²', 'Corners: 400 − 314 = <b>86 cm²</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Find the area of the leaf in a <b>6 cm</b> square (two quarter circles of radius 6 cm centred at opposite corners). (π = 3.14)', art: leaf(6),
      template: '{0} cm²', blanks: [{ answer: 20.52 }],
      hint: 'Leaf = 2 quarter circles − square.',
      solution: ['One quarter circle: 3.14 × 6 × 6 ÷ 4 = 28.26 cm²', 'Two: 56.52 cm²', 'Leaf = 56.52 − 36 = <b>20.52 cm²</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'At each corner of a triangular garden, a sector of radius <b>3 m</b> is planted with flowers (shaded). What is the total area of the three flower beds? (π = 3.14)',
      art: cornerSectors([[40, 190], [270, 175], [120, 30]], 34, 'A triangle with a shaded sector of radius 3 m at each corner', { area: true }),
      template: '{0} m²', blanks: [{ answer: 14.13 }],
      hint: 'The three angles of a triangle add up to 180°. So the three sectors fit together into what?',
      solution: ['The angles add to 180°, so the three sectors make a semicircle of radius 3 m.', 'Area = 3.14 × 3 × 3 ÷ 2 = <b>14.13 m²</b>', 'We never needed the sizes of the angles!'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Inside a <b>4 cm</b> square, a semicircle is drawn inward on each side. Find the total area of the four shaded petals. (π = 3.14)', art: petals(4),
      template: '{0} cm²', blanks: [{ answer: 9.12 }],
      hint: 'The four semicircles together cover the whole square, and they cover each petal twice.',
      solution: ['Each semicircle (radius 2 cm): 3.14 × 2 × 2 ÷ 2 = 6.28 cm²', 'Four semicircles: 25.12 cm²', 'They cover the square (16 cm²) and the petals a second time.', 'Petals = 25.12 − 16 = <b>9.12 cm²</b>'] },
  ],
  adult: '<b>GDPT 2018 link:</b> the area of a circle (S = r × r × 3.14) is <b>core Grade 5</b> content; semicircles, quarter circles and composite figures made from circles and squares extend it and are common in Grade 5 extension ("nâng cao") books. Sectors are Grade 9 content. The "counted twice" idea for leaves and petals is <b>Enrichment</b>: a step beyond the textbook that builds careful reasoning about overlapping shapes.<br><b>Common mistakes:</b> using the diameter instead of the radius; forgetting to halve or quarter; subtracting the square only once for the four petals.<br><b>Tip:</b> colour the overlapping parts with two transparent coloured pieces of plastic. The darker region is exactly the part counted twice.',
};

// ---------- t10 ----------
const t10 = {
  id: 'p6t10',
  title: 'Clever Circle Areas II',
  intro: 'Some shaded areas look impossible until you move a piece, or notice that two shaded parts are equal. Then the answer falls out with almost no work.',
  skills: ['Equal shaded parts', 'Cut and move', 'Scaling circles'],
  img: { src: 'img/p6/t10-banner.webp', alt: 'A curved lawn with two trees beside a rectangular flower bed in the garden of an apartment complex, with residents walking on the path' },
  explore: {
    setup: 'Y Đăm is planning the community garden. A quarter-circle lawn of radius <b>20 m</b> and a rectangular flower bed <b>20 m</b> long share one corner. The part of the lawn outside the bed has the <b>same area</b> as the part of the bed outside the lawn. How wide is the bed? (π = 3.14)',
    img: { src: 'img/p6/t10-explore.webp', alt: 'Y Đăm kneels with a clipboard plan beside a curved lawn and a roped-off rectangular flower bed while an elderly neighbour waters plants near a row of houses' },
    art: () => quarterRect(20, 15.7),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Neither of those two odd-shaped parts has a formula. How can I compare them?' },
      { who: 'leo', mood: 'teach', text: 'Add the <b>overlap</b> to both. Lawn part + overlap = the whole quarter circle. Bed part + overlap = the whole rectangle.' },
      { who: 'chloe', text: 'If the two parts are equal, then adding the same overlap to each keeps them equal. So the quarter circle and the rectangle have the <b>same area</b>!' },
      { who: 'weiming', text: 'Quarter circle: 3.14 × 20 × 20 ÷ 4 = 314 m². So the rectangle is 314 m² too.' },
      { who: 'aisyah', mood: 'happy', text: 'Width = 314 ÷ 20 = <b>15.7 m</b>. We never had to find the odd-shaped parts at all.' },
      { who: 'leo', mood: 'happy', text: 'Another favourite: if you <b>double</b> the radius, the area becomes <b>4 times</b> as big (2 × 2). With 3 times the radius, it is 9 times as big.' },
    ],
  },
  keys: [
    { title: 'Equal parts, equal wholes', text: 'If two shaded parts are equal, add the same unshaded piece to each. The two whole shapes then have equal areas.' },
    { title: 'Cut and move', text: 'Slide or turn a shaded piece into a gap of the same shape. The total area stays the same but the shape becomes simpler.' },
    { title: 'Part of a circle', text: 'A sector with angle a° is ' + F('a', 360) + ' of the whole circle: 120° is ' + F(1, 3) + ', 90° is ' + F(1, 4) + '.' },
    { title: 'Scaling', text: 'Radii in the ratio 1 : 2 give areas in the ratio 1 : 4. Radii 2 : 5 give areas 4 : 25 (square each number).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Auntie Hằng bakes bánh bò nướng (a baked pandan cake) in a round tray. Her new tray has <b>twice</b> the radius of her old one. How many times as large is its area?',
      template: '{0} times', blanks: [{ answer: 4 }],
      hint: 'Try radius 1 and radius 2. Area uses radius × radius.',
      solution: ['Old: π × r × r. New: π × 2r × 2r = 4 × π × r × r.', 'The area is <b>4 times</b> as large.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the area of this sector. (π = 3.14)', art: sectorFig(6, 120),
      template: '{0} cm²', blanks: [{ answer: 37.68 }],
      hint: '120° is what fraction of 360°?',
      solution: ['120° ÷ 360° = ' + F(1, 3), 'Circle: 3.14 × 6 × 6 = 113.04 cm²', 'Sector: 113.04 ÷ 3 = <b>37.68 cm²</b>'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'A semicircle with diameter <b>20 cm</b> and a rectangle share the same base. The part of the semicircle outside the rectangle has the same area as the part of the rectangle outside the semicircle. Find the height of the rectangle. (π = 3.14)', art: semiRect(20),
      template: '{0} cm', blanks: [{ answer: 7.85 }],
      hint: 'Add the overlap to both equal parts. Then the semicircle and the rectangle have equal areas.',
      solution: ['Semicircle area = 3.14 × 10 × 10 ÷ 2 = 157 cm²', 'So the rectangle is 157 cm² too.', 'Height = 157 ÷ 20 = <b>7.85 cm</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A round pond at Thảo Cầm Viên (the Saigon Zoo and Botanical Gardens) has a radius of <b>5 m</b>. A path <b>2 m</b> wide goes all the way round it. Find the area of the path. (π = 3.14)',
      template: '{0} m²', blanks: [{ answer: 75.36 }],
      hint: 'The outside edge of the path is a circle of radius 5 + 2 = 7 m.',
      solution: ['Big circle: 3.14 × 7 × 7 = 153.86 m²', 'Pond: 3.14 × 5 × 5 = 78.5 m²', 'Path = 153.86 − 78.5 = <b>75.36 m²</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A big semicircle of diameter <b>8 cm</b> has two semicircles of diameter <b>4 cm</b> cut out of it, side by side. Find the shaded area that is left. (π = 3.14)', art: arbelos(4, 4, { area: true }),
      template: '{0} cm²', blanks: [{ answer: 12.56 }],
      hint: 'Big semicircle − two small semicircles.',
      solution: ['Big semicircle (radius 4): 3.14 × 4 × 4 ÷ 2 = 25.12 cm²', 'Each small one (radius 2): 3.14 × 2 × 2 ÷ 2 = 6.28 cm²', 'Left: 25.12 − 2 × 6.28 = <b>12.56 cm²</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The radii of two circular plates are in the ratio <b>2 : 5</b>. Find the ratio of their areas.',
      template: '{0} : {1}', blanks: [{ answer: 4 }, { answer: 25 }],
      hint: 'Area uses radius × radius, so square each number of the ratio.',
      solution: ['2 × 2 = 4 and 5 × 5 = 25', 'Ratio of areas = <b>4 : 25</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A circle of radius <b>6 cm</b> is split into two swirly parts by two small semicircles, like the picture. Find the shaded area. (π = 3.14)', art: yinyang(6),
      template: '{0} cm²', blanks: [{ answer: 56.52 }],
      hint: 'The shaded part gains one small half-circle at the top and loses an equal one at the bottom. Move the bump into the dent.',
      solution: ['The small bump added at the top is exactly the same size as the small dent taken away at the bottom.', 'Move the bump into the dent: the shaded part becomes exactly half of the big circle.', 'Area = 3.14 × 6 × 6 ÷ 2 = <b>56.52 cm²</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A <b>16 cm</b> square has a quarter circle of radius <b>8 cm</b> cut away at each corner. Find the area of the shaded piece that is left. (π = 3.14)', art: cornerCut(16, 8),
      template: '{0} cm²', blanks: [{ answer: 55.04 }],
      hint: 'Four quarter circles of the same radius make one whole circle.',
      solution: ['Four quarter circles = one circle of radius 8 cm: 3.14 × 8 × 8 = 200.96 cm²', 'Square: 16 × 16 = 256 cm²', 'Left: 256 − 200.96 = <b>55.04 cm²</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A square has its four corners on a circle of radius <b>10 cm</b>. Find the total shaded area of the circle outside the square. (π = 3.14)', art: squareInCircle(10),
      template: '{0} cm²', blanks: [{ answer: 114 }],
      hint: 'You don\'t know the side of the square, but its diagonal is a diameter (20 cm). Split the square into 4 triangles along both diagonals.',
      solution: ['The diagonals are diameters, so they split the square into 4 right-angled triangles with both short sides 10 cm.', 'Square = 4 × (10 × 10 ÷ 2) = 200 cm²', 'Circle = 3.14 × 10 × 10 = 314 cm²', 'Shaded = 314 − 200 = <b>114 cm²</b>'] },
  ],
  adult: '<b>GDPT 2018 link:</b> <b>Enrichment</b> built on the Grade 5 area of a circle: comparing equal shaded parts and "cut and move" are classic olympiad strategies. Sector areas (a° out of 360°) are Grade 9 content. Area scaling (square each number of the ratio of the radii) uses ratio (tỉ số) from Grade 5 and Grade 6.<br><b>Common mistakes:</b> thinking twice the radius gives twice the area; trying to calculate each odd-shaped part instead of looking for equal wholes; forgetting that a square\'s area can be found from its diagonals.<br><b>Tip:</b> cut the yin-yang shape from paper and physically move the bump into the dent.',
};

// ---------- t11 ----------
const t11 = {
  id: 'p6t11',
  title: 'Surface Area of Cylinders and Cones',
  intro: 'Peel the label off a tin and lay it flat: it is a rectangle! A cylinder\'s surface is one rectangle and two circles. A cone\'s surface opens into a fan shape and a circle.',
  skills: ['Nets of cylinders and cones', 'Curved surface', 'Total surface area'],
  img: { src: 'img/p6/t11-banner.webp', alt: 'A drum, pillars, tins and a party hat on a table, with one tin\'s label unrolled flat into a rectangle' },
  explore: {
    setup: 'At the corner grocery, Mai peels the paper label off a tin of milk powder. The tin has a diameter of <b>10 cm</b> and a height of <b>12 cm</b>. How big is the label, and how much metal is the whole tin made of? (π = 3.14)',
    img: { src: 'img/p6/t11-explore.webp', alt: 'Mai peels the paper label off a tin at the corner grocery while the shopkeeper watches with a smile' },
    art: () => cylFig(10, 12, { show: 'd' }),
    steps: [
      { who: 'aisyah', text: 'Unrolled, the label is a rectangle! Its height is the tin\'s height, 12 cm.' },
      { who: 'leo', mood: 'teach', text: 'And its length went all the way round the tin, so it equals the <b>circumference</b>: 3.14 × 10 = 31.4 cm. Label area = 31.4 × 12 = <b>376.8 cm²</b>. This is the <b>curved surface area</b>.',
        art: () => cylNet(5, 12) },
      { who: 'weiming', text: 'The lid and base are circles of radius 5 cm: 3.14 × 5 × 5 = 78.5 cm² each.' },
      { who: 'arjun', mood: 'happy', text: 'Whole tin = 376.8 + 78.5 + 78.5 = <b>533.8 cm²</b> of metal.' },
      { who: 'leo', mood: 'think', text: 'A cone, like an ice-cream cone or a party hat, opens up into a <b>fan shape</b> (a sector), plus a circle for its base if it has one. Recognising the net is the first step.' },
    ],
  },
  keys: [
    { title: 'Net of a cylinder', text: 'One rectangle (length = circumference, width = height) and two circles.' },
    { title: 'Curved surface', text: 'Curved surface area = circumference × height = π × diameter × height.' },
    { title: 'Total surface', text: 'Total = curved surface + 2 circles. With no lid (a bucket or a cup), add only <b>one</b> circle.' },
    { title: 'Net of a cone', text: 'A cone opens into a sector (fan shape) for its slanted side, plus one circle for its base.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the curved surface area of this cylinder. (π = 3.14)', art: cylFig(10, 20, { show: 'd' }),
      template: '{0} cm²', blanks: [{ answer: 628 }],
      hint: 'Curved surface = circumference × height.',
      solution: ['Circumference = 3.14 × 10 = 31.4 cm', 'Curved surface = 31.4 × 20 = <b>628 cm²</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A can of soup has a radius of <b>3.5 cm</b> and a height of <b>10 cm</b>. Its label covers the whole curved side. Find the area of the label. (π = ' + F(22, 7) + ')',
      template: '{0} cm²', blanks: [{ answer: 220 }],
      hint: 'The label is a rectangle: circumference × height.',
      solution: ['Circumference = 2 × ' + F(22, 7) + ' × 3.5 = 22 cm', 'Label = 22 × 10 = <b>220 cm²</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which net folds into a <b>cone</b>?',
      options: ['A rectangle and two circles', 'A sector (fan shape) and one circle', 'Six squares', 'Two triangles and three rectangles'], answer: 1,
      hint: 'Think of opening up a party hat.',
      solution: ['A rectangle and two circles make a cylinder; six squares make a cube; two triangles and three rectangles make a triangular prism.', 'A cone opens into <b>a sector and one circle</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find the total surface area of a closed cylinder with radius <b>5 cm</b> and height <b>10 cm</b>. (π = 3.14)', art: cylFig(5, 10),
      template: '{0} cm²', blanks: [{ answer: 471 }],
      hint: 'Curved surface + two circles.',
      solution: ['Curved: 2 × 3.14 × 5 × 10 = 314 cm²', 'Two circles: 2 × 3.14 × 5 × 5 = 157 cm²', 'Total = 314 + 157 = <b>471 cm²</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The building management repaints <b>6</b> round pillars in the ground-floor lobby of an apartment block. Each pillar has a diameter of <b>0.5 m</b> and a height of <b>3 m</b>. Only the curved sides are painted. What area is painted? (π = 3.14)',
      template: '{0} m²', blanks: [{ answer: 28.26 }],
      hint: 'Find the curved surface of one pillar first.',
      solution: ['One pillar: 3.14 × 0.5 × 3 = 4.71 m²', 'Six pillars: 6 × 4.71 = <b>28.26 m²</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A cylindrical bucket with <b>no lid</b> has a radius of <b>10 cm</b> and a height of <b>30 cm</b>. How much plastic is needed to make it? (π = 3.14)', art: cylFig(10, 30, { open: true }),
      template: '{0} cm²', blanks: [{ answer: 2198 }],
      hint: 'Curved surface + only <b>one</b> circle (the base).',
      solution: ['Curved: 2 × 3.14 × 10 × 30 = 1884 cm²', 'Base: 3.14 × 10 × 10 = 314 cm²', 'Total = 1884 + 314 = <b>2198 cm²</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A cylindrical log of diameter <b>10 cm</b> and length <b>20 cm</b> is sawn in half lengthwise, through the centre of both ends. By how much does the total surface area increase?',
      template: '{0} cm²', blanks: [{ answer: 400 }],
      hint: 'The cut makes two new flat faces. Each new face is a rectangle: diameter × length.',
      solution: ['Each new face = 10 × 20 = 200 cm²', 'Two new faces: 2 × 200 = <b>400 cm²</b> more'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A cylinder of radius <b>4 cm</b> is cut into <b>3</b> shorter cylinders by two cuts parallel to its ends. By how much does the total surface area increase? (π = 3.14)',
      template: '{0} cm²', blanks: [{ answer: 200.96 }],
      hint: 'Each cut makes two new circular faces.',
      solution: ['Two cuts make 2 × 2 = 4 new circles.', 'Each circle: 3.14 × 4 × 4 = 50.24 cm²', 'Increase = 4 × 50.24 = <b>200.96 cm²</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Minh rolls a <b>31.4 cm</b> by <b>20 cm</b> sheet of card into a tube, joining the two 20 cm edges. He then adds two circles to close the ends. What is the total surface area of the closed tube? (π = 3.14)',
      template: '{0} cm²', blanks: [{ answer: 785 }],
      hint: 'The 31.4 cm edge becomes the circumference. Use it to find the radius.',
      solution: ['Circumference = 31.4 cm, so diameter = 31.4 ÷ 3.14 = 10 cm and radius = 5 cm.', 'Curved surface = the card = 31.4 × 20 = 628 cm²', 'Two circles: 2 × 3.14 × 5 × 5 = 157 cm²', 'Total = 628 + 157 = <b>785 cm²</b>'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Grade 5 pupils recognise cylinders and spheres and find the surface area of cuboids and cubes. The surface area of <b>cylinders and cones</b> (hình trụ, hình nón) is <b>Grade 9</b> content in the GDPT 2018 programme, so this topic is <b>Beyond Grade 6 (Enrichment)</b>: it previews it using the Grade 5 circle formulas and the idea of unrolling a net.<br><b>Common mistakes:</b> using the radius instead of the diameter for the circumference; adding two circles for an open container; forgetting that cutting a solid creates <b>new</b> faces.<br><b>Tip:</b> peel the label off a real can and measure it. The label\'s length really is the can\'s circumference.',
};

// ---------- t12 ----------
const t12 = {
  id: 'p6t12',
  title: 'Volume of Cylinders and Cones',
  intro: 'A cylinder is a stack of identical circles, so its volume is base area × height. A cone with the same base and height holds exactly one third of that. Pour and see!',
  skills: ['Volume of a cylinder', 'Cone = ' + '⅓ of cylinder', 'Pouring and reshaping'],
  img: { src: 'img/p6/t12-banner.webp', alt: 'A milk-tea counter with a row of cylindrical cups of tea with pearls beside cone-shaped cups of popcorn' },
  explore: {
    setup: 'At a milk-tea shop (trà sữa), Mỷ\'s cup is a cylinder of radius <b>4 cm</b> and height <b>15 cm</b>. The shop also sells snacks in a cone-shaped cup with the same base and the same height. How much does each hold? (π = 3.14, 1 cm³ = 1 ml)',
    img: { src: 'img/p6/t12-explore.webp', alt: 'Mỷ holds a cone of popcorn in one hand and a cup of milk tea in the other, comparing them, while Y Đăm thinks' },
    art: () => cylFig(4, 15),
    steps: [
      { who: 'chloe', mood: 'think', text: 'For a cuboid, volume = base area × height. Does that work for a round cup?' },
      { who: 'leo', mood: 'teach', text: 'Yes! A cylinder is like a stack of identical round biscuits. Volume = base area × height. Base = 3.14 × 4 × 4 = 50.24 cm², so volume = 50.24 × 15 = <b>753.6 cm³</b>, which is 753.6 ml.' },
      { who: 'arjun', text: 'The cone-shaped cup narrows to a point, so it must hold less.', art: () => coneFig(4, 15) },
      { who: 'leo', mood: 'think', text: 'If you fill the cone with water and pour it into the cylinder, it takes exactly <b>3 cones</b> to fill the cylinder. So the cone holds ' + F(1, 3) + ' × 753.6 = <b>251.2 ml</b>.' },
      { who: 'weiming', mood: 'happy', text: 'Cone volume = ' + F(1, 3) + ' × base area × height. Same base and same height means the cone is one third of the cylinder.' },
    ],
  },
  keys: [
    { title: 'Cylinder', text: 'Volume = base area × height = π × r × r × h.' },
    { title: 'Cone', text: 'Volume = ' + F(1, 3) + ' × base area × height. With the same base and height, a cone is ' + F(1, 3) + ' of the cylinder.' },
    { title: 'Units', text: '1 cm³ = 1 ml, 1000 cm³ = 1 litre, 1 m³ = 1000 litres.' },
    { title: 'Pouring and melting', text: 'Pouring liquid or melting and reshaping metal keeps the <b>volume</b> the same. Set the two volumes equal and work backwards.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the volume of a cylinder with radius <b>5 cm</b> and height <b>10 cm</b>. (π = 3.14)',
      template: '{0} cm³', blanks: [{ answer: 785 }],
      hint: 'Base area × height.',
      solution: ['Base = 3.14 × 5 × 5 = 78.5 cm²', 'Volume = 78.5 × 10 = <b>785 cm³</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the volume of this cone. (π = 3.14)', art: coneFig(3, 10),
      template: '{0} cm³', blanks: [{ answer: 94.2 }],
      hint: F(1, 3) + ' × base area × height.',
      solution: ['Base = 3.14 × 3 × 3 = 28.26 cm²', 'Volume = ' + F(1, 3) + ' × 28.26 × 10 = <b>94.2 cm³</b>'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'A cylindrical water tank on the roof of a tube house (nhà ống) has a diameter of <b>2 m</b>. The water in it is <b>1.5 m</b> deep. How much water is in the tank? (π = 3.14)',
      template: '{0} m³ = {1} litres', blanks: [{ answer: 4.71, label: 'cubic metres' }, { answer: 4710, label: 'litres' }],
      hint: 'Radius = 1 m. Then 1 m³ = 1000 litres.',
      solution: ['Volume = 3.14 × 1 × 1 × 1.5 = <b>4.71 m³</b>', '4.71 × 1000 = <b>4710 litres</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A cone and a cylinder have the same base and the same height. The cylinder holds <b>240 ml</b>. How much does the cone hold?',
      template: '{0} ml', blanks: [{ answer: 80 }],
      hint: 'The cone is one third of the cylinder.',
      solution: ['240 ÷ 3 = <b>80 ml</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A cylindrical vase of radius <b>5 cm</b> holds water <b>15 cm</b> deep. All the water is poured into a wider cylindrical bowl of radius <b>10 cm</b>. How deep is the water in the bowl?',
      template: '{0} cm', blanks: [{ answer: 3.75 }],
      hint: 'The volume stays the same. The bowl\'s base is how many times the vase\'s base?',
      solution: ['Radius doubles, so the base area is 2 × 2 = 4 times as big.', 'The same volume spread over 4 times the base is ' + F(1, 4) + ' as deep.', '15 ÷ 4 = <b>3.75 cm</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A metal cylinder of radius <b>6 cm</b> and height <b>4 cm</b> is melted and recast into a cone with the same base. How tall is the cone?',
      template: '{0} cm', blanks: [{ answer: 12 }],
      hint: 'A cone with the same base needs 3 times the height to hold the same volume.',
      solution: ['Cone volume = ' + F(1, 3) + ' × base × height must equal cylinder = base × 4.', 'So ' + F(1, 3) + ' × height = 4, giving height = <b>12 cm</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'At a construction site in Quy Nhơn, sand is piled in a cone with base radius <b>2 m</b> and height <b>1.5 m</b>. (π = 3.14)<br>(a) What is the volume of the pile?<br>(b) A lorry carries <b>2 m³</b> each trip. How many trips are needed to move all the sand?',
      template: '(a) {0} m³ &nbsp; (b) {1} trips', blanks: [{ answer: 6.28 }, { answer: 4 }],
      hint: 'Use ' + F(1, 3) + ' × base area × height. For (b), a part-load still needs a trip.',
      solution: ['(a) ' + F(1, 3) + ' × 3.14 × 2 × 2 × 1.5 = <b>6.28 m³</b>', '(b) 6.28 ÷ 2 = 3.14, so 3 full trips are not enough. <b>4 trips</b> are needed.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Two cylindrical cans have the same height. Their radii are in the ratio <b>1 : 2</b>. Find the ratio of their volumes.',
      template: '{0} : {1}', blanks: [{ answer: 1 }, { answer: 4 }],
      hint: 'Same height, so compare the base areas.',
      solution: ['Base areas: 1 × 1 : 2 × 2 = 1 : 4', 'Same height, so volumes are <b>1 : 4</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A <b>6 cm</b> by <b>4 cm</b> rectangle is spun round one of its sides to make a solid cylinder. (π = 3.14)<br>Spun round a 4 cm side, the volume is ___ cm³.<br>Spun round a 6 cm side, the volume is ___ cm³.',
      template: 'Round a 4 cm side: {0} cm³<br>Round a 6 cm side: {1} cm³', blanks: [{ answer: 452.16 }, { answer: 301.44 }],
      hint: 'The side you spin round becomes the height. The other side becomes the radius.',
      solution: ['Round a 4 cm side: height 4, radius 6. Volume = 3.14 × 6 × 6 × 4 = <b>452.16 cm³</b>', 'Round a 6 cm side: height 6, radius 4. Volume = 3.14 × 4 × 4 × 6 = <b>301.44 cm³</b>', 'Same rectangle, different cylinders!'] },
  ],
  adult: '<b>GDPT 2018 link:</b> the volume of cubes and cuboids is <b>Grade 5</b> content. The volume of <b>cylinders and cones</b> is <b>Grade 9</b> in the GDPT 2018 programme, so this is <b>Beyond Grade 6 (Enrichment)</b>; it extends the "base area × height" idea pupils already use for cuboids.<br><b>Common mistakes:</b> using the diameter as the radius; forgetting the ' + F(1, 3) + ' for a cone; forgetting to convert m³ to litres (× 1000); rounding the number of trips down instead of up.<br><b>Tip:</b> fill a paper cone and a paper cylinder with rice to see that three cones fill one cylinder.',
};

// ---------- L1 · Sprinklers on the rooftop farm ----------
const L1 = {
  id: 'p6L1',
  title: 'Sprinklers on the Rooftop Farm',
  intro: 'In Vietnamese cities, some vegetables now grow on rooftops, even on top of car parks! Each sprinkler waters a circle. Where should they go, and how much ground stays dry?',
  skills: ['Circle areas in real life', 'Overlaps and gaps', 'Quarter circles at corners'],
  img: { src: 'img/p6/l1-banner.webp', alt: 'Raised vegetable beds with sprinklers on a rooftop above a motorbike park, among houses with city towers behind' },
  explore: {
    setup: 'A rooftop farm on top of a multi-storey car park is a <b>20 m</b> by <b>10 m</b> rectangle. Uncle Hùng has two sprinklers that each water a circle of radius <b>5 m</b>. (π = 3.14)',
    img: { src: 'img/p6/l1-explore.webp', alt: 'Uncle Hùng in a conical hat adjusts a sprinkler between vegetable beds on a rooftop farm while Minh and Mai watch' },
    art: () => farm(20, 10, [[5, 5, 5], [15, 5, 5]], { label: 'A 20 m by 10 m rooftop farm with two sprinklers, each watering a circle of radius 5 m that fits inside one half of the farm' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Where should the sprinklers go so that the circles stay on the farm and don\'t waste water?' },
      { who: 'leo', mood: 'teach', text: 'Split the farm into two 10 m squares. Put one sprinkler in the centre of each. Each circle of radius 5 m just touches the edges of its square.' },
      { who: 'aisyah', text: 'Each circle waters 3.14 × 5 × 5 = 78.5 m². Two of them: <b>157 m²</b>.' },
      { who: 'arjun', text: 'The farm is 20 × 10 = 200 m². So 200 − 157 = <b>43 m²</b> stays dry, in the corners and in the gap between the circles.' },
      { who: 'chloe', mood: 'happy', text: 'Uncle Hùng can plant hardy herbs like lemongrass (sả) in the dry corners, or water them by hand.' },
    ],
  },
  keys: [
    { title: 'Watered area', text: 'Each sprinkler waters a circle (π × r × r). A sprinkler in a corner that sprays only into the farm waters a quarter circle.' },
    { title: 'Dry area', text: 'Dry area = farm area − watered area (if the watered circles do not overlap and stay inside the farm).' },
    { title: 'Same total, different layout', text: 'One big circle of radius 6 m waters the same area as four circles of radius 3 m: 36π = 4 × 9π.' },
    { title: 'Round corners', text: 'A hose or rope tied at a corner of a building can bend round the corners, adding smaller circle pieces.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A sprinkler waters a circle of radius <b>3 m</b>. What area does it water? (π = 3.14)',
      template: '{0} m²', blanks: [{ answer: 28.26 }],
      hint: 'π × r × r.',
      solution: ['3.14 × 3 × 3 = <b>28.26 m²</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A sprinkler in one corner of a rectangular bed sprays a quarter circle of radius <b>4 m</b> into the bed. What area does it water? (π = 3.14)',
      template: '{0} m²', blanks: [{ answer: 12.56 }],
      hint: 'A quarter of a circle of radius 4 m.',
      solution: ['3.14 × 4 × 4 ÷ 4 = <b>12.56 m²</b>'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'On the farm in the explore (20 m by 10 m, two sprinklers of radius 5 m), what fraction of the farm stays dry? Give your answer as a fraction in its simplest form. (π = 3.14)',
      template: '{f:0,1}', blanks: [{ answer: 43 }, { answer: 200 }],
      hint: 'Dry area ÷ farm area.',
      solution: ['Dry area = 200 − 157 = 43 m²', 'Fraction = <b>' + F(43, 200) + '</b> (43 is prime, so this is already simplest)'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A square bed of side <b>6 m</b> has one sprinkler at its centre. The water must just reach the four corners. (π = 3.14)<br>The radius squared, r × r, is ___ m². The sprinkler waters ___ m² in total.',
      template: 'r × r = {0} m² &nbsp; Watered area = {1} m²', blanks: [{ answer: 18 }, { answer: 56.52 }],
      hint: 'The radius goes from the centre to a corner, which is half a diagonal. Split the square into 4 triangles: each triangle has area r × r ÷ 2.',
      solution: ['The two diagonals split the square into 4 right-angled triangles with short sides r and r.', '4 × (r × r ÷ 2) = 36, so r × r = <b>18 m²</b>.', 'Watered area = 3.14 × 18 = <b>56.52 m²</b> (some of it lands outside the bed).'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A garden sprinkler turns through only <b>90°</b> and sprays <b>8 m</b>. What area does it water? (π = 3.14)',
      template: '{0} m²', blanks: [{ answer: 50.24 }],
      hint: '90° is a quarter of a full turn.',
      solution: ['3.14 × 8 × 8 ÷ 4 = <b>50.24 m²</b>'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Which waters more ground: <b>one</b> sprinkler of radius <b>6 m</b>, or <b>four</b> sprinklers of radius <b>3 m</b> (not overlapping)?',
      options: ['One sprinkler of radius 6 m', 'Four sprinklers of radius 3 m', 'They water the same area', 'We cannot tell'], answer: 2,
      hint: 'Halving the radius makes each circle ' + F(1, 4) + ' as big.',
      solution: ['One big: π × 6 × 6 = 36π', 'Four small: 4 × π × 3 × 3 = 36π', 'They water <b>the same area</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A sprinkler on a <b>6 m</b> hose is tied to one corner of a <b>4 m</b> by <b>4 m</b> square store on the farm. The water reaches as far as the hose can stretch, bending round the store\'s corners. What area can it reach? (π = 3.14)', art: shedFig(),
      template: '{0} m²', blanks: [{ answer: 91.06 }],
      hint: 'Three quarters of a circle of radius 6 m, plus a quarter circle at each of the two nearby corners with the 2 m of hose left over.',
      solution: ['Big part: ' + F(3, 4) + ' × 3.14 × 6 × 6 = 84.78 m²', 'At each nearby corner, 6 − 4 = 2 m of hose is left: a quarter circle of radius 2 m = 3.14 m². Two of them: 6.28 m²', 'Total = 84.78 + 6.28 = <b>91.06 m²</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Each sprinkler on the farm uses <b>12 litres</b> of water per minute. Two sprinklers run for <b>25 minutes</b> every day. How many litres do they use in a week?',
      template: '{0} litres', blanks: [{ answer: 4200 }],
      hint: 'Litres per day first, then times 7.',
      solution: ['Per day: 2 × 12 × 25 = 600 litres', 'Per week: 600 × 7 = <b>4200 litres</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A <b>12 m</b> square herb garden has a sprinkler at each of its 4 corners. Each sprays a quarter circle of radius <b>6 m</b> into the garden. What area stays dry? (π = 3.14)',
      art: farm(12, 12, [[0, 0, 6], [12, 0, 6], [0, 12, 6], [12, 12, 6]], { label: 'A 12 m square garden with a sprinkler at each corner watering a quarter circle of radius 6 m', maxw: 240 }),
      template: '{0} m²', blanks: [{ answer: 30.96 }],
      hint: 'Four quarter circles of the same radius make one circle.',
      solution: ['Watered = one circle of radius 6 m: 3.14 × 6 × 6 = 113.04 m²', 'Garden = 12 × 12 = 144 m²', 'Dry = 144 − 113.04 = <b>30.96 m²</b>'] },
  ],
  adult: '<b>GDPT 2018 link:</b> <b>Enrichment</b>: applies the Grade 5 area of circles and composite figures to a real Vietnamese setting: rooftop vegetable gardens (vườn rau sân thượng) are popular in Hà Nội and TP. Hồ Chí Minh and give families clean, home-grown food. Question d previews half-diagonals; question g (a hose round a building) is a classic enrichment problem.<br><b>Common mistakes:</b> counting a corner sprinkler as a full circle; forgetting the small extra pieces where a hose bends round a corner.<br><b>Tip:</b> sketch the layout to scale on grid paper before calculating.',
};

export default { p6t07: t07, p6t08: t08, p6t09: t09, p6t10: t10, p6t11: t11, p6t12: t12, p6L1: L1 };
