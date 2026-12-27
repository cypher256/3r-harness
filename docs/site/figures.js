// The eight figures. Each has dots (stippling: the darker the tone, the closer the dots), lines, and places for its labels.
// All coordinates are on a 860 x 720 plate.
export const W = 860, H = 720, PAPER = '#f5f6f4', INK = '#17191c', SOFT = '#666b70', MARK = '#b5391f';
const { PI, sin, cos, hypot, atan2, sqrt, exp, abs, max, min, floor } = Math, TAU = PI * 2;

let seed = 7;
const rnd = () => ((seed = Math.imul(seed ^ seed >>> 15, 1 | seed) + 0x6d2b79f5 | 0, ((seed ^ seed >>> 14) >>> 0) / 4294967296));

// Throw dots at random, and keep each one that is far enough from the rest for the tone at that spot
function stipple(out, { box: [x0, y0, w, h], tone, near = 1.5, far = 7, dot = .8, tries, mark = 0 }) {
  const cols = floor(w / far) + 3, rows = floor(h / far) + 3, cells = Array.from({ length: cols * rows }, () => []);
  for (let i = 0; i < tries; i++) {
    const x = rnd() * w, y = rnd() * h, t = min(1, tone(x + x0, y + y0));
    if (t <= .02) continue;
    const d = near + (far - near) * (1 - t) ** 1.6, cx = floor(x / far) + 1, cy = floor(y / far) + 1;
    let free = true;
    for (let a = -1; a < 2 && free; a++) for (let b = -1; b < 2 && free; b++) { const c = cells[(cy + a) * cols + cx + b]; for (let n = 0; n < c.length; n += 2) if ((c[n] - x) ** 2 + (c[n + 1] - y) ** 2 < d * d) { free = false; break; } }
    if (!free) continue;
    cells[cy * cols + cx].push(x, y);
    out.push(x + x0, y + y0, dot * (.75 + .45 * t) * (mark ? -1 : 1));
  }
}
// A lit ball, with the light at the upper left
const shade = (x, y, cx, cy, r, extra) => {
  const u = (x - cx) / r, w = (y - cy) / r, q = u * u + w * w;
  if (q > 1) return 0;
  const z = sqrt(1 - q);
  return max(.03, 1.02 - 1.02 * max(0, -.52 * u - .6 * w + .6 * z) + (extra ? extra(u, w, z) : 0));
};
const ball = (cx, cy, r, tries = r * r * 16) => ({ box: [cx - r, cy - r, 2 * r, 2 * r], tone: (x, y) => shade(x, y, cx, cy, r), near: 1.35, far: 6, tries });
// The shadow a sheet of paper casts to its lower right
const shadow = (cx, cy, w, h, d = 16) => ({ box: [cx - w / 2, cy - h / 2, w + d * 2, h + d * 2], tone: (x, y) => { const a = x - cx - w / 2, b = y - cy - h / 2; if (a <= 0 && b <= 0 || x < cx - w / 2 + d * .9 || y < cy - h / 2 + d * .9) return 0; const o = max(a, b, 0) / d; return o > 1 ? 0 : .85 * (1 - o) ** 1.3; }, near: 1.6, far: 7, dot: .7, tries: (w + h) * d * 14 });

// Drawing helpers
const pen = g => ({
  line(w, c, ...p) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); },
  arc(w, c, x, y, r, a = 0, b = TAU) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.arc(x, y, r, a, b); g.stroke(); },
  curve(w, c, a, b, d, e) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.moveTo(...a); g.bezierCurveTo(...b, ...d, ...e); g.stroke(); },
  head(c, x, y, a, l = 9) { g.fillStyle = c; g.beginPath(); g.moveTo(x, y); g.lineTo(x - l * cos(a - .36), y - l * sin(a - .36)); g.lineTo(x - l * cos(a + .36), y - l * sin(a + .36)); g.fill(); },
  spot(c, x, y, r) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); },
  sheet(cx, cy, w, h, { rows = floor(h / 13) - 2, gap = 13, first = INK } = {}) {
    g.fillStyle = '#fff'; g.fillRect(cx - w / 2, cy - h / 2, w, h); g.lineWidth = 1.5; g.strokeStyle = INK; g.strokeRect(cx - w / 2, cy - h / 2, w, h);
    const len = [.46, .78, .7, .82, .6, .76, .8, .5, .74, .66, .8, .58, .7, .4];
    for (let i = 0; i < rows; i++) { const y = cy - h / 2 + gap * 1.55 + i * gap; this.line(i ? 1.1 : 1.3, i ? INK : first, [cx - w * .38, y], [cx - w * .38 + w * .92 * len[i % 14], y]); }
  },
});
// Two lanes between two balls, one each way
const lanes = (p, x, y, r, a, b, s) => { p.arc(1.4, INK, x, y, r + 5, min(a, b), max(a, b)); p.head(INK, x + cos(b) * (r + 5), y + sin(b) * (r + 5), b + s * PI / 2); p.arc(1.4, INK, x, y, r - 6, min(a, b), max(a, b)); p.head(INK, x + cos(a) * (r - 6), y + sin(a) * (r - 6), a - s * PI / 2); };
const halo = (cx, cy, r, gate = 0, at = 0) => ({ box: [cx - r - 26, cy - r - 26, 2 * r + 52, 2 * r + 52], tone: (x, y) => { const d = hypot(x - cx, y - cy) - r; return d > 1 && d < 22 && abs(atan2(y - cy, cx - x) + at) > gate ? .72 * (1 - d / 22) ** 1.4 : 0; }, near: 1.9, far: 7, tries: 60000, mark: 1 });

const C = { x: 428, y: 372, r: 272, o: 168 }, seat = [-PI / 2, PI * 5 / 6, PI / 6].map(a => [C.x + cos(a) * C.o, C.y + sin(a) * C.o]);
// Where the request from the person comes in: level with the lead agent
const way = { a: Math.asin(C.o / C.r), y: C.y - C.o };
const G = { x: 430, y: 366, r: 300 };
const D = [[430, 252], [328, 428], [532, 428]], DR = 186;
// Tasks in rows of six and five, three AIs on each
const cols = i => 6 - i % 2, trio = (i, j) => [206 + i % 2 * 55 + j * 110, 74 + i * 102], team = (a, b) => [[a, b - 14, 20], [a - 20, b + 22, 13], [a + 20, b + 22, 13]];
// Which lead agents in a row talk with the next one along: only those whose tasks touch each other
const talk = ['11010', '0110', '10011', '1100', '01101', '1011'];
const T = { x: 430, y: 366 };
// Growth rings. Each scar bends the rings that grow after it, a little less each time.
const scars = [[3, -.7], [5, 2.5], [7, .75], [8, -2.3], [10, 1.75]];
const ring = (n, a) => { let r = 22 + n * 24 + 4 * sin(a * 2 + n * .5) + 3 * sin(a * 3 - 1 + n * .3); for (const [m, b] of scars) { const d = atan2(sin(a - b), cos(a - b)); if (n === m) r -= 9 * exp(-((d / .10) ** 2)); if (n > m) r += 9 * exp(-((d / .2) ** 2)) * .72 ** (n - m); } return r; };

export const figures = [
  { // 1. The whole of 3R
    dots: () => [halo(C.x, C.y, C.r, .052, way.a), ball(...seat[0], 62), ball(...seat[1], 50), ball(...seat[2], 50), shadow(C.x, C.y, 104, 132, 12)],
    lines(p) {
      p.arc(1.3, MARK, C.x, C.y, C.r, PI + way.a + .052, 3 * PI + way.a - .052);
      for (const s of [-1, 1]) lanes(p, C.x, C.y, C.o, -PI / 2 + s * .54, -PI / 2 + s * (TAU / 3 - .38), s);
      p.line(1.6, MARK, [64, way.y], [C.x - 78, way.y]); p.head(MARK, C.x - 69, way.y, 0, 11); p.spot(MARK, 56, way.y, 9);
      p.line(1.4, INK, [C.x, way.y + 68], [C.x, C.y - 80]); p.head(INK, C.x, C.y - 71, PI / 2, 9);
      p.sheet(C.x, C.y, 104, 132);
    },
    labels: [
      { x: 56, y: 238, m: { x: 0, y: 252, a: 'left' } },
      { x: 502, y: 176, a: 'left', m: { x: 502, y: 186, a: 'left' } },
      { x: 283, y: 522, m: { x: 298, y: 530 } }, { x: 573, y: 522, m: { x: 558, y: 530 } },
      { x: 428, y: 460, m: { x: 428, y: 466 } },
      { x: 742, y: 140, a: 'left', to: [[734, 146], [686, 146], [651, 216]], m: { x: 860, y: 96, a: 'right', to: [[760, 112], [651, 216]] } },
      { x: 742, y: 282, a: 'left', to: [[734, 288], [650, 288], [582, 304]], m: { x: 860, y: 300, a: 'right', to: [[762, 300], [592, 306]] } },
    ],
  },
  { // 2. Three kinds of knowledge in one record
    dots: () => [{ box: [G.x - G.r, G.y - G.r, 2 * G.r, 2 * G.r], tone: (x, y) => shade(x, y, G.x, G.y, G.r, (u, w, z) => .13 * Math.tanh(3 * (sin(u * 3.4 + .9) * sin(w * 3.8 + .3) + .5 * sin(u * 6.5 + z * 5) * sin(w * 7.2 + 1)))), near: 1.5, far: 7.2, dot: .74, tries: 620000 }],
    lines(p) {
      for (let i = 0; i < 11; i++) for (const [w, c] of [[3.6, PAPER], [1.15, INK]]) {
        const u = i / 10 - .5, on = a => [G.x + cos(a) * G.r * .86, G.y + sin(a) * G.r * .86], [ax, ay] = on(-2.62 + u * .62), [bx, by] = on(-.52 + u * .62), [cx, cy] = on(PI / 2 - u * .8);
        const l = G.x - 74, r = G.x + 74, y = G.y - u * 120 - 8, z = G.y + u * 120 - 8;
        p.curve(w, c, [ax, ay], [ax + (l - ax) * .55, ay], [ax + (l - ax) * .45, y], [l, y]);
        p.curve(w, c, [bx, by], [bx + (r - bx) * .55, by], [bx + (r - bx) * .45, z], [r, z]);
        p.curve(w, c, [cx, cy], [cx, cy - 70], [G.x + u * 104, G.y + 176], [G.x + u * 104, G.y + 96]);
      }
      p.sheet(G.x, G.y, 148, 192);
    },
    labels: [
      { x: 0, y: 70, a: 'left', to: [[0, 108], [140, 108], [206, 196]], m: { x: 0, y: 40, a: 'left', to: [[60, 62], [212, 200]] } },
      { x: 860, y: 70, a: 'right', to: [[860, 108], [720, 108], [654, 196]], m: { x: 860, y: 40, a: 'right', to: [[800, 62], [650, 200]] } },
      { x: 860, y: 646, a: 'right', to: [[860, 684], [684, 684], [542, 612]], m: { x: 430, y: 704 } },
    ],
  },
  { // 3. One builds, and asks the others
    dots: () => [ball(244, 360, 128), ball(640, 180, 88), ball(640, 540, 88)],
    lines(p) {
      for (const s of [-1, 1]) {
        const a = [372, 360 + s * 50], b = [548, 360 + s * 152], c = [378, 360 + s * 26], d = [560, 360 + s * 126];
        p.curve(1.4, INK, a, [430, 360 + s * 112], [480, 360 + s * 142], b); p.head(INK, ...b, s * .22, 10);
        p.curve(1.4, INK, d, [494, 360 + s * 116], [440, 360 + s * 78], c); p.head(INK, ...c, PI - s * .66, 10);
      }
    },
    labels: [
      { x: 244, y: 514, m: { x: 244, y: 524 } }, { x: 640, y: 290, m: { x: 640, y: 300 } }, { x: 640, y: 650, m: { x: 640, y: 660 } },
      { x: 452, y: 176, a: 'right', m: { x: 470, y: 170, a: 'right' } }, { x: 480, y: 360, a: 'center', m: { x: 494, y: 372 } },
    ],
  },
  { // 4. Blind spots
    dots: () => {
      const inside = (x, y) => D.reduce((n, [a, b]) => n + (hypot(x - a, y - b) < DR), 0), box = [140, 62, 580, 556];
      return [{ box, tone: (x, y) => [0, .12, .46, 0][inside(x, y)], near: 1.5, far: 7.6, dot: .74, tries: 420000 }, { box: [330, 240, 200, 210], tone: (x, y) => inside(x, y) === 3 ? .97 : 0, near: 1.7, far: 7, dot: .95, tries: 90000, mark: 1 }];
    },
    lines(p) { for (const [x, y] of D) p.arc(1.3, INK, x, y, DR); },
    labels: [
      { x: 640, y: 110, a: 'left', to: [[630, 116], [596, 116], [566, 142]], m: { x: 430, y: 30 } },
      { x: 118, y: 470, a: 'right', to: [[126, 476], [146, 476]], m: { x: 60, y: 652, a: 'left' } },
      { x: 742, y: 470, a: 'left', to: [[734, 476], [714, 476]], m: { x: 800, y: 652, a: 'right' } },
      { x: 742, y: 300, a: 'left', to: [[734, 306], [650, 306], [474, 362]], m: { x: 430, y: 694, to: [[430, 670], [430, 400]] } },
    ],
  },
  { // 5. People ask and judge the plan. From there to the merge, it is all AI
    dots: () => [{ box: [236, 40, 26, 640], tone: (x, y) => { const d = x - 238; return d > 0 && abs(y - 360) > 15 && (y < 84 || y > 272) ? .72 * (1 - d / 22) ** 1.4 : 0; }, near: 1.9, far: 7, tries: 42000, mark: 1 }, shadow(238, 160, 100, 130, 12), ball(390, 360, 48), shadow(610, 370, 100, 128, 12), ball(452, 580, 34), ball(544, 580, 34)],
    lines(p) {
      p.line(1.3, MARK, [238, 40], [238, 84]); p.line(1.3, MARK, [238, 272], [238, 344]); p.line(1.3, MARK, [238, 376], [238, 680]);
      p.spot(MARK, 56, 360, 9); p.line(1.6, MARK, [64, 360], [328, 360]); p.head(MARK, 337, 360, 0, 11);
      p.curve(1.6, MARK, [56, 352], [56, 220], [90, 160], [172, 160]); p.head(MARK, 181, 160, 0, 11);
      p.curve(1.4, INK, [350, 322], [334, 270], [334, 200], [304, 180]); p.head(INK, 296, 175, PI + .5, 9);
      p.line(1.4, INK, [444, 360], [523, 360]); p.head(INK, 532, 360, 0, 9);
      p.curve(1.4, INK, [610, 452], [610, 530], [610, 572], [594, 578]); p.head(INK, 584, 580, PI - .15, 9);
      p.curve(1.4, INK, [412, 580], [392, 570], [390, 520], [390, 424]); p.head(INK, 390, 415, -PI / 2, 9);
      p.line(1.4, INK, [676, 360], [780, 360]); p.head(INK, 789, 360, 0, 9);
      p.line(2.2, INK, [798, 250], [798, 470]); for (const y of [286, 360, 434]) p.spot(INK, 798, y, 6);
      p.sheet(238, 160, 100, 130); for (const d of [-10, 0, 10]) p.sheet(600 + d, 360 + d, 100, 128);
    },
    labels: [
      { x: 56, y: 394, m: { x: 0, y: 408, a: 'left' } }, { x: 150, y: 338, m: { x: 150, y: 330 } }, { x: 0, y: 134, a: 'left', m: { x: 0, y: 128, a: 'left' } },
      { x: 238, y: 250, m: { x: 226, y: 252 } }, { x: 408, y: 290, m: { x: 408, y: 284 } }, { x: 600, y: 262, m: { x: 600, y: 256 } }, { x: 498, y: 640, m: { x: 498, y: 648 } }, { x: 798, y: 498, m: { x: 860, y: 506, a: 'right' } },
      { x: 256, y: 40, a: 'left', m: { x: 256, y: 16, a: 'left' } },
    ],
  },
  { // 6. Many tasks side by side
    dots: () => [{
      box: [160, 34, 660, 612], near: 1.1, far: 4, dot: .66, tries: 900000,
      tone: (x, y) => { const i = floor((y - 34) / 102), j = Math.round((x - trio(i, 0)[0]) / 110); return i < 0 || i > 5 || j < 0 || j >= cols(i) ? 0 : max(...team(...trio(i, j)).map(([a, b, r]) => shade(x, y, a, b, r))); },
    }],
    lines(p) {
      p.spot(MARK, 34, 330, 9);
      for (let i = 0; i < 6; i++) { // One request to every lead agent, along the top of each row
        const y = trio(i, 0)[1] - 48, end = trio(i, cols(i) - 1)[0];
        p.curve(1.2, MARK, [42, 330], [100, 330], [84, y], [150, y]); p.line(1.2, MARK, [150, y], [end, y]);
        for (let j = 0; j < cols(i); j++) {
          const [a, b] = trio(i, j);
          p.line(1.2, MARK, [a, y], [a, b - 41]); p.head(MARK, a, b - 36, PI / 2, 7);
          for (const [x, y, r] of team(a, b)) p.arc(1, INK, x, y, r);
          if (+talk[i][j]) { p.line(1.7, INK, [a + 30, b - 14], [a + 80, b - 14]); p.head(INK, a + 25, b - 14, PI, 9); p.head(INK, a + 85, b - 14, 0, 9); }
        }
      }
    },
    labels: [
      { x: 34, y: 363, m: { x: 0, y: 382, a: 'left' } },
      { x: 812, y: 676, a: 'right', to: [[812, 712], [536, 712], [536, 582]], m: { x: 710, y: 700, a: 'right', to: [[536, 676], [536, 582]] } },
    ],
  },
  { // 7. Growth rings
    dots: () => [{ box: [120, 56, 620, 620], near: 1.5, far: 8, dot: .72, tries: 520000, tone: (x, y) => { const r = hypot(x - T.x, y - T.y), a = atan2(y - T.y, x - T.x); if (r > ring(11, a)) return 0; let n = 0; while (n < 11 && ring(n, a) < r) n++; const o = ring(n, a), i = n ? ring(n - 1, a) : 0; return .05 + .62 * ((r - i) / max(1, o - i)) ** 3; } }],
    lines(p, g) {
      for (let n = 0; n < 12; n++) { g.lineWidth = n === 11 ? 1.8 : .9; g.strokeStyle = INK; g.beginPath(); for (let a = 0; a <= TAU + .01; a += .015) { const r = ring(n, a); g.lineTo(T.x + cos(a) * r, T.y + sin(a) * r); } g.stroke(); }
      for (const [n, a] of scars) { const r = ring(n, a) - 1; p.spot(PAPER, T.x + cos(a) * r, T.y + sin(a) * r, 6.5); p.spot(INK, T.x + cos(a) * r, T.y + sin(a) * r, 4.2); }
    },
    labels: [
      { x: 860, y: 80, a: 'right', to: [[860, 118], [684, 118], [T.x + cos(-.72) * ring(11, -.72), T.y + sin(-.72) * ring(11, -.72)]], m: { x: 860, y: 40, a: 'right', to: [[770, 62], [T.x + cos(-.72) * ring(11, -.72), T.y + sin(-.72) * ring(11, -.72)]] } },
      { x: 860, y: 640, a: 'right', to: [[860, 678], [690, 678], [T.x + cos(.75) * (ring(7, .75) + 4), T.y + sin(.75) * (ring(7, .75) + 4)]], m: { x: 860, y: 690, a: 'right', to: [[790, 668], [T.x + cos(.75) * (ring(7, .75) + 4), T.y + sin(.75) * (ring(7, .75) + 4)]] } },
    ],
  },
  { // 8. One prompt in, a harness out
    dots: () => [ball(372, 330, 104), shadow(684, 330, 190, 250, 18)],
    lines(p) {
      p.spot(MARK, 66, 330, 9); p.line(1.6, MARK, [74, 330], [252, 330]); p.head(MARK, 260, 330, 0, 11);
      p.line(1.4, INK, [484, 330], [570, 330]); p.head(INK, 579, 330, 0, 10);
      p.sheet(684, 330, 190, 250, { gap: 17, rows: 13 });
    },
    labels: [{ x: 66, y: 364, m: { x: 0, y: 380, a: 'left' } }, { x: 372, y: 462, m: { x: 372, y: 474 } }, { x: 684, y: 492, m: { x: 684, y: 504 } }],
  },
];

export function dots(k) { seed = 7 + k * 101; const out = []; for (const s of figures[k].dots()) stipple(out, s); return new Float32Array(out); }

// Draw figure k at its plate size times scale. from and u: the dots are on their way from another figure's places (u goes 0 to 1).
export function draw(g, k, { pts, from, u = 1, scale, text, small, zoom = 1, fonts }) {
  const n = pts.length / 3, m = from ? from.length / 3 : 0, moving = from && u < 1;
  for (const mark of [false, true]) {
    g.fillStyle = mark ? MARK : INK; g.beginPath();
    for (let i = 0; i < n; i++) {
      const s = pts[i * 3 + 2]; if (s < 0 !== mark) continue;
      let x = pts[i * 3], y = pts[i * 3 + 1];
      if (moving) { const j = Math.floor(i * m / n) * 3, late = (i * 7919 % 1000) / 1000 * .35, v = min(1, max(0, (u - late) / .65)), e = v * v * (3 - 2 * v); x = from[j] + (x - from[j]) * e; y = from[j + 1] + (y - from[j + 1]) * e; }
      const r = abs(s); if (moving) g.rect(x - r * .85, y - r * .85, r * 1.7, r * 1.7); else { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); }
    }
    g.fill();
  }
  g.save(); g.globalAlpha = moving ? max(0, (u - .7) / .3) : 1;
  const p = pen(g); figures[k].lines(p, g);
  const px = small ? 12.5 / scale : 14.5 * zoom, sub = small ? 0 : 13 * zoom;
  figures[k].labels.forEach((l, i) => {
    if (!text[i]) return;
    const q = small && l.m ? { ...l, to: null, a: null, ...l.m } : l, s = text[i][1], b = small && text[i][2] || text[i][0];
    if (q.to) p.line(.9, INK, ...q.to);
    g.textAlign = q.a || 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = PAPER; g.lineWidth = small ? 9 : 4;
    g.font = `600 ${px}px ${fonts}`; g.strokeText(b, q.x, q.y); g.fillStyle = INK; g.fillText(b, q.x, q.y);
    if (s && sub) { g.font = `400 ${sub}px ${fonts}`; g.fillStyle = SOFT; s.split('\n').forEach((t, n) => { g.strokeText(t, q.x, q.y + (21 + n * 19) * zoom); g.fillText(t, q.x, q.y + (21 + n * 19) * zoom); }); }
  });
  g.restore();
}
