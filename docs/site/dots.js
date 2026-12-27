// Place the dots away from the page's own thread, so scrolling stays smooth
import { dots, figures } from './figures.js';
for (let k = 0; k < figures.length; k++) { const d = dots(k); postMessage([k, d], [d.buffer]); }
