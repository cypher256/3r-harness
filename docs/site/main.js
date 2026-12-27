import { createScene } from './scene.js';

const root = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const scenes = $$('.scene'), last = scenes.length - 1;
const still = matchMedia('(prefers-reduced-motion: reduce)');
const FONT = getComputedStyle(document.body).fontFamily;

let sky = null;
try { sky = createScene($('#sky'), { count: innerWidth < 761 ? 38000 : 80000 }); } catch (e) { console.error(e); }
root.classList.add(sky ? 'live' : 'plain');

// Where each scene sits: x, y, scale, tilt. Wide screens keep the words on the left; tall ones keep them at the bottom.
const wide = [[-.45, .42, .93, 0], [1.93, .02, .97, 0], [1.95, .15, .84, 0], [1.95, -.2, .82, 0], [0, 0, 1, 0], [1.95, .1, .86, -.62], [2.05, 0, .92, .3], [0, 1.45, 1.1, -1.0]];
const tall = [[0, 1.12, .5, 0], [0, 1.03, .56, 0], [0, 1.0, .47, 0], [0, .95, .44, 0], [0, 0, 1, 0], [0, 1.0, .48, -.75], [0, 1.0, .5, .3], [0, 1.95, .5, -1.0]];
const tints = [[1, .45, .2], [.45, .4, .9], [.6, .35, 1], [.9, .2, .35], [.4, .35, 1], [.8, .45, .5], [.3, .75, .7], [1, .5, .25]];
const isTall = a => a < 1;
const place = (k, a) => {
  if (isTall(a)) return tall[k];
  const [x, y, z, t] = wide[k], fit = Math.min(1, a / 1.6);
  return [x * fit, y, z * (k === 4 ? 1 : fit), t];
};

const ease = x => x * x * (3 - 2 * x), clamp = x => Math.min(1, Math.max(0, x));
let tops = [];
const measure = () => { tops = scenes.map(s => [s.offsetTop, s.offsetHeight]); };
// Which two scenes are on screen, how far between them, and how far through the current one
function where() {
  const y = scrollY, vh = innerHeight;
  let i = 0; while (i < last && y >= tops[i + 1][0]) i++;
  const [top, h] = tops[i], hold = Math.max(1, h - vh);
  const mix = i < last ? clamp((y - top - hold) / vh) : 0;
  return { i, mix, prog: clamp((y - top) / hold) };
}

const look = [0, 0], aim = [0, 0];
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { aim[0] = e.clientX / innerWidth * 2 - 1; aim[1] = e.clientY / innerHeight * 2 - 1; } }, { passive: true });

let time = 6, current = -1;
function frame(aspect, at) {
  const { i, mix, prog } = at, j = Math.min(last, i + 1);
  sky.draw({ time, a: i, b: j, mix: ease(mix), progA: i === 3 || i === 6 ? prog : 1, progB: 0, placeA: place(i, aspect), placeB: place(j, aspect), look,
    tint: tints[i].map((v, n) => v + (tints[j][n] - v) * mix) });
}
// The same projection as the shader, for the words that sit on the picture
const spot = (el, k, aspect) => {
  const [x, y, z] = (aspect < 1 && el.dataset.tall || el.dataset.at).split(',').map(Number), p = place(k, aspect), d = 7 - z * p[2];
  return [((x * p[2] + p[0]) * 2.747 / aspect / d + 1) / 2, (1 - (y * p[2] + p[1]) * 2.747 / d) / 2];
};
function placeTags() {
  const h = $('#sky').clientHeight, a = innerWidth / h;
  // On a tall screen the first two pictures fit between the header and the words
  const top = 52 / h, z = Math.min(.5, a * 1.12, ($('#concept h1').offsetTop / h - top) * 5.096 / 5.15);
  tall[0] = [0, (.5 - top) * 5.096 - 2.15 * z, z, 0];
  const w = Math.min(.56, a * 1.12, ($('#record .copy').offsetTop / h - top) * 5.096 / 4.0);
  tall[1] = [0, (.5 - top) * 5.096 - 2.0 * w, w, 0];
  scenes.forEach((s, k) => s.querySelectorAll('[data-at]').forEach(el => { const [x, y] = spot(el, k, a); el.style.left = x * 100 + '%'; el.style.top = y * h + 'px'; }));
}

let dpr = Math.min(devicePixelRatio || 1, 2), slow = 0, seen = 0;
const resize = () => { sky.setSize(Math.round(innerWidth * dpr), Math.round($('#sky').clientHeight * dpr)); };
let before = 0, dirty = true;
function tick(now) {
  requestAnimationFrame(tick);
  const dt = Math.min(.1, (now - before) / 1000); before = now;
  if (still.matches && !dirty) return;
  dirty = false;
  if (!still.matches) time += dt;
  look[0] += (aim[0] - look[0]) * .05; look[1] += (aim[1] - look[1]) * .05;
  const at = where();
  $('#bar').style.transform = `scaleX(${clamp(scrollY / (root.scrollHeight - innerHeight))})`;
  const show = at.mix < .5 ? at.i : at.i + 1;
  if (show !== current) { current = show; scenes.forEach((s, k) => s.classList.toggle('on', k === show)); }
  frame(innerWidth / $('#sky').clientHeight, at);
  // Slow machine: fewer pixels first, then fewer particles
  if (++seen > 30 && dt < .1) { slow = slow * .95 + dt * .05; if (slow > .026) { if (dpr > 1) { dpr = Math.max(1, dpr * .75); resize(); } else sky.fewer(); slow = 0; seen = 0; } }
}

// Play the whole page like a film. Any touch, wheel, or key hands it back.
let playing = 0;
const stop = () => { if (playing) { playing = 0; root.classList.remove('playing'); } };
function play() {
  measure();
  const run = playing = Date.now() + Math.random(), keys = [];
  root.classList.add('playing'); document.activeElement?.blur();
  scenes.forEach((s, k) => { keys.push([() => tops[k][0] + 2, k ? 0 : .1]); if (k < last) keys.push([() => tops[k][0] + tops[k][1] - innerHeight, 4.6], [() => tops[k + 1][0] + 2, 2.4]); });
  let k = 1, from = scrollY, t0 = performance.now();
  const go = now => {
    if (playing !== run) return;
    const [spot, sec] = keys[k], to = spot(), u = sec ? clamp((now - t0) / 1000 / sec) : 1;
    scrollTo({ top: from + (to - from) * (k % 3 === 2 ? ease(u) : u), behavior: 'instant' });
    if (u >= 1) { from = to; t0 = now; if (++k >= keys.length) return stop(); }
    requestAnimationFrame(go);
  };
  requestAnimationFrame(go);
}
for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(e, stop, { passive: true });

// One 1600 x 900 picture of this moment, with its words
const say = b => { const t = b.textContent; $('#said').textContent = b.dataset.done; b.textContent = b.dataset.done; setTimeout(() => { b.textContent = t; }, 1800); };
async function picture() {
  const W = 1600, H = 900, A = W / H, size = sky.size(), at = where(), k = Math.max(0, current);
  sky.setSize(W, H); frame(A, { i: k, mix: 0, prog: k === at.i ? at.prog : 0 });
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'); g.drawImage($('#sky'), 0, 0);
  sky.setSize(...size); frame(size[0] / size[1], at);
  const s = scenes[k], mid = s.classList.contains('middle'), x = mid ? W / 2 : 84;
  const lines = [...s.querySelectorAll('h1 span, h2 span')];
  g.fillStyle = '#f5f4ff'; g.textAlign = mid ? 'center' : 'left'; g.textBaseline = 'alphabetic'; g.shadowColor = '#04040a'; g.shadowBlur = 30;
  let px = k === 0 ? 60 : 96; const room = mid || k === 0 ? W - 160 : 730;
  g.font = `800 ${px}px ${FONT}`; px = Math.floor(px * Math.min(1, room / Math.max(...lines.map(l => g.measureText(l.textContent).width))));
  g.font = `800 ${px}px ${FONT}`;
  const lh = px * 1.2, y0 = k === 0 ? 806 : k === last ? 640 : H / 2 - lh * (lines.length - 1) / 2 + px * .35;
  lines.forEach((l, n) => { g.fillStyle = getComputedStyle(l).color; g.fillText(l.textContent, x, y0 + n * lh); });
  g.textAlign = 'center'; g.shadowBlur = 12;
  for (const el of s.querySelectorAll('.tag')) { const [u, v] = spot(el, k, A); g.font = `700 24px ${FONT}`; g.fillStyle = getComputedStyle(el).color; [...el.childNodes].map(n => n.textContent.trim()).filter(Boolean).forEach((t, n) => g.fillText(t, u * W, v * H + n * 30)); }
  g.textAlign = 'left';
  if (k === 0) { g.font = `500 27px ${FONT}`; g.fillStyle = '#c3c4da'; g.fillText(s.querySelector('p').textContent, x, 854); }
  for (const el of s.querySelectorAll('.three li')) {
    const [u, v] = spot(el, k, A), [b, i, t] = el.children, x = u * W, y = v * H;
    g.fillStyle = getComputedStyle(b).color; g.font = `800 40px ${FONT}`; g.fillText(b.textContent, x, y); const n = g.measureText(b.textContent + ' ').width;
    g.font = `600 24px ${FONT}`; g.fillText(i.textContent, x + n, y); g.fillStyle = '#f5f4ff'; g.font = `500 24px ${FONT}`; g.fillText(t.textContent, x, y + 38);
  }
  g.fillStyle = '#f5f4ff'; g.textAlign = 'left'; g.font = `700 28px ${FONT}`; g.fillText('3R Harness', 84, 84);
  g.textAlign = 'right'; g.font = `500 24px ${FONT}`; g.fillStyle = '#c3c4da'; g.fillText('github.com/cypher256/3r-harness', W - 84, 84);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
async function save(e) {
  const b = e.currentTarget, blob = await picture(), name = `3r-harness-${scenes[current].id}.png`;
  if (!blob) return;
  const file = new File([blob], name, { type: 'image/png' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch {} return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  say(b);
}
$('#post').addEventListener('click', () => {
  const s = scenes[Math.max(0, current)], glue = document.documentElement.lang === 'ja' ? '' : ' ';
  const text = [...s.querySelectorAll('h1 span, h2 span')].map(l => l.textContent).join(glue) + '\n\n3R Harness\n';
  const url = $('link[rel=canonical]').href + (current > 0 ? '#' + s.id : '');
  open(`https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank', 'noopener');
});
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText($('#prompt').textContent); say(b); }
  catch { getSelection().selectAllChildren($('#prompt')); if (document.execCommand('copy')) say(b); }
});

if (sky) {
  measure(); resize(); placeTags();
  $('#play').addEventListener('click', play);
  $('#save').addEventListener('click', save);
  addEventListener('scroll', () => { dirty = true; }, { passive: true });
  addEventListener('resize', () => { measure(); resize(); placeTags(); dirty = true; });
  document.fonts?.ready.then(() => { measure(); dirty = true; });
  $('#sky').addEventListener('webglcontextlost', () => { root.classList.remove('live'); root.classList.add('plain'); });
  // A link to one scene opens where its picture is complete, not where it starts to move
  const arrive = () => {
    const k = scenes.findIndex(s => s.id && '#' + s.id === location.hash);
    if (k > 0) { stop(); measure(); scrollTo({ top: tops[k][0] + (k < last ? (tops[k][1] - innerHeight) * .8 : 0), behavior: 'instant' }); }
  };
  addEventListener('hashchange', arrive);
  if (document.readyState === 'complete') arrive(); else addEventListener('load', () => requestAnimationFrame(arrive));
  window.__sky = { play, picture, stats: () => ({ dpr, slow }) };
  requestAnimationFrame(tick);
}
