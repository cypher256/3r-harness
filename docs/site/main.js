import { W, H, PAPER, INK, SOFT, draw } from './figures.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const sections = $$('main > section'), plates = $$('figure canvas');
const still = matchMedia('(prefers-reduced-motion: reduce)'), fonts = getComputedStyle(document.body).fontFamily, serif = getComputedStyle($('h1')).fontFamily;
const texts = plates.map(c => JSON.parse(c.dataset.labels)), points = [], seen = new Set(), done = new Set();

// Some sections hold the video or the poster instead of a figure, so a figure looks up its own section
const home = k => plates[k].closest('section');

function paint(k, u = 1) {
  const c = plates[k], w = c.clientWidth, d = Math.min(devicePixelRatio || 1, 3), pw = Math.round(w * d), ph = Math.round(w * H / W * d);
  if (c.width !== pw || c.height !== ph) { c.width = pw; c.height = ph; }
  const g = c.getContext('2d'), scale = w / W;
  g.setTransform(pw / W, 0, 0, pw / W, 0, 0); g.clearRect(0, 0, W, H);
  draw(g, k, { pts: points[k], from: points[k ? k - 1 : 1], u, scale, small: w < 560, text: texts[k], fonts });
}
// The first time a figure comes into view, the dots of the one before it settle into their new places. After that it stays as it is.
function show(k) {
  if (!seen.has(k) || done.has(k) || !points[k] || !points[k ? k - 1 : 1]) return;
  done.add(k);
  if (still.matches) return paint(k);
  const t0 = performance.now(), step = now => { const u = Math.min(1, (now - t0) / 1500); paint(k, u); if (u < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const take = (k, d) => { points[k] = d; show(k); show(k + 1); if (k === 1) show(0); };
// Without module workers, place the dots here, one figure at a time
const fallback = async () => { const { dots } = await import('./figures.js'); for (let k = 0; k < plates.length; k++) if (!points[k]) { await new Promise(r => setTimeout(r)); take(k, dots(k)); } };
try { const worker = new Worker(new URL('./dots.js', import.meta.url), { type: 'module' }); worker.onmessage = ({ data }) => take(...data); worker.onerror = fallback; } catch { fallback(); }
const watch = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const k = plates.indexOf(e.target); seen.add(k); show(k); } }), { threshold: .25 });
plates.forEach(c => watch.observe(c));
let wide = innerWidth;
addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; done.forEach(k => paint(k)); } });
addEventListener('beforeprint', () => plates.forEach((c, k) => points[k] && paint(k)));

// One section up or down
let goal = null, timer;
const here = () => { const y = Math.min(innerHeight, sections[1].offsetHeight) * .4; let k = 0; sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= y) k = i; }); return k; };
const edge = () => { const k = here(); $('#up').ariaDisabled = k === 0 && scrollY < 4; $('#down').ariaDisabled = k === sections.length - 1; $('#count').textContent = `${k + 1} / ${sections.length}`; };
const go = way => {
  const k = goal ?? here(), to = Math.min(sections.length - 1, Math.max(0, k + way));
  goal = to; clearTimeout(timer); timer = setTimeout(() => { goal = null; edge(); }, 900);
  scrollTo({ top: to ? sections[to].offsetTop : 0, behavior: still.matches ? 'auto' : 'smooth' });
};
$('#up').addEventListener('click', () => go(-1)); $('#down').addEventListener('click', () => go(1)); $('.next').addEventListener('click', e => { e.preventDefault(); go(1); });
// Once the scrolling settles, the address names the figure on screen. It replaces the entry, so Back still leaves the page.
let settle;
const name = () => { const k = here(), hash = k ? '#' + sections[k].id : ''; if (hash !== location.hash) history.replaceState(history.state, '', location.pathname + location.search + hash); };
addEventListener('scroll', () => { edge(); clearTimeout(settle); settle = setTimeout(name, 200); }, { passive: true }); edge();

// One 1600 x 900 plate of a figure with its title
const lines = section => [...section.querySelectorAll('h1 span, h2 span')].map(s => s.textContent);
async function picture(k) {
  while (!points[k]) await new Promise(r => setTimeout(r, 50));
  const c = document.createElement('canvas'); c.width = 1600; c.height = 900;
  const g = c.getContext('2d'); g.fillStyle = PAPER; g.fillRect(0, 0, 1600, 900);
  g.save(); g.translate(664, 84); g.scale(1.01, 1.01); draw(g, k, { pts: points[k], scale: 1.01, zoom: 1.16, text: texts[k], fonts }); g.restore();
  g.fillStyle = INK; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.font = `600 24px ${fonts}`; g.fillText('3R Harness', 80, 84);
  const L = lines(home(k)); let px = 58; g.font = `600 ${px}px ${serif}`; px *= Math.min(1, 540 / Math.max(...L.map(l => g.measureText(l).width))); g.font = `600 ${px}px ${serif}`;
  L.forEach((l, i) => g.fillText(l, 80, 420 + (i - (L.length - 1) / 2) * px * 1.42));
  g.font = `400 20px ${fonts}`; g.fillStyle = SOFT; g.fillText('github.com/cypher256/3r-harness', 80, 806); g.fillText('CC BY 4.0', 80, 838);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
const say = b => { const t = b.textContent; if (t === b.dataset.done) return; $('#said').textContent = b.textContent = b.dataset.done; setTimeout(() => { b.textContent = t; }, 1800); };
$$('button.save').forEach((b, k) => b.addEventListener('click', async () => {
  const blob = await picture(k); if (!blob) return;
  const name = `3r-harness-${home(k).id}.png`, file = new File([blob], name, { type: 'image/png' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch {} return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); say(b);
}));
$$('.post').forEach(a => {
  const section = a.closest('section'), text = `${lines(section).join(document.documentElement.lang === 'ja' ? '' : ' ')}\n\n3R Harness\n`, url = $('link[rel=canonical]').href + (section === sections[0] ? '' : '#' + section.id);
  a.href = `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
});
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText($('#prompt').textContent); say(b); }
  catch { getSelection().selectAllChildren($('#prompt')); if (document.execCommand('copy')) say(b); }
});
window.__page = { picture, ready: () => done.size && points.filter(Boolean).length === plates.length };
