{
/* ================= Grundlagen ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main'), side = $('#side'), layer = $('#layer'), appEl = $('#app');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ALLOWED = { ALLOWED_TAGS: ['p', 'br', 'b', 'strong', 'i', 'em', 'u', 's', 'strike', 'span', 'mark', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'div', 'sub', 'sup', 'blockquote', 'font', 'hr', 'table', 'thead', 'tbody', 'tr', 'th', 'td'], ALLOWED_ATTR: ['style', 'color'] };
const strip = h => { const d = document.createElement('div'); d.innerHTML = String(h ?? '').replace(/<(br|\/p|\/li|\/div|\/h\d)>/gi, ' $&'); return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
const clean = h => (window.DOMPurify ? DOMPurify.sanitize(String(h ?? ''), ALLOWED) : esc(strip(h)));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const endOfToday = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); };
const imgOk = n => /^[\w.-]+\.(png|jpe?g|gif|webp)$/i.test(n || '');
const plain = o => JSON.parse(JSON.stringify(o));
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
/* Icons: Tabler (wie Constellatio), 24er Raster, Strich 2 */
const ic = (...d) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d.map(p => `<path d="${p}"/>`).join('')}</svg>`;
const CIRC = 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0';
const RECT = 'M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12';
const HH = ['M4 6v12', 'M12 6v12', 'M11 18h2', 'M3 18h2', 'M4 12h8', 'M3 6h2', 'M11 6h2'];
const I = {
  home: ic('M5 12l-2 0l9 -9l9 9l-2 0', 'M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7', 'M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6'),
  search: ic('M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', 'M21 21l-6 -6'),
  cardsNav: ic('M3.604 7.197l7.138 -3.109a.96 .96 0 0 1 1.27 .527l4.924 11.902a1 1 0 0 1 -.514 1.304l-7.137 3.109a.96 .96 0 0 1 -1.271 -.527l-4.924 -11.903a1 1 0 0 1 .514 -1.304l0 .001', 'M15 4h1a1 1 0 0 1 1 1v3.5', 'M20 6c.264 .112 .52 .217 .768 .315a1 1 0 0 1 .53 1.311l-2.298 5.374'),
  cards: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11h3.75a2 2 0 0 1 1.6.8l.45.6a4 4 0 0 0 6.4 0l.45-.6a2 2 0 0 1 1.6-.8H21"/><path d="M3 7h18"/><rect height="18" rx="2" width="18" x="3" y="3"/></svg>',
  sets: ic('m16 6 4 14', 'M12 6v14', 'M8 8v12', 'M4 4v16'),
  repeat: ic('M4 12v-3a3 3 0 0 1 3 -3h13m-3 -3l3 3l-3 3', 'M20 12v3a3 3 0 0 1 -3 3h-13m3 3l-3 -3l3 -3'),
  trash: ic('M4 7l16 0', 'M10 11l0 6', 'M14 11l0 6', 'M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12', 'M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3'),
  gear: ic('M12 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 6l8 0', 'M16 6l4 0', 'M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 12l2 0', 'M10 12l10 0', 'M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 18l11 0', 'M19 18l1 0'),
  folder: ic('M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2'),
  folderOpen: ic('M5 19l2.757 -7.351a1 1 0 0 1 .936 -.649h12.307a1 1 0 0 1 .986 1.164l-.996 5.211a2 2 0 0 1 -1.964 1.625h-14.026a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2h4l3 3h7a2 2 0 0 1 2 2v2'),
  folderPlus: ic('M12 19h-7a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2h4l3 3h7a2 2 0 0 1 2 2v3.5', 'M16 19h6', 'M19 16v6'),
  folderTree: ic('M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z', 'M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z', 'M3 5a2 2 0 0 0 2 2h3', 'M3 3v13a2 2 0 0 0 2 2h3'),
  stack: ic('M12 4l-8 4l8 4l8 -4l-8 -4', 'M4 12l8 4l8 -4', 'M4 16l8 4l8 -4'),
  chevDown: ic('M6 9l6 6l6 -6'),
  chevRight: ic('M9 6l6 6l-6 6'),
  sideCollapse: ic(RECT, 'M9 4v16', 'M15 10l-2 2l2 2'),
  sideExpand: ic(RECT, 'M9 4v16', 'M14 10l2 2l-2 2'),
  expandAll: ic('M3 5h8', 'M3 12h8', 'M3 19h8', 'm15 8 3-3 3 3', 'm15 16 3 3 3-3'),
  play: ic('M7 4v16l13 -8l-13 -8'),
  pause: ic('M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z', 'M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z'),
  stop: ic('M5 7a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z'),
  calendar: ic('M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z', 'M16 3v4', 'M8 3v4', 'M4 11h16', 'M11 15h1', 'M12 15v3'),
  checklist: ic('M9.615 20h-2.615a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8', 'M14 19l2 2l4 -4', 'M9 8h4', 'M9 12h2'),
  target: ic('M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0', 'M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0', 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0'),
  hourglass: ic('M6 20v-2a6 6 0 1 1 12 0v2a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1z', 'M6 4v2a6 6 0 1 0 12 0v-2a1 1 0 0 0 -1 -1h-10a1 1 0 0 0 -1 1z'),
  volOff: ic('M15 8a5 5 0 0 1 1.912 4.934m-1.377 2.602a5 5 0 0 1 -.535 .464', 'M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v2m0 4v8a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5', 'M3 3l18 18'),
  maximize: ic('M16 4h4v4', 'M14 10l6 -6', 'M8 20h-4v-4', 'M4 20l6 -6'),
  plus: ic('M12 5l0 14', 'M5 12l14 0'),
  dots: ic('M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0', 'M11 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0', 'M11 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0'),
  star: ic('M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245'),
  clock: ic('M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0', 'M12 7v5l3 3'),
  school: ic('M22 9l-10 -4l-10 4l10 4l10 -4v6', 'M6 10.6v5.4a6 3 0 0 0 12 0v-5.4'),
  flame: ic('M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.621 -2.333 5.588c0 3.704 3.134 6.706 7 6.706s7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235'),
  x: ic('M18 6l-12 12', 'M6 6l12 12'),
  check: ic('M5 12l5 5l10 -10'),
  checkCircle: ic(CIRC, 'M9 12l2 2l4 -4'),
  alert: ic(CIRC, 'M12 8v4', 'M12 16h.01'),
  info: ic(CIRC, 'M12 9h.01', 'M11 12h1v4h1'),
  pen: ic('M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4', 'M13.5 6.5l4 4'),
  eye: ic('M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0', 'M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6'),
  restore: ic('M3.06 13a9 9 0 1 0 .49 -4.087', 'M3 4.001v5h5', 'M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0'),
  std: ic('M15.02 19.52c-2.341 .736 -5 .606 -7.32 -.52l-4.7 1l1.3 -3.9c-2.324 -3.437 -1.426 -7.872 2.1 -10.374c3.526 -2.501 8.59 -2.296 11.845 .48c1.649 1.407 2.575 3.253 2.742 5.152', 'M19 22v.01', 'M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483'),
  sch: ic('M9 6h11', 'M12 12h8', 'M15 18h5', 'M5 6v.01', 'M8 12v.01', 'M11 18v.01'),
  prob: ic('M7 20l10 0', 'M6 6l6 -1l6 1', 'M12 3l0 17', 'M9 12l-3 -6l-3 6a3 3 0 0 0 6 0', 'M21 12l-3 -6l-3 6a3 3 0 0 0 6 0'),
  filter: ic('M12 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 6l8 0', 'M16 6l4 0', 'M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 12l2 0', 'M10 12l10 0', 'M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 18l11 0', 'M19 18l1 0'),
  sparkles: ic('M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z'),
  max: ic('M16 4l4 0l0 4', 'M14 10l6 -6', 'M8 20l-4 0l0 -4', 'M4 20l6 -6', 'M16 20l4 0l0 -4', 'M14 14l6 6', 'M8 4l-4 0l0 4', 'M4 4l6 6'),
  min: ic('M5 9l4 0l0 -4', 'M3 3l6 6', 'M5 15l4 0l0 4', 'M3 21l6 -6', 'M19 9l-4 0l0 -4', 'M15 9l6 -6', 'M19 15l-4 0l0 4', 'M15 15l6 6'),
  up: ic('M12 5l0 14', 'M18 11l-6 -6', 'M6 11l6 -6'),
  down: ic('M12 5l0 14', 'M18 13l-6 6', 'M6 13l6 6'),
  indent: ic('M20 6l-11 0', 'M20 12l-7 0', 'M20 18l-11 0', 'M4 8l4 4l-4 4'),
  outdent: ic('M20 6l-7 0', 'M20 12l-9 0', 'M20 18l-7 0', 'M8 8l-4 4l4 4'),
  bold: ic('M7 5h6a3.5 3.5 0 0 1 0 7h-6l0 -7', 'M13 12h1a3.5 3.5 0 0 1 0 7h-7v-7'),
  italic: ic('M11 5l6 0', 'M7 19l6 0', 'M14 5l-4 14'),
  underline: ic('M7 5v5a5 5 0 0 0 10 0v-5', 'M5 19h14'),
  strike: ic('M5 12l14 0', 'M16 6.5a4 2 0 0 0 -4 -1.5h-1a3.5 3.5 0 0 0 0 7h2a3.5 3.5 0 0 1 0 7h-1.5a4 2 0 0 1 -4 -1.5'),
  h1: ic('M19 18v-8l-2 2', ...HH), h2: ic('M17 12a2 2 0 1 1 4 0c0 .591 -.417 1.318 -.816 1.858l-3.184 4.143l4 0', ...HH), h3: ic('M19 14a2 2 0 1 0 -2 -2', 'M17 16a2 2 0 1 0 2 -2', ...HH),
  alignL: ic('M4 6l16 0', 'M4 12l10 0', 'M4 18l14 0'), alignC: ic('M4 6l16 0', 'M8 12l8 0', 'M6 18l12 0'),
  ul: ic('M9 6l11 0', 'M9 12l11 0', 'M9 18l11 0', 'M5 6l0 .01', 'M5 12l0 .01', 'M5 18l0 .01'),
  ol: ic('M11 6h9', 'M11 12h9', 'M12 18h8', 'M4 16a2 2 0 1 1 4 0c0 .591 -.5 1 -1 1.5l-3 2.5h4', 'M6 10v-6l-2 2'),
  hilite: ic('M3 19h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4', 'M12.5 5.5l4 4', 'M4.5 13.5l4 4', 'M21 15v4h-8l4 -4z'),
  clear: ic('M17 15l4 4m0 -4l-4 4', 'M7 6v-1h11v1', 'M7 19l4 0', 'M13 5l-4 14'),
  upload: ic('M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2', 'M7 9l5 -5l5 5', 'M12 4l0 12'),
  logout: ic('M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2', 'M9 12h12l-3 -3', 'M18 15l3 -3'),
  mood1: ic(CIRC, 'M9 10l.01 0', 'M15 10l.01 0', 'M9.5 15.25a3.5 3.5 0 0 1 5 0'),
  mood2: ic(CIRC, 'M9 10l.01 0', 'M15 10l.01 0', 'M9.5 16a10 10 0 0 1 6 -1.5'),
  mood3: ic(CIRC, 'M9 10l.01 0', 'M15 10l.01 0', 'M9.5 15a3.5 3.5 0 0 0 5 0'),
  fileText: ic('M14 3v4a1 1 0 0 0 1 1h4', 'M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z', 'M9 9l1 0', 'M9 13l6 0', 'M9 17l6 0'),
  gavel: ic('M13 10l7.383 7.418c.823 .82 .823 2.148 0 2.967a2.11 2.11 0 0 1 -2.976 0l-7.407 -7.385', 'M6 9l4 4', 'M13 10l-4 -4', 'M3 21h7', 'M6.793 15.793l-3.586 -3.586a1 1 0 0 1 0 -1.414l2.293 -2.293l.5 .5l3 -3l-.5 -.5l2.293 -2.293a1 1 0 0 1 1.414 0l3.586 3.586a1 1 0 0 1 0 1.414l-2.293 2.293l-.5 -.5l-3 3l.5 .5l-2.293 2.293a1 1 0 0 1 -1.414 0z'),
  copy: ic('M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666', 'M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1'),
  grip: ic('M8 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0', 'M8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0', 'M8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0', 'M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0', 'M14 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0', 'M14 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0'),
  ab: ic('M3 7v-2h13v2', 'M10 5v14', 'M12 19h-4', 'M15 13v-1h6v1', 'M18 12v7', 'M17 19h2'),
  quote: ic('M10 11h-4a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v6c0 2.667 -1.333 4.333 -4 5', 'M19 11h-4a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v6c0 2.667 -1.333 4.333 -4 5'),
  minus: ic('M5 12l14 0'),
  book: ic('M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0', 'M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0', 'M3 6l0 13', 'M12 6l0 13', 'M21 6l0 13'),
  mood4: ic(CIRC, 'M9 9l.01 0', 'M15 9l.01 0', 'M8 13a4 4 0 1 0 8 0h-8'),
};
const TYPE_LBL = { standard: 'Standard', schema: 'Schema', problem: 'Problem' };
const TYPE_TIP = { standard: 'Frage', schema: 'Schema', problem: 'Problem' };
const TYPE_IC = { standard: I.std, schema: I.sch, problem: I.prob };
const MOOD = ['', 'Nicht gewusst', 'Schwer gelernt', 'Gut gelernt', 'Einfach gelernt'];

/* ================= Bausteine: Toast, Tooltip, Dialog, Popover, Menü ================= */
function toast(msg, err = false) {
  let box = $('.toasts'); if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('aria-live', 'polite'); document.body.append(box); }
  const t = document.createElement('div'); t.className = 'toast' + (err ? ' err' : ''); t.innerHTML = (err ? I.alert : I.checkCircle) + `<span>${esc(msg)}</span>`; box.append(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 200); }, err ? 6000 : 3500);
}
let tipEl = null, tipT = 0;
function hideTip() { clearTimeout(tipT); if (tipEl) { tipEl.remove(); tipEl = null; } }
document.addEventListener('mouseover', e => {
  const el = e.target.closest('[data-tip]'); if (!el) return;
  hideTip(); tipT = setTimeout(() => {
    if (!document.body.contains(el)) return;
    tipEl = document.createElement('div'); tipEl.className = 'tip'; tipEl.setAttribute('role', 'tooltip'); tipEl.textContent = el.dataset.tip; document.body.append(tipEl);
    const r = el.getBoundingClientRect(), w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    let top = r.bottom + 6; if (top + h > innerHeight - 8) top = r.top - h - 6;
    tipEl.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; tipEl.style.top = top + 'px';
  }, 400);
});
document.addEventListener('mouseout', e => { if (e.target.closest('[data-tip]')) hideTip(); });
document.addEventListener('mousedown', hideTip, true);

const xBtn = () => `<button class="iconbtn x" data-close aria-label="Schließen">${I.x}</button>`;
const mhead = (t, d = '') => `<div class="bh"><h2>${t}</h2>${d ? `<p>${d}</p>` : ''}</div>${xBtn()}`;
function modal(inner, onMount, size = '') {
  const ov = document.createElement('div'); ov.className = 'ovl';
  const d = document.createElement('div'); d.className = 'dlg ' + size; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.tabIndex = -1;
  d.innerHTML = inner; layer.append(ov, d);
  const h = d.querySelector('.bh h2'); if (h) { h.id = 'dt' + uid().slice(0, 8); d.setAttribute('aria-labelledby', h.id); }
  const back = document.activeElement; let done = false;
  const close = () => { if (done) return; done = true; closePops(); ov.classList.add('out'); d.classList.add('out'); setTimeout(() => { ov.remove(); d.remove(); if (back && back.focus && document.body.contains(back)) back.focus(); }, 150); };
  const tryClose = () => (d._guard ? d._guard(close) : close());
  d._close = tryClose;
  ov.addEventListener('mousedown', tryClose);
  d.querySelectorAll('[data-close]').forEach(b => b.onclick = tryClose);
  onMount && onMount(d, close);
  if (!d.contains(document.activeElement)) d.focus();
  return close;
}
function ask(title, text, okLabel = 'OK', danger = false, noLabel = 'Abbrechen') {
  return new Promise(res => modal(`${mhead(esc(title), esc(text))}<div class="bf"><button class="btn ${danger ? 'outline' : ''}" data-n>${esc(noLabel)}</button><button class="btn ${danger ? 'danger' : 'pri'}" data-y>${esc(okLabel)}</button></div>`, (r, close) => {
    let v = false; r._guard = c => { c(); res(v); };
    r.querySelector('[data-n]').onclick = () => r._close();
    r.querySelector('[data-y]').onclick = () => { v = true; r._close(); };
    setTimeout(() => r.querySelector('[data-y]').focus());
  }));
}
/* Popover unter einem Element; schließt bei Klick daneben oder Escape */
function closePops() { $$('.pop').forEach(p => p._close && p._close()); }
function popover(anchor, html, { cls = '', align = 'end', width = 0, onClose } = {}) {
  closePops();
  const p = document.createElement('div'); p.className = 'pop ' + cls; p.innerHTML = html; if (width) p.style.width = width + 'px';
  document.body.append(p); anchor.setAttribute('aria-expanded', 'true');
  const place = () => { const r = anchor.getBoundingClientRect(); const w = p.offsetWidth, h = p.offsetHeight; const left = align === 'start' ? r.left : align === 'stretch' ? r.left : r.right - w; p.style.left = Math.max(8, Math.min(left, innerWidth - w - 8)) + 'px'; const below = r.bottom + 4 + h <= innerHeight - 8 || r.top - h - 4 < 8; p.classList.toggle('up', !below); p.style.top = (below ? r.bottom + 4 : r.top - h - 4) + 'px'; };
  if (align === 'stretch') p.style.width = anchor.getBoundingClientRect().width + 'px';
  place();
  let done = false;
  const off = e => { if (!p.contains(e.target) && !anchor.contains(e.target)) close(); };
  const close = () => { if (done) return; done = true; anchor.setAttribute('aria-expanded', 'false'); document.removeEventListener('mousedown', off, true); removeEventListener('resize', close); p.classList.add('out'); setTimeout(() => p.remove(), 100); onClose && onClose(); };
  p._close = close; p._place = place;
  setTimeout(() => document.addEventListener('mousedown', off, true)); addEventListener('resize', close);
  return { el: p, close };
}
function popMenu(anchor, items, align = 'end') {
  const { el, close } = popover(anchor, `<div class="menu" role="menu">${items.map((it, i) => it.sep ? '<hr role="separator">' : `<button role="menuitem" data-i="${i}" class="${it.danger ? 'dz' : ''}">${it.icon || ''}<span>${esc(it.label)}</span>${it.checked ? `<span class="ck">${I.check}</span>` : ''}</button>`).join('')}</div>`, { align });
  el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { close(); items[+b.dataset.i].act(); });
  const first = el.querySelector('[data-i]'); first && first.focus();
  el.addEventListener('keydown', e => { const bs = $$('[data-i]', el); const i = bs.indexOf(document.activeElement); if (e.key === 'ArrowDown') { e.preventDefault(); bs[(i + 1) % bs.length].focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); bs[(i - 1 + bs.length) % bs.length].focus(); } });
}
/* Mehrfachauswahl mit Suche (wie Constellatios Sets-/Tags-Auswahl) */
function multiPick(anchor, { placeholder, options, selected, onToggle, allowNew }) {
  const { el, close } = popover(anchor, `<div class="cmd"><div class="cin">${I.search}<input type="text" placeholder="${esc(placeholder)}" aria-label="${esc(placeholder)}"></div><div class="cl" role="listbox" aria-multiselectable="true"></div></div>`, { align: 'stretch' });
  const inp = el.querySelector('input'), list = el.querySelector('.cl'); let act = 0;
  const draw = () => {
    const q = inp.value.trim().toLowerCase(); const shown = options.filter(o => !q || (o.label + ' ' + (o.path || '')).toLowerCase().includes(q)).slice(0, 400);
    const neu = allowNew && q && !options.some(o => o.label.toLowerCase() === q) ? `<div class="co" data-new="1" role="option">${I.plus}<span>„${esc(inp.value.trim())}“ hinzufügen</span></div>` : '';
    list.innerHTML = neu + shown.map(o => `<div class="co" role="option" data-v="${esc(o.value)}" aria-checked="${selected.has(o.value)}"><span class="bx">${selected.has(o.value) ? I.check : ''}</span><span>${esc(o.label)}</span>${o.path ? `<span class="path">${esc(o.path)}</span>` : ''}</div>`).join('') || (neu ? '' : '<div class="none">Nichts gefunden.</div>');
    const cos = $$('.co', list); act = Math.min(act, cos.length - 1); cos.forEach((c, i) => c.classList.toggle('act', i === act));
    cos.forEach(c => { c.onmousedown = e => e.preventDefault(); c.onclick = () => pick(c); });
  };
  const pick = c => { if (c.dataset.new) { onToggle(inp.value.trim(), true); inp.value = ''; } else onToggle(c.dataset.v); draw(); };
  inp.oninput = () => { act = 0; draw(); };
  inp.onkeydown = e => { const cos = $$('.co', list); if (e.key === 'ArrowDown') { e.preventDefault(); act = Math.min(cos.length - 1, act + 1); draw(); cos[act]?.scrollIntoView({ block: 'nearest' }); } else if (e.key === 'ArrowUp') { e.preventDefault(); act = Math.max(0, act - 1); draw(); } else if (e.key === 'Enter') { e.preventDefault(); cos[act] && pick(cos[act]); } };
  draw(); inp.focus(); return close;
}
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const pops = $$('.pop:not(.out)'); if (pops.length) { e.preventDefault(); pops.at(-1)._close(); return; }
  const sh = $('.sheet:not(.out)'); if (sh) { e.preventDefault(); sh._close(); return; }
  const dl = $$('.dlg:not(.out)').at(-1); if (dl) { e.preventDefault(); dl._close(); return; }
  if (appEl.classList.contains('cp-open') && typeof toggleCPanel === 'function') { e.preventDefault(); toggleCPanel(false); }
});
const anyOverlay = () => !!(layer.querySelector('.dlg:not(.out),.sheet:not(.out)') || $('.pop:not(.out)'));

/* ================= Zustand & Speichern ================= */
const S = { db: null, uid: null, imgUrls: {}, sets: new Map(), cards: new Map(), settings: { newPerDay: 0, retention: 0.9, favorites: [] }, stats: {}, ready: false, open: new Set(), sel: new Set(), ssel: new Set(), kf: { q: '', sort: 'updated', page: 0, types: new Set(), statuses: new Set(), tags: new Set() }, sf: { id: null, q: '', page: 0, sort: 'updated' }, setsF: { q: '', sort: 'updated', page: 0 }, nodes: new Map(), copen: new Set(), reqs: new Map(), timers: new Map(), goals: new Map(), todos: new Map() };
let review = null;
/* Installierbare App (PWA) */
let installEvt = null;
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; const b = document.getElementById('instbox'); if (b) b.innerHTML = installHTML(); });
addEventListener('appinstalled', () => { installEvt = null; toast('App installiert'); const b = document.getElementById('instbox'); if (b) b.innerHTML = installHTML(); });
if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
function installHTML() {
  if (isStandalone()) return `<p class="small">${I.checkCircle} Die App ist auf diesem Gerät installiert.</p>`;
  if (installEvt) return `<p class="small muted">Installiere §§ Herrmann als eigene App: eigenes Fenster, Symbol im Startmenü bzw. auf dem Startbildschirm.</p><button class="btn pri sm" id="instgo" style="align-self:flex-start">${I.upload}App installieren</button>`;
  if (isIOS()) return `<p class="small muted">So installierst du die App auf dem iPhone oder iPad:</p><ol class="small inststeps"><li>Diese Seite in <b>Safari</b> öffnen.</li><li>Auf <b>Teilen</b> tippen (Quadrat mit Pfeil nach oben; je nach iOS-Version erst auf <b>…</b>).</li><li><b>Zum Home-Bildschirm</b> wählen, „Als Web-App öffnen“ eingeschaltet lassen und auf <b>Hinzufügen</b> tippen.</li><li>Die App über das neue Symbol öffnen und dich dort <b>einmal neu anmelden</b>.</li></ol>`;
  return `<p class="small muted">In <b>Chrome</b> oder <b>Edge</b>: rechts in der Adressleiste auf das Symbol „App installieren“ klicken (Bildschirm mit Pfeil) oder im Menü ⋮ „Installieren“ bzw. „Apps → Diese Website als App installieren“ wählen. Opera GX bietet das nicht zuverlässig an. Auf Android-Handys: Menü ⋮ → „App installieren“. In der installierten App meldest du dich einmal neu an.</p>`;
}
document.addEventListener('click', async e => { if (!e.target.closest('#instgo') || !installEvt) return; const ev = installEvt; installEvt = null; ev.prompt(); try { await ev.userChoice; } catch {} const b = document.getElementById('instbox'); if (b) b.innerHTML = installHTML(); });
/* Karteikarten-Stand merken: pausierte Abfrage und letzte Ansicht */
let parked = null, keepReview = false, cardsPos = { h: 'start', y: 0 };
const CARD_V = ['start', 'sets', 'set', 'karten', 'papierkorb'];
const inCardArea = () => CARD_V.includes(route().v) && !location.hash.startsWith('#fall-');
function parkReview() { if (review) { review.y = scrollY; parked = review; review = null; } else if (inCardArea()) cardsPos = { h: location.hash.slice(1) || 'start', y: scrollY }; }
function unpark() {
  review = parked; parked = null; const r = review; const okId = id => S.cards.has(id) && !S.cards.get(id).deletedAt;
  r.queue = r.queue.filter(okId); r.learning = r.learning.filter(x => okId(x.id));
  if (r.cur) { r.cur = S.cards.get(r.cur.id) || r.cur; if (!okId(r.cur.id)) { r.phase = 'front'; if (r.queue.length || r.learning.length) nextCard(); else { review = null; } } }
}
function resumeCards() {
  if (parked) { unpark(); const y = review ? review.y || 0 : 0; const h = review ? review.h : cardsPos.h; if (location.hash.slice(1) !== h) { keepReview = !!review; location.hash = h; } else render(); setTimeout(() => scrollTo(0, y), 40); return; }
  const { h, y } = cardsPos; if (location.hash.slice(1) !== h) location.hash = h; else render(); setTimeout(() => scrollTo(0, y), 60);
}
const setStatus = t => { const el = $('#status'); if (el) el.textContent = t; S.statusText = t; };
let wq = Promise.resolve();
function write(fn) {
  const run = async () => { for (let i = 0; i < 4; i++) { try { return await fn(); } catch (e) { if (e && (e.code === 'unavailable' || e.code === 'resource_exhausted') && i < 3) { await new Promise(r => setTimeout(r, 600 * (i + 1) + Math.random() * 400)); continue; } toast('Speichern fehlgeschlagen: ' + (e && e.message || e)); throw e; } } };
  wq = wq.then(run, run); return wq;
}
const SB_URL = 'https://xgufigatwredchknozyd.supabase.co', SB_KEY = 'sb_publishable_2vzZ9Ot1HdBbMKuT2LnqMQ_tp2YCXqQ';
const toRow = c => ({ id: c.id, type: c.content?.type || c.type || 'standard', content: c.content, set_ids: c.setIds || [], images: c.images || [], tags: c.tags || [], srs: c.srs || null, created_at: c.createdAt || new Date().toISOString(), updated_at: c.updatedAt || new Date().toISOString(), deleted_at: c.deletedAt || null });
const fromRow = r => ({ id: r.id, type: r.type, content: r.content, setIds: r.set_ids || [], images: r.images || [], tags: r.tags || [], srs: r.srs || undefined, createdAt: r.created_at, updatedAt: r.updated_at, deletedAt: r.deleted_at || undefined });
const setDbRow = s => ({ id: s.id, name: s.name, description: s.description || '', parent_id: s.parentId || null, position: s.position ?? 0, created_at: s.createdAt || new Date().toISOString(), updated_at: new Date().toISOString() });
const ok = async p => { const { error } = await p; if (error) throw error; };
function saveCard(c) { c.updatedAt = new Date().toISOString(); delete c._t; S.cards.set(c.id, c); return write(() => ok(S.db.from('cards').upsert(toRow(c)))); }
function saveSet(s) { s.updatedAt = new Date().toISOString(); S.sets.set(s.id, s); return write(() => ok(S.db.from('sets').upsert(setDbRow(s)))); }
function delSet(id) { S.sets.delete(id); return write(() => ok(S.db.from('sets').delete().eq('id', id))); }
function delCardForever(id) { S.cards.delete(id); return write(() => ok(S.db.from('cards').delete().eq('id', id))); }
function saveSettings() { return write(() => ok(S.db.from('settings').upsert({ user_id: S.uid, data: plain(S.settings) }))); }
function saveStats(k) { return write(() => ok(S.db.from('stats').upsert({ user_id: S.uid, day: k, data: plain(S.stats[k]) }))); }

/* ================= FSRS-5 ================= */
const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
const DECAY = -0.5, FACTOR = 19 / 81, MIN = 60000, DAY = 86400000;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const retr = (t, s) => Math.pow(1 + FACTOR * t / s, DECAY);
const ivlRaw = s => clamp(Math.round(s / FACTOR * (Math.pow(S.settings.retention || 0.9, 1 / DECAY) - 1)), 1, 36500);
/* Zufallsstreuung wie in ts-fsrs, damit nicht alle Karten am selben Tag fällig werden */
function fuzz(ivl) { if (ivl < 2.5) return ivl; let delta = 1; for (const [a, b, f] of [[2.5, 7, 0.15], [7, 20, 0.1], [20, Infinity, 0.05]]) delta += f * Math.max(Math.min(ivl, b) - a, 0); const lo = Math.max(2, Math.round(ivl - delta)), hi = Math.min(36500, Math.round(ivl + delta)); return Math.floor(Math.random() * (hi - lo + 1) + lo); }
const ivlDays = s => fuzz(ivlRaw(s));
const initS = g => Math.max(W[g - 1], 0.1);
const initD = g => clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
const nextD = (d, g) => { const d2 = d + (-W[6] * (g - 3)) * (10 - d) / 9; return clamp(W[7] * initD(4) + (1 - W[7]) * d2, 1, 10); };
const recallS = (d, s, r, g) => s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - r) * W[10]) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
const forgetS = (d, s, r) => Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]));
const shortS = (s, g) => s * Math.exp(W[17] * (g - 3 + W[18]));
const isNew = c => !c.srs || !c.srs.state;
function preview(c, now = Date.now()) {
  const o = c.srs || {}; const out = {}; const base = { reps: (o.reps || 0) + 1, lapses: o.lapses || 0, last_review: new Date(now).toISOString() };
  const mk = (g, state, d, s, dueMs, extra = {}) => { out[g] = { ...base, ...extra, state, difficulty: +d.toFixed(4), stability: +s.toFixed(4), due: new Date(dueMs).toISOString(), scheduled_days: Math.max(0, Math.round((dueMs - now) / DAY)) }; };
  if (isNew(c)) { mk(1, 1, initD(1), initS(1), now + MIN); mk(2, 1, initD(2), initS(2), now + 5 * MIN); mk(3, 1, initD(3), initS(3), now + 10 * MIN); mk(4, 2, initD(4), initS(4), now + ivlDays(initS(4)) * DAY); return out; }
  const t = o.last_review ? Math.max(0, (now - Date.parse(o.last_review)) / DAY) : 0;
  const d = o.difficulty || 5, s = Math.max(o.stability || 0.1, 0.01), r = retr(t, s);
  if (o.state === 1 || o.state === 3) {
    const s3 = shortS(s, 3), s4 = shortS(s, 4); const gi = ivlDays(s3), ei = Math.max(ivlDays(s4), gi + 1);
    mk(1, o.state, nextD(d, 1), shortS(s, 1), now + 5 * MIN); mk(2, o.state, nextD(d, 2), shortS(s, 2), now + 10 * MIN); mk(3, 2, nextD(d, 3), s3, now + gi * DAY); mk(4, 2, nextD(d, 4), s4, now + ei * DAY); return out;
  }
  const sh = recallS(d, s, r, 2), sg = recallS(d, s, r, 3), se = recallS(d, s, r, 4);
  let hi = ivlDays(sh), gi = ivlDays(sg), ei = ivlDays(se); hi = Math.min(hi, gi); gi = Math.max(gi, hi + 1); ei = Math.max(ei, gi + 1);
  mk(1, 3, nextD(d, 1), forgetS(d, s, r), now + 5 * MIN, { lapses: (o.lapses || 0) + 1 }); mk(2, 2, nextD(d, 2), sh, now + hi * DAY); mk(3, 2, nextD(d, 3), sg, now + gi * DAY); mk(4, 2, nextD(d, 4), se, now + ei * DAY);
  return out;
}
const isDue = c => !isNew(c) && Date.parse(c.srs.due) <= endOfToday();

/* ================= Sets ================= */
function kids(pid) { return [...S.sets.values()].filter(s => (s.parentId || null) === (pid || null)).sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.name.localeCompare(b.name, 'de')); }
function desc(id) { const out = [id]; for (const k of kids(id)) out.push(...desc(k.id)); return out; }
function ancestors(id) { const p = []; let s = S.sets.get(S.sets.get(id)?.parentId); let g = 0; while (s && g++ < 40) { p.unshift(s); s = S.sets.get(s.parentId); } return p; }
const pathOf = id => [...ancestors(id), S.sets.get(id)].filter(Boolean).map(s => s.name).join(' › ');
function flatTree(pid = null, depth = 0, out = []) { for (const s of kids(pid)) { out.push({ s, depth }); flatTree(s.id, depth + 1, out); } return out; }
const live = () => [...S.cards.values()].filter(c => !c.deletedAt);
function cardsIn(setId, withSubs = true) { const ids = new Set(withSubs ? desc(setId) : [setId]); return live().filter(c => (c.setIds || []).some(x => ids.has(x))); }
function countsOf(list) { let due = 0, nw = 0, reps = 0; for (const c of list) { if (isNew(c)) nw++; else if (isDue(c)) due++; reps += c.srs?.reps || 0; } return { due, nw, all: list.length, reps }; }
const isFav = id => (S.settings.favorites || []).includes(id);
async function toggleFav(id) { const f = new Set(S.settings.favorites || []); f.has(id) ? f.delete(id) : f.add(id); S.settings.favorites = [...f]; drawSide(); rerender(); await saveSettings(); }
async function ensureOhneSet() { if (!S.sets.has('ohne-set')) await saveSet({ id: 'ohne-set', name: 'Ohne Set', description: '', parentId: null, position: 1e9, createdAt: new Date().toISOString() }); return 'ohne-set'; }

/* ================= Karten: Titel, Suche, Schema ================= */
function titleOf(c) { const x = c.content || {}; if (x.type === 'schema') return strip(x.title) || 'Schema'; if (x.type === 'problem') return strip(x.problem) || 'Problem'; return strip(x.question) || 'Karte'; }
function textOf(c) {
  if (c._t) return c._t; const x = c.content || {}; let t = titleOf(c) + ' ' + (c.tags || []).join(' ') + ' ';
  const walk = st => (st || []).forEach(s => { t += strip(s.title) + ' ' + (s.notes || []).map(strip).join(' ') + ' '; walk(s.subSteps); });
  if (x.type === 'standard') t += strip(x.answer); else if (x.type === 'schema') walk(x.steps); else if (x.type === 'problem') t += (x.opinions || []).map(o => strip(o.title) + ' ' + strip(o.content)).join(' ') + ' ' + strip(x.case) + ' ' + strip(x.solution);
  return (c._t = t.toLowerCase());
}
const roman = n => { const m = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let r = ''; for (const [v, s] of m) while (n >= v) { r += s; n -= v; } return r; };
const letter = n => { let s = ''; n++; while (n > 0) { n--; s = String.fromCharCode(97 + n % 26) + s; n = Math.floor(n / 26); } return s; };
function numLabel(level, i) { switch (level) { case 1: return letter(i).toUpperCase(); case 2: return roman(i + 1); case 3: return (i + 1) + '.'; case 4: return letter(i); case 5: return letter(i).repeat(2); case 6: return letter(i).repeat(3); case 7: return '(' + (i + 1) + ')'; default: return '(' + letter(i) + ')'; } }
function flatSteps(steps, out = []) { (steps || []).forEach(s => { out.push(s); flatSteps(s.subSteps, out); }); return out; }

/* ================= Laden & Import ================= */
async function loadAll() {
  setStatus('Lade Sets …');
  const ss = await S.db.from('sets').select('*'); if (ss.error) throw ss.error;
  S.sets.clear(); ss.data.forEach(r => S.sets.set(r.id, { id: r.id, name: r.name, description: r.description, parentId: r.parent_id, position: r.position, createdAt: r.created_at, updatedAt: r.updated_at }));
  setStatus('Lade Karten …'); S.cards.clear();
  for (let from = 0; from < 200000; from += 1000) {
    const { data, error } = await S.db.from('cards').select('*').order('id').range(from, from + 999); if (error) throw error;
    data.forEach(r => S.cards.set(r.id, fromRow(r))); setStatus(`${S.cards.size} Karten geladen …`);
    if (data.length < 1000) break;
  }
  const st = await S.db.from('settings').select('data').maybeSingle(); if (st.data) Object.assign(S.settings, st.data.data);
  const cn = await S.db.from('case_nodes').select('*'); S.nodes.clear(); if (!cn.error) (cn.data || []).forEach(r => S.nodes.set(r.id, nodeFrom(r)));
  const cr = await S.db.from('claude_requests').select('*'); S.reqs.clear(); if (!cr.error) (cr.data || []).forEach(r => S.reqs.set(r.id, reqFrom(r)));
  const [gl, td] = await Promise.all([S.db.from('goals').select('*'), S.db.from('todos').select('*')]); S.goals.clear(); S.todos.clear(); if (!gl.error) (gl.data || []).forEach(r => S.goals.set(r.id, goalFrom(r))); if (!td.error) (td.data || []).forEach(r => S.todos.set(r.id, todoFrom(r)));
  const tm = await S.db.from('timers').select('*'); S.timers.clear(); if (!tm.error) (tm.data || []).forEach(r => S.timers.set(r.id, tmFrom(r)));
  const stats = await S.db.from('stats').select('day,data'); (stats.data || []).forEach(r => { S.stats[r.day] = { ...r.data }; });
  await loadImages();
  S.ready = true; setStatus('');
}
async function loadImages() {
  const names = [...new Set(live().flatMap(c => c.images || []).filter(imgOk))]; if (!names.length) return;
  const { data } = await S.db.storage.from('bilder').createSignedUrls(names.map(n => S.uid + '/' + n), 60 * 60 * 24);
  (data || []).forEach((d, i) => { if (d.signedUrl) S.imgUrls[names[i]] = d.signedUrl; });
}
async function runImport(box, files) {
  const out = t => { box.innerHTML = t; };
  const json = [...files].find(f => /\.json$/i.test(f.name)); const imgs = [...files].filter(f => imgOk(f.name));
  if (!json && !imgs.length) return out('<p>Bitte die Datei <span style="font-weight:700">karten.json</span> auswählen (und optional die Bilder aus dem Ordner „bilder“).</p>');
  let done = 0, total = 0;
  const tick = (what) => out(`<p><span style="font-weight:700">${done} / ${total}</span> ${what} …</p><div class="prog" style="width:100%"><i style="width:${total ? done / total * 100 : 100}%"></i></div>`);
  let nSets = 0, nCards = 0;
  if (json) {
    let data; try { data = JSON.parse(await json.text()); } catch (e) { return out('<p>Die Datei konnte nicht gelesen werden.</p>'); }
    const sets = (data.sets || []).filter(x => !S.sets.has(x.id)), cards = (data.cards || []).filter(x => !S.cards.has(x.id));
    total = sets.length + cards.length; done = 0; tick('gespeichert');
    for (let i = 0; i < sets.length; i += 200) { const part = sets.slice(i, i + 200).map(x => ({ id: x.id, name: x.name, description: x.description || '', parentId: x.parentId || null, position: x.position ?? 0, createdAt: x.createdAt })); await ok(S.db.from('sets').upsert(part.map(setDbRow))); part.forEach(x => S.sets.set(x.id, x)); done += part.length; tick('gespeichert'); }
    for (let i = 0; i < cards.length; i += 200) { const part = cards.slice(i, i + 200).map(x => ({ id: x.id, type: x.content.type, content: x.content, setIds: x.setIds || [], images: x.images || [], tags: x.tags || [], createdAt: x.createdAt, updatedAt: x.updatedAt || x.createdAt })); await ok(S.db.from('cards').upsert(part.map(toRow))); part.forEach(x => S.cards.set(x.id, x)); done += part.length; tick('gespeichert'); }
    nSets = sets.length; nCards = cards.length;
  }
  const fails = [];
  if (imgs.length) { total = imgs.length; done = 0; tick('Bilder hochgeladen');
    for (const f of imgs) {
      let err = null;
      try { const r = await Promise.race([S.db.storage.from('bilder').upload(S.uid + '/' + f.name, f, { upsert: true, contentType: f.type || 'image/png' }), new Promise(res => setTimeout(() => res({ error: { message: 'Zeitüberschreitung (keine Antwort nach 45 s)' } }), 45000))]); err = r && r.error; }
      catch (e) { err = e; }
      if (err) fails.push(`${f.name}: ${err.message || err}`);
      done++; tick('Bilder hochgeladen');
    }
    await loadImages(); }
  out(`<p><span style="font-weight:700">${fails.length ? 'Fertig, aber mit Fehlern.' : 'Fertig.'}</span> ${nSets} Sets, ${nCards} Karten und ${imgs.length - fails.length} von ${imgs.length} Bildern importiert.</p>${fails.length ? `<p class="small" style="color:var(--destructive)">Nicht hochgeladen:<br>${fails.slice(0, 8).map(esc).join('<br>')}${fails.length > 8 ? `<br>… und ${fails.length - 8} weitere` : ''}</p>` : ''}`); drawSide();
  if (fails.length) console.warn('Bild-Upload fehlgeschlagen', fails);
}

function fmtLong(ms) { const m = ms / MIN; if (m < 60) return Math.max(1, Math.round(m)) + ' Min.'; const h = m / 60; if (h < 24) return Math.round(h) + ' Std.'; const d = h / 24; if (d < 1.5) return 'morgen'; if (d < 31) return Math.round(d) + ' Tagen'; if (d < 365) return String(+(d / 30.4).toFixed(1)).replace('.', ',') + ' Mon.'; return String(+(d / 365).toFixed(1)).replace('.', ',') + ' J.'; }
function schemaHTML(steps, shown = Infinity, level = 1, ctr = { n: 0 }, animAt = -1) {
  let h = '';
  (steps || []).forEach((s, i) => {
    if (ctr.n >= shown) return; const idx = ctr.n++;
    const notes = (s.notes || []).filter(n => strip(n)).map(n => `<div class="note rich">${clean(n)}</div>`).join('');
    const sub = s.subSteps && s.subSteps.length ? schemaHTML(s.subSteps, shown, level + 1, ctr, animAt) : '';
    h += `<div class="st ${level <= 6 ? 'l' + level : 'lx'} ${idx === animAt ? 'anim-in' : ''}"><div class="no">${numLabel(level, i)}</div><div class="bd"><div class="box"><div class="rich">${clean(s.title) || '<span class="muted">(ohne Titel)</span>'}</div></div>${notes}${sub ? `<div class="kids">${sub}</div>` : ''}</div></div>`;
  });
  return h;
}
const imgsHTML = c => (c.images || []).filter(n => imgOk(n) && S.imgUrls[n]).map(n => `<p><img src="${esc(S.imgUrls[n])}" alt="Bild zur Karte" loading="lazy"></p>`).join('');
function backHTML(c) {
  const x = c.content || {}; let h = '';
  if (x.type === 'schema') h = `<div class="sch">${schemaHTML(x.steps)}</div>`;
  else if (x.type === 'problem') h = (x.opinions || []).map(o => `<div class="op ${o.highlight ? 'hl' : ''}"><b>${esc(strip(o.title))}</b><div class="rich">${clean(o.content)}</div></div>`).join('') + (strip(x.case) ? `<div class="sect">Fallbezug</div><div class="rich">${clean(x.case)}</div>` : '') + (strip(x.solution) ? `<div class="sect">Stellungnahme</div><div class="rich">${clean(x.solution)}</div>` : '');
  else h = `<div class="rich">${clean(x.answer)}</div>`;
  return h + `<div class="rich">${imgsHTML(c)}</div>`;
}
function frontHTML(c) { const x = c.content || {}; if (x.type === 'schema') return `<div class="q">${esc(strip(x.title) || 'Schema')}</div>`; if (x.type === 'problem') return `<div class="ptype">Problem</div><div class="q">${esc(strip(x.problem))}</div>`; return `<div class="q rich">${clean(x.question)}</div>`; }
function statusTag(c) { if (c.deletedAt) return '<span class="tag">Gelöscht</span>'; if (isNew(c)) return '<span class="tag">Neu</span>'; if (isDue(c)) return `<span class="tag due">${I.clock}Fällig</span>`; return `<span class="tag">in ${fmtLong(Date.parse(c.srs.due) - Date.now())}</span>`; }
const moodChip = c => { const g = c.srs?.last_rating; return g ? `<span class="mood m${g}" role="img" aria-label="${MOOD[g]}" data-tip="${MOOD[g]}">${I['mood' + g]}</span>` : ''; };

/* ================= Seitenleiste ================= */
function route() { const h = location.hash.slice(1); if (h.startsWith('set-')) return { v: 'set', id: h.slice(4) }; if (h.startsWith('fall-')) { CA = 'faelle'; return { v: 'fall', id: h.slice(5) }; } if (h.startsWith('stoff-')) { CA = 'lernstoff'; return { v: 'fall', id: h.slice(6) }; } if (h === 'lernstoff') { CA = 'lernstoff'; return { v: 'faelle' }; } if (h.startsWith('ziel-')) return { v: 'ziel', id: h.slice(5) }; if (['plan', 'plan-plan', 'plan-todos', 'plan-ziele'].includes(h)) return { v: 'plan' }; if (h === 'faelle') CA = 'faelle'; return { v: ['home', 'start', 'karten', 'sets', 'wiederholen', 'papierkorb', 'einstellungen', 'faelle', 'claude', 'timer'].includes(h) ? h : 'home' }; }
function setCollapsed(v) { appEl.classList.toggle('collapsed', v); try { localStorage.setItem('pheSide', v ? '0' : '1'); } catch (e) {} hideTip(); }
try { if (localStorage.getItem('pheSide') === '0' && innerWidth > 900) appEl.classList.add('collapsed'); } catch (e) {}
function treeNode(s, active) {
  const k = kids(s.id).length; const op = S.open.has(s.id);
  return `<li data-li="${esc(s.id)}"><button class="nv ${s.id === active ? 'on' : ''}" data-open="${esc(s.id)}" title="${esc(pathOf(s.id))}">${k ? (op ? I.folderOpen : I.folder) : I.stack}<span>${esc(s.name)}</span></button>${k ? `<button class="tg" data-tog="${esc(s.id)}" aria-expanded="${op}" aria-label="${esc(s.name)}: Untersets">${I.chevDown}</button>` : ''}${k && op ? `<ul>${kids(s.id).map(x => treeNode(x, active)).join('')}</ul>` : ''}</li>`;
}
function bindTree(root) {
  root.querySelectorAll('[data-tog]').forEach(b => b.onclick = e => {
    e.stopPropagation(); const id = b.dataset.tog; const li = b.closest('li'); const open = !S.open.has(id);
    open ? S.open.add(id) : S.open.delete(id); b.setAttribute('aria-expanded', open);
    const nv = li.querySelector(':scope > .nv'); nv.querySelector('svg').outerHTML = open ? I.folderOpen : I.folder;
    if (open) { const r = route(); li.insertAdjacentHTML('beforeend', `<ul>${kids(id).map(x => treeNode(x, r.v === 'set' ? r.id : null)).join('')}</ul>`); bindTree(li.querySelector(':scope > ul')); }
    else li.querySelector(':scope > ul')?.remove();
  });
  root.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { appEl.classList.remove('open'); go('set-' + b.dataset.open); });
}
function drawSide() {
  const r = route(); const inCases = !review && ['faelle', 'fall'].includes(r.v); const ready = S.ready; const all = ready ? live() : []; const c = countsOf(all); const todo = c.due + newAllowed(c.nw); const trash = ready ? [...S.cards.values()].filter(x => x.deletedAt).length : 0;
  const active = r.v === 'set' ? r.id : null; if (active && ready && S.lastActive !== active) { ancestors(active).forEach(a => S.open.add(a.id)); S.lastActive = active; }
  const favs = (S.settings.favorites || []).filter(id => S.sets.has(id));
  const rv = review && review.all ? 'wiederholen' : r.v; const nav = (v, ic, lbl, cnt) => `<button class="nv ${rv === v || (v === 'sets' && rv === 'set') ? 'on' : ''}" data-go="${v}" ${rv === v ? 'aria-current="page"' : ''}>${ic}<span>${lbl}</span>${cnt ? `<span class="cnt">${cnt}</span>` : ''}</button>`;
  const ri = (v, on, ic, lbl, extra = '') => `<button class="ri ${on ? 'on' : ''}" data-go="${v}" ${extra}>${ic}<span>${lbl}</span></button>`;
  const sk = w => `<div style="display:flex;align-items:center;gap:10px;height:36px;padding:0 10px"><span class="sk" style="width:16px;height:16px;border-radius:4px"></span><span class="sk" style="height:12px;width:${w}%"></span></div>`;
  $('#rail').innerHTML = `<button class="logo" data-go="home" aria-label="Zur Übersicht" data-tip="Übersicht">§§</button>
    ${ri('home', r.v === 'home', I.home, 'Home')}${ri('karten', false, I.search, 'Suche', 'data-search="1"')}${ri('start', !inCases && ['start', 'sets', 'set', 'papierkorb', 'karten', 'wiederholen'].includes(r.v), I.cardsNav, 'Kartei­karten', 'data-cards="1"' + (parked ? ' data-park="1"' : ''))}${ri('faelle', inCases && CA === 'faelle', I.gavel, 'Fälle')}${ri('lernstoff', inCases && CA === 'lernstoff', I.book, 'Lern­stoff')}${ri('claude', r.v === 'claude', I.sparkles, 'Claude')}${ri('plan', ['plan', 'ziel'].includes(r.v), I.calendar, 'Lern­planer')}${ri('timer', r.v === 'timer', I.hourglass, 'Timer')}
    <span class="grow"></span>${ri('einstellungen', r.v === 'einstellungen', I.gear, '', 'aria-label="Einstellungen" data-tip="Einstellungen" style="min-height:36px"')}<div class="me" title="Michel Herrmann">MH</div>`;
  if (inCases && ready) return drawCaseSide(r);
  if (['plan', 'ziel'].includes(r.v) && !review && ready) return drawPlanSide(r);
  side.innerHTML = `<div class="hd"><b>§§ Herrmann</b><button class="iconbtn" id="col" aria-label="Menü ausblenden" data-tip="Menü ausblenden">${I.sideCollapse}</button></div>
  <div class="scroll">
    <div class="grp">${nav('home', I.home, 'Übersicht').replace('class="nv', 'class="nv mob')}${nav('faelle', I.gavel, 'Fälle').replace('class="nv', 'class="nv mob')}${nav('lernstoff', I.book, 'Lernstoff').replace('class="nv', 'class="nv mob')}${nav('claude', I.sparkles, 'Claude').replace('class="nv', 'class="nv mob')}${nav('plan', I.calendar, 'Lernplaner').replace('class="nv', 'class="nv mob')}${nav('timer', I.hourglass, 'Timer').replace('class="nv', 'class="nv mob')}${nav('start', I.home, 'Start').replace('data-go="start"', 'data-go="start" data-cards="1"')}${nav('karten', I.cards, 'Meine Karten')}${nav('sets', I.sets, 'Meine Sets')}${nav('wiederholen', I.repeat, 'Wiederholen', todo > 99 ? '99+' : todo || '')}${nav('papierkorb', I.trash, 'Papierkorb', trash || '')}</div>
    <div class="grp"><div class="lb"><span>Favoriten</span></div>${!ready ? sk(70) + sk(55) : favs.length ? `<ul class="tree">${favs.map(id => `<li><button class="nv ${id === active ? 'on' : ''}" data-open="${esc(id)}" title="${esc(pathOf(id))}">${I.star.replace('<svg', '<svg style="color:#dbb31c;fill:#dbb31c"')}<span>${esc(S.sets.get(id).name)}</span></button></li>`).join('')}</ul>` : '<p class="hint">Markiere ein Set mit dem Stern.</p>'}</div>
    <div class="grp"><div class="lb"><span>Sets</span><button id="sx" aria-label="Alle aufklappen" data-tip="${S.open.size ? 'Alle zuklappen' : 'Alle aufklappen'}">${I.expandAll}</button><button id="sn" aria-label="Set erstellen" data-tip="Set erstellen">${I.plus}</button></div>${!ready ? sk(70) + sk(50) + sk(60) : `<ul class="tree">${kids(null).map(s => treeNode(s, active)).join('')}</ul>` + (S.sets.size ? '' : '<p class="hint">Noch keine Sets.</p>')}</div>
  </div>
  <div class="ft">${nav('einstellungen', I.gear, 'Einstellungen')}<div class="status" id="status">${esc(S.statusText || '')}</div></div>`;
  $('#col').onclick = () => { if (innerWidth <= 900) appEl.classList.remove('open'); else setCollapsed(true); };
  $('#sn').onclick = () => setDialog(null, null);
  $('#sx').onclick = () => { if (S.open.size) S.open.clear(); else S.sets.forEach((_, id) => { if (kids(id).length) S.open.add(id); }); drawSide(); };
  bindTree(side);
}
function newAllowed(nw) { const today = S.stats[dayKey()] || {}; return S.settings.newPerDay > 0 ? Math.min(nw, Math.max(0, S.settings.newPerDay - (today.newCards || 0))) : nw; }

/* ================= Navigation ================= */
function go(h) { if (review && !h.startsWith('#')) parkReview(); if (location.hash !== '#' + h) location.hash = h; else render(); }
window.addEventListener('hashchange', () => { flushPage(); pageSave = null; if (keepReview) { keepReview = false; render(); return; } if (review) parkReview(); else if (parked && location.hash.slice(1) === parked.h) { const y = parked.y || 0; unpark(); render(); setTimeout(() => scrollTo(0, y), 40); return; } render(); window.scrollTo(0, 0); });
window.addEventListener('beforeunload', e => { if (pageSave && $('#sst')?.textContent !== 'Gespeichert') { flushPage(); e.preventDefault(); } });
document.addEventListener('click', e => {
  if (appEl.classList.contains('open') && !e.target.closest('#sidewrap,#mb')) { appEl.classList.remove('open'); return; }
  const x = e.target.closest('[data-expand]'); if (x) { setCollapsed(false); return; }
  const b = e.target.closest('[data-go]'); if (b) { e.preventDefault(); appEl.classList.remove('open'); if (b.dataset.cards && review) return; if (b.dataset.cards && (parked || !inCardArea())) return resumeCards(); parkReview(); go(b.dataset.go); if (b.dataset.search) setTimeout(() => { const q = $('#q'); if (q) q.focus(); }, 60); }
});
const crumbSep = `<span aria-hidden="true">${I.chevRight}</span>`;
const topbar = (eyebrow, title, sub, btns = '', crumbs = '') => `<div class="top ${sub ? 'line' : ''}"><button class="iconbtn expand" data-expand aria-label="Menü einblenden" data-tip="Menü einblenden">${I.sideExpand}</button><button class="iconbtn menubtn" id="mb" aria-label="Menü">${I.sideExpand}</button><div class="tl">${crumbs ? `<nav class="crumbs" aria-label="Pfad">${crumbs}</nav>` : eyebrow ? `<div class="eyebrow">${eyebrow}</div>` : ''}<h1>${title}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}</div>${btns ? `<div class="acts">${btns}</div>` : ''}</div>`;
function bindTop() { const mb = $('#mb'); if (mb) mb.onclick = () => appEl.classList.add('open'); }
function rerender() { if (review) { review.cur = S.cards.get(review.cur.id) || review.cur; if (review.cur.deletedAt) return nextCard(); drawSide(); drawReview(); } else render(); }
function skeleton() {
  const b = (w, h, r = 8) => `<div class="sk" style="width:${w};height:${h}px;border-radius:${r}px"></div>`;
  main.innerHTML = `<div class="top line"><div class="tl" style="gap:8px">${b('90px', 12)}${b('260px', 32)}${b('200px', 14)}</div></div>
  <div class="stats">${[1, 2, 3].map(() => `<div class="stat" style="display:flex;flex-direction:column;gap:12px">${b('60%', 14)}${b('40%', 28)}</div>`).join('')}</div>
  <div class="blk">${b('160px', 20)}<div class="tbl">${[1, 2, 3, 4, 5].map(() => `<div class="tw" style="grid-template-columns:1fr 80px 120px;display:grid">${b('70%', 14)}${b('40px', 14)}${b('80px', 14)}</div>`).join('')}</div></div>`;
}
function render() {
  if (!S.db) { main.innerHTML = topbar('', '§§ Herrmann', 'Die Datenbank ist nicht erreichbar. Bitte Internetverbindung prüfen und die Seite neu laden.'); bindTop(); return; }
  if (!S.ready) return;
  closePops(); drawSide(); if (review) return drawReview();
  if (inCardArea() && cardsPos.h !== (location.hash.slice(1) || 'start')) cardsPos = { h: location.hash.slice(1) || 'start', y: 0 };
  const r = route(); appEl.classList.toggle('noside', r.v === 'home' || r.v === 'claude' || r.v === 'timer'); S.sel.clear(); S.ssel.clear();
  if (r.v === 'set') { if (S.sets.has(r.id)) vSet(r.id); else go('sets'); }
  else if (r.v === 'fall') { if (S.nodes.has(r.id) && (S.nodes.get(r.id).area || 'faelle') === CA) vNode(r.id); else go(RN()); }
  else if (r.v === 'ziel') vGoal(r.id);
  else if (r.v === 'wiederholen') startReview({ scope: null, mode: 'sr', label: 'Alle Karten' });
  else ({ home: vHome, start: vStart, karten: vKarten, sets: vSets, papierkorb: vTrash, einstellungen: vSettings, faelle: vCases, claude: vClaude, timer: vTimer, plan: vPlan })[r.v]();
  paintTimer(true);
  bindTop();
}

/* ================= Tabellen ================= */
const hasTree = s => s.parentId || kids(s.id).length;
const setHead = (ck = false) => `<div class="th g-set ${ck ? 'ck' : ''}" role="row">${ck ? '<input type="checkbox" id="sselall" aria-label="Alle auswählen">' : ''}<span>Set</span><span class="hide">Karten</span><span class="hide">Zu lernen</span><span class="sr-only" style="font-size:0">Aktionen</span></div>`;
function setRow(s, c, { ck = false, learnOwn = false } = {}) {
  return `<div class="tw g-set ${ck ? 'ck' : ''} ${ck && S.ssel.has(s.id) ? 'sel' : ''}">${ck ? `<input type="checkbox" data-ssel="${esc(s.id)}" ${S.ssel.has(s.id) ? 'checked' : ''} aria-label="${esc(s.name)} auswählen">` : ''}
    <div style="display:flex;align-items:center;gap:8px;min-width:0"><button class="nm" data-open="${esc(s.id)}" title="${esc(pathOf(s.id))}"><span class="ic" role="img" aria-label="Set">${I.stack}</span><span>${esc(s.name)}</span></button>${hasTree(s) ? `<button class="tree-btn" data-tree="${esc(s.id)}" aria-label="Position im Set-Baum" data-tip="Position im Set-Baum">${I.folderTree}</button>` : ''}</div>
    <div class="num hide">${c.all}</div><div class="tags hide">${c.due ? `<span class="tag due">${I.clock}${c.due} fällig</span>` : ''}${c.nw ? `<span class="tag">${c.nw} neu</span>` : ''}${!c.due && !c.nw ? '<span class="muted">–</span>' : ''}</div>
    <div class="acts"><button class="btn sm" ${learnOwn ? 'data-learnown' : 'data-learn'}="${esc(s.id)}" ${c.all ? '' : 'disabled'}>${I.play}<span class="lbl">Set abfragen</span></button><button class="iconbtn star ${isFav(s.id) ? 'on' : ''}" data-fav="${esc(s.id)}" aria-label="${isFav(s.id) ? 'Aus Favoriten entfernen' : 'Zu Favoriten'}" data-tip="${isFav(s.id) ? 'Aus Favoriten entfernen' : 'Zu Favoriten'}">${I.star}</button><button class="iconbtn" data-smenu="${esc(s.id)}" aria-label="Weitere Aktionen">${I.dots}</button></div></div>`;
}
function treePop(id, anchor) {
  const chain = [...ancestors(id), S.sets.get(id)]; const ch = kids(id);
  const row = (s, d, cur) => `<button class="tp ${cur ? 'cur' : ''}" data-tp="${esc(s.id)}" style="padding-left:${6 + d * 16}px">${cur ? I.folderOpen : I.folder}<span>${esc(s.name)}</span></button>`;
  const { el, close } = popover(anchor, `<div class="treepop">${chain.map((s, d) => row(s, d, s.id === id)).join('')}${ch.map(s => row(s, chain.length, false)).join('')}</div>`, { align: 'start' });
  el.querySelectorAll('[data-tp]').forEach(b => b.onclick = () => { close(); go('set-' + b.dataset.tp); });
}
function bindSetRows(root = main) {
  root.querySelectorAll('[data-open]').forEach(b => b.onclick = () => go('set-' + b.dataset.open));
  root.querySelectorAll('[data-learn]').forEach(b => b.onclick = () => learnDialog(b.dataset.learn));
  root.querySelectorAll('[data-fav]').forEach(b => b.onclick = () => toggleFav(b.dataset.fav));
  root.querySelectorAll('[data-smenu]').forEach(b => b.onclick = () => setMenu(b.dataset.smenu, b));
  root.querySelectorAll('[data-tree]').forEach(b => b.onclick = () => treePop(b.dataset.tree, b));
}
function cardTable(list, opts) {
  const per = 50; const st = opts.state; const pages = Math.max(1, Math.ceil(list.length / per)); st.page = Math.min(st.page || 0, pages - 1);
  const slice = list.slice(st.page * per, st.page * per + per);
  const nSel = slice.filter(c => S.sel.has(c.id)).length;
  return `${S.sel.size ? `<div class="selbar" role="toolbar" aria-label="Auswahl"><b style="font-weight:500">${S.sel.size} ausgewählt</b><span style="flex:1"></span><button class="btn" data-bulk="learn">${I.play}Abfragen</button><button class="btn" data-bulk="add">Zu Set hinzufügen</button><button class="btn" data-bulk="move">Verschieben</button>${opts.setId ? '<button class="btn" data-bulk="remove">Aus diesem Set entfernen</button>' : ''}<button class="btn" data-bulk="trash">${I.trash}Löschen</button><button class="iconbtn" data-bulk="none" aria-label="Auswahl aufheben" data-tip="Auswahl aufheben" style="color:inherit">${I.x}</button></div>` : ''}
  <div class="tbl"><div class="th g-card"><input type="checkbox" id="selall" ${nSel && nSel === slice.length ? 'checked' : ''} aria-label="Alle auf dieser Seite auswählen"><span>Karte</span><span class="hide">Sets</span><span>Fällig</span><span></span></div>
  ${slice.map(c => { const t = c.content?.type || 'standard'; const sets = (c.setIds || []).filter(x => S.sets.has(x)); const mood = moodChip(c); return `<div class="tw g-card ${S.sel.has(c.id) ? 'sel' : ''}"><input type="checkbox" data-sel="${esc(c.id)}" ${S.sel.has(c.id) ? 'checked' : ''} aria-label="${esc(titleOf(c))} auswählen"><div class="ctitle" data-view="${esc(c.id)}"><span class="ic" role="img" aria-label="${TYPE_TIP[t]}">${TYPE_IC[t]}</span><div class="tx"><span class="t">${esc(titleOf(c))}</span>${mood ? `<div class="meta">${mood}</div>` : ''}</div></div>
    <div class="hide setcol">${sets.slice(0, 2).map(x => `<button class="setlink" data-open="${esc(x)}" title="${esc(pathOf(x))}">${esc(S.sets.get(x).name)}</button>`).join('')}${sets.length > 2 ? `<span class="small muted">+${sets.length - 2} weitere</span>` : ''}</div>
    <div>${statusTag(c)}</div><button class="iconbtn" data-cmenu="${esc(c.id)}" aria-label="Weitere Aktionen">${I.dots}</button></div>`; }).join('') || `<div class="empty"><span class="ic lg">${I.cards}</span><h3>${opts.emptyTitle || 'Keine Karten gefunden'}</h3><p>${opts.empty || 'Passe die Suche oder die Filter an.'}</p>${opts.emptyBtn || ''}</div>`}
  ${pages > 1 ? `<div class="pager"><button class="btn sm" data-pg="-1" ${st.page ? '' : 'disabled'}>Zurück</button><span class="small muted">Seite ${st.page + 1} von ${pages}</span><button class="btn sm" data-pg="1" ${st.page < pages - 1 ? '' : 'disabled'}>Weiter</button></div>` : ''}</div>`;
}
function bindCardTable(list, opts, redraw) {
  const per = 50; const st = opts.state; const slice = list.slice(st.page * per, st.page * per + per);
  main.querySelectorAll('[data-view]').forEach(el => el.onclick = () => viewCard(el.dataset.view));
  main.querySelectorAll('[data-sel]').forEach(cb => cb.onchange = () => { cb.checked ? S.sel.add(cb.dataset.sel) : S.sel.delete(cb.dataset.sel); redraw(); });
  const sa = $('#selall'); if (sa) { const n = slice.filter(c => S.sel.has(c.id)).length; sa.indeterminate = n > 0 && n < slice.length; sa.onchange = () => { const on = !slice.every(c => S.sel.has(c.id)); slice.forEach(c => on ? S.sel.add(c.id) : S.sel.delete(c.id)); redraw(); }; }
  main.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { st.page += +b.dataset.pg; redraw(); window.scrollTo(0, 0); });
  main.querySelectorAll('.tw [data-open]').forEach(b => b.onclick = e => { e.stopPropagation(); go('set-' + b.dataset.open); });
  main.querySelectorAll('[data-cmenu]').forEach(b => b.onclick = () => { const c = S.cards.get(b.dataset.cmenu); popMenu(b, [
    { label: 'Ansehen', icon: I.eye, act: () => viewCard(c.id) }, { label: 'Bearbeiten', icon: I.pen, act: () => editor(c.id) },
    { label: 'Nur diese Karte abfragen', icon: I.play, act: () => startReview({ cardIds: [c.id], mode: 'manual', label: 'Einzelkarte' }) },
    { label: 'Lernstand zurücksetzen', icon: I.restore, act: async () => { delete c.srs; await saveCard(c); toast('Lernstand zurückgesetzt'); rerender(); } },
    { sep: 1 }, { label: 'Löschen', icon: I.trash, danger: true, act: async () => { c.deletedAt = new Date().toISOString(); await saveCard(c); toast('In den Papierkorb gelegt'); rerender(); } }]); });
  main.querySelectorAll('[data-bulk]').forEach(b => b.onclick = () => bulk(b.dataset.bulk, opts.setId));
}
async function bulk(a, setId) {
  const ids = [...S.sel]; const cards = ids.map(i => S.cards.get(i)).filter(Boolean);
  if (a === 'none') { S.sel.clear(); return rerender(); }
  if (a === 'learn') return startReview({ cardIds: ids, mode: 'ask', label: 'Auswahl' });
  if (a === 'trash') { if (!await ask('Karten löschen?', `${plural(cards.length, 'Karte kommt', 'Karten kommen')} in den Papierkorb.`, 'Löschen', true)) return; for (const c of cards) { c.deletedAt = new Date().toISOString(); await saveCard(c); } S.sel.clear(); toast('In den Papierkorb gelegt'); return rerender(); }
  if (a === 'remove') { for (const c of cards) { const left = (c.setIds || []).filter(x => x !== setId); c.setIds = left.length ? left : [await ensureOhneSet()]; await saveCard(c); } S.sel.clear(); toast('Aus dem Set entfernt'); return rerender(); }
  pickSet(a === 'add' ? 'Zu Set hinzufügen' : 'Verschieben', a === 'add' ? 'Die Karten bleiben zusätzlich in ihren bisherigen Sets.' : 'Die Karten liegen danach nur noch in diesem Set.', async target => { for (const c of cards) { c.setIds = a === 'add' ? [...new Set([...(c.setIds || []), target])] : [target]; await saveCard(c); } S.sel.clear(); toast(a === 'add' ? 'Hinzugefügt' : 'Verschoben'); rerender(); });
}
function pickSet(title, desc, cb, exclude = new Set()) {
  modal(`${mhead(esc(title), esc(desc))}<div class="bb"><div class="cmd" style="border:1px solid var(--border);border-radius:12px;overflow:hidden"><div class="cin">${I.search}<input type="text" id="pq" placeholder="Sets durchsuchen" aria-label="Sets durchsuchen"></div><div class="cl" id="pl" style="max-height:320px"></div></div></div>`, (r, close) => {
    const draw = q => { r.querySelector('#pl').innerHTML = flatTree().filter(x => !exclude.has(x.s.id) && (!q || pathOf(x.s.id).toLowerCase().includes(q))).map(x => `<button class="co" data-p="${esc(x.s.id)}" style="padding-left:${8 + (q ? 0 : x.depth * 16)}px">${kids(x.s.id).length ? I.folder : I.stack}<span>${esc(x.s.name)}</span>${q && x.depth ? `<span class="path">${esc(ancestors(x.s.id).map(a => a.name).join(' › '))}</span>` : ''}</button>`).join('') || '<div class="none">Kein Set gefunden.</div>'; r.querySelectorAll('[data-p]').forEach(l => l.onclick = () => { close(); cb(l.dataset.p); }); };
    draw(''); const q = r.querySelector('#pq'); q.focus(); q.oninput = () => draw(q.value.toLowerCase().trim());
  });
}
/* Sortieren und Filtern (wie Constellatio: Textknopf mit Menü, Filter als Seitenblatt) */
const SORTS = [['updated', 'Letzte Änderung'], ['created', 'Erstellt'], ['due', 'Fälligkeit'], ['alpha', 'Alphabetisch']];
const sortBtn = (v, sorts = SORTS) => `<button class="sortbtn" id="srt" aria-haspopup="menu">Sortieren: <b>${sorts.find(s => s[0] === v)?.[1] || sorts[0][1]}</b>${I.chevDown}</button>`;
function bindSort(state, redraw, sorts = SORTS) { const b = $('#srt'); if (b) b.onclick = () => popMenu(b, sorts.map(([k, l]) => ({ label: l, checked: state.sort === k, act: () => { state.sort = k; state.page = 0; redraw(); } }))); }
function sortCards(list, by) {
  const due = c => isNew(c) ? Infinity : Date.parse(c.srs.due);
  if (by === 'created') list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  else if (by === 'due') list.sort((a, b) => due(a) - due(b));
  else if (by === 'alpha') list.sort((a, b) => titleOf(a).localeCompare(titleOf(b), 'de'));
  else list.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
}
const STATUS = [['due', 'Fällig'], ['new', 'Neu'], ['learned', 'Gelernt']];
function applyFilter(list, f) {
  if (f.types?.size) list = list.filter(c => f.types.has(c.content?.type || 'standard'));
  if (f.statuses?.size) list = list.filter(c => (f.statuses.has('due') && isDue(c)) || (f.statuses.has('new') && isNew(c)) || (f.statuses.has('learned') && !isNew(c) && !isDue(c)));
  if (f.tags?.size) list = list.filter(c => (c.tags || []).some(t => f.tags.has(t)));
  if (f.q) { const q = f.q.toLowerCase().trim(); list = list.filter(c => textOf(c).includes(q)); }
  return list;
}
const nFilter = f => (f.types?.size || 0) + (f.statuses?.size || 0) + (f.tags?.size || 0);
const filterBtn = f => `<button class="btn sm" id="flt">${I.filter}Filter${nFilter(f) ? `<span class="fbadge">${nFilter(f)}</span>` : ''}</button>`;
function filterSheet(f, base, redraw) {
  ['types', 'statuses', 'tags'].forEach(k => { if (!f[k]) f[k] = new Set(); });
  const tags = [...new Set(base.flatMap(c => c.tags || []))].sort((a, b) => a.localeCompare(b, 'de'));
  const ov = document.createElement('div'); ov.className = 'ovl'; const sh = document.createElement('div'); sh.className = 'sheet'; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-label', 'Filter');
  const open = { types: true, statuses: true, tags: true }; let tq = '';
  const sec = (k, title, opts) => `<div class="fsec"><button aria-expanded="${open[k]}" data-sec="${k}">${title}${I.chevDown}</button>${open[k] ? `<div class="opts">${k === 'tags' ? `<label class="search" style="padding:0;min-height:0;background:none">${I.search}<input type="search" id="tq" placeholder="Tags suchen" value="${esc(tq)}"></label>` : ''}${opts.map(([v, l]) => `<label><input type="checkbox" data-f="${k}" value="${esc(v)}" ${f[k].has(v) ? 'checked' : ''}>${esc(l)}</label>`).join('') || '<p class="small muted" style="padding:6px 4px">Keine Tags vorhanden.</p>'}</div>` : ''}</div>`;
  const draw = () => {
    const n = applyFilter(base, { ...f, q: f.q }).length;
    sh.innerHTML = `<div class="sh"><h2>Filter</h2><button class="btn sm ghost" id="frs" ${nFilter(f) ? '' : 'disabled'} style="background:none">Alle zurücksetzen</button><button class="iconbtn" data-x aria-label="Schließen">${I.x}</button></div>
      <div class="sb">${sec('types', 'Typ', Object.entries(TYPE_LBL))}${sec('statuses', 'Status', STATUS)}${sec('tags', 'Tags', tags.filter(t => !tq || t.toLowerCase().includes(tq.toLowerCase())).map(t => [t, t]))}</div>
      <div class="sf"><button class="btn pri" data-x>${plural(n, 'Ergebnis', 'Ergebnisse')} anzeigen</button></div>`;
    sh.querySelectorAll('[data-x]').forEach(b => b.onclick = close);
    sh.querySelector('#frs').onclick = () => { f.types.clear(); f.statuses.clear(); f.tags.clear(); f.page = 0; draw(); redraw(); };
    sh.querySelectorAll('[data-sec]').forEach(b => b.onclick = () => { open[b.dataset.sec] = !open[b.dataset.sec]; draw(); });
    sh.querySelectorAll('[data-f]').forEach(i => i.onchange = () => { const s = f[i.dataset.f]; i.checked ? s.add(i.value) : s.delete(i.value); f.page = 0; draw(); redraw(); });
    const t = sh.querySelector('#tq'); if (t) t.oninput = () => { tq = t.value; const p = t.selectionStart; draw(); const t2 = sh.querySelector('#tq'); t2.focus(); t2.setSelectionRange(p, p); };
  };
  let done = false; const close = () => { if (done) return; done = true; ov.classList.add('out'); sh.classList.add('out'); setTimeout(() => { ov.remove(); sh.remove(); }, 300); };
  sh._close = close; ov.onmousedown = close; layer.append(ov, sh); draw(); sh.querySelector('[data-x]').focus();
}

/* ================= Übersicht (Home) ================= */
const WD = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const dayStat = k => S.stats[k] || {};
const active = k => (dayStat(k).seconds || 0) >= 60 || (dayStat(k).reviews || 0) > 0;
function streak() { let n = 0; const d = new Date(); if (!active(dayKey(d))) d.setDate(d.getDate() - 1); while (active(dayKey(d)) && n < 3650) { n++; d.setDate(d.getDate() - 1); } return n; }
function vHome() {
  const now = new Date(); const all = live(); const c = countsOf(all); const nl = newAllowed(c.nw); const st = streak();
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const k = dayKey(d); return { k, min: Math.round((dayStat(k).seconds || 0) / 60), lbl: WD[d.getDay()].slice(0, 2), name: WD[d.getDay()], today: i === 6, act: active(k) }; });
  const mx = Math.max(10, ...days.map(d => d.min)); const todayMin = days[6].min;
  const rows = flatTree().map(x => ({ s: x.s, c: countsOf(cardsIn(x.s.id, false)) })).filter(x => x.c.due).sort((a, b) => b.c.due - a.c.due).slice(0, 6);
  const recent = [...all].filter(x => x.srs?.last_review).sort((a, b) => b.srs.last_review.localeCompare(a.srs.last_review)).slice(0, 5);
  main.innerHTML = topbar('Dein Überblick', 'Willkommen zurück, Michel!', `${WD[now.getDay()]}, ${now.getDate()}. ${now.toLocaleDateString('de-DE', { month: 'long' })} · ${plural(st, 'Tag', 'Tage')} Streak`, `<button class="btn pri" id="wl" ${c.due + nl ? '' : 'disabled'}>Weiterlernen</button>`)
  + `<div class="blk" id="htodo"></div><div class="blk" id="hplan"></div><div class="hgrid">
    <div class="stat hc"><div class="hh">${I.clock}Lernzeit heute</div><div class="big"><b>${Math.floor(todayMin / 60)}</b>h <b>${todayMin % 60}</b>min</div>
      <div class="bars">${days.map((d, i) => `<div class="bc" title="${d.name}: ${d.min} min"><span class="bv">${d.min}</span><i class="${d.today ? 'td' : ''}" style="height:${Math.max(2, d.min / mx * 100)}%;animation-delay:${i * 40}ms"></i><span class="bl">${d.lbl}</span></div>`).join('')}</div></div>
    <div class="stat hc"><div class="hh">${I.flame}Streak</div><div class="big"><b>${st}</b>${st === 1 ? 'Tag' : 'Tage'}</div>
      <ul class="wk">${days.map(d => `<li class="${d.act ? 'on' : ''} ${d.today ? 'td' : ''}">${d.name}</li>`).join('')}</ul></div>
    <div class="stat hc"><div class="hh">${I.cardsNav}Heute zu lernen</div><div class="big"><b>${c.due + nl}</b>Karten</div>
      <div class="hl"><div><b>${c.due}</b><span>fällig</span></div><div><b>${nl}</b><span>neu</span></div><div><b>${dayStat(dayKey()).reviews || 0}</b><span>heute abgefragt</span></div></div>
      <button class="btn sm" data-go="start" style="margin-top:auto;align-self:flex-start">Zu den Karteikarten</button></div>
  </div>
  <div class="blk"><div class="shd"><h2>Weiterlernen</h2><a href="#sets" class="link">Alle Sets</a></div>
  <div class="tbl">${rows.length ? setHead() + rows.map(x => setRow(x.s, x.c, { learnOwn: true })).join('') : `<div class="empty"><span class="ic lg">${I.checkCircle}</span><h3>Alles erledigt</h3><p>Keine fälligen Karten. Gut gemacht!</p></div>`}</div></div>
  <div class="blk"><div class="shd"><h2 style="display:flex;align-items:center;gap:8px">Offene Fälle<span id="hcount"></span></h2><a href="#faelle" class="link">Alle Fälle</a></div><div class="tbl" id="hcases"></div></div>
  ${recent.length ? `<div class="blk"><div class="shd"><h2>Zuletzt abgefragt</h2></div><div class="tbl">${recent.map(x => `<div class="tw" style="grid-template-columns:minmax(0,1fr) auto"><div class="ctitle" data-view="${esc(x.id)}"><span class="ic">${TYPE_IC[x.content?.type || 'standard']}</span><div class="tx"><span class="t">${esc(titleOf(x))}</span></div></div>${statusTag(x)}</div>`).join('')}</div></div>` : ''}`;
  $('#wl').onclick = () => startReview({ scope: null, mode: 'sr', label: 'Alle Karten' });
  drawHomeCases(); drawHomeTodos(); drawHomePlan();
  main.querySelectorAll('[data-view]').forEach(el => el.onclick = () => viewCard(el.dataset.view));
  bindSetRows();
}
/* Lernzeit messen: zählt, solange die App sichtbar ist und in den letzten 2 Minuten benutzt wurde */
let lastAct = Date.now(), unsaved = 0;
['mousemove', 'keydown', 'click', 'scroll', 'touchstart'].forEach(ev => document.addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true }));
setInterval(() => {
  if (!S.ready || document.visibilityState !== 'visible' || Date.now() - lastAct > 120000) return;
  const k = dayKey(); const s = S.stats[k] = S.stats[k] || { reviews: 0, newCards: 0, again: 0, hard: 0, good: 0, easy: 0 };
  s.seconds = (s.seconds || 0) + 15; unsaved += 15;
  if (unsaved >= 60) { unsaved = 0; saveStats(k); }
}, 15000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && unsaved && S.ready) { unsaved = 0; saveStats(dayKey()); } });

const statsHTML = c => `<div class="stats"><div class="stat"><div class="lbl">${I.repeat}Wiederholungen insgesamt</div><span class="val">${c.reps}</span></div><div class="stat"><div class="lbl">${I.clock}Fällige Karten</div><span class="val">${c.due}</span></div><div class="stat"><div class="lbl">${I.school}Noch nicht gelernt</div><span class="val">${c.nw}</span></div></div>`;
function vStart() {
  const pk = parked ? `<div class="stat parkbar"><span class="ic">${I.pause}</span><div><b>Abfrage pausiert: ${esc(parked.label || 'Karteikarten')}</b><p class="small muted">${parked.done} abgefragt, ${parked.queue.length + parked.learning.length + (parked.cur ? 1 : 0)} übrig. Du machst genau dort weiter, wo du aufgehört hast.</p></div><button class="btn" id="pkx">Beenden</button><button class="btn pri" id="pkgo">${I.play}Fortsetzen</button></div>` : '';
  const all = live(); const c = countsOf(all); const nl = newAllowed(c.nw);
  const rows = flatTree().map(x => ({ s: x.s, c: countsOf(cardsIn(x.s.id, false)) })).filter(x => x.c.due || x.c.nw).sort((a, b) => b.c.due - a.c.due || b.c.nw - a.c.nw);
  main.innerHTML = topbar('Karteikarten', 'Start', all.length ? `Heute sind ${c.due + nl} Karten zu lernen: fällige und neue.` : 'Erstelle deine ersten Karten. Im Spaced-Repetition-Modus kommen sie genau dann wieder, wenn du sie brauchst.', `<button class="btn" id="nk">${I.plus}Karte erstellen</button><button class="btn pri" id="go" ${c.due + nl ? '' : 'disabled'}>${I.play}Alle abfragen</button>`) + pk
  + statsHTML(c) + `<div class="blk"><h2>Heute zu lernen</h2><div class="tbl">${rows.length ? setHead() + rows.map(x => setRow(x.s, x.c, { learnOwn: true })).join('') : `<div class="empty"><span class="ic lg">${I.checkCircle}</span><h3>Für heute ist alles gelernt</h3><p>Morgen geht es weiter.</p></div>`}</div></div>`;
  $('#nk').onclick = () => newCard(); $('#go').onclick = () => startReview({ scope: null, mode: 'sr', label: 'Alle Karten' }); bindSetRows();
  if (parked) { $('#pkgo').onclick = () => resumeCards(); $('#pkx').onclick = () => { const d = parked.done; parked = null; render(); if (d) toast(`${plural(d, 'Karte', 'Karten')} abgefragt, Fortschritt gespeichert`); }; }
}
document.addEventListener('click', e => { const b = e.target.closest('[data-learnown]'); if (b) startReview({ scope: [b.dataset.learnown], mode: 'ask', label: S.sets.get(b.dataset.learnown)?.name, own: true }); });

function searchBox(id, ph, val) { return `<label class="search">${I.search}<input type="search" id="${id}" placeholder="${ph}" value="${esc(val)}" aria-label="${ph}"></label>`; }
function bindSearch(id, state, key, redraw) { let tm; const el = $('#' + id); if (!el) return; el.oninput = e => { state[key] = e.target.value; state.page = 0; clearTimeout(tm); tm = setTimeout(() => { const p = e.target.selectionStart; redraw(); const q = $('#' + id); q.focus(); q.setSelectionRange(p, p); }, 250); }; }
function vKarten() {
  const f = S.kf; const base = live(); const list = applyFilter(base, f); sortCards(list, f.sort);
  const opts = { state: f, emptyTitle: base.length ? 'Keine Karten gefunden' : 'Noch keine Karten', empty: base.length ? 'Passe die Suche oder die Filter an.' : 'Erstelle deine erste Karte.', emptyBtn: base.length ? '' : `<button class="btn pri" data-newcard>${I.plus}Karte erstellen</button>` };
  main.innerHTML = topbar('Karteikarten', 'Meine Karten', '', `<button class="btn pri" id="nk">${I.plus}Karte erstellen</button>`)
  + `<div class="blk"><div class="toolbar">${searchBox('q', 'Karten durchsuchen', f.q)}${filterBtn(f)}<span class="grow"></span><span class="count">Gesamt: ${list.length}</span>${sortBtn(f.sort)}</div>${cardTable(list, opts)}</div>`;
  const redraw = () => { vKarten(); bindTop(); };
  bindSearch('q', f, 'q', redraw); bindSort(f, redraw);
  $('#flt').onclick = () => filterSheet(f, base, redraw);
  $('#nk').onclick = () => newCard();
  bindCardTable(list, opts, redraw);
}
document.addEventListener('click', e => { if (e.target.closest('[data-newcard]')) newCard(route().v === 'set' ? [route().id] : []); });

const SSORTS = [['updated', 'Zuletzt bearbeitet'], ['alpha', 'Name'], ['created', 'Erstellt']];
function vSets() {
  const st = S.setsF; const q = st.q.toLowerCase().trim();
  let rows = flatTree().map(x => x.s).filter(s => !q || s.name.toLowerCase().includes(q));
  if (st.sort === 'alpha') rows.sort((a, b) => a.name.localeCompare(b.name, 'de')); else if (st.sort === 'created') rows.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')); else rows.sort((a, b) => (b.updatedAt || b.createdAt || '').localeCompare(a.updatedAt || a.createdAt || ''));
  main.innerHTML = topbar('Karteikarten', 'Meine Sets', '', `<button class="btn pri" id="ns">${I.plus}Set erstellen</button>`)
  + `<div class="blk"><div class="toolbar">${searchBox('sq', 'Sets durchsuchen', st.q)}<span class="grow"></span><span class="count">Gesamt: ${rows.length}</span>${sortBtn(st.sort, SSORTS)}</div>
  ${S.ssel.size ? `<div class="selbar" role="toolbar" aria-label="Auswahl"><b style="font-weight:500">${S.ssel.size} ausgewählt</b><span style="flex:1"></span><button class="btn" id="sbl">${I.play}Abfragen</button><button class="btn" id="sbd">${I.trash}Löschen</button><button class="iconbtn" id="sbn" aria-label="Auswahl aufheben" data-tip="Auswahl aufheben" style="color:inherit">${I.x}</button></div>` : ''}
  <div class="tbl">${rows.length ? setHead(true) + rows.map(s => setRow(s, countsOf(cardsIn(s.id)), { ck: true })).join('') : `<div class="empty"><span class="ic lg">${I.stack}</span><h3>${S.sets.size ? 'Keine Sets gefunden' : 'Noch keine Sets'}</h3><p>${S.sets.size ? 'Passe die Suche an.' : 'Lege dein erstes Set an.'}</p></div>`}</div></div>`;
  const redraw = () => { vSets(); bindTop(); };
  $('#ns').onclick = () => setDialog(null, null);
  bindSearch('sq', st, 'q', redraw); bindSort(st, redraw, SSORTS); bindSetRows();
  main.querySelectorAll('[data-ssel]').forEach(cb => cb.onchange = () => { cb.checked ? S.ssel.add(cb.dataset.ssel) : S.ssel.delete(cb.dataset.ssel); redraw(); });
  const sa = $('#sselall'); if (sa) { const n = rows.filter(s => S.ssel.has(s.id)).length; sa.checked = n && n === rows.length; sa.indeterminate = n > 0 && n < rows.length; sa.onchange = () => { const on = !rows.every(s => S.ssel.has(s.id)); rows.forEach(s => on ? S.ssel.add(s.id) : S.ssel.delete(s.id)); redraw(); }; }
  if ($('#sbn')) { $('#sbn').onclick = () => { S.ssel.clear(); redraw(); }; $('#sbl').onclick = () => startReview({ scope: [...S.ssel], mode: 'ask', label: 'Auswahl' }); $('#sbd').onclick = () => deleteSets([...S.ssel]); }
}

function vSet(id) {
  const s = S.sets.get(id); const subs = kids(id); const allC = countsOf(cardsIn(id)); if (S.sf.id !== id) S.sf = { id, q: '', page: 0, sort: 'updated' }; const f = S.sf;
  const base = cardsIn(id, false); const own = applyFilter(base, f); sortCards(own, f.sort);
  const crumbs = `<a href="#sets">Meine Sets</a>${ancestors(id).map(a => `${crumbSep}<a href="#set-${esc(a.id)}">${esc(a.name)}</a>`).join('')}${crumbSep}<b>${esc(s.name)}</b>`;
  const opts = { state: f, setId: id, emptyTitle: base.length ? 'Keine Karten gefunden' : 'Noch keine Karten im Set', empty: base.length ? 'Passe die Suche oder die Filter an.' : subs.length ? 'Die Karten liegen in den Untersets oben. Du kannst hier aber auch direkt Karten anlegen.' : 'Erstelle die erste Karte für dieses Set.', emptyBtn: base.length ? '' : `<button class="btn pri" data-newcard>${I.plus}Karte erstellen</button>` };
  main.innerHTML = topbar('', esc(s.name), `${plural(allC.all, 'Karte', 'Karten')}, davon ${base.length} direkt`, `<button class="iconbtn star ${isFav(id) ? 'on' : ''}" id="fv" aria-label="${isFav(id) ? 'Aus Favoriten entfernen' : 'Zu Favoriten'}" data-tip="${isFav(id) ? 'Aus Favoriten entfernen' : 'Zu Favoriten'}">${I.star}</button><button class="iconbtn" id="mn" aria-label="Weitere Aktionen">${I.dots}</button><button class="btn" id="nk">${I.plus}Karte erstellen</button><button class="btn pri" id="ln" ${allC.all ? '' : 'disabled'}>${I.play}Set abfragen</button>`, crumbs)
  + statsHTML(allC)
  + `<div class="blk"><div class="shd"><h2>Untersets</h2><button class="btn sm" id="nu">${I.folderPlus}Unterset erstellen</button></div>
  ${subs.length ? `<div class="tbl">${setHead()}${subs.map(x => setRow(x, countsOf(cardsIn(x.id)))).join('')}</div>` : `<div class="tbl"><div class="empty" style="padding:24px 16px"><p>Keine Untersets.</p></div></div>`}</div>
  <div class="blk"><h2>Karten</h2><div class="toolbar">${searchBox('q', 'Karten durchsuchen', f.q)}${filterBtn(f)}<span class="grow"></span><span class="count">Gesamt: ${own.length}</span>${sortBtn(f.sort)}</div>${cardTable(own, opts)}</div>`;
  const redraw = () => { vSet(id); bindTop(); };
  $('#fv').onclick = () => toggleFav(id);
  $('#mn').onclick = e => setMenu(id, e.currentTarget);
  $('#nk').onclick = () => newCard([id]);
  $('#ln').onclick = () => learnDialog(id);
  $('#nu').onclick = () => setDialog(null, id);
  $('#flt').onclick = () => filterSheet(f, base, redraw);
  bindSearch('q', f, 'q', redraw); bindSort(f, redraw);
  bindSetRows(); bindCardTable(own, opts, redraw);
}

function vTrash() {
  const list = [...S.cards.values()].filter(c => c.deletedAt).sort((a, b) => (b.deletedAt || '').localeCompare(a.deletedAt || ''));
  main.innerHTML = topbar('Karteikarten', 'Papierkorb', list.length ? `${plural(list.length, 'Karte', 'Karten')} im Papierkorb.` : '', list.length ? `<button class="btn" id="emp">${I.trash}Papierkorb leeren</button>` : '')
  + `<div class="tbl">${list.length ? `<div class="th g-trash"><span>Karte</span><span class="hide">Gelöscht am</span><span></span></div>` : ''}${list.map(c => `<div class="tw g-trash"><div class="ctitle" data-view="${esc(c.id)}"><span class="ic">${TYPE_IC[c.content?.type || 'standard']}</span><div class="tx"><span class="t">${esc(titleOf(c))}</span></div></div><span class="small muted hide">${new Date(c.deletedAt).toLocaleDateString('de-DE')}</span><div class="acts" style="position:relative;z-index:1"><button class="btn sm" data-rs="${esc(c.id)}">${I.restore}Wiederherstellen</button><button class="iconbtn" data-df="${esc(c.id)}" aria-label="Endgültig löschen" data-tip="Endgültig löschen">${I.trash}</button></div></div>`).join('') || `<div class="empty"><span class="ic lg">${I.trash}</span><h3>Der Papierkorb ist leer</h3><p>Gelöschte Karten landen hier und können wiederhergestellt werden.</p></div>`}</div>`;
  main.querySelectorAll('[data-view]').forEach(el => el.onclick = () => viewCard(el.dataset.view));
  main.querySelectorAll('[data-rs]').forEach(b => b.onclick = async () => { const c = S.cards.get(b.dataset.rs); delete c.deletedAt; await saveCard(c); toast('Wiederhergestellt'); render(); });
  main.querySelectorAll('[data-df]').forEach(b => b.onclick = async () => { if (await ask('Endgültig löschen?', 'Die Karte wird unwiderruflich gelöscht.', 'Löschen', true)) { await delCardForever(b.dataset.df); toast('Endgültig gelöscht'); render(); } });
  if ($('#emp')) $('#emp').onclick = async () => { if (!await ask('Papierkorb leeren?', `${plural(list.length, 'Karte wird', 'Karten werden')} unwiderruflich gelöscht.`, 'Leeren', true)) return; for (const c of list) await delCardForever(c.id); toast('Papierkorb geleert'); render(); };
}

function vSettings() {
  const all = live(); const ty = { standard: 0, schema: 0, problem: 0 }; all.forEach(c => { ty[c.content?.type] = (ty[c.content?.type] || 0) + 1; });
  const th = getTheme();
  main.innerHTML = topbar('Karteikarten', 'Einstellungen', '')
  + `<div class="setgrid">
    <div class="stat"><h3>Darstellung</h3><div class="seg" role="radiogroup" aria-label="Darstellung">${[['light', 'Hell'], ['dark', 'Dunkel'], ['system', 'System']].map(([k, l]) => `<button data-th="${k}" class="${th === k ? 'on' : ''}" role="radio" aria-checked="${th === k}">${l}</button>`).join('')}</div><p class="small muted">„System“ richtet sich nach der Einstellung deines Laptops.</p></div>
    <div class="stat"><h3>Lernen</h3>
      <div class="field"><label for="npd">Neue Karten pro Tag</label><input type="number" id="npd" min="0" step="5" value="${S.settings.newPerDay || 0}" style="max-width:160px"><span class="help">0 heißt: keine Begrenzung.</span></div>
      <div class="field"><label for="ret">Gewünschte Behaltensquote</label><select id="ret" style="max-width:240px">${[0.8, 0.85, 0.9, 0.93, 0.95].map(v => `<option value="${v}" ${Math.abs((S.settings.retention || 0.9) - v) < 1e-6 ? 'selected' : ''}>${Math.round(v * 100)} %${v === 0.9 ? ' (empfohlen)' : ''}</option>`).join('')}</select><span class="help">Höher heißt: kürzere Abstände, mehr Wiederholungen.</span></div>
      <button class="btn pri" id="sv" style="align-self:flex-start">Speichern</button></div>
    <div class="stat"><h3>App installieren</h3><div id="instbox" style="display:flex;flex-direction:column;gap:12px">${installHTML()}</div></div>
    <div class="stat"><h3>Bestand</h3><p class="small">${all.length} Karten in ${S.sets.size} Sets</p><p class="small muted" style="margin-top:-12px">${ty.standard} Standard, ${ty.schema} Schema, ${ty.problem} Problem</p>
      <h3>Import aus Constellatio</h3><p class="small muted">Wähle die Datei karten.json und die Bilder aus dem Ordner „bilder“ (Vault › Projekte › Lern-App › Import). Vorhandenes wird übersprungen.</p><div id="imp"><label class="btn sm" style="cursor:pointer">${I.upload}Dateien auswählen<input type="file" id="imf" multiple accept=".json,image/*" style="display:none"></label></div></div>
    <div class="stat"><h3>Claude</h3><p class="small">Wo sich Claude öffnet, wenn du links „Claude“ oder rechts die Claude-Leiste (Strg + J) benutzt.</p>${targetSeg()}</div>
    <div class="stat"><h3>Karten von Claude</h3><p class="small">Claude kann direkt in diese Kartei schreiben. Sag im Chat zum Beispiel: „Erstell mir 10 Karten zu § 823 BGB im Set Deliktsrecht.“ Danach die Seite neu laden.</p><button class="btn sm" id="lo" style="align-self:flex-start">${I.logout}Abmelden</button></div></div>`;
  $('#sv').onclick = async () => { S.settings.newPerDay = Math.max(0, parseInt($('#npd').value, 10) || 0); S.settings.retention = parseFloat($('#ret').value) || 0.9; await saveSettings(); toast('Gespeichert'); drawSide(); };
  $('#lo').onclick = async () => { await S.db.auth.signOut(); location.reload(); }; bindTarget(main);
  $('#imf').onchange = e => runImport($('#imp'), e.target.files);
  main.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { setTheme(b.dataset.th); main.querySelectorAll('[data-th]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); });
}
function getTheme() { try { return localStorage.getItem('pheTheme') || 'light'; } catch (e) { return S.theme || 'light'; } }
function applyTheme(t) { const r = document.documentElement; r.classList.toggle('t-light', t === 'light'); r.classList.toggle('t-dark', t === 'dark'); }
function setTheme(t) { S.theme = t; try { localStorage.setItem('pheTheme', t); } catch (e) {} applyTheme(t); }
applyTheme(getTheme());

/* ================= Set-Dialoge ================= */
function setMenu(id, anchor) {
  popMenu(anchor, [
    { label: 'Set abfragen', icon: I.play, act: () => learnDialog(id) }, { label: 'Karte erstellen', icon: I.plus, act: () => newCard([id]) }, { label: 'Unterset erstellen', icon: I.folderPlus, act: () => setDialog(null, id) },
    { label: 'Bearbeiten', icon: I.pen, act: () => setDialog(id, S.sets.get(id).parentId) }, { label: isFav(id) ? 'Aus Favoriten entfernen' : 'Zu Favoriten', icon: I.star, act: () => toggleFav(id) },
    { sep: 1 }, { label: 'Löschen', icon: I.trash, danger: true, act: () => deleteSets([id]) }]);
}
function setDialog(id, parentId, onDone) {
  const s = id ? S.sets.get(id) : null; const banned = new Set(id ? desc(id) : []);
  const opts = flatTree().filter(x => !banned.has(x.s.id)).map(x => `<option value="${esc(x.s.id)}" ${x.s.id === parentId ? 'selected' : ''}>${' '.repeat(x.depth)}${esc(x.s.name)}</option>`).join('');
  modal(`${mhead(s ? 'Set bearbeiten' : parentId ? 'Unterset erstellen' : 'Set erstellen', s ? 'Ändere den Namen oder verschiebe das Set.' : 'Sets bündeln deine Karten. Untersets liegen in einem anderen Set.')}<div class="bb"><div class="form" style="gap:24px"><div class="field"><label for="sn2">Name *</label><input type="text" id="sn2" value="${esc(s ? s.name : '')}" placeholder="z. B. Sachenrecht"></div>
  <div class="field"><label for="sp">Liegt in</label><select id="sp"><option value="">Oberste Ebene</option>${opts}</select></div></div></div>
  <div class="bf"><button class="btn" data-close>Abbrechen</button><button class="btn pri" id="ok" ${s ? '' : 'disabled'}>${s ? 'Speichern' : 'Erstellen'}</button></div>`, (r, close) => {
    const inp = r.querySelector('#sn2'); setTimeout(() => inp.focus()); const okb = r.querySelector('#ok');
    inp.oninput = () => { okb.disabled = !inp.value.trim(); };
    const ok = async () => { const name = inp.value.trim(); if (!name) return inp.focus(); const pid = r.querySelector('#sp').value || null; const sib = kids(pid).filter(x => x.id !== id); const pos = sib.length ? Math.max(...sib.map(x => x.position || 0)) + 1 : 0;
      const obj = s ? { ...s, name, parentId: pid, position: s.parentId === pid ? s.position : pos } : { id: uid(), name, description: '', parentId: pid, position: pos, createdAt: new Date().toISOString() };
      close(); if (pid) S.open.add(pid); await saveSet(obj); toast(s ? 'Set gespeichert' : 'Set erstellt'); if (onDone) { onDone(obj); drawSide(); } else render(); };
    okb.onclick = ok; inp.onkeydown = e => { if (e.key === 'Enter') ok(); };
  });
}
async function deleteSets(list) {
  const ids = [...new Set(list.flatMap(desc))]; const affected = live().filter(c => (c.setIds || []).some(x => ids.includes(x)));
  const name = list.length === 1 ? `„${S.sets.get(list[0]).name}“` : plural(list.length, 'Set', 'Sets');
  if (!await ask(list.length === 1 ? 'Set löschen?' : 'Sets löschen?', `${name}${ids.length > list.length ? ` und ${plural(ids.length - list.length, 'Unterset', 'Untersets')}` : ''} werden gelöscht. Die ${affected.length} Karten darin bleiben erhalten; Karten ohne anderes Set kommen nach „Ohne Set“.`, 'Löschen', true)) return;
  for (const c of affected) { const left = (c.setIds || []).filter(x => !ids.includes(x)); c.setIds = left.length ? left : [await ensureOhneSet()]; await saveCard(c); }
  for (const x of [...ids].reverse()) await delSet(x);
  S.settings.favorites = (S.settings.favorites || []).filter(f => !ids.includes(f)); await saveSettings(); S.ssel.clear();
  toast(list.length === 1 ? 'Set gelöscht' : 'Sets gelöscht'); if (route().id && ids.includes(route().id)) go('sets'); else render();
}
function learnDialog(id) { startReview({ scope: [id], mode: 'ask', label: S.sets.get(id)?.name }); }

/* ================= Karte ansehen ================= */
function viewCard(id) {
  const c = S.cards.get(id); const t = c.content?.type || 'standard';
  const sets = (c.setIds || []).filter(x => S.sets.has(x));
  modal(`${mhead(esc(TYPE_LBL[t]) + '-Karte', `${sets.map(x => esc(pathOf(x))).join(' · ') || 'Ohne Set'}${(c.tags || []).length ? ' · Tags: ' + esc(c.tags.join(', ')) : ''}`)}
    <div class="bb"><div class="front" style="padding:8px 0 24px">${frontHTML(c)}</div><div style="border-top:1px solid var(--subtle);padding-top:24px">${backHTML(c)}</div>
    <p class="small muted" style="margin-top:24px">${isNew(c) ? 'Noch nicht gelernt.' : `${plural(c.srs.reps, 'Wiederholung', 'Wiederholungen')}, nächste Abfrage am ${new Date(c.srs.due).toLocaleDateString('de-DE')}.`}</p></div>
    <div class="bf">${c.deletedAt ? '' : `<button class="btn outline" id="vd">${I.trash}Löschen</button><span class="grow"></span>`}<button class="btn" data-close>Schließen</button>${c.deletedAt ? '' : `<button class="btn pri" id="ve">${I.pen}Bearbeiten</button>`}</div>`, (r, close) => {
    const ve = r.querySelector('#ve'); if (ve) ve.onclick = () => { close(); editor(id); };
    const vd = r.querySelector('#vd'); if (vd) vd.onclick = async () => { close(); c.deletedAt = new Date().toISOString(); await saveCard(c); toast('In den Papierkorb gelegt'); rerender(); };
  }, 'wide');
}
function cardInfo(id) {
  const c = S.cards.get(id); const sets = (c.setIds || []).filter(x => S.sets.has(x)); const o = c.srs || {};
  const row = (k, v) => `<div style="display:flex;justify-content:space-between;gap:16px;padding:10px 0;border-top:1px solid var(--subtle)"><span class="muted">${k}</span><span style="text-align:right">${v}</span></div>`;
  modal(`${mhead('Details zur Karte')}<div class="bb" style="font-size:14px;line-height:20px">${row('Typ', TYPE_LBL[c.content?.type || 'standard'])}${row('Sets', sets.map(x => esc(pathOf(x))).join('<br>') || 'Ohne Set')}${row('Tags', esc((c.tags || []).join(', ')) || '–')}${row('Status', isNew(c) ? 'Neu' : isDue(c) ? 'Fällig' : 'Gelernt')}${row('Wiederholungen', o.reps || 0)}${row('Vergessen', o.lapses || 0)}${row('Nächste Abfrage', isNew(c) ? '–' : new Date(o.due).toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' }))}${row('Erstellt', c.createdAt ? new Date(c.createdAt).toLocaleDateString('de-DE') : '–')}</div><div class="bf"><button class="btn" data-close>Schließen</button></div>`);
}

/* ================= Karte erstellen: Auswahl wie bei Constellatio ================= */
function newCard(presetSets = []) {
  modal(`${mhead('Karteikarten erstellen', 'Wähle aus, wie du deine Karteikarten erstellen möchtest')}<div class="bb"><div class="items" role="list">
    <button class="item" data-c="m" role="listitem"><span class="ic lg">${I.plus}</span><span><b>Manuell erstellen</b><small>Erstelle deine Karteikarten von Grund auf selbst</small></span></button>
    <button class="item" data-c="ai" role="listitem"><span class="ic lg">${I.sparkles}</span><span><b>Von Claude erstellen lassen</b><small>Claude schreibt die Karten direkt in deine Kartei</small></span></button></div></div>`, (r, close) => {
    r.querySelector('[data-c=m]').onclick = () => { close(); setTimeout(() => editor(null, presetSets), 160); };
    r.querySelector('[data-c=ai]').onclick = () => { close(); setTimeout(() => modal(`${mhead('Karten von Claude', 'So bekommst du neue Karten von Claude')}<div class="bb"><div class="items">
      <div class="item"><span class="ic lg">1</span><span><b>Im Chat beschreiben</b><small>Zum Beispiel: „Erstell mir 10 Karten zu § 823 BGB im Set Deliktsrecht, als Schema und Problemkarten.“</small></span></div>
      <div class="item"><span class="ic lg">2</span><span><b>Claude schreibt sie in deine Kartei</b><small>Die Karten landen im gewünschten Set, mit Gliederung A. → I. → 1. → a) bei Schemata.</small></span></div>
      <div class="item"><span class="ic lg">3</span><span><b>Seite neu laden</b><small>Danach siehst du die Karten hier und kannst sie wie gewohnt abfragen.</small></span></div></div></div><div class="bf"><button class="btn pri" data-close>Verstanden</button></div>`), 160); };
  });
}

/* ================= Editor (Dialog wie Constellatio) ================= */
const COLORS = [['Schwarz', ''], ['Rot', '#ca2f28'], ['Türkis', '#018398'], ['Grün', '#008c3a'], ['Orange', '#d86421']];
function rich(id, html, mini = false, ph = 'Beginne hier zu schreiben …') {
  const b = (cmd, icon, tip, extra = '') => `<button type="button" ${cmd} aria-label="${tip}" data-tip="${tip}" ${extra}>${icon}</button>`;
  return `<div class="rt ${mini ? 'mini' : ''}"><div class="tb" role="toolbar" aria-label="Formatierung">
    ${COLORS.map(([n, c]) => `<button type="button" class="dot" data-color="${c}" aria-label="${n}" data-tip="${n}"><i style="background:${c || 'var(--fg)'}"></i></button>`).join('')}${b('data-hl="1"', I.hilite, 'Markieren')}<span class="sep"></span>
    ${b('data-cmd="bold"', I.bold, 'Fett')}${b('data-cmd="italic"', I.italic, 'Kursiv')}${b('data-cmd="underline"', I.underline, 'Unterstrichen')}${b('data-cmd="strikeThrough"', I.strike, 'Durchgestrichen')}
    ${mini ? '' : `<span class="sep"></span>${b('data-block="h1"', I.h1, 'Überschrift 1')}${b('data-block="h2"', I.h2, 'Überschrift 2')}${b('data-block="h3"', I.h3, 'Überschrift 3')}<span class="sep"></span>${b('data-cmd="justifyLeft"', I.alignL, 'Linksbündig')}${b('data-cmd="justifyCenter"', I.alignC, 'Zentriert')}<span class="sep"></span>${b('data-cmd="insertUnorderedList"', I.ul, 'Aufzählung')}${b('data-cmd="insertOrderedList"', I.ol, 'Nummerierung')}`}
    <span class="sep"></span>${b('data-cmd="removeFormat"', I.clear, 'Formatierung entfernen')}</div><div contenteditable="true" class="rich" id="${id}" data-ph="${esc(ph)}" role="textbox" aria-multiline="true">${clean(html)}</div></div>`;
}
function bindRich(root) {
  root.querySelectorAll('[contenteditable]').forEach(ed => { const fix = () => { if (!strip(ed.innerHTML) && !ed.querySelector('img')) ed.innerHTML = ''; }; ed.addEventListener('blur', fix); fix(); });
  root.querySelectorAll('.tb button').forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => {
    const ed = b.closest('.rt').querySelector('[contenteditable]'); ed.focus();
    if (b.dataset.cmd) document.execCommand(b.dataset.cmd); else if (b.dataset.block) document.execCommand('formatBlock', false, b.dataset.block);
    else if (b.dataset.hl) document.execCommand('hiliteColor', false, '#ffe4cf');
    else if (b.dataset.color !== undefined) { if (b.dataset.color) document.execCommand('foreColor', false, b.dataset.color); else document.execCommand('removeFormat'); }
    ed.dispatchEvent(new Event('input', { bubbles: true }));
  }; });
}
const htmlOf = el => { if (!el) return ''; const h = clean(el.innerHTML).trim(); return strip(h) ? h : ''; };
function blank(type) { if (type === 'schema') return { type, title: '', steps: [{ title: '', notes: [], subSteps: [] }] }; if (type === 'problem') return { type, problem: '', opinions: [{ title: 'e. A.', content: '', highlight: false }, { title: 'a. A.', content: '', highlight: false }], case: '', solution: '' }; return { type: 'standard', question: '', answer: '' }; }
function editor(id, presetSets = []) {
  const orig = id ? S.cards.get(id) : null;
  const st = { type: orig?.content?.type || S.lastType || 'standard', sets: new Set(orig ? (orig.setIds || []).filter(x => S.sets.has(x)) : presetSets), tags: new Set(orig?.tags || []) };
  st.content = orig ? plain(orig.content) : blank(st.type); const stash = {}; let dirty = false;
  modal(`<button class="iconbtn fs" id="fsb" aria-label="Vollbild" data-tip="Vollbild">${I.max}</button>${mhead(orig ? 'Karteikarte bearbeiten' : 'Neue Karteikarte erstellen', orig ? 'Änderungen werden erst mit „Speichern“ übernommen.' : '„Erstellen“ speichert die Karte und leert das Formular für die nächste. „Erstellen und schließen“ speichert und schließt.')}<div class="bb" id="edb"></div>
    <div class="bf">${orig ? `<button class="btn outline" id="dl">${I.trash}Löschen</button><span class="grow"></span>` : ''}<button class="btn" data-close>Abbrechen</button>${orig ? '' : '<button class="btn" id="snx" disabled>Erstellen</button>'}<button class="btn pri" id="sv" ${orig ? '' : 'disabled'}>${orig ? 'Speichern' : 'Erstellen und schließen'}</button></div>`, (root, close) => {
    const B = root.querySelector('#edb'); const q = s => root.querySelector(s);
    root._guard = c => { if (!dirty) return c(); ask('Änderungen verwerfen?', 'Deine ungespeicherten Änderungen an der Karteikarte gehen verloren.', 'Verwerfen', true, 'Weiter bearbeiten').then(y => { if (y) c(); }); };
    q('#fsb').onclick = () => { const f = root.classList.toggle('full'); q('#fsb').innerHTML = f ? I.min : I.max; q('#fsb').dataset.tip = f ? 'Vollbild beenden' : 'Vollbild'; q('#fsb').setAttribute('aria-label', q('#fsb').dataset.tip); };
    const stepAt = p => { let arr = st.content.steps, s; for (const i of p.split('.').map(Number)) { s = arr[i]; arr = s.subSteps = s.subSteps || []; } return s; };
    const listAt = p => { if (p === '') return st.content.steps; let arr = st.content.steps; for (const i of p.split('.').map(Number)) arr = arr[i].subSteps = arr[i].subSteps || []; return arr; };
    const collect = () => {
      const c = st.content;
      if (st.type === 'standard') { c.question = htmlOf(q('#eq')); c.answer = htmlOf(q('#ea')); }
      if (st.type === 'problem') { c.problem = q('#ep').value.trim(); c.case = htmlOf(q('#ec')); c.solution = htmlOf(q('#es')); B.querySelectorAll('[data-op]').forEach(el => { const o = c.opinions[+el.dataset.op]; o.title = el.querySelector('input[type=text]').value; o.content = htmlOf(el.querySelector('[contenteditable]')); o.highlight = el.querySelector('input[type=checkbox]').checked; }); }
      if (st.type === 'schema') { c.title = q('#et').value.trim(); B.querySelectorAll('[data-path]').forEach(el => { const s = stepAt(el.dataset.path); s.title = el.querySelector(':scope > .hd input').value; s.notes = [...el.querySelectorAll(':scope > .nt [contenteditable]')].map(htmlOf); }); }
    };
    const valid = () => { collect(); const c = st.content; return st.type === 'standard' ? !!strip(c.question) : st.type === 'schema' ? !!c.title && flatSteps(c.steps).some(s => strip(s.title)) : !!c.problem; };
    const check = () => { const v = valid(); q('#sv').disabled = !v; if (q('#snx')) q('#snx').disabled = !v; };
    const setLbl = () => { const t = q('#setsT'); const names = [...st.sets].map(x => S.sets.get(x)?.name).filter(Boolean); t.classList.toggle('ph', !names.length); t.querySelector('span').textContent = names.length ? names.join(', ') : 'Sets auswählen'; };
    const tagLbl = () => { const t = q('#tagsT'); t.classList.toggle('ph', !st.tags.size); t.querySelector('span').textContent = st.tags.size ? [...st.tags].join(', ') : 'Tags auswählen'; };
    const drawBody = () => {
      const c = st.content; const box = q('#fields');
      if (st.type === 'standard') box.innerHTML = `<div class="field"><span class="flabel">Frage *</span>${rich('eq', c.question)}</div><div class="field"><span class="flabel">Antwort</span>${rich('ea', c.answer)}</div>`;
      if (st.type === 'problem') box.innerHTML = `<div class="field"><label for="ep">Problem *</label><input type="text" id="ep" value="${esc(strip(c.problem))}" placeholder="Problem beschreiben …"></div>
        <div class="field"><span class="flabel">Meinungen</span>${c.opinions.map((o, i) => `<div class="est" data-op="${i}"><div class="hd"><input type="text" value="${esc(strip(o.title))}" aria-label="Bezeichnung der Meinung" placeholder="z. B. h. M., Rspr., a. A."><label class="radio-row"><input type="checkbox" ${o.highlight ? 'checked' : ''}>Vorzugswürdig</label><button type="button" class="iconbtn" data-rm="${i}" aria-label="Meinung entfernen" data-tip="Meinung entfernen">${I.trash}</button></div><div style="margin-top:8px">${rich('eo' + i, o.content, true, 'Argumente dieser Meinung …')}</div></div>`).join('')}<button type="button" class="btn sm" id="ao" style="align-self:flex-start">${I.plus}Meinung hinzufügen</button></div>
        <div class="field"><span class="flabel">Fallbezug</span>${rich('ec', c.case, true)}</div><div class="field"><span class="flabel">Stellungnahme</span>${rich('es', c.solution)}</div>`;
      if (st.type === 'schema') {
        const stepHTML = (steps, path, level) => steps.map((s, i) => { const p = path === '' ? String(i) : path + '.' + i; return `<div class="est" data-path="${p}"><div class="hd"><span class="no">${numLabel(level, i)}</span><input type="text" value="${esc(strip(s.title))}" placeholder="Prüfungsschritt eingeben …" aria-label="Prüfungsschritt ${numLabel(level, i)}">
          <div class="mv"><button type="button" class="iconbtn" data-act="up" aria-label="Nach oben" data-tip="Nach oben">${I.up}</button><button type="button" class="iconbtn" data-act="down" aria-label="Nach unten" data-tip="Nach unten">${I.down}</button><button type="button" class="iconbtn" data-act="out" aria-label="Ausrücken" data-tip="Ausrücken">${I.outdent}</button><button type="button" class="iconbtn" data-act="in" aria-label="Einrücken" data-tip="Einrücken">${I.indent}</button><button type="button" class="iconbtn" data-act="del" aria-label="Schritt löschen" data-tip="Schritt löschen">${I.trash}</button></div></div>
          <div class="nt">${(s.notes || []).map((n, j) => `<div style="margin-top:8px">${rich('n' + p.replace(/\./g, '_') + '_' + j, n, true, 'Anmerkung …')}</div>`).join('')}</div>
          <div class="row"><button type="button" class="btn sm ghost" data-act="note">${I.plus}Anmerkung</button><button type="button" class="btn sm ghost" data-act="sub">${I.plus}Unterpunkt</button></div>
          ${s.subSteps && s.subSteps.length ? `<div class="kids">${stepHTML(s.subSteps, p, level + 1)}</div>` : ''}</div>`; }).join('');
        box.innerHTML = `<div class="field"><label for="et">Titel *</label><input type="text" id="et" value="${esc(strip(c.title))}" placeholder="z. B. Schema: § 242 StGB"></div><div class="field"><span class="flabel">Prüfungsschritte *</span><span class="help">Gliederung automatisch wie bei Constellatio: A → I → 1. → a → aa → aaa</span>${stepHTML(c.steps, '', 1)}<button type="button" class="btn sm" id="as" style="align-self:flex-start">${I.plus}Prüfungsschritt hinzufügen</button></div>`;
        box.querySelectorAll('[data-act]').forEach(btn => btn.onclick = () => {
          collect(); const p = btn.closest('[data-path]').dataset.path; const idx = p.split('.').map(Number); const i = idx[idx.length - 1]; const arr = listAt(idx.slice(0, -1).join('.')); const s = arr[i]; const a = btn.dataset.act;
          if (a === 'up' && i > 0) [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
          if (a === 'down' && i < arr.length - 1) [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]];
          if (a === 'in' && i > 0) { arr.splice(i, 1); (arr[i - 1].subSteps = arr[i - 1].subSteps || []).push(s); }
          if (a === 'out' && idx.length > 1) { arr.splice(i, 1); listAt(idx.slice(0, -2).join('.')).splice(idx[idx.length - 2] + 1, 0, s); }
          if (a === 'sub') (s.subSteps = s.subSteps || []).push({ title: '', notes: [], subSteps: [] });
          if (a === 'note') (s.notes = s.notes || []).push('');
          if (a === 'del') { arr.splice(i, 1); if (!st.content.steps.length) st.content.steps.push({ title: '', notes: [], subSteps: [] }); }
          dirty = true; hideTip(); drawBody();
        });
        q('#as').onclick = () => { collect(); c.steps.push({ title: '', notes: [], subSteps: [] }); dirty = true; drawBody(); };
      }
      if (st.type === 'problem') { q('#ao').onclick = () => { collect(); c.opinions.push({ title: '', content: '', highlight: false }); dirty = true; drawBody(); }; box.querySelectorAll('[data-rm]').forEach(x => x.onclick = () => { collect(); c.opinions.splice(+x.dataset.rm, 1); dirty = true; hideTip(); drawBody(); }); }
      bindRich(box); check();
    };
    B.innerHTML = `<div class="form"><div class="field"><span class="flabel" id="tyl">Typ</span><div class="seg full" role="radiogroup" aria-labelledby="tyl">${Object.entries(TYPE_LBL).map(([k, v]) => `<button type="button" role="radio" aria-checked="${st.type === k}" data-ty="${k}" class="${st.type === k ? 'on' : ''}">${v}</button>`).join('')}</div></div>
      <div class="pair"><div class="field"><span class="flabel" id="setl">Sets</span><div class="withbtn"><button type="button" class="field-trigger" id="setsT" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="setl"><span></span>${I.chevDown}</button><button type="button" class="iconbtn" id="newset" aria-label="Neues Set erstellen" data-tip="Neues Set erstellen">${I.plus}</button></div></div>
      <div class="field"><span class="flabel" id="tagl">Tags</span><button type="button" class="field-trigger" id="tagsT" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="tagl"><span></span>${I.chevDown}</button></div></div>
      <div id="fields" class="pair"></div></div>`;
    setLbl(); tagLbl(); drawBody();
    B.addEventListener('input', () => { dirty = true; check(); }); B.addEventListener('change', () => { dirty = true; check(); });
    q('#setsT').onclick = e => multiPick(e.currentTarget, { placeholder: 'Sets durchsuchen', options: flatTree().map(x => ({ value: x.s.id, label: x.s.name, path: ancestors(x.s.id).map(a => a.name).join(' › ') })), selected: st.sets, onToggle: v => { st.sets.has(v) ? st.sets.delete(v) : st.sets.add(v); dirty = true; setLbl(); } });
    q('#newset').onclick = () => setDialog(null, null, s => { st.sets.add(s.id); dirty = true; setLbl(); });
    q('#tagsT').onclick = e => { const all = [...new Set([...live().flatMap(c => c.tags || []), ...st.tags])].sort((a, b) => a.localeCompare(b, 'de')); multiPick(e.currentTarget, { placeholder: 'Tags durchsuchen oder neu eingeben', options: all.map(t => ({ value: t, label: t })), selected: st.tags, allowNew: true, onToggle: (v, isNew) => { if (isNew) { st.tags.add(v); multiPickRefresh(); } else st.tags.has(v) ? st.tags.delete(v) : st.tags.add(v); dirty = true; tagLbl(); } }); };
    const multiPickRefresh = () => { closePops(); setTimeout(() => q('#tagsT').click(), 120); };
    B.querySelectorAll('[data-ty]').forEach(b => b.onclick = () => { collect(); stash[st.type] = st.content; st.type = b.dataset.ty; st.content = stash[st.type] || (orig?.content?.type === st.type ? plain(orig.content) : blank(st.type)); B.querySelectorAll('[data-ty]').forEach(x => { x.classList.toggle('on', x.dataset.ty === st.type); x.setAttribute('aria-checked', x.dataset.ty === st.type); }); drawBody(); });
    const save = async again => {
      if (!valid()) return; const c = st.content; c.type = st.type;
      if (st.type === 'schema') { const prune = arr => arr.filter(s => strip(s.title) || (s.subSteps || []).length || (s.notes || []).some(strip)).map(s => ({ title: s.title, notes: (s.notes || []).filter(strip), subSteps: prune(s.subSteps || []) })); c.steps = prune(c.steps); }
      if (st.type === 'problem') c.opinions = c.opinions.filter(o => strip(o.title) || strip(o.content));
      const setIds = st.sets.size ? [...st.sets] : [await ensureOhneSet()];
      const card = orig ? { ...orig, type: st.type, content: c, setIds, tags: [...st.tags] } : { id: uid(), type: st.type, content: c, setIds, images: [], tags: [...st.tags], createdAt: new Date().toISOString() };
      S.lastType = st.type; await saveCard(card); toast(orig ? 'Karte gespeichert' : 'Karte erstellt');
      if (again) { st.content = blank(st.type); dirty = false; drawBody(); B.querySelector('[contenteditable],#ep,#et')?.focus(); rerender(); } else { close(); rerender(); }
    };
    q('#sv').onclick = () => save(false); if (q('#snx')) q('#snx').onclick = () => save(true);
    if (q('#dl')) q('#dl').onclick = async () => { orig.deletedAt = new Date().toISOString(); await saveCard(orig); close(); toast('In den Papierkorb gelegt'); rerender(); };
    setTimeout(() => B.querySelector('#eq,#ep,#et')?.focus(), 160);
  }, 'wide');
}

/* ================= Abfrage ================= */
function fmtIvl(ms) { const m = ms / MIN; if (m < 60) return Math.max(1, Math.round(m)) + 'm'; const h = m / 60; if (h < 24) return Math.round(h) + 'h'; const d = h / 24; if (d < 31) return Math.round(d) + 'd'; if (d < 365) return String(+(d / 30.4).toFixed(1)).replace('.', ',') + 'mo'; return String(+(d / 365).toFixed(1)).replace('.', ',') + 'y'; }
function startReview({ scope, cardIds, mode, label }) {
  let pool = cardIds ? cardIds.map(i => S.cards.get(i)).filter(c => c && !c.deletedAt) : scope ? [...new Map(scope.flatMap(id => cardsIn(id, true)).map(c => [c.id, c])).values()] : live();
  if (mode === 'ask') {
    const one = scope && scope.length === 1 ? scope[0] : null; const hasSubs = one && kids(one).length; const own = one ? countsOf(cardsIn(one, false)) : null; const all = countsOf(pool);
    let sc = 'all';
    return modal(`${mhead('Lernen starten', 'Wähle aus, wie du deine Karten lernen möchtest')}<div class="bb"><div class="form" style="gap:20px">
      ${hasSubs ? `<div class="field" role="radiogroup" aria-labelledby="wk"><span class="flabel" id="wk">Welche Karten?</span><label class="radio-row"><input type="radio" name="sc" value="all" checked>Mit allen Untersets (${plural(all.all, 'Karte', 'Karten')})</label><label class="radio-row"><input type="radio" name="sc" value="own">Nur direkt in „${esc(S.sets.get(one).name)}“ (${plural(own.all, 'Karte', 'Karten')})</label></div>` : ''}
      <div class="items" role="list"><button class="item" data-m="sr" role="listitem" ${all.due + all.nw ? '' : 'disabled'}><span class="ic lg">${I.repeat}</span><span><b>Spaced-Repetition-Modus</b><small id="srinfo">${all.due + newAllowed(all.nw)} Karten fällig oder neu. Jede Karte kommt wieder, kurz bevor du sie vergisst.</small></span></button>
      <button class="item" data-m="manual" role="listitem"><span class="ic lg">${I.cardsNav}</span><span><b>Manueller Modus</b><small id="mninfo">Alle ${all.all} Karten nacheinander, in deinem Tempo.</small></span></button></div></div></div>`, (r, close) => {
      r.querySelectorAll('input[name=sc]').forEach(i => i.onchange = () => { sc = i.value; const p = sc === 'own' ? cardsIn(one, false) : pool; const c = countsOf(p); r.querySelector('#srinfo').textContent = `${c.due + newAllowed(c.nw)} Karten fällig oder neu. Jede Karte kommt wieder, kurz bevor du sie vergisst.`; r.querySelector('#mninfo').textContent = `Alle ${c.all} Karten nacheinander, in deinem Tempo.`; r.querySelector('[data-m=sr]').disabled = !(c.due + c.nw); });
      r.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { close(); const p = sc === 'own' ? cardsIn(one, false) : pool; startReview({ cardIds: p.map(c => c.id), mode: b.dataset.m, label }); });
    });
  }
  let queue;
  if (mode === 'sr') { const due = pool.filter(isDue).sort((a, b) => Date.parse(a.srs.due) - Date.parse(b.srs.due)); const nw = pool.filter(isNew).sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || '')).slice(0, newAllowed(Infinity)); queue = [...due, ...nw].map(c => c.id); }
  else queue = pool.sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || '')).map(c => c.id);
  if (!queue.length) { review = null; drawSide(); main.innerHTML = topbar('Karteikarten', esc(label || 'Wiederholen'), '') + `<div class="card donecard"><span class="ic lg">${I.checkCircle}</span><h2>Alles erledigt</h2><p class="sub">Für heute sind keine Karten fällig.</p><button class="btn pri" data-go="start" style="margin-top:12px">Zur Startseite</button></div>`; bindTop(); return; }
  parked = null; review = { all: !scope && !cardIds, mode, label, queue, learning: [], done: 0, cur: null, phase: 'front', answer: '', shown: 0, anim: null, pct: 0, h: location.hash.slice(1) || 'start' };
  window.scrollTo(0, 0); nextCard();
}
function nextCard() {
  const r = review; const now = Date.now(); r.learning.sort((a, b) => a.at - b.at); let id = null;
  if (r.learning.length && r.learning[0].at <= now) id = r.learning.shift().id; else if (r.queue.length) id = r.queue.shift(); else if (r.learning.length) id = r.learning.shift().id;
  if (!id) return finishReview();
  r.cur = S.cards.get(id); r.phase = 'front'; r.answer = ''; r.shown = 0; r.anim = null; drawSide(); drawReview(); window.scrollTo(0, 0);
}
function finishReview() { const r = review; review = null; drawSide(); main.innerHTML = topbar('Karteikarten', esc(r.label || 'Wiederholen'), '') + `<div class="card donecard"><span class="ic lg">${I.checkCircle}</span><h2>Geschafft</h2><p class="sub">${plural(r.done, 'Karte', 'Karten')} abgefragt.</p><div class="acts" style="justify-content:center;margin-top:12px;gap:8px"><button class="btn" data-go="sets">Zu den Sets</button><button class="btn pri" data-go="start">Zur Startseite</button></div></div>`; bindTop(); }
function drawReview() {
  appEl.classList.remove('noside');
  const r = review, c = r.cur, x = c.content || {}, t = x.type || 'standard';
  const left = r.queue.length + r.learning.length + 1, tot = r.done + left; const pct = r.done / tot * 100;
  const steps = t === 'schema' ? flatSteps(x.steps) : [];
  let back = '';
  if (r.phase !== 'front') back = t === 'schema' ? `<div class="sch">${schemaHTML(x.steps, r.phase === 'steps' ? r.shown : Infinity, 1, { n: 0 }, r.anim === 'step' ? r.shown - 1 : -1)}</div>` + (r.phase === 'back' ? `<div class="rich">${imgsHTML(c)}</div>` : '') : backHTML(c);
  const pv = r.mode === 'sr' && r.phase === 'back' ? (r.pv && r.pvId === c.id ? r.pv : (r.pvId = c.id, r.pv = preview(c))) : null; const now = Date.now(); const lbl = ['', 'Nochmal', 'Schwer', 'Gut', 'Einfach'];
  const revealLbl = t === 'schema' ? 'Prüfungsschritte anzeigen' : t === 'problem' ? 'Meinungen anzeigen' : 'Antwort anzeigen';
  const kb = '<span class="kb">Leertaste</span>';
  let bar;
  if (r.phase === 'front') bar = `<button class="btn pri" id="rv">${revealLbl}${kb}</button>`;
  else if (r.phase === 'steps') bar = r.shown < steps.length ? `<button class="btn pri" id="ns">Nächster Schritt${kb}</button>` : `<button class="btn pri" id="sr">Bewertung anzeigen${kb}</button>`;
  else if (r.mode === 'sr') bar = `<div class="rate ${r.anim ? 'anim-in' : ''}">${[1, 2, 3, 4].map(g => `<button class="r${g}" data-g="${g}"><span class="l1"><i></i>${lbl[g]}</span><span class="l2">${fmtIvl(Date.parse(pv[g].due) - now)}<span class="kb">${g}</span></span></button>`).join('')}</div>`;
  else bar = `<button class="btn" id="mg">Später nochmal</button><button class="btn pri" id="mn">Weiter${kb}</button>`;
  const sub = r.mode === 'sr' ? 'Wiederhole deine fälligen Karten und bewerte, wie gut du sie wusstest.' : 'Alle Karten nacheinander, in deinem Tempo.';
  const old = $('#ans'); if (old) r.answer = old.value;
  main.innerHTML = topbar('Karteikarten', esc(r.label || 'Alle Karten'), sub, '<button class="btn" id="ex">Beenden</button>')
  + `<div class="review"><div class="card ${r.phase !== 'back' ? 'click' : ''}" id="rc"><div class="cbar"><div class="cnt"><b>${r.done + 1} / ${tot}</b><div class="prog" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><i style="transform:translateX(-${100 - (r.pct || pct)}%)"></i></div></div><div class="acts"><button class="iconbtn" id="inf" aria-label="Details zur Karte" data-tip="Details zur Karte">${I.info}</button><button class="iconbtn" id="ed" aria-label="Karte bearbeiten" data-tip="Karte bearbeiten">${I.pen}</button></div></div>
    <div class="cbody"><div class="front">${frontHTML(c)}</div>${r.phase !== 'front' ? `<div class="back ${r.anim === 'back' || (r.anim === 'step' && r.shown === 1) ? 'anim-in' : ''}">${back}</div>` : ''}</div></div>
    <div class="actbar">${bar}</div>
    <textarea id="ans" placeholder="Platz für deine Überlegungen, bevor du dir die Lösung anzeigen lässt." aria-label="Deine Überlegungen">${esc(r.answer)}</textarea></div>`;
  const bar$ = main.querySelector('.prog i'); requestAnimationFrame(() => requestAnimationFrame(() => { if (bar$) bar$.style.transform = `translateX(-${100 - pct}%)`; })); r.pct = pct;
  bindTop(); r.anim = null; if (appEl.classList.contains('cp-open')) drawCPanel();
  $('#ex').onclick = () => { const d = r.done; review = null; render(); if (d) toast(`${plural(d, 'Karte', 'Karten')} abgefragt, Fortschritt gespeichert`); };
  $('#ed').onclick = () => editor(c.id); $('#inf').onclick = () => cardInfo(c.id);
  const reveal = () => { if (t === 'schema' && steps.length) { r.phase = 'steps'; r.shown = 1; r.anim = 'step'; if (r.mode !== 'sr' && steps.length === 1) r.phase = 'back'; } else { r.phase = 'back'; r.anim = 'back'; } drawReview(); };
  const nextStep = () => { r.shown++; r.anim = 'step'; if (r.mode !== 'sr' && r.shown >= steps.length) r.phase = 'back'; drawReview(); };
  const toRate = () => { r.phase = 'back'; r.anim = 'rate'; drawReview(); };
  const primary = () => (r.phase === 'front' ? reveal() : r.phase === 'steps' ? (r.shown < steps.length ? nextStep() : toRate()) : null);
  r.primary = primary;
  if ($('#rv')) $('#rv').onclick = reveal; if ($('#ns')) $('#ns').onclick = nextStep; if ($('#sr')) $('#sr').onclick = toRate;
  $('#rc').onclick = e => { if (e.target.closest('button,a') || getSelection().toString()) return; primary(); };
  main.querySelectorAll('[data-g]').forEach(b => b.onclick = () => rate(+b.dataset.g));
  if ($('#mn')) $('#mn').onclick = () => { r.done++; nextCard(); };
  if ($('#mg')) $('#mg').onclick = () => { r.queue.splice(Math.min(5, r.queue.length), 0, c.id); r.done++; nextCard(); };
}
function rate(g) {
  const r = review; const c = S.cards.get(r.cur.id) || r.cur; const was = isNew(c); const ns = (r.pv && r.pvId === c.id ? r.pv : preview(c))[g]; r.pv = null; r.pvId = null; c.srs = { ...ns, last_rating: g };
  r.answer = '';
  const k = dayKey(); const s = S.stats[k] = S.stats[k] || { reviews: 0, newCards: 0, again: 0, hard: 0, good: 0, easy: 0 };
  s.reviews++; if (was) s.newCards++; s[['', 'again', 'hard', 'good', 'easy'][g]]++; r.done++;
  const dueMs = Date.parse(ns.due); if (dueMs - Date.now() < 60 * MIN) r.learning.push({ id: c.id, at: dueMs });
  saveCard(c); saveStats(k); $('#ans') && ($('#ans').value = ''); nextCard();
}
document.addEventListener('keydown', e => {
  if (!review || anyOverlay()) return; const r = review;
  if (e.target.matches('textarea,input,[contenteditable]')) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && r.phase !== 'back') { e.preventDefault(); r.primary && r.primary(); } return; }
  if (e.target.matches('button') && e.key === 'Enter') return;
  if (r.phase !== 'back' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); r.primary && r.primary(); }
  else if (r.phase === 'back' && r.mode === 'sr' && /^[1-4]$/.test(e.key)) { e.preventDefault(); rate(+e.key); }
  else if (r.phase === 'back' && r.mode !== 'sr' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); $('#mn')?.click(); }
});

/* ================= Fälle (Ordner und Seiten im Stil von Notion) ================= */
let CA = 'faelle';
const NP = () => (CA === 'lernstoff' ? 'stoff-' : 'fall-');
const RN = () => CA;
const AL = () => CA === 'lernstoff' ? { root: 'Lernstoff', all: 'Lernstoff', icon: I.book, sub: 'Deine Zusammenfassungen aus Vorlesung und AG, geordnet nach Fach und Stunde.', empty: 'Noch kein Lernstoff', emptyP: 'Lege Ordner für deine Fächer an, zum Beispiel „Sachenrecht“ mit „Vorlesung“ und „AG“, und darin eine Seite pro Stunde.', emptyF: 'Lege hier eine Seite für eine Stunde oder einen weiteren Ordner an.', hint: 'Lege deinen ersten Ordner an, zum Beispiel „Sachenrecht“.' } : { root: 'Fälle', all: 'Alle Fälle', icon: I.gavel, sub: 'Löse Fälle und halte Sachverhalt, Lösungsskizze und Lösung zusammen fest.', empty: 'Noch keine Fälle', emptyP: 'Lege Ordner wie „Zivilrecht“ oder „Strafrecht“ an und darin Seiten für deine Fälle.', emptyF: 'Lege hier eine Seite für einen Fall oder einen weiteren Ordner an.', hint: 'Lege deinen ersten Ordner an, zum Beispiel „Zivilrecht“.' };
const nodeFrom = r => ({ area: r.area || 'faelle', id: r.id, parentId: r.parent_id || null, kind: r.kind, title: r.title || '', content: r.content || null, position: r.position || 0, createdAt: r.created_at, updatedAt: r.updated_at, doneAt: r.done_at || null });
const nodeRow = n => ({ area: n.area || CA, id: n.id, parent_id: n.parentId || null, kind: n.kind, title: n.title || '', content: n.content || null, position: n.position || 0, created_at: n.createdAt || new Date().toISOString(), updated_at: n.updatedAt || new Date().toISOString(), done_at: n.doneAt || null });
function saveNode(n) { n.updatedAt = new Date().toISOString(); S.nodes.set(n.id, n); return write(() => ok(S.db.from('case_nodes').upsert(nodeRow(n)))); }
/* Fälle abhaken */
const isFall = n => !!n && n.kind === 'page' && (n.area || 'faelle') === 'faelle';
const allFaelle = () => [...S.nodes.values()].filter(isFall);
const fallPath = n => nanc(n.id).map(ntitle).join(' › ');
function fallOrder() { const o = new Map(); let i = 0; const kids = pid => [...S.nodes.values()].filter(x => (x.area || 'faelle') === 'faelle' && (x.parentId || null) === pid).sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'folder' ? -1 : 1) || (a.position - b.position) || (a.title || '').localeCompare(b.title || '', 'de')); const walk = pid => kids(pid).forEach(x => { o.set(x.id, i++); if (x.kind === 'folder') walk(x.id); }); walk(null); return o; }
const doneBtn = (n, cls = '') => `<button class="donebtn ${n.doneAt ? 'on' : ''} ${cls}" data-done="${esc(n.id)}" role="checkbox" aria-checked="${!!n.doneAt}" data-tip="${n.doneAt ? 'Als offen markieren' : 'Als erledigt abhaken'}"><span class="dc">${I.check}</span><span class="dl">${n.doneAt ? 'Erledigt' : 'Abhaken'}</span></button>`;
function folderProgress(fid) { const ps = allFaelle().filter(p => nanc(p.id).some(a => a.id === fid)); return ps.length ? `<span class="prog ${ps.every(p => p.doneAt) ? 'full' : ''}">${ps.filter(p => p.doneAt).length} von ${ps.length} erledigt</span>` : '<span class="muted">–</span>'; }
function setDone(id, v) {
  const n = S.nodes.get(id); if (!isFall(n)) return;
  n.doneAt = v ? new Date().toISOString() : null;
  document.querySelectorAll(`[data-done="${CSS.escape(id)}"]`).forEach(b => { b.classList.toggle('on', v); b.setAttribute('aria-checked', v); b.dataset.tip = v ? 'Als offen markieren' : 'Als erledigt abhaken'; const dl = b.querySelector('.dl'); if (dl) dl.textContent = v ? 'Erledigt' : 'Abhaken'; if (v) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } });
  hideTip(); toast(v ? `„${ntitle(n)}“ ist erledigt` : `„${ntitle(n)}“ ist wieder offen`);
  const row = document.querySelector(`#hcases [data-hrow="${CSS.escape(id)}"]`);
  const hadFocus = row && row.contains(document.activeElement); const idx = row ? [...row.parentNode.querySelectorAll('[data-hrow]')].indexOf(row) : -1;
  const refocus = () => { if (!hadFocus) return; const bs = [...document.querySelectorAll('#hcases [data-done]')]; (bs[Math.min(idx, bs.length - 1)] || $('#hcases .btn, #hcases [data-go]') || $('#main'))?.focus?.(); };
  if (row && v) { row.classList.add('leave'); setTimeout(() => { drawHomeCases(); refocus(); }, 260); } else if (document.querySelector('#hcases')) drawHomeCases();
  main.querySelectorAll('[data-prog]').forEach(el => { el.innerHTML = folderProgress(el.dataset.prog); });
  write(() => ok(S.db.from('case_nodes').update({ done_at: n.doneAt }).eq('id', id))).catch(() => { if (!!n.doneAt === v) setDone(id, !v); });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-done]'); if (!b) return; e.preventDefault(); e.stopPropagation(); setDone(b.dataset.done, !b.classList.contains('on')); });
let homeAll = false;
function drawHomeCases() {
  const box = $('#hcases'); if (!box) return;
  const all = allFaelle(); const ord = fallOrder(); const open = all.filter(n => !n.doneAt).sort((a, b) => (ord.get(a.id) ?? 1e9) - (ord.get(b.id) ?? 1e9));
  const shown = homeAll ? open : open.slice(0, 6);
  $('#hcount').innerHTML = all.length ? `<span class="tag ${open.length ? 'due' : 'done'}">${open.length ? `${open.length} offen` : `${I.check}Alle erledigt`}</span>` : '';
  box.innerHTML = !all.length ? `<div class="empty"><span class="ic lg">${I.gavel}</span><h3>Noch keine Fälle</h3><p>Lege unter „Fälle“ deine ersten Fälle an. Hier siehst du dann, welche du noch nicht bearbeitet hast.</p><div class="acts" style="justify-content:center;margin-top:12px"><button class="btn" data-go="faelle">Zu den Fällen</button></div></div>`
    : !open.length ? `<div class="empty"><span class="ic lg">${I.checkCircle}</span><h3>Alle Fälle erledigt</h3><p>Du hast alle ${plural(all.length, 'Fall', 'Fälle')} abgehakt.</p></div>`
    : `<div class="th g-hcase"><span>Fall</span><span class="hide">Ordner</span><span class="hide">Erstellt</span><span>Status</span></div>${shown.map(n => `<div class="tw g-hcase" data-hrow="${esc(n.id)}"><button class="nm" data-hopen="${esc(n.id)}"><span class="ic">${I.fileText}</span><span>${esc(ntitle(n))}</span></button><span class="small muted hide ell">${esc(fallPath(n) || 'Oberste Ebene')}</span><span class="small muted hide">${fmtWhen(n.createdAt)}</span><span>${doneBtn(n)}</span></div>`).join('')}${open.length > 6 ? `<button class="tmore ${homeAll ? 'up' : ''}" id="hmore">${homeAll ? 'Weniger anzeigen' : `Alle ${open.length} offenen Fälle anzeigen`}${I.chevDown}</button>` : ''}`;
  box.querySelectorAll('[data-hopen]').forEach(b => b.onclick = () => { CA = 'faelle'; go('fall-' + b.dataset.hopen); });
  if ($('#hmore')) $('#hmore').onclick = () => { homeAll = !homeAll; drawHomeCases(); };
}
function delNode(id) { S.nodes.delete(id); return write(() => ok(S.db.from('case_nodes').delete().eq('id', id))); }
const nkids = pid => [...S.nodes.values()].filter(n => (n.area || 'faelle') === CA && (n.parentId || null) === (pid || null)).sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'folder' ? -1 : 1) || (a.position - b.position) || (a.title || '').localeCompare(b.title || '', 'de'));
const ndesc = id => [id, ...nkids(id).flatMap(k => ndesc(k.id))];
function nanc(id) { const p = []; let n = S.nodes.get(S.nodes.get(id)?.parentId); let g = 0; while (n && g++ < 60) { p.unshift(n); n = S.nodes.get(n.parentId); } return p; }
const ntitle = n => n.title || (n.kind === 'folder' ? 'Neuer Ordner' : 'Ohne Titel');
const BOX = {
  sachverhalt: { label: 'Sachverhalt', icon: () => I.fileText, fold: false },
  skizze: { label: 'Lösungsskizze', icon: () => I.sch, fold: true },
  loesung: { label: 'Lösung', icon: () => I.checkCircle, fold: true },
  hinweis: { label: 'Hinweis', icon: () => I.info, fold: false },
  kern: { label: 'Das Wichtigste', icon: () => I.star, fold: false },
  definition: { label: 'Definition', icon: () => I.quote, fold: false },
  beispiel: { label: 'Beispiel', icon: () => I.ab, fold: false },
  streit: { label: 'Streitstand', icon: () => I.prob, fold: false },
  norm: { label: 'Norm', icon: () => I.sch, fold: false },
};
const blankPage = () => CA === 'lernstoff' ? { blocks: [{ id: uid(), type: 'box', kind: 'kern', html: '' }, { id: uid(), type: 'text', html: '' }] } : { blocks: [{ id: uid(), type: 'box', kind: 'sachverhalt', html: '', q: '' }, { id: uid(), type: 'text', html: '' }, { id: uid(), type: 'box', kind: 'skizze', html: '' }, { id: uid(), type: 'box', kind: 'loesung', html: '' }] };
const fmtWhen = iso => { if (!iso) return '–'; const d = new Date(iso); const t = new Date(); const y = new Date(); y.setDate(t.getDate() - 1); const hm = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); if (d.toDateString() === t.toDateString()) return 'Heute, ' + hm; if (d.toDateString() === y.toDateString()) return 'Gestern, ' + hm; return d.toLocaleDateString('de-DE', { day: 'numeric', month: 'short', year: 'numeric' }); };

/* Seitenleiste im Bereich Fälle */
function caseTreeNode(n, active) {
  const k = nkids(n.id).length; const op = S.copen.has(n.id); const fold = n.kind === 'folder';
  return `<li><button class="nv ${n.id === active ? 'on' : ''}" data-node="${esc(n.id)}" title="${esc(ntitle(n))}">${fold ? (op && k ? I.folderOpen : I.folder) : I.fileText}<span>${esc(ntitle(n))}</span></button>${k ? `<button class="tg" data-ctog="${esc(n.id)}" aria-expanded="${op}" aria-label="${esc(ntitle(n))}: Inhalt">${I.chevDown}</button>` : ''}${k && op ? `<ul>${nkids(n.id).map(x => caseTreeNode(x, active)).join('')}</ul>` : ''}</li>`;
}
function bindCaseTree(root) {
  root.querySelectorAll('[data-ctog]').forEach(b => b.onclick = e => {
    e.stopPropagation(); const id = b.dataset.ctog; const li = b.closest('li'); const open = !S.copen.has(id);
    open ? S.copen.add(id) : S.copen.delete(id); b.setAttribute('aria-expanded', open);
    const n = S.nodes.get(id); if (n.kind === 'folder') li.querySelector(':scope > .nv svg').outerHTML = open ? I.folderOpen : I.folder;
    if (open) { const r = route(); li.insertAdjacentHTML('beforeend', `<ul>${nkids(id).map(x => caseTreeNode(x, r.id)).join('')}</ul>`); bindCaseTree(li.querySelector(':scope > ul')); } else li.querySelector(':scope > ul')?.remove();
  });
  root.querySelectorAll('[data-node]').forEach(b => b.onclick = () => { appEl.classList.remove('open'); go(NP() + b.dataset.node); });
}
function drawCaseSide(r) {
  const active = r.v === 'fall' ? r.id : null; if (active && S.clast !== active) { nanc(active).forEach(a => S.copen.add(a.id)); S.clast = active; }
  const recent = [...S.nodes.values()].filter(n => n.kind === 'page' && (n.area || 'faelle') === CA).sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || '')).slice(0, 3);
  side.innerHTML = `<div class="hd"><b>§§ Herrmann</b><button class="iconbtn" id="col" aria-label="Menü ausblenden" data-tip="Menü ausblenden">${I.sideCollapse}</button></div>
  <div class="scroll">
    <div class="grp"><button class="nv mob" data-go="home">${I.home}<span>Übersicht</span></button><button class="nv mob" data-go="start" data-cards="1">${I.cardsNav}<span>Karteikarten</span></button>${CA === 'lernstoff' ? `<button class="nv mob" data-go="faelle">${I.gavel}<span>Fälle</span></button>` : `<button class="nv mob" data-go="lernstoff">${I.book}<span>Lernstoff</span></button>`}<button class="nv mob" data-go="claude">${I.sparkles}<span>Claude</span></button><button class="nv mob" data-go="plan">${I.calendar}<span>Lernplaner</span></button><button class="nv mob" data-go="timer">${I.hourglass}<span>Timer</span></button><button class="nv ${r.v === 'faelle' ? 'on' : ''}" data-go="${RN()}">${AL().icon}<span>${AL().all}</span></button><button class="nv" id="cnp">${I.plus}<span>Neue Seite</span></button></div>
    <div class="grp"><div class="lb"><span>Zuletzt bearbeitet</span></div>${recent.length ? `<ul class="tree">${recent.map(n => `<li><button class="nv ${n.id === active ? 'on' : ''}" data-node="${esc(n.id)}">${I.fileText}<span>${esc(ntitle(n))}</span></button></li>`).join('')}</ul>` : '<p class="hint">Noch keine Seiten.</p>'}</div>
    <div class="grp"><div class="lb"><span>Ordner</span><button id="cx" aria-label="Alle aufklappen" data-tip="${S.copen.size ? 'Alle zuklappen' : 'Alle aufklappen'}">${I.expandAll}</button><button id="cnf" aria-label="Ordner erstellen" data-tip="Ordner erstellen">${I.plus}</button></div>${nkids(null).length ? `<ul class="tree">${nkids(null).map(n => caseTreeNode(n, active)).join('')}</ul>` : `<p class="hint">${AL().hint}</p>`}</div>
  </div>
  <div class="ft"><button class="nv" data-go="einstellungen">${I.gear}<span>Einstellungen</span></button></div>`;
  $('#col').onclick = () => { if (innerWidth <= 900) appEl.classList.remove('open'); else setCollapsed(true); };
  $('#cnf').onclick = () => folderDialog(null, curFolder());
  $('#cnp').onclick = () => newPage(curFolder());
  $('#cx').onclick = () => { if (S.copen.size) S.copen.clear(); else S.nodes.forEach((n, id) => { if (nkids(id).length) S.copen.add(id); }); drawSide(); };
  bindCaseTree(side);
}
function curFolder() { const r = route(); if (r.v !== 'fall') return null; const n = S.nodes.get(r.id); return n ? (n.kind === 'folder' ? n.id : n.parentId) : null; }

/* Ordner anlegen, umbenennen, verschieben, löschen */
function folderDialog(id, parentId) {
  const n = id ? S.nodes.get(id) : null;
  modal(`${mhead(n ? (n.kind === 'folder' ? 'Ordner umbenennen' : 'Seite umbenennen') : 'Ordner erstellen', n ? '' : (CA === 'lernstoff' ? 'Ordner bündeln deinen Lernstoff, z. B. nach Fach, Vorlesung und AG.' : 'Ordner bündeln deine Fälle.') + ' In einem Ordner kannst du weitere Ordner und Seiten anlegen.')}<div class="bb"><div class="field"><label for="fn">Name *</label><input type="text" id="fn" value="${esc(n ? n.title : '')}" placeholder="z. B. ${CA === 'lernstoff' ? 'Sachenrecht' : 'Zivilrecht'}"></div></div>
  <div class="bf"><button class="btn" data-close>Abbrechen</button><button class="btn pri" id="fok" ${n ? '' : 'disabled'}>${n ? 'Speichern' : 'Erstellen'}</button></div>`, (r, close) => {
    const inp = r.querySelector('#fn'); const okb = r.querySelector('#fok'); setTimeout(() => { inp.focus(); inp.select(); });
    inp.oninput = () => { okb.disabled = !inp.value.trim(); };
    const ok = async () => { const t = inp.value.trim(); if (!t) return; close();
      if (n) { n.title = t; await saveNode(n); toast('Gespeichert'); }
      else { const sib = nkids(parentId); const obj = { area: CA, id: uid(), parentId: parentId || null, kind: 'folder', title: t, content: null, position: sib.length ? Math.max(...sib.map(x => x.position || 0)) + 1 : 0, createdAt: new Date().toISOString() }; if (parentId) S.copen.add(parentId); await saveNode(obj); toast('Ordner erstellt'); }
      render(); };
    okb.onclick = ok; inp.onkeydown = e => { if (e.key === 'Enter') ok(); };
  });
}
async function newPage(parentId) {
  const sib = nkids(parentId); const n = { area: CA, id: uid(), parentId: parentId || null, kind: 'page', title: '', content: blankPage(), position: sib.length ? Math.max(...sib.map(x => x.position || 0)) + 1 : 0, createdAt: new Date().toISOString() };
  if (parentId) S.copen.add(parentId); S.freshPage = n.id; await saveNode(n); go(NP() + n.id);
}
function moveNode(id) {
  const n = S.nodes.get(id); const banned = new Set(ndesc(id));
  const folders = []; const walk = (pid, d) => nkids(pid).filter(x => x.kind === 'folder' && !banned.has(x.id)).forEach(x => { folders.push({ n: x, d }); walk(x.id, d + 1); }); walk(null, 0);
  modal(`${mhead(n.kind === 'folder' ? 'Ordner verschieben' : 'Seite verschieben', 'Wähle den Ordner, in den es verschoben werden soll.')}<div class="bb"><div class="cmd" style="border:1px solid var(--border);border-radius:12px;overflow:hidden"><div class="cl" style="max-height:340px"><button class="co" data-mv="">${AL().icon}<span>Oberste Ebene</span></button>${folders.map(f => `<button class="co" data-mv="${esc(f.n.id)}" style="padding-left:${8 + (f.d + 1) * 16}px">${I.folder}<span>${esc(ntitle(f.n))}</span></button>`).join('')}</div></div></div>`, (r, close) => {
    r.querySelectorAll('[data-mv]').forEach(b => b.onclick = async () => { close(); if ((b.dataset.mv || null) === (n.parentId || null)) return; if (route().id === id) flushPage(); n.parentId = b.dataset.mv || null; if (n.parentId) S.copen.add(n.parentId); await saveNode(n); toast('Verschoben'); render(); });
  });
}
async function deleteNode(id) {
  const n = S.nodes.get(id); const all = ndesc(id); const pages = all.filter(x => S.nodes.get(x)?.kind === 'page').length;
  const txt = n.kind === 'folder' ? `„${ntitle(n)}“ wird mit allem darin gelöscht${all.length > 1 ? ` (${plural(all.length - 1, 'Eintrag', 'Einträge')}, davon ${plural(pages, 'Seite', 'Seiten')})` : ''}. Das lässt sich nicht rückgängig machen.` : `Die Seite „${ntitle(n)}“ wird endgültig gelöscht.`;
  if (!await ask(n.kind === 'folder' ? 'Ordner löschen?' : 'Seite löschen?', txt, 'Löschen', true)) return;
  if (route().v === 'fall' && all.includes(route().id) && pageCancel) { pageCancel(); pageSave = null; }
  const parent = n.parentId; for (const x of [...all].reverse()) await delNode(x); toast('Gelöscht');
  if (route().v === 'fall' && all.includes(route().id)) go(parent ? NP() + parent : RN()); else render();
}
function nodeMenu(id, anchor) {
  const n = S.nodes.get(id);
  popMenu(anchor, [
    ...(n.kind === 'folder' ? [{ label: 'Seite erstellen', icon: I.fileText, act: () => newPage(id) }, { label: 'Ordner erstellen', icon: I.folderPlus, act: () => folderDialog(null, id) }] : [{ label: 'Öffnen', icon: I.eye, act: () => go(NP() + id) }]),
    { label: 'Umbenennen', icon: I.pen, act: () => folderDialog(id) }, { label: 'Verschieben', icon: I.folder, act: () => moveNode(id) },
    ...(n.kind === 'page' ? [{ label: 'Duplizieren', icon: I.copy, act: async () => { const c = { ...plain(n), id: uid(), title: (n.title || 'Ohne Titel') + ' (Kopie)', createdAt: new Date().toISOString(), doneAt: null }; await saveNode(c); toast('Seite dupliziert'); render(); } }] : []),
    { sep: 1 }, { label: 'Löschen', icon: I.trash, danger: true, act: () => deleteNode(id) }]);
}

/* Ordneransicht (auch die Startseite „Fälle“) */
function folderView(id) {
  const f = id ? S.nodes.get(id) : null; const list = nkids(id);
  const crumbs = f ? `<a href="#${RN()}">${AL().root}</a>${nanc(id).map(a => `${crumbSep}<a href="#${NP()}${esc(a.id)}">${esc(ntitle(a))}</a>`).join('')}${crumbSep}<b>${esc(ntitle(f))}</b>` : '';
  const nF = list.filter(x => x.kind === 'folder').length, nP = list.length - nF; const fx = CA === 'faelle' ? ' fx' : '';
  main.innerHTML = topbar(f ? '' : AL().root, f ? esc(ntitle(f)) : AL().all, f ? `${plural(nF, 'Ordner', 'Ordner')}, ${plural(nP, 'Seite', 'Seiten')}` : AL().sub, `${f ? `<button class="iconbtn" id="fm" aria-label="Weitere Aktionen">${I.dots}</button>` : ''}<button class="btn" id="nf">${I.folderPlus}Ordner erstellen</button><button class="btn pri" id="np">${I.plus}Seite erstellen</button>`, crumbs)
  + `<div class="tbl">${list.length ? `<div class="th g-node${fx}"><span>Name</span><span class="hide">Inhalt</span><span class="hide">Zuletzt bearbeitet</span>${fx ? '<span>Status</span>' : ''}<span></span></div>${list.map(n => { const k = nkids(n.id); return `<div class="tw g-node${fx}"><button class="nm" data-node="${esc(n.id)}"><span class="ic">${n.kind === 'folder' ? I.folder : I.fileText}</span><span>${esc(ntitle(n))}</span></button><span class="small muted hide">${n.kind === 'folder' ? (k.length ? plural(k.length, 'Eintrag', 'Einträge') : 'Leer') : 'Seite'}</span><span class="small muted hide">${fmtWhen(n.updatedAt)}</span>${fx ? (n.kind === 'page' ? `<span>${doneBtn(n)}</span>` : `<span class="small" data-prog="${esc(n.id)}">${folderProgress(n.id)}</span>`) : ''}<div class="acts"><button class="iconbtn" data-nmenu="${esc(n.id)}" aria-label="Weitere Aktionen">${I.dots}</button></div></div>`; }).join('')}`
  : `<div class="empty"><span class="ic lg">${f ? I.folderOpen : AL().icon}</span><h3>${f ? 'Dieser Ordner ist leer' : AL().empty}</h3><p>${f ? AL().emptyF : AL().emptyP}</p><div class="acts" style="justify-content:center;margin-top:12px;gap:8px"><button class="btn" data-e="f">${I.folderPlus}Ordner erstellen</button><button class="btn pri" data-e="p">${I.plus}Seite erstellen</button></div></div>`}</div>`;
  $('#nf').onclick = () => folderDialog(null, id); $('#np').onclick = () => newPage(id);
  main.querySelectorAll('[data-e]').forEach(b => b.onclick = () => b.dataset.e === 'f' ? folderDialog(null, id) : newPage(id));
  if ($('#fm')) $('#fm').onclick = e => nodeMenu(id, e.currentTarget);
  main.querySelectorAll('[data-node]').forEach(b => b.onclick = () => go(NP() + b.dataset.node));
  main.querySelectorAll('[data-nmenu]').forEach(b => b.onclick = () => nodeMenu(b.dataset.nmenu, b));
}

/* Seiten-Editor im Stil von Notion */
let pageSave = null, pageCancel = null;
function flushPage() { if (pageSave) { pageSave(true); } }
const SLASH = [
  { k: 'text', label: 'Text', hint: 'Normaler Absatz', icon: () => I.ab, run: () => document.execCommand('formatBlock', false, 'p') },
  { k: 'h1', label: 'Überschrift 1', hint: 'Große Überschrift', icon: () => I.h1, run: () => document.execCommand('formatBlock', false, 'h1') },
  { k: 'h2', label: 'Überschrift 2', hint: 'Mittlere Überschrift', icon: () => I.h2, run: () => document.execCommand('formatBlock', false, 'h2') },
  { k: 'h3', label: 'Überschrift 3', hint: 'Kleine Überschrift', icon: () => I.h3, run: () => document.execCommand('formatBlock', false, 'h3') },
  { k: 'ul', label: 'Aufzählung', hint: 'Liste mit Punkten', icon: () => I.ul, run: () => document.execCommand('insertUnorderedList') },
  { k: 'ol', label: 'Nummerierung', hint: 'Liste mit Zahlen', icon: () => I.ol, run: () => document.execCommand('insertOrderedList') },
  { k: 'quote', label: 'Zitat', hint: 'Zum Beispiel ein Normtext', icon: () => I.quote, run: () => document.execCommand('formatBlock', false, 'blockquote') },
  { k: 'hr', label: 'Trennlinie', hint: 'Teilt die Seite optisch', icon: () => I.minus, run: () => document.execCommand('insertHTML', false, '<hr><p><br></p>') },
  { k: 'sachverhalt', label: 'Sachverhalt', hint: 'Kasten mit Sachverhalt und Fallfrage', icon: () => I.fileText, box: true },
  { k: 'skizze', label: 'Lösungsskizze', hint: 'Aufklappbarer Kasten', icon: () => I.sch, box: true },
  { k: 'loesung', label: 'Lösung', hint: 'Aufklappbarer Kasten', icon: () => I.checkCircle, box: true },
  { k: 'hinweis', label: 'Hinweis', hint: 'Kasten für Merksätze', icon: () => I.info, box: true },
  { k: 'kern', label: 'Das Wichtigste', hint: 'Kernpunkte der Stunde', icon: () => I.star, box: true },
  { k: 'definition', label: 'Definition', hint: 'Kasten für Definitionen', icon: () => I.quote, box: true },
  { k: 'beispiel', label: 'Beispiel', hint: 'Kasten für Beispiele', icon: () => I.ab, box: true },
  { k: 'streit', label: 'Streitstand', hint: 'Kasten für Meinungsstreit', icon: () => I.prob, box: true },
  { k: 'norm', label: 'Norm', hint: 'Kasten für Gesetzestext', icon: () => I.sch, box: true },
];
function pageView(id) {
  const n = S.nodes.get(id); if (!n.content || !Array.isArray(n.content.blocks)) n.content = blankPage();
  const fresh = S.freshPage === id; S.freshPage = null;
  const openSet = new Set(n.content.blocks.filter(b => b.type === 'box' && (!(BOX[b.kind] || {}).fold || fresh || !strip(b.html))).map(b => b.id));
  const crumbs = `<a href="#${RN()}">${AL().root}</a>${nanc(id).map(a => `${crumbSep}<a href="#${NP()}${esc(a.id)}">${esc(ntitle(a))}</a>`).join('')}${crumbSep}<b id="crumbT">${esc(ntitle(n))}</b>`;
  const blockHTML = b => {
    const ctl = `<div class="bctl"><button class="iconbtn sm" data-badd aria-label="Block darunter einfügen" data-tip="Darunter einfügen">${I.plus}</button><button class="iconbtn sm" data-bmenu aria-label="Block-Menü" data-tip="Verschieben oder löschen">${I.grip}</button></div>`;
    if (b.type === 'box') { const m = BOX[b.kind] || BOX.hinweis; const open = !m.fold || openSet.has(b.id); return `<div class="blk-row" data-b="${esc(b.id)}">${ctl}<section class="cbox k-${b.kind} ${open ? 'open' : ''}"><header ${m.fold ? 'data-fold role="button" tabindex="0"' : ''} aria-expanded="${open}"><span class="ci">${m.icon()}</span><span class="cl">${m.label}</span>${m.fold ? `<span class="ch">${I.chevDown}</span>` : ''}</header><div class="cb"><div class="cbi"><div class="rich ed" contenteditable="true" data-f="html" data-ph="${b.kind === 'sachverhalt' ? 'Sachverhalt einfügen …' : b.kind === 'skizze' ? 'Gliederung der Lösung …' : b.kind === 'loesung' ? 'Ausformulierte Lösung …' : ({ kern: 'Die wichtigsten Punkte der Stunde …', definition: 'Begriff: Definition …', beispiel: 'Beispiel …', streit: 'Problem, Meinungen und Argumente …', norm: 'Normtext …' }[b.kind] || 'Merksatz oder Hinweis …')}">${clean(b.html)}</div>${b.kind === 'sachverhalt' ? `<div class="fq"><span class="fql">Fallfrage</span><div class="rich ed" contenteditable="true" data-f="q" data-ph="Wie ist die Rechtslage?">${clean(b.q)}</div></div>` : ''}</div></div></section></div>`; }
    return `<div class="blk-row" data-b="${esc(b.id)}">${ctl}<div class="rich ed txt" contenteditable="true" data-f="html" data-ph="Schreibe etwas oder tippe „/“ für Befehle …">${clean(b.html)}</div></div>`;
  };
  main.innerHTML = `<div class="top"><button class="iconbtn expand" data-expand aria-label="Menü einblenden" data-tip="Menü einblenden">${I.sideExpand}</button><button class="iconbtn menubtn" id="mb" aria-label="Menü">${I.sideExpand}</button><div class="tl" style="justify-content:center;min-height:32px"><nav class="crumbs" aria-label="Pfad">${crumbs}</nav></div><div class="acts"><span class="savest" id="sst" aria-live="polite">Gespeichert</span>${isFall(n) ? doneBtn(n, 'big') : ''}<button class="iconbtn" id="pm" aria-label="Weitere Aktionen">${I.dots}</button></div></div>
  <article class="npage"><div class="ntitle" contenteditable="true" id="ptitle" data-ph="Ohne Titel" role="textbox" aria-label="Titel">${esc(n.title)}</div><p class="nmeta">Zuletzt bearbeitet ${fmtWhen(n.updatedAt)}</p><div id="blocks">${n.content.blocks.map(blockHTML).join('')}</div><button class="nadd" id="nadd">${I.plus}Block hinzufügen</button></article>`;
  const B = $('#blocks'); const st = $('#sst'); let tm = null, dirty = false;
  const collect = () => { n.title = $('#ptitle').innerText.replace(/\n/g, ' ').trim(); n.content.blocks = $$('.blk-row', B).map(row => { const old = n.content.blocks.find(x => x.id === row.dataset.b) || { id: row.dataset.b }; const o = { ...old }; row.querySelectorAll('[data-f]').forEach(ed => { o[ed.dataset.f] = htmlOf(ed); }); return o; }); };
  const save = async (now = false) => { if (!dirty) return; clearTimeout(tm); const go_ = async () => { dirty = false; collect(); st.textContent = 'Speichert …'; try { await saveNode(n); } catch (e) { dirty = true; if (st.isConnected) st.textContent = 'Nicht gespeichert'; return; } if (st.isConnected) st.textContent = 'Gespeichert'; const c = $('#crumbT'); if (c) c.textContent = ntitle(n); $$(`#side [data-node="${n.id}"] span`).forEach(x => { x.textContent = ntitle(n); }); }; if (now) return go_(); tm = setTimeout(go_, 700); };
  pageSave = now => save(now); pageCancel = () => { clearTimeout(tm); dirty = false; };
  const touch = () => { dirty = true; st.textContent = 'Nicht gespeichert'; save(); };
  const redraw = () => { B.innerHTML = n.content.blocks.map(blockHTML).join(''); bindBlocks(); };
  const insertAfter = (bid, blk) => { collect(); const i = n.content.blocks.findIndex(x => x.id === bid); n.content.blocks.splice(i < 0 ? n.content.blocks.length : i + 1, 0, blk); dirty = true; redraw(); save(); setTimeout(() => B.querySelector(`[data-b="${blk.id}"] [contenteditable]`)?.focus(), 30); };
  const newBlock = k => { const b = k && BOX[k] ? { id: uid(), type: 'box', kind: k, html: '', q: '' } : { id: uid(), type: 'text', html: '' }; openSet.add(b.id); return b; };
  const blockPicker = (anchor, bid) => popMenu(anchor, SLASH.filter(s => s.box || s.k === 'text').map(s => ({ label: s.k === 'text' ? 'Textblock' : s.label + '-Kasten', icon: s.icon(), act: () => insertAfter(bid, newBlock(s.box ? s.k : null)) })), 'start');
  function bindBlocks() {
    B.querySelectorAll('[data-fold]').forEach(h => { const tog = () => { const box = h.closest('.cbox'); const o = !box.classList.contains('open'); box.classList.toggle('open', o); h.setAttribute('aria-expanded', o); const bid = h.closest('.blk-row').dataset.b; o ? openSet.add(bid) : openSet.delete(bid); }; h.onclick = tog; h.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } }; });
    B.querySelectorAll('[data-badd]').forEach(b => b.onclick = () => blockPicker(b, b.closest('.blk-row').dataset.b));
    B.querySelectorAll('[data-bmenu]').forEach(b => b.onclick = () => { const bid = b.closest('.blk-row').dataset.b; const i = n.content.blocks.findIndex(x => x.id === bid); popMenu(b, [
      { label: 'Nach oben', icon: I.up, act: () => { collect(); if (i > 0) { const a = n.content.blocks; [a[i - 1], a[i]] = [a[i], a[i - 1]]; dirty = true; redraw(); save(); } } },
      { label: 'Nach unten', icon: I.down, act: () => { collect(); const a = n.content.blocks; if (i < a.length - 1) { [a[i + 1], a[i]] = [a[i], a[i + 1]]; dirty = true; redraw(); save(); } } },
      { label: 'Duplizieren', icon: I.copy, act: () => { collect(); const c = { ...plain(n.content.blocks[i]), id: uid() }; n.content.blocks.splice(i + 1, 0, c); dirty = true; redraw(); save(); } },
      { sep: 1 }, { label: 'Löschen', icon: I.trash, danger: true, act: () => { collect(); n.content.blocks.splice(i, 1); if (!n.content.blocks.length) n.content.blocks.push(newBlock()); dirty = true; redraw(); save(); } }], 'start'); });
    B.querySelectorAll('[contenteditable]').forEach(ed => { const fix = () => { if (!strip(ed.innerHTML) && !ed.querySelector('img,hr')) ed.innerHTML = ''; }; ed.addEventListener('blur', fix); fix(); });
  }
  bindBlocks();
  const pt = $('#ptitle'); pt.addEventListener('input', touch); pt.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); B.querySelector('[contenteditable]')?.focus(); } });
  pt.addEventListener('paste', e => { e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData.getData('text/plain') || '').replace(/\s+/g, ' ')); });
  B.addEventListener('input', e => { touch(); slashCheck(e.target.closest('[contenteditable]')); });
  B.addEventListener('paste', e => { const html = e.clipboardData.getData('text/html'); if (html) { e.preventDefault(); document.execCommand('insertHTML', false, clean(html)); } });
  $('#nadd').onclick = e => blockPicker(e.currentTarget, n.content.blocks.at(-1)?.id);
  $('#pm').onclick = e => popMenu(e.currentTarget, [{ label: 'Umbenennen', icon: I.pen, act: () => { pt.focus(); getSelection().selectAllChildren(pt); } }, { label: 'Verschieben', icon: I.folder, act: () => { flushPage(); moveNode(id); } }, { label: 'Duplizieren', icon: I.copy, act: async () => { await save(true); const c = { ...plain(n), id: uid(), title: (n.title || 'Ohne Titel') + ' (Kopie)', createdAt: new Date().toISOString(), doneAt: null }; await saveNode(c); toast('Seite dupliziert'); drawSide(); } }, { sep: 1 }, { label: 'Löschen', icon: I.trash, danger: true, act: () => deleteNode(id) }]);
  /* Slash-Befehle */
  let slash = null;
  function slashCheck(ed) {
    if (!ed) return; const sel = getSelection(); if (!sel.rangeCount || !sel.isCollapsed) return closeSlash();
    const r = sel.getRangeAt(0); const node = r.startContainer; if (node.nodeType !== 3) return closeSlash();
    const before = node.textContent.slice(0, r.startOffset); const m = before.match(/(?:^|\s)\/([\wäöüß]*)$/i);
    if (!m) return closeSlash();
    const q = m[1].toLowerCase(); const inBox = !!ed.closest('.cbox'); const items = SLASH.filter(s => (!q || s.label.toLowerCase().includes(q) || s.k.includes(q)));
    if (!items.length) return closeSlash();
    const rect = r.getBoundingClientRect(); const anchor = { getBoundingClientRect: () => rect, setAttribute() {}, contains: () => false };
    if (slash) slash.close();
    const p = popover(anchor, `<div class="menu slash" role="listbox"><div class="mlbl">Blöcke</div>${items.map((s, i) => `<button role="option" data-s="${i}" class="${i === 0 ? 'act' : ''}"><span class="ic">${s.icon()}</span><span><b>${s.label}</b><small>${s.hint}</small></span></button>`).join('')}</div>`, { align: 'start', width: 280 });
    slash = { ...p, items, ed, node, start: r.startOffset - m[1].length - 1, end: r.startOffset, act: 0, inBox };
    p.el.querySelectorAll('[data-s]').forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => runSlash(+b.dataset.s); });
  }
  function closeSlash() { if (slash) { slash.close(); slash = null; } }
  function runSlash(i) {
    const s = slash; if (!s) return; const it = s.items[i]; closeSlash();
    const r = document.createRange(); r.setStart(s.node, Math.max(0, s.start)); r.setEnd(s.node, Math.min(s.node.textContent.length, s.end)); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); document.execCommand('delete');
    if (it.box) { const bid = s.ed.closest('.blk-row').dataset.b; insertAfter(bid, newBlock(it.k)); } else { it.run(); touch(); }
  }
  B.addEventListener('keydown', e => {
    if (!slash) return; const bs = $$('[data-s]', slash.el);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); slash.act = (slash.act + (e.key === 'ArrowDown' ? 1 : -1) + bs.length) % bs.length; bs.forEach((b, i) => b.classList.toggle('act', i === slash.act)); bs[slash.act].scrollIntoView({ block: 'nearest' }); }
    else if (e.key === 'Enter') { e.preventDefault(); runSlash(slash.act); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeSlash(); }
  }, true);
  B.addEventListener('focusout', () => setTimeout(() => { if (!B.contains(document.activeElement)) closeSlash(); }, 150));
  if (fresh) setTimeout(() => pt.focus(), 50);
}
/* Werkzeugleiste beim Markieren von Text (wie in Notion) */
let fmtBar = null;
document.addEventListener('selectionchange', () => {
  const sel = getSelection(); const ed = sel.rangeCount && sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement)?.closest('#blocks [contenteditable]');
  if (!ed || sel.isCollapsed || !String(sel).trim()) { if (fmtBar && !fmtBar.hover) { fmtBar.close(); fmtBar = null; } return; }
  if (fmtBar) { fmtBar.place(); return; }
  const rect = () => sel.rangeCount ? sel.getRangeAt(0).getBoundingClientRect() : new DOMRect();
  const el = document.createElement('div'); el.className = 'pop fbar'; const b = (a, ic, tip) => `<button ${a} aria-label="${tip}" data-tip="${tip}">${ic}</button>`;
  el.innerHTML = `${b('data-c="bold"', I.bold, 'Fett')}${b('data-c="italic"', I.italic, 'Kursiv')}${b('data-c="underline"', I.underline, 'Unterstrichen')}${b('data-c="strikeThrough"', I.strike, 'Durchgestrichen')}<span class="sep"></span>${b('data-h="1"', I.hilite, 'Markieren')}${COLORS.slice(1).map(([nm, c]) => `<button data-col="${c}" aria-label="${nm}" data-tip="${nm}" class="dot"><i style="background:${c}"></i></button>`).join('')}<span class="sep"></span>${b('data-c="removeFormat"', I.clear, 'Formatierung entfernen')}`;
  document.body.append(el);
  const place = () => { const r = rect(); el.style.left = Math.max(8, Math.min(innerWidth - el.offsetWidth - 8, r.left + r.width / 2 - el.offsetWidth / 2)) + 'px'; el.style.top = Math.max(8, r.top - el.offsetHeight - 8) + 'px'; };
  place(); const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 100); };
  fmtBar = { el, close, place, hover: false }; el.onmouseenter = () => { fmtBar && (fmtBar.hover = true); }; el.onmouseleave = () => { fmtBar && (fmtBar.hover = false); };
  el.querySelectorAll('button').forEach(x => { x.onmousedown = e => e.preventDefault(); x.onclick = () => { if (x.dataset.c) document.execCommand(x.dataset.c); else if (x.dataset.h) document.execCommand('hiliteColor', false, '#ffe4cf'); else if (x.dataset.col) document.execCommand('foreColor', false, x.dataset.col); ed.dispatchEvent(new Event('input', { bubbles: true })); }; });
});
function vNode(id) { const n = S.nodes.get(id); if (n.kind === 'folder') folderView(id); else pageView(id); }
function vCases() { folderView(null); }

/* ================= Claude in der App (kostenlos: öffnet Claude mit fertigem Text) ================= */
const reqFrom = r => ({ id: r.id, text: r.text || '', context: r.context || '', status: r.status || 'offen', answer: r.answer || '', createdAt: r.created_at, doneAt: r.done_at });
function saveReq(q) { S.reqs.set(q.id, q); return write(() => ok(S.db.from('claude_requests').upsert({ id: q.id, text: q.text, context: q.context || null, status: q.status, answer: q.answer || null, created_at: q.createdAt, done_at: q.doneAt || null }))); }
function delReq(id) { S.reqs.delete(id); return write(() => ok(S.db.from('claude_requests').delete().eq('id', id))); }
const claudeTarget = () => { try { return localStorage.getItem('pheClaude') || 'desktop'; } catch (e) { return 'desktop'; } };
const setClaudeTarget = v => { try { localStorage.setItem('pheClaude', v); } catch (e) {} };
const MODES = [
  { k: 'frage', label: 'Frage stellen', icon: () => I.std, ph: 'Was möchtest du wissen? Zum Beispiel: Erkläre mir den Unterschied zwischen § 932 und § 935 BGB.' },
  { k: 'karten', label: 'Karten erstellen', icon: () => I.cardsNav, ph: 'Zum Beispiel: Erstelle 8 Karten zu § 823 I BGB im Set „Deliktsrecht“, davon 2 Schemata und 1 Problemkarte.' },
  { k: 'faelle', label: 'Fälle und Ordner', icon: () => I.gavel, ph: 'Zum Beispiel: Lege im Ordner „Zivilrecht“ einen Übungsfall zur Anfechtung an, mit Sachverhalt, Fallfrage, Lösungsskizze und Lösung.' },
  { k: 'website', label: 'Website ändern', icon: () => I.pen, ph: 'Zum Beispiel: Auf der Startseite soll zusätzlich angezeigt werden, wie viele Fälle ich diese Woche bearbeitet habe.' },
];
function appBrief() {
  return `Ich nutze meine eigene Lern-App „§§ Herrmann“ (https://michelherrmann06.github.io/paragraph-herrmann/). Die Daten liegen in Supabase, Projekt-ID xgufigatwredchknozyd, meine user_id ist ${S.uid}. Lege Daten direkt über den Supabase-Connector an (execute_sql) und setze bei jedem INSERT user_id = '${S.uid}' und id = gen_random_uuid()::text.
Tabellen:
- sets(id, user_id, name, parent_id, position) – Sets mit Untersets.
- cards(id, user_id, type, content jsonb, set_ids text[], images text[], tags text[], srs jsonb NULL, created_at, updated_at) – neue Karten mit srs = NULL. Formate von content (Texte als einfaches HTML, z. B. <p>…</p>):
  standard: {"type":"standard","question":"…","answer":"…"}
  schema: {"type":"schema","title":"Schema: …","steps":[{"title":"…","notes":["…"],"subSteps":[…]}]} (Ebenen werden automatisch A → I → 1. → a → aa → aaa nummeriert, also keine Nummern in die Titel schreiben)
  problem: {"type":"problem","problem":"…","opinions":[{"title":"h. M.","content":"…","highlight":true}],"case":"…","solution":"…"}
- case_nodes(id, user_id, area 'faelle'|'lernstoff', parent_id, kind 'folder'|'page', title, content jsonb, position, done_at timestamptz = Fall abgehakt (NULL = noch offen)) – Ordner und Seiten der Bereiche „Fälle“ und „Lernstoff“ (area unbedingt setzen). Seiteninhalt: {"blocks":[{"id":"…","type":"box","kind":"sachverhalt","html":"…","q":"Fallfrage"},{"id":"…","type":"text","html":"…"},{"id":"…","type":"box","kind":"skizze","html":"…"},{"id":"…","type":"box","kind":"loesung","html":"…"}]}; weitere Kästen (type "box", kind): "hinweis", "kern" (Das Wichtigste), "definition", "beispiel", "streit" (Streitstand), "norm".
- claude_requests(id, user_id, text, context, status 'offen'|'erledigt', answer) – Aufträge für Änderungen an der Website.
Schreibe juristisch sauber (deutsches Recht, Gutachtenstil wo passend). Sag mir am Ende kurz, was du angelegt hast; ich lade die App dann neu.`;
}
function pageContext() {
  const r = route(); const lines = [];
  if (review && review.cur) { const c = review.cur; lines.push(`Ich frage gerade die Karte „${titleOf(c)}“ ab (Typ ${TYPE_LBL[c.content?.type || 'standard']}, Set: ${(c.setIds || []).filter(x => S.sets.has(x)).map(pathOf).join('; ') || 'ohne Set'}).`); lines.push('Inhalt der Karte: ' + cardText(c)); const a = $('#ans')?.value?.trim(); if (a) lines.push('Meine eigenen Überlegungen dazu: ' + a); }
  else if (r.v === 'set' && S.sets.has(r.id)) { const own = cardsIn(r.id, false); lines.push(`Ich bin im Set „${pathOf(r.id)}“ (sets.id = ${r.id}; ${own.length} Karten direkt darin, Untersets: ${kids(r.id).map(s => s.name).join(', ') || 'keine'}).`); if (own.length) lines.push('Karten darin (Titel): ' + own.slice(0, 40).map(titleOf).join(' | ')); }
  else if (r.v === 'fall' && S.nodes.has(r.id)) { flushPage(); const n = S.nodes.get(r.id); const bereich = CA === 'lernstoff' ? 'Lernstoff' : 'Fälle'; if (n.kind === 'folder') lines.push(`Ich bin im ${bereich}-Ordner „${ntitle(n)}“ (case_nodes.id = ${n.id}, area '${CA}') (Pfad: ${[...nanc(n.id), n].map(ntitle).join(' › ')}).`); else { lines.push(`Ich bearbeite die ${bereich}-Seite (area '${CA}') „${ntitle(n)}“ (Ordner: ${nanc(n.id).map(ntitle).join(' › ') || 'oberste Ebene'}, case_nodes.id = ${n.id})${isFall(n) ? (n.doneAt ? ' – als erledigt abgehakt' : ' – noch nicht erledigt') : ''}.`); (n.content?.blocks || []).forEach(b => { const t = strip(b.html); const lbl = b.type === 'box' ? (BOX[b.kind]?.label || 'Kasten') : 'Text'; if (t) lines.push(`${lbl}: ${t}`); if (b.kind === 'sachverhalt' && strip(b.q)) lines.push('Fallfrage: ' + strip(b.q)); }); } }
  else if (r.v === 'karten') lines.push('Ich bin in „Meine Karten“.');
  return lines.join('\n').slice(0, 6000);
}
function cardText(c) { const x = c.content || {}; if (x.type === 'schema') return `${strip(x.title)} – Prüfungsschritte: ${flatSteps(x.steps).map(s => strip(s.title)).filter(Boolean).join('; ')}`; if (x.type === 'problem') return `Problem: ${strip(x.problem)}. Meinungen: ${(x.opinions || []).map(o => `${strip(o.title)}: ${strip(o.content)}`).join(' / ')}${strip(x.solution) ? '. Stellungnahme: ' + strip(x.solution) : ''}`; return `Frage: ${strip(x.question)} – Antwort: ${strip(x.answer)}`; }
function buildPrompt(mode, text, ctx) {
  const head = { frage: 'Ich habe eine Frage zu meinem Jurastudium.', karten: 'Bitte erstelle Karteikarten in meiner Lern-App.', faelle: 'Bitte lege Fälle bzw. Ordner im Bereich „Fälle“ meiner Lern-App an.', website: 'Ich möchte meine Lern-App ändern.' }[mode] || '';
  const brief = mode === 'frage' ? '' : `\n\n---\n${appBrief()}`; const room = Math.max(1500, 9000 - brief.length - head.length);
  const t = text.trim().slice(0, room); const c = ctx ? ctx.slice(0, Math.max(0, room - t.length - 30)) : '';
  return `${head}\n\n${t}${c ? `\n\nKontext aus der App:\n${c}` : ''}${brief}`;
}
function openClaude(prompt) {
  const q = encodeURIComponent(prompt); const desk = claudeTarget() === 'desktop';
  try { navigator.clipboard?.writeText(prompt).catch(() => {}); } catch (e) {}
  if (desk) { const a = document.createElement('a'); a.href = 'claude://claude.ai/new?q=' + q; document.body.append(a); a.click(); a.remove(); toast('Claude-App wird geöffnet. Der Text ist auch in der Zwischenablage.'); }
  else { window.open('https://claude.ai/new?q=' + q, '_blank', 'noopener'); toast('Claude wird in einem neuen Tab geöffnet.'); }
}
async function sendToClaude(mode, text, ctx) {
  if (!text.trim()) return false;
  if (mode === 'website') { const q = { id: uid(), text: text.trim(), context: ctx || '', status: 'offen', createdAt: new Date().toISOString() }; await saveReq(q); toast('Auftrag gespeichert. Schreib Claude im Chat „Aufträge abarbeiten“.'); if (route().v === 'claude') vClaude(); return true; }
  openClaude(buildPrompt(mode, text, ctx)); return true;
}
const targetSeg = () => `<div class="seg" role="radiogroup" aria-label="Claude öffnen in">${[['desktop', 'Desktop-App'], ['browser', 'Browser']].map(([k, l]) => `<button data-tgt="${k}" role="radio" aria-checked="${claudeTarget() === k}" class="${claudeTarget() === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;
function bindTarget(root) { root.querySelectorAll('[data-tgt]').forEach(b => b.onclick = () => { setClaudeTarget(b.dataset.tgt); $$('[data-tgt]').forEach(x => { x.classList.toggle('on', x.dataset.tgt === b.dataset.tgt); x.setAttribute('aria-checked', x.dataset.tgt === b.dataset.tgt); }); }); }
function composerHTML(id, mode, compact = false) {
  const m = MODES.find(x => x.k === mode) || MODES[0];
  return `<div class="cchips" role="radiogroup" aria-label="Art der Anfrage">${MODES.map(x => `<button class="chip ${x.k === m.k ? 'on' : ''}" data-mode="${x.k}" role="radio" aria-checked="${x.k === m.k}">${x.icon()}${x.label}</button>`).join('')}</div>
  <div class="cmp"><textarea id="${id}" rows="${compact ? 4 : 5}" placeholder="${esc(m.ph)}" aria-label="Nachricht an Claude"></textarea><div class="cmpf"><span class="small muted">${m.k === 'website' ? 'Wird als Auftrag gespeichert.' : 'Strg + Enter zum Senden'}</span><button class="btn pri sm" data-send>${m.k === 'website' ? I.plus + 'Auftrag speichern' : I.sparkles + 'In Claude öffnen'}</button></div></div>`;
}
function bindComposer(root, id, getMode, setMode, ctxFn, after) {
  root.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => setMode(b.dataset.mode));
  const ta = root.querySelector('#' + id); const send = async () => { const ok_ = await sendToClaude(getMode(), ta.value, ctxFn()); if (ok_) { ta.value = ''; after && after(); } };
  root.querySelector('[data-send]').onclick = send; ta.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } };
}
/* Seite „Claude“ */
function vClaude() {
  const list = [...S.reqs.values()].sort((a, b) => (a.status === b.status ? 0 : a.status === 'offen' ? -1 : 1) || (b.createdAt || '').localeCompare(a.createdAt || ''));
  const open = list.filter(q => q.status === 'offen').length;
  main.innerHTML = topbar('Claude', 'Claude fragen', 'Stell Fragen, lass Karten oder Fälle anlegen oder gib Aufträge für die Website. Claude öffnet sich mit deiner Nachricht schon ausgefüllt.', '')
  + `<div class="blk"><div class="stat ccard">${composerHTML('cq', S.cmode || 'frage')}</div>
    <div class="cinfo"><span class="small muted">Claude öffnen in</span>${targetSeg()}</div></div>
  <div class="blk"><div class="shd"><h2>Aufträge für die Website</h2>${open ? `<span class="tag due">${plural(open, 'offen', 'offen')}</span>` : ''}</div>
  <div class="tbl">${list.length ? `<div class="th g-req"><span>Auftrag</span><span class="hide">Erstellt</span><span>Status</span><span></span></div>${list.map(q => `<div class="tw g-req"><div style="min-width:0"><div class="t2">${esc(q.text)}</div>${q.answer ? `<div class="small muted" style="margin-top:4px">${esc(q.answer)}</div>` : ''}</div><span class="small muted hide">${fmtWhen(q.createdAt)}</span><span>${q.status === 'erledigt' ? `<span class="tag done">${I.check}Erledigt</span>` : `<span class="tag due">${I.clock}Offen</span>`}</span><div class="acts"><button class="iconbtn" data-rmenu="${esc(q.id)}" aria-label="Weitere Aktionen">${I.dots}</button></div></div>`).join('')}`
  : `<div class="empty"><span class="ic lg">${I.sparkles}</span><h3>Noch keine Aufträge</h3><p>Wähle oben „Website ändern“ und beschreibe, was an der App anders werden soll. Ich arbeite die Liste ab, wenn du mir im Chat „Aufträge abarbeiten“ schreibst.</p></div>`}</div></div>`;
  bindComposer(main, 'cq', () => S.cmode || 'frage', m => { S.cmode = m; const v = $('#cq').value; vClaude(); bindTop(); $('#cq').value = v; $('#cq').focus(); }, () => '', null);
  bindTarget(main);
  main.querySelectorAll('[data-rmenu]').forEach(b => b.onclick = () => { const q = S.reqs.get(b.dataset.rmenu); popMenu(b, [
    q.status === 'offen' ? { label: 'Als erledigt markieren', icon: I.check, act: async () => { q.status = 'erledigt'; q.doneAt = new Date().toISOString(); await saveReq(q); vClaude(); bindTop(); } } : { label: 'Wieder öffnen', icon: I.restore, act: async () => { q.status = 'offen'; q.doneAt = null; await saveReq(q); vClaude(); bindTop(); } },
    { label: 'In Claude öffnen', icon: I.sparkles, act: () => openClaude(buildPrompt('website', q.text, q.context)) },
    { sep: 1 }, { label: 'Löschen', icon: I.trash, danger: true, act: async () => { if (await ask('Auftrag löschen?', 'Der Auftrag wird aus der Liste entfernt.', 'Löschen', true)) { await delReq(q.id); vClaude(); bindTop(); } } }]); });
  setTimeout(() => $('#cq')?.focus(), 30);
}
/* Rechte Leiste */
function quickActions() {
  const r = route();
  if (review && review.cur) return [['Erkläre mir diese Karte verständlich, mit Beispiel.', 'frage'], ['Prüfe meine Überlegungen zu dieser Karte und sag mir, was fehlt.', 'frage'], ['Erstelle 3 weitere Karten zu diesem Thema im selben Set.', 'karten']];
  if (r.v === 'fall' && CA === 'lernstoff' && S.nodes.get(r.id)?.kind === 'page') return [['Erstelle Karteikarten aus dieser Zusammenfassung.', 'karten'], ['Erkläre mir diesen Stoff einfacher, mit Beispielen.', 'frage'], ['Stell mir 5 Prüfungsfragen zu dieser Stunde.', 'frage']];
  if (r.v === 'fall' && S.nodes.get(r.id)?.kind === 'page') return [['Prüfe meine Lösungsskizze und sag mir, was fehlt oder falsch ist.', 'frage'], ['Schreib mir eine Musterlösung im Gutachtenstil.', 'frage'], ['Erstelle Karteikarten aus diesem Fall (Probleme als Problemkarten).', 'karten']];
  if (r.v === 'set') return [['Erstelle 5 weitere Karten für dieses Set.', 'karten'], ['Welche wichtigen Themen fehlen in diesem Set noch?', 'frage']];
  if (['faelle', 'fall'].includes(r.v)) return CA === 'lernstoff' ? [['Fasse Material für diesen Ordner zusammen (ich hänge die Dateien in Claude an).', 'faelle']] : [['Lege mir einen neuen Übungsfall in diesem Ordner an.', 'faelle']];
  return [['Erkläre mir ein Thema.', 'frage'], ['Erstelle Karten zu einem Thema.', 'karten']];
}
function ctxLabel() { const r = route(); if (review && review.cur) return 'Karte: ' + titleOf(review.cur); if (r.v === 'fall' && S.nodes.has(r.id)) return (S.nodes.get(r.id).kind === 'folder' ? 'Ordner: ' : 'Fall: ') + ($('#ptitle')?.innerText.trim() || ntitle(S.nodes.get(r.id))); if (r.v === 'set' && S.sets.has(r.id)) return 'Set: ' + S.sets.get(r.id).name; return ''; }
function drawCPanel() {
  const p = $('#cpanel'); if (!p) return; const mode = S.pmode || 'frage'; const cl = ctxLabel(); const draft = $('#cpq')?.value || '';
  p.innerHTML = `<div class="cph"><span class="ic">${I.sparkles}</span><b>Claude</b><button class="iconbtn" id="cpx" aria-label="Claude-Leiste schließen" data-tip="Schließen">${I.x}</button></div>
  <div class="cpb">${cl ? `<label class="ctxrow"><input type="checkbox" id="cpctx" ${S.pctx !== false ? 'checked' : ''}><span>Kontext mitschicken</span><span class="tag" title="${esc(cl)}">${esc(cl.length > 34 ? cl.slice(0, 33) + '…' : cl)}</span></label>` : ''}
    <div class="qa">${quickActions().map(([t, m], i) => `<button class="qab" data-qa="${i}">${I.sparkles}<span>${esc(t)}</span></button>`).join('')}</div>
    ${composerHTML('cpq', mode, true)}
    <div class="cinfo">${targetSeg()}</div>
    <p class="small muted">Claude öffnet sich mit deiner Nachricht. Karten, Ordner und Fälle legt er direkt in deiner App an; danach die Seite neu laden.</p></div>`;
  $('#cpq').value = draft;
  $('#cpx').onclick = () => toggleCPanel(false);
  const ctx = () => ($('#cpctx') && !$('#cpctx').checked ? '' : pageContext());
  const cb = $('#cpctx'); if (cb) cb.onchange = () => { S.pctx = cb.checked; };
  bindComposer(p, 'cpq', () => S.pmode || 'frage', m => { S.pmode = m; drawCPanel(); $('#cpq').focus(); }, ctx, null);
  bindTarget(p);
  const qa = quickActions(); p.querySelectorAll('[data-qa]').forEach(b => b.onclick = () => { const [t, m] = qa[+b.dataset.qa]; sendToClaude(m, t, ctx()); });
}
function toggleCPanel(open = !appEl.classList.contains('cp-open')) {
  appEl.classList.toggle('cp-open', open); try { localStorage.setItem('pheCP', open ? '1' : '0'); } catch (e) {}
  $('#ctab')?.setAttribute('aria-expanded', open); if (open) { drawCPanel(); setTimeout(() => $('#cpq')?.focus(), 220); }
}
function initCPanel() {
  if ($('#cpanel')) return;
  const p = document.createElement('aside'); p.id = 'cpanel'; p.className = 'cpanel'; p.setAttribute('aria-label', 'Claude');
  const t = document.createElement('button'); t.id = 'ctab'; t.className = 'ctab'; t.setAttribute('aria-expanded', 'false'); t.setAttribute('aria-controls', 'cpanel'); t.innerHTML = `${I.sparkles}<span>Claude</span>`; t.onclick = () => toggleCPanel();
  appEl.append(p); document.body.append(t);
  try { if (localStorage.getItem('pheCP') === '1' && innerWidth > 1100) toggleCPanel(true); } catch (e) {}
}
document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j' && S.ready) { e.preventDefault(); toggleCPanel(); } });
window.addEventListener('hashchange', () => { if (appEl.classList.contains('cp-open')) setTimeout(drawCPanel, 50); });

/* ================= Anmeldung & Start ================= */
function loginScreen(msg = '') {
  appEl.style.display = 'none';
  let box = $('#login'); if (!box) { box = document.createElement('div'); box.id = 'login'; document.body.prepend(box); }
  box.innerHTML = `<div class="login"><form id="lf" novalidate>
    <div style="display:flex;align-items:center;gap:12px"><span style="width:40px;height:40px;border-radius:8px;background:#1d3a6e;color:#fff;display:grid;place-items:center;font:700 15px/1 var(--serif)">§§</span><h1>§§ Herrmann</h1></div>
    <p class="sub" style="margin-top:-8px">Melde dich an, um deine Karteikarten zu lernen.</p>
    <div class="field"><label for="le">E-Mail</label><input type="email" id="le" autocomplete="username" ></div>
    <div class="field"><label for="lp">Passwort</label><input type="password" id="lp" autocomplete="current-password"></div>
    <p class="msg" id="lm" role="alert">${esc(msg)}</p>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn pri" type="submit" id="lb">Anmelden</button><button class="btn" type="button" id="ls">Konto erstellen</button></div>
    <p class="small muted">Du bleibst auf diesem Gerät angemeldet.</p></form></div>`;
  const m = t => { $('#lm').textContent = t; };
  $('#lf').onsubmit = async e => { e.preventDefault(); m(''); $('#lb').disabled = true; const { error } = await S.db.auth.signInWithPassword({ email: $('#le').value.trim(), password: $('#lp').value }); $('#lb').disabled = false; if (error) m(error.message === 'Invalid login credentials' ? 'E-Mail oder Passwort stimmt nicht.' : error.message === 'Email not confirmed' ? 'Die E-Mail-Adresse ist noch nicht bestätigt.' : error.message); else location.reload(); };
  $('#ls').onclick = async () => { m(''); const pw = $('#lp').value; if (pw.length < 8) return m('Das Passwort braucht mindestens 8 Zeichen.'); const { data, error } = await S.db.auth.signUp({ email: $('#le').value.trim(), password: pw }); if (error) return m(error.message); if (data.session) location.reload(); else m('Konto erstellt. Bitte die E-Mail-Adresse bestätigen (Link in der Mail), dann anmelden.'); };
}
/* ================= Lernplaner (Lernziele, Plan, To-dos) ================= */
const goalFrom = r => ({ id: r.id, name: r.name || '', kind: r.kind || 'klausur', date: r.date, setIds: r.set_ids || [], nodeIds: r.node_ids || [], createdAt: r.created_at, updatedAt: r.updated_at });
const todoFrom = r => ({ id: r.id, text: r.text || '', date: r.date || null, goalId: r.goal_id || null, doneAt: r.done_at || null, position: r.position || 0, createdAt: r.created_at });
function saveGoal(g) { g.updatedAt = new Date().toISOString(); g.createdAt = g.createdAt || g.updatedAt; S.goals.set(g.id, g); return write(() => ok(S.db.from('goals').upsert({ id: g.id, name: g.name, kind: g.kind, date: g.date, set_ids: g.setIds, node_ids: g.nodeIds, created_at: g.createdAt, updated_at: g.updatedAt }))); }
function saveTodo(t) { t.createdAt = t.createdAt || new Date().toISOString(); S.todos.set(t.id, t); return write(() => ok(S.db.from('todos').upsert({ id: t.id, text: t.text, date: t.date, goal_id: t.goalId, done_at: t.doneAt, position: t.position || 0, created_at: t.createdAt, updated_at: new Date().toISOString() }))); }
const delRow = (tbl, map, id) => { map.delete(id); return write(() => ok(S.db.from(tbl).delete().eq('id', id))); };
const dOf = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const daysUntil = s => Math.round((dOf(s) - dOf(dayKey())) / 864e5);
const fmtDay = (s, o = { weekday: 'short', day: 'numeric', month: 'long' }) => dOf(s).toLocaleDateString('de-DE', o);
const leftTxt = n => n < 0 ? 'vorbei' : n === 0 ? 'heute' : n === 1 ? 'morgen' : `in ${n} Tagen`;
const goalsSorted = (all = false) => [...S.goals.values()].filter(g => all || daysUntil(g.date) >= 0).sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name, 'de'));
const gName = g => g.name || (g.kind === 'klausur' ? 'Klausur' : 'Lernziel');
function goalData(g) {
  const roots = g.setIds.filter(id => S.sets.has(id));
  const cards = [...new Map(roots.flatMap(id => cardsIn(id, true)).map(c => [c.id, c])).values()]; const c = countsOf(cards);
  const inG = n => g.nodeIds.includes(n.id) || nanc(n.id).some(a => g.nodeIds.includes(a.id));
  const cases = allFaelle().filter(inG); const open = cases.filter(p => !p.doneAt);
  const stoff = g.nodeIds.map(id => S.nodes.get(id)).filter(n => n && n.area === 'lernstoff');
  const left = daysUntil(g.date); const days = Math.max(1, left);
  const newCards = cards.filter(isNew).sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''));
  const snap = lsGet('phePlan', {}); const k = g.id; const today = dayKey(); const sig = [g.date, ...g.setIds, '|', ...g.nodeIds].join(',');
  Object.keys(snap).forEach(x => { if (snap[x].d !== today) delete snap[x]; });
  if (!snap[k]) snap[k] = { d: today, nw: c.nw, open: open.length, sig };
  else if (snap[k].sig !== sig) { const nd = Math.max(0, snap[k].nw - snap[k].nwNow), cd = Math.max(0, snap[k].open - snap[k].openNow); snap[k] = { d: today, nw: c.nw + nd, open: open.length + cd, sig }; }
  snap[k].nwNow = c.nw; snap[k].openNow = open.length; lsSet('phePlan', snap);
  const s0 = snap[k]; const past = left <= 0;
  return { newCards, roots, cards, c, cases, open, stoff, left, past,
    newT: past ? 0 : Math.ceil(s0.nw / days), newD: Math.max(0, s0.nw - c.nw),
    caseT: past ? 0 : Math.ceil(s0.open / days), caseD: Math.max(0, s0.open - open.length),
    pct: cards.length + cases.length ? Math.round(((cards.length - c.nw) + (cases.length - open.length)) / (cards.length + cases.length) * 100) : 0 };
}
const share = (n, days, i) => Math.floor((i + 1) * n / days) - Math.floor(i * n / days);
const bar = (done, total) => `<span class="pbar"><i style="width:${total ? Math.min(100, done / total * 100) : 0}%"></i></span>`;
function taskRows(g, d) {
  const rows = [];
  if (d.roots.length) {
    rows.push({ ic: I.cardsNav, t: 'Neue Karten lernen', n: `${Math.min(d.newD, d.newT)} / ${d.newT}`, done: d.newD >= d.newT, b: bar(d.newD, d.newT), act: d.c.nw && d.newD < d.newT ? `<button class="btn sm" data-gl="${esc(g.id)}">${I.play}Lernen</button>` : '' });
    rows.push({ ic: I.repeat, t: 'Fällige Wiederholungen', n: d.c.due ? `${d.c.due} offen` : 'erledigt', done: !d.c.due, b: '', act: d.c.due ? `<button class="btn sm" data-gr="${esc(g.id)}">${I.play}Wiederholen</button>` : '' });
  }
  if (d.cases.length) rows.push({ ic: I.gavel, t: 'Fälle lösen', n: `${Math.min(d.caseD, d.caseT)} / ${d.caseT}`, done: d.caseD >= d.caseT, b: bar(d.caseD, d.caseT), act: d.open.length && d.caseD < d.caseT ? `<button class="btn sm" data-gc="${esc(d.open[0].id)}">${I.fileText}Nächster Fall</button>` : '' });
  return rows;
}
function goalCard(g, big = false, noTodos = false) {
  const d = goalData(g); const rows = taskRows(g, d);
  const tds = noTodos ? [] : todosFor(dayKey()).filter(t => t.goalId === g.id);
  return `<div class="stat gcard">
    <div class="ghead"><div class="gcount ${d.left <= 7 ? 'soon' : ''}"><b>${d.left < 0 ? '✓' : d.left === 0 ? '!' : d.left}</b><span>${d.left < 0 ? 'vorbei' : d.left === 0 ? 'Heute' : d.left === 1 ? 'Tag' : 'Tage'}</span></div>
      <div class="gtt"><p class="small muted" style="margin:0">${g.kind === 'klausur' ? 'Klausur' : 'Lernziel'} · ${fmtDay(g.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p><h3><button class="lnk" data-gopen="${esc(g.id)}">${esc(gName(g))}</button></h3>
      <div class="gprog">${bar(d.pct, 100)}<span class="small muted">${d.pct} % vorbereitet</span></div></div>
      <button class="iconbtn" data-gmenu="${esc(g.id)}" aria-label="Weitere Aktionen">${I.dots}</button></div>
    ${d.left === 0 ? `<p class="small muted" style="margin:0">Heute ist es so weit. Viel Erfolg!</p>${tds.length ? `<div class="gtasks">${tds.map(todoRow).join('')}</div>` : ''}` : d.past ? '' : rows.length ? `<div class="gtasks"><p class="lb2">Heute</p>${rows.map(r => `<div class="gtask ${r.done ? 'ok' : ''}"><span class="ic">${r.done ? I.check : r.ic}</span><span class="gt">${r.t}</span>${r.b}<span class="small muted gn">${r.n}</span><span class="ga">${r.act}</span></div>`).join('')}${tds.map(todoRow).join('')}</div>`
      : `<p class="small muted" style="margin:0">Verknüpfe Sets oder Fälle-Ordner, dann verteilt die App den Stoff auf die Tage bis zum ${fmtDay(g.date, { day: 'numeric', month: 'long' })}. <button class="lnk" data-gedit="${esc(g.id)}">Inhalte hinzufügen</button></p>`}
    ${big && (g.nodeIds.length || d.roots.length) ? `<div class="gtasks"><p class="lb2">Inhalte</p><div class="gchips">${d.roots.map(id => `<button class="tag" data-open="${esc(id)}">${I.stack}${esc(S.sets.get(id).name)}</button>`).join('')}${g.nodeIds.map(id => S.nodes.get(id)).filter(Boolean).map(n => `<button class="tag" data-nodego="${esc(n.id)}">${n.area === 'lernstoff' ? I.book : I.gavel}${esc(ntitle(n))}</button>`).join('')}</div></div>` : ''}
  </div>`;
}
const todosFor = day => [...S.todos.values()].filter(t => t.date === day || (t.date && t.date < day && (!t.doneAt || dayKey(new Date(t.doneAt)) === day))).sort((a, b) => (a.date || '').localeCompare(b.date || '') || a.position - b.position);
const todoRow = t => `<div class="todo ${t.doneAt ? 'ok' : ''}" data-tdrow="${esc(t.id)}"><button class="tdchk" data-tdchk="${esc(t.id)}" role="checkbox" aria-checked="${!!t.doneAt}" aria-label="Erledigt">${I.check}</button><span class="tdt">${esc(t.text)}</span>${t.date && t.date < dayKey() && !t.doneAt ? '<span class="tag due">überfällig</span>' : ''}${t.goalId && S.goals.has(t.goalId) ? `<span class="small muted tdg">${esc(gName(S.goals.get(t.goalId)))}</span>` : ''}${t.date && route().v === 'plan' && PT() === 'todos' ? `<span class="small muted">${fmtDay(t.date)}</span>` : ''}<button class="iconbtn sm" data-tdmenu="${esc(t.id)}" aria-label="Weitere Aktionen">${I.dots}</button></div>`;
const PT = () => { const h = location.hash.slice(1); return h === 'plan-plan' ? 'plan' : h === 'plan-todos' ? 'todos' : h === 'plan-ziele' ? 'ziele' : 'uebersicht'; };
function bindPlan(root = main) {
  root.querySelectorAll('[data-gl]').forEach(b => b.onclick = () => { const g = S.goals.get(b.dataset.gl); const d = goalData(g); startReview({ cardIds: d.newCards.slice(0, Math.max(1, d.newT - d.newD)).map(c => c.id), mode: 'sr', label: `${gName(g)} · Neue Karten` }); });
  root.querySelectorAll('[data-gr]').forEach(b => b.onclick = () => { const g = S.goals.get(b.dataset.gr); const d = goalData(g); startReview({ cardIds: d.cards.filter(isDue).map(c => c.id), mode: 'sr', label: `${gName(g)} · Wiederholen` }); });
  root.querySelectorAll('[data-gc]').forEach(b => b.onclick = () => go('fall-' + b.dataset.gc));
  root.querySelectorAll('[data-gopen]').forEach(b => b.onclick = () => go('ziel-' + b.dataset.gopen));
  root.querySelectorAll('[data-gedit]').forEach(b => b.onclick = () => goalDialog(S.goals.get(b.dataset.gedit)));
  root.querySelectorAll('[data-nodego]').forEach(b => b.onclick = () => { const n = S.nodes.get(b.dataset.nodego); go((n.area === 'lernstoff' ? 'stoff-' : 'fall-') + n.id); });
  root.querySelectorAll('[data-open]').forEach(b => { if (!b.closest('#side')) b.onclick = () => go('set-' + b.dataset.open); });
  root.querySelectorAll('[data-gmenu]').forEach(b => b.onclick = () => { const g = S.goals.get(b.dataset.gmenu); popMenu(b, [
    { label: 'Bearbeiten', icon: I.pen, act: () => goalDialog(g) },
    { label: 'To-do hinzufügen', icon: I.plus, act: () => todoDialog(null, g.id) },
    { sep: 1 }, { label: 'Löschen', icon: I.trash, danger: true, act: async () => { if (await ask('Lernziel löschen?', `„${gName(g)}“ wird gelöscht. Deine Karten, Fälle und To-dos bleiben erhalten.`, 'Löschen', true)) { await delRow('goals', S.goals, g.id); if (route().v === 'ziel') go('plan-ziele'); else render(); } } }]); });
  root.querySelectorAll('[data-tdchk]').forEach(b => b.onclick = async () => { const t = S.todos.get(b.dataset.tdchk); t.doneAt = t.doneAt ? null : new Date().toISOString(); b.closest('.todo').classList.toggle('ok', !!t.doneAt); b.setAttribute('aria-checked', !!t.doneAt); await saveTodo(t); setTimeout(() => { if (route().v === 'home') { drawHomeTodos(); drawHomePlan(); } else render(); }, 180); });
  root.querySelectorAll('[data-tdmenu]').forEach(b => b.onclick = () => { const t = S.todos.get(b.dataset.tdmenu); popMenu(b, [
    { label: 'Bearbeiten', icon: I.pen, act: () => todoDialog(t) },
    { sep: 1 }, { label: 'Löschen', icon: I.trash, danger: true, act: async () => { await delRow('todos', S.todos, t.id); toast('To-do gelöscht'); render(); } }]); });
}
function goalDialog(g) {
  const sel = { sets: new Set(g ? g.setIds : []), nodes: new Set(g ? g.nodeIds : []) }; let kind = g ? g.kind : 'klausur';
  const setOpts = () => flatTree().map(({ s }) => ({ value: s.id, label: s.name, path: ancestors(s.id).map(a => a.name).join(' › ') }));
  const nodeOpts = area => [...S.nodes.values()].filter(n => n.kind === 'folder' && (n.area || 'faelle') === area).map(n => ({ value: n.id, label: ntitle(n), path: nanc(n.id).map(ntitle).join(' › ') })).sort((a, b) => (a.path + a.label).localeCompare(b.path + b.label, 'de'));
  const lbl = (set, map) => set.size ? [...set].map(map).filter(Boolean).join(', ') : '';
  modal(`${mhead(g ? 'Lernziel bearbeiten' : 'Lernziel anlegen', 'Wähle eine Klausur oder ein anderes Ziel mit Datum und füll es mit Inhalten.')}<div class="bb"><div class="form" style="gap:20px">
    <div class="seg full" role="radiogroup"><button type="button" data-k="klausur" class="${kind === 'klausur' ? 'on' : ''}">Klausur</button><button type="button" data-k="ziel" class="${kind === 'ziel' ? 'on' : ''}">Anderes Ziel</button></div>
    <div class="field"><label for="gn">Name *</label><input type="text" id="gn" value="${esc(g ? g.name : '')}" placeholder="z. B. Sachenrecht" maxlength="80"></div>
    <div class="field"><label for="gd">Datum *</label><input type="date" id="gd" value="${g ? g.date : ''}" min="${dayKey()}"></div>
    <div class="field"><span class="flabel">Karteikarten-Sets</span><button type="button" class="field-trigger" id="gs"><span></span>${I.chevDown}</button><span class="help">Untersets sind automatisch dabei.</span></div>
    <div class="field"><span class="flabel">Fälle-Ordner</span><button type="button" class="field-trigger" id="gf"><span></span>${I.chevDown}</button></div>
    <div class="field"><span class="flabel">Lernstoff-Ordner</span><button type="button" class="field-trigger" id="gls"><span></span>${I.chevDown}</button></div>
    <p class="help err" id="gerr" hidden></p></div></div>
    <div class="bf"><button class="btn" data-close>Abbrechen</button><button class="btn pri" id="gok">${g ? 'Speichern' : 'Lernziel anlegen'}</button></div>`, (d, close) => {
    const paint = () => {
      const s = lbl(sel.sets, id => S.sets.get(id)?.name), f = lbl(new Set([...sel.nodes].filter(id => (S.nodes.get(id)?.area || 'faelle') === 'faelle')), id => S.nodes.get(id) && ntitle(S.nodes.get(id))), l = lbl(new Set([...sel.nodes].filter(id => S.nodes.get(id)?.area === 'lernstoff')), id => ntitle(S.nodes.get(id)));
      [['#gs', s, 'Sets auswählen'], ['#gf', f, 'Ordner auswählen'], ['#gls', l, 'Ordner auswählen']].forEach(([id, v, ph]) => { const b = d.querySelector(id); b.classList.toggle('ph', !v); b.querySelector('span').textContent = v || ph; });
    };
    paint();
    d.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { kind = b.dataset.k; d.querySelectorAll('[data-k]').forEach(x => x.classList.toggle('on', x === b)); d.querySelector('#gn').placeholder = kind === 'klausur' ? 'z. B. Sachenrecht' : 'z. B. Strafrecht AT wiederholen'; });
    const pick = (btn, opts, set, ph) => { btn.setAttribute('aria-expanded', 'true'); const cl = multiPick(btn, { placeholder: ph, options: opts, selected: set, onToggle: v => { set.has(v) ? set.delete(v) : set.add(v); paint(); } }); const obs = setInterval(() => { if (!document.querySelector('.pop:not(.out) .cmd')) { btn.setAttribute('aria-expanded', 'false'); clearInterval(obs); } }, 200); return cl; };
    d.querySelector('#gs').onclick = e => pick(e.currentTarget, setOpts(), sel.sets, 'Set suchen …');
    d.querySelector('#gf').onclick = e => pick(e.currentTarget, nodeOpts('faelle'), sel.nodes, 'Ordner suchen …');
    d.querySelector('#gls').onclick = e => pick(e.currentTarget, nodeOpts('lernstoff'), sel.nodes, 'Ordner suchen …');
    d.querySelector('#gok').onclick = async () => {
      const name = d.querySelector('#gn').value.trim(), date = d.querySelector('#gd').value; const er = d.querySelector('#gerr');
      if (!name) { er.textContent = 'Gib einen Namen ein.'; er.hidden = false; return d.querySelector('#gn').focus(); }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { er.textContent = 'Wähle ein Datum.'; er.hidden = false; return d.querySelector('#gd').focus(); }
      const ng = g ? { ...g } : { id: uid() }; Object.assign(ng, { name, date, kind, setIds: [...sel.sets], nodeIds: [...sel.nodes] });
      close(); try { await saveGoal(ng); } catch { return; } toast(g ? 'Lernziel gespeichert' : 'Lernziel angelegt'); render();
    };
    setTimeout(() => d.querySelector('#gn').focus(), 30);
  });
}
function todoDialog(t, goalId = null) {
  const gs = goalsSorted();
  modal(`${mhead(t ? 'To-do bearbeiten' : 'To-do hinzufügen', '')}<div class="bb"><div class="form" style="gap:20px">
    <div class="field"><label for="tdx">Aufgabe *</label><input type="text" id="tdx" value="${esc(t ? t.text : '')}" placeholder="z. B. AG-Fall 5 nacharbeiten" maxlength="200"></div>
    <div class="field"><label for="tdd">Datum</label><input type="date" id="tdd" value="${t ? t.date || '' : dayKey()}"></div>
    ${gs.length ? `<div class="field"><label for="tdg">Lernziel</label><select id="tdg"><option value="">Keins</option>${gs.map(g => `<option value="${esc(g.id)}" ${(t ? t.goalId : goalId) === g.id ? 'selected' : ''}>${esc(gName(g))}</option>`).join('')}</select></div>` : ''}
    <p class="help err" id="tderr" hidden></p></div></div>
    <div class="bf"><button class="btn" data-close>Abbrechen</button><button class="btn pri" id="tdok">${t ? 'Speichern' : 'Hinzufügen'}</button></div>`, (d, close) => {
    const sub = async () => { const text = d.querySelector('#tdx').value.trim(); if (!text) { const er = d.querySelector('#tderr'); er.textContent = 'Gib eine Aufgabe ein.'; er.hidden = false; return; }
      const nt = t ? { ...t } : { id: uid(), doneAt: null, position: S.todos.size }; Object.assign(nt, { text, date: d.querySelector('#tdd').value || null, goalId: d.querySelector('#tdg')?.value || null });
      close(); try { await saveTodo(nt); } catch { return; } toast(t ? 'To-do gespeichert' : 'To-do hinzugefügt'); render(); };
    d.querySelector('#tdok').onclick = sub; d.querySelector('#tdx').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); sub(); } });
    setTimeout(() => d.querySelector('#tdx').focus(), 30);
  });
}
function drawPlanSide(r) {
  const gs = goalsSorted(true); const tab = r.v === 'plan' ? PT() : null; const nv = (h, t, ic, lbl, cnt) => `<button class="nv ${tab === t ? 'on' : ''}" data-go="${h}">${ic}<span>${lbl}</span>${cnt ? `<span class="cnt">${cnt}</span>` : ''}</button>`;
  const open = todosFor(dayKey()).filter(t => !t.doneAt).length;
  side.innerHTML = `<div class="hd"><b>${new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</b><button class="iconbtn" id="col" aria-label="Menü ausblenden" data-tip="Menü ausblenden">${I.sideCollapse}</button></div>
  <div class="scroll"><div class="grp"><button class="nv mob" data-go="home">${I.home}<span>Übersicht (Home)</span></button><button class="nv mob" data-go="start" data-cards="1">${I.cardsNav}<span>Karteikarten</span></button>${nv('plan', 'uebersicht', I.home, 'Übersicht')}${nv('plan-plan', 'plan', I.calendar, 'Mein Plan')}${nv('plan-todos', 'todos', I.checklist, 'To-dos', open)}${nv('plan-ziele', 'ziele', I.target, 'Lernziele')}</div>
    <div class="grp"><div class="lb"><span>Deine Lernziele</span><button id="gnew" aria-label="Lernziel anlegen" data-tip="Lernziel anlegen">${I.plus}</button></div>${gs.length ? `<ul class="tree">${gs.map(g => `<li><button class="nv ${r.v === 'ziel' && r.id === g.id ? 'on' : ''}" data-go="ziel-${esc(g.id)}">${g.kind === 'klausur' ? I.gavel : I.target}<span>${esc(gName(g))}</span><span class="cnt">${daysUntil(g.date) < 0 ? '–' : daysUntil(g.date) === 0 ? 'heute' : daysUntil(g.date) + ' T'}</span></button></li>`).join('')}</ul>` : '<p class="hint">Noch keine Lernziele.</p>'}</div></div>
  <div class="ft"><button class="nv" data-go="einstellungen">${I.gear}<span>Einstellungen</span></button></div>`;
  $('#col').onclick = () => { if (innerWidth <= 900) appEl.classList.remove('open'); else setCollapsed(true); };
  $('#gnew').onclick = () => goalDialog(null);
}
const emptyGoal = () => `<div class="tbl"><div class="empty"><span class="ic lg">${I.target}</span><h3>Lege dein erstes Lernziel an</h3><p>Wähle eine Klausur oder ein anderes Ziel mit Datum, füll es mit Inhalten und sieh hier jeden Tag, was ansteht.</p><div class="acts" style="justify-content:center;margin-top:12px"><button class="btn pri" data-gnew>${I.plus}Lernziel anlegen</button></div></div></div>`;
function vPlan() {
  const tab = PT(); const today = dayKey(); const gs = goalsSorted();
  const addG = `<button class="btn pri" data-gnew>${I.plus}Lernziel anlegen</button>`, addT = `<button class="btn" data-tnew>${I.plus}To-do</button>`;
  if (tab === 'uebersicht') {
    const tds = todosFor(today).filter(t => !t.goalId || !gs.some(g => g.id === t.goalId));
    main.innerHTML = topbar('Übersicht', new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }), gs.length ? `Noch ${plural(gs.length, 'Lernziel', 'Lernziele')} vor dir. Das steht heute an.` : '', gs.length ? addT + addG : '')
      + (gs.length ? `<div class="blk">${gs.map(g => goalCard(g)).join('')}</div>` : emptyGoal())
      + `<div class="blk"><div class="shd"><h2>To-dos für heute</h2>${gs.length ? '' : addT}</div>${tds.length ? `<div class="stat tdlist">${tds.map(todoRow).join('')}</div>` : '<p class="small muted" style="margin:0">Keine weiteren To-dos für heute.</p>'}</div>`;
  } else if (tab === 'plan') {
    const last = gs.length ? gs.at(-1).date : null; const days = [];
    const td = [...S.todos.values()].filter(t => t.date && t.date >= today);
    const end = [last, ...td.map(t => t.date)].filter(Boolean).sort().at(-1);
    if (end) for (let d = dOf(today); dayKey(d) <= end && days.length < 800; d.setDate(d.getDate() + 1)) days.push(dayKey(d));
    const data = new Map(gs.map(g => [g.id, goalData(g)]));
    main.innerHTML = topbar('Lernplaner', 'Mein Plan', 'Dein Plan Tag für Tag bis zur letzten Klausur. Die App verteilt neue Karten und offene Fälle gleichmäßig auf die Tage.', addT + addG)
      + (!gs.length && !td.length ? emptyGoal() : `<div class="plist">${days.map(day => {
        const ex = gs.filter(g => g.date === day); const act = gs.filter(g => g.date > day); const tdd = td.filter(t => t.date === day);
        const items = act.map(g => { const d = data.get(g.id); const i = Math.round((dOf(day) - dOf(today)) / 864e5); const fut = (rem, tT, tD) => { const r = Math.max(0, rem - Math.max(0, tT - tD)); return share(r, Math.max(1, d.left - 1), i - 1); };
          const nk = i === 0 ? d.newT : fut(d.c.nw, d.newT, d.newD), nf = i === 0 ? d.caseT : fut(d.open.length, d.caseT, d.caseD); const p = []; if (d.roots.length && nk) p.push(plural(nk, 'neue Karte', 'neue Karten')); if (d.cases.length && nf) p.push(plural(nf, 'Fall', 'Fälle')); return p.length ? `<div class="pi"><span class="dot"></span><b>${esc(gName(g))}:</b> ${p.join(', ')}</div>` : ''; }).join('');
        return `<div class="pday ${day === today ? 'today' : ''} ${ex.length ? 'exam' : ''}"><div class="pdate"><b>${dOf(day).getDate()}</b><span>${dOf(day).toLocaleDateString('de-DE', { weekday: 'short', month: 'short' })}</span></div><div class="pbody">${day === today ? '<span class="tag">Heute</span>' : ''}${ex.map(g => `<div class="pex">${I.gavel}<b>${esc(gName(g))}</b><span>${g.kind === 'klausur' ? 'Klausur' : 'Ziel'}</span></div>`).join('')}${items}${tdd.map(todoRow).join('')}${!ex.length && !items && !tdd.length ? '<span class="small muted">Nichts geplant</span>' : ''}</div></div>`; }).join('')}</div>`);
  } else if (tab === 'todos') {
    const all = [...S.todos.values()].sort((a, b) => !!a.doneAt - !!b.doneAt || (a.date || '9').localeCompare(b.date || '9') || a.position - b.position);
    const openT = all.filter(t => !t.doneAt), doneT = all.filter(t => t.doneAt);
    main.innerHTML = topbar('Lernplaner', 'To-dos', 'Eigene Aufgaben mit Datum, auf Wunsch einem Lernziel zugeordnet.', `<button class="btn pri" data-tnew>${I.plus}To-do hinzufügen</button>`)
      + (all.length ? `<div class="blk"><div class="stat tdlist">${openT.length ? openT.map(todoRow).join('') : '<p class="small muted" style="margin:0">Alles erledigt.</p>'}</div></div>${doneT.length ? `<div class="blk"><div class="shd"><h2>Erledigt</h2></div><div class="stat tdlist">${doneT.slice(0, 50).map(todoRow).join('')}</div></div>` : ''}`
      : `<div class="tbl"><div class="empty"><span class="ic lg">${I.checklist}</span><h3>Noch keine To-dos</h3><p>Lege Aufgaben an, die du an einem bestimmten Tag erledigen willst.</p><div class="acts" style="justify-content:center;margin-top:12px"><button class="btn pri" data-tnew>${I.plus}To-do hinzufügen</button></div></div></div>`);
  } else {
    const all = goalsSorted(true);
    main.innerHTML = topbar('Lernplaner', 'Lernziele', 'Deine Klausuren und Ziele mit Datum und Inhalten.', addG)
      + (all.length ? `<div class="tbl"><div class="th g-goal"><span>Lernziel</span><span class="hide">Datum</span><span>Noch</span><span class="hide">Vorbereitet</span><span></span></div>${all.map(g => { const d = goalData(g); return `<div class="tw g-goal"><button class="nm" data-gopen="${esc(g.id)}"><span class="ic">${g.kind === 'klausur' ? I.gavel : I.target}</span><span>${esc(gName(g))}</span></button><span class="small muted hide">${fmtDay(g.date, { day: 'numeric', month: 'long', year: 'numeric' })}</span><span class="small">${leftTxt(d.left)}</span><span class="hide gprog">${bar(d.pct, 100)}<span class="small muted">${d.pct} %</span></span><div class="acts"><button class="iconbtn" data-gmenu="${esc(g.id)}" aria-label="Weitere Aktionen">${I.dots}</button></div></div>`; }).join('')}</div>` : emptyGoal());
  }
  main.querySelectorAll('[data-gnew]').forEach(b => b.onclick = () => goalDialog(null));
  main.querySelectorAll('[data-tnew]').forEach(b => b.onclick = () => todoDialog(null));
  bindPlan();
}
function vGoal(id) {
  const g = S.goals.get(id); if (!g) return go('plan-ziele');
  main.innerHTML = topbar('', esc(gName(g)), '', `<button class="btn" data-tnew>${I.plus}To-do</button><button class="btn" data-gedit="${esc(g.id)}">${I.pen}Bearbeiten</button>`, `<button data-go="plan-ziele">Lernziele</button>${crumbSep}<span aria-current="page">${esc(gName(g))}</span>`) + `<div class="blk">${goalCard(g, true)}</div>`;
  main.querySelector('[data-tnew]').onclick = () => todoDialog(null, g.id);
  bindPlan();
}
function drawHomeTodos() {
  const box = $('#htodo'); if (!box) return; const today = dayKey();
  const list = todosFor(today).sort((a, b) => !!a.doneAt - !!b.doneAt || (a.date || '').localeCompare(b.date || '') || a.position - b.position);
  const open = list.filter(t => !t.doneAt).length, done = list.length - open;
  box.innerHTML = `<div class="shd"><h2 style="display:flex;align-items:center;gap:8px">Heute zu tun${list.length ? `<span class="tag ${open ? 'due' : 'done'}">${open ? `${open} offen` : `${I.check}Alles erledigt`}</span>` : ''}</h2><div class="acts" style="gap:12px"><a href="#plan-todos" class="link">Alle To-dos</a><button class="btn sm" id="htnew">${I.plus}To-do</button></div></div>`
    + (list.length ? `<div class="stat tdlist">${list.map(todoRow).join('')}</div>${done && open ? `<p class="small muted" style="margin:8px 0 0">${plural(done, 'Aufgabe', 'Aufgaben')} heute schon erledigt.</p>` : ''}`
      : `<div class="stat hplan0"><span class="ic lg">${I.checklist}</span><div><b>Für heute ist nichts geplant</b><p class="small muted">Lege To-dos mit Datum an, zum Beispiel für die ganze Woche. Hier siehst du dann jeden Tag, was noch ansteht.</p></div></div>`);
  $('#htnew').onclick = () => todoDialog(null);
  bindPlan(box);
}
function drawHomePlan() {
  const box = $('#hplan'); if (!box) return; const gs = goalsSorted();
  if (!gs.length) { box.innerHTML = `<div class="stat hplan0"><span class="ic lg">${I.target}</span><div><b>Klausuren im Blick</b><p class="small muted">Lege deine Klausuren mit Datum an. Hier siehst du dann den Countdown und was heute ansteht.</p></div><button class="btn" data-gnew>${I.plus}Lernziel anlegen</button></div>`; box.querySelector('[data-gnew]').onclick = () => goalDialog(null); return; }
  const g = gs[0]; const more = gs.slice(1, 4); const otd = todosFor(dayKey()).filter(t => !t.doneAt && t.goalId !== g.id).length;
  box.innerHTML = goalCard(g, false, true) + (more.length ? `<div class="gmore">${more.map(x => `<button class="tag" data-gopen="${esc(x.id)}">${x.kind === 'klausur' ? I.gavel : I.target}${esc(gName(x))} · ${leftTxt(daysUntil(x.date))}</button>`).join('')}<button class="tag" data-go="plan-plan">${I.calendar}Zum Lernplan</button></div>` : '');
  bindPlan(box);
}
/* ================= Timer (Countdowns, schwebendes Fenster) ================= */
const TK = 'pheTimer', TPOS = 'pheTimerPos', TFL = 'pheTimerFloat';
const lsGet = (k, d = null) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const lsSet = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const tmFrom = r => ({ id: r.id, name: r.name || '', seconds: r.seconds, position: r.position || 0, createdAt: r.created_at, updatedAt: r.updated_at });
function saveTimer(t) { t.updatedAt = new Date().toISOString(); t.createdAt = t.createdAt || t.updatedAt; S.timers.set(t.id, t); return write(() => ok(S.db.from('timers').upsert({ id: t.id, name: t.name, seconds: t.seconds, position: t.position || 0, created_at: t.createdAt, updated_at: t.updatedAt }))); }
function delTimer(id) { S.timers.delete(id); return write(() => ok(S.db.from('timers').delete().eq('id', id))); }
const tlist = () => [...S.timers.values()].sort((a, b) => (a.position - b.position) || (a.createdAt || '').localeCompare(b.createdAt || ''));
const fmtDur = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return [h ? `${h} h` : '', m ? `${m} min` : '', x ? `${x} s` : ''].filter(Boolean).join(' ') || '0 s'; };
const fmtClock = s => { s = Math.max(0, Math.ceil(s - 1e-6)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; const p = n => String(n).padStart(2, '0'); return h ? `${h}:${p(m)}:${p(x)}` : `${p(m)}:${p(x)}`; };
const tName = t => t.name || fmtDur(t.seconds);
let RT = lsGet(TK); /* { id, name, total, endAt|null, left, done, float } */
const saveRT = () => lsSet(TK, RT);
const tLeft = () => !RT ? 0 : RT.done ? 0 : RT.endAt ? Math.max(0, (RT.endAt - Date.now()) / 1000) : RT.left;
const tRunning = () => !!(RT && RT.endAt && !RT.done);
/* Ton */
let AC = null;
function unlockAudio() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume().then(() => paintTimer(true)).catch(() => {}); else setTimeout(() => paintTimer(true)); } catch {} }
const soundOk = () => !!AC && AC.state === 'running';
document.addEventListener('pointerdown', () => { if (!soundOk()) unlockAudio(); });
function playBell() {
  try { unlockAudio(); if (!AC) return; const t0 = AC.currentTime + .05;
    [0, .32, .64, 1.5, 1.82, 2.14].forEach(d => { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = d < 1 ? 880 : 988; g.gain.setValueAtTime(.0001, t0 + d); g.gain.exponentialRampToValueAtTime(.28, t0 + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + d + .28); o.connect(g); g.connect(AC.destination); o.start(t0 + d); o.stop(t0 + d + .3); });
  } catch {}
}
/* Steuerung */
async function startTimer(t) {
  unlockAudio();
  if (RT && !RT.done && RT.id !== t.id && !(await ask('Laufenden Timer ersetzen?', `„${RT.name}“ läuft noch (${fmtClock(tLeft())} übrig). Es läuft immer nur ein Timer.`, 'Ersetzen'))) return;
  RT = { id: t.id, name: tName(t), total: t.seconds, endAt: Date.now() + t.seconds * 1000, left: t.seconds, done: false, float: lsGet(TFL, true) !== false };
  saveRT(); paintTimer(true);
}
function pauseTimer() { if (!tRunning()) return; RT.left = tLeft(); RT.endAt = null; saveRT(); paintTimer(true); }
function resumeTimer() { if (!RT || RT.done || RT.endAt) return; unlockAudio(); RT.endAt = Date.now() + RT.left * 1000; saveRT(); paintTimer(true); }
function toggleTimer() { tRunning() ? pauseTimer() : resumeTimer(); }
function plusMin() { if (!RT || RT.done) return; const add = Math.min(60, 86400 - Math.ceil(tLeft())); if (add <= 0) return; if (RT.endAt) RT.endAt += add * 1000; else RT.left += add; RT.total = Math.min(86400, RT.total + add); saveRT(); paintTimer(true); }
function restartTimer() { if (!RT) return; unlockAudio(); closeDone(); RT.endAt = Date.now() + RT.total * 1000; RT.left = RT.total; RT.done = false; saveRT(); paintTimer(true); }
function stopTimer() { closeDone(); RT = null; saveRT(); paintTimer(true); }
function setFloat(v) { lsSet(TFL, v); if (RT) { RT.float = v; saveRT(); } paintTimer(true); }
let doneClose = null;
function closeDone() { if (doneClose) { const c = doneClose; doneClose = null; c(); } }
function finishTimer(sound = true) {
  RT.done = true; RT.endAt = null; RT.left = 0; saveRT(); if (sound) playBell(); paintTimer(true);
  toast(`Timer „${RT.name}“ ist abgelaufen`);
  if (doneClose) return;
  doneClose = modal(`${mhead('Zeit ist um', esc(`Dein Timer „${RT.name}“ (${fmtDur(RT.total)}) ist abgelaufen.`))}<div class="bf"><button class="btn" data-tr>${I.repeat}Nochmal starten</button><button class="btn pri" data-tok>OK</button></div>`, (d, close) => {
    d._guard = c => { doneClose = null; c(); if (RT && RT.done) { RT = null; saveRT(); paintTimer(true); } };
    d.querySelector('[data-tok]').onclick = () => d._close();
    d.querySelector('[data-tr]').onclick = () => { const r = RT; doneClose = null; close(); if (r) { RT = r; restartTimer(); } };
    setTimeout(() => d.querySelector('[data-tok]').focus());
  }, 'sm');
}
/* Anzeige */
const baseTitle = document.title;
function paintTimer(full = false) {
  const left = tLeft(); const clock = fmtClock(left); const run = tRunning(); const pct = RT && RT.total ? Math.min(100, Math.max(0, (1 - left / RT.total) * 100)) : 0;
  document.title = RT && !RT.done ? `${clock} ${run ? '' : '(Pause) '}· ${baseTitle}` : RT && RT.done ? `Zeit ist um · ${baseTitle}` : baseTitle;
  const rl = $('#rail [data-go="timer"]'); if (rl) { rl.classList.toggle('trun', !!RT); const sp = rl.querySelector('span'); if (sp) sp.textContent = RT && !RT.done ? clock : 'Timer'; }
  const f = $('#ftimer');
  if (f) {
    const show = !!(RT && RT.float); if (f.hidden === show) { f.hidden = !show; if (show) placeFloat(); }
    if (show) {
      if (full) { f.querySelector('.ftn').textContent = RT.name; const tb = f.querySelector('[data-ft="toggle"]'); tb.innerHTML = run ? I.pause : I.play; tb.setAttribute('aria-label', run ? 'Pausieren' : 'Fortsetzen'); tb.dataset.tip = run ? 'Pausieren' : 'Fortsetzen'; tb.disabled = RT.done; f.querySelector('[data-ft="plus"]').disabled = RT.done; f.classList.toggle('paused', !run && !RT.done); f.classList.toggle('done', !!RT.done); f.querySelector('[data-ft="sound"]').hidden = soundOk() || !!RT.done; }
      f.querySelector('.ftc').textContent = clock; f.querySelector('.ftbar i').style.width = pct + '%';
    }
  }
  const c = $('#tcard');
  if (c) {
    if (full || !!RT !== !!c.dataset.has) return drawTCard();
    const tc = c.querySelector('.tbig'); if (tc) tc.textContent = clock;
    const ring = c.querySelector('.tring circle.fg'); if (ring) ring.style.strokeDashoffset = String(RING * (pct / 100));
  }
}
const RING = 2 * Math.PI * 88;
function drawTCard() {
  const c = $('#tcard'); if (!c) return;
  main.querySelectorAll('.tmc').forEach(el => el.classList.toggle('run', !!RT && el.dataset.tid === RT.id));
  if (!RT) { c.dataset.has = ''; c.innerHTML = `<div class="tidle"><span class="ic lg">${I.hourglass}</span><div><b>Kein Timer läuft</b><p class="small muted">Starte unten einen deiner Timer. Er kann dann klein oben rechts mitlaufen.</p></div></div>`; return; }
  c.dataset.has = '1'; const left = tLeft(); const run = tRunning(); const pct = Math.min(100, Math.max(0, (1 - left / RT.total) * 100));
  c.innerHTML = `<div class="tact ${RT.done ? 'done' : run ? '' : 'paused'}">
    <div class="tring"><svg viewBox="0 0 200 200" aria-hidden="true"><circle class="bg" cx="100" cy="100" r="88"/><circle class="fg" cx="100" cy="100" r="88" style="stroke-dasharray:${RING};stroke-dashoffset:${RING * pct / 100}"/></svg><div class="tin"><span class="tbig" role="timer" aria-live="off">${fmtClock(left)}</span><span class="small muted">${RT.done ? 'Abgelaufen' : run ? 'läuft' : 'pausiert'}</span></div></div>
    <div class="tside"><div><p class="small muted" style="margin:0">Aktueller Timer · ${fmtDur(RT.total)}</p><h2 class="tnm">${esc(RT.name)}</h2></div>
      <div class="acts" style="justify-content:flex-start;gap:8px;flex-wrap:wrap">${RT.done ? `<button class="btn pri" data-tc="restart">${I.repeat}Nochmal starten</button><button class="btn" data-tc="stop">${I.x}Schließen</button>` : `<button class="btn pri" data-tc="toggle">${run ? I.pause + 'Pausieren' : I.play + 'Fortsetzen'}</button><button class="btn" data-tc="plus">${I.plus}1 min</button><button class="btn" data-tc="restart">${I.repeat}Neu starten</button><button class="btn" data-tc="stop">${I.stop}Beenden</button>`}</div>
      <label class="tchk"><input type="checkbox" id="tfl" ${RT.float ? 'checked' : ''}><span>Klein oben rechts anzeigen (frei verschiebbar)</span></label></div></div>`;
  c.querySelectorAll('[data-tc]').forEach(b => b.onclick = () => ({ toggle: toggleTimer, plus: plusMin, restart: restartTimer, stop: stopTimer })[b.dataset.tc]());
  $('#tfl').onchange = e => setFloat(e.target.checked);
}
/* Schwebendes Fenster */
function placeFloat() {
  const f = $('#ftimer'); if (!f || f.hidden) return; const w = f.offsetWidth, h = f.offsetHeight; const p = lsGet(TPOS);
  let x = p ? p.x : innerWidth - w - 16, y = p ? p.y : (innerWidth < 700 ? 60 : 88);
  if (p && p.right) x = innerWidth - w - p.right;
  x = Math.max(8, Math.min(x, innerWidth - w - 8)); y = Math.max(8, Math.min(y, innerHeight - h - 8));
  f.style.left = x + 'px'; f.style.top = y + 'px';
}
function initTimer() {
  const f = document.createElement('div'); f.id = 'ftimer'; f.className = 'ftimer'; f.hidden = true; f.setAttribute('role', 'region'); f.setAttribute('aria-label', 'Laufender Timer');
  f.innerHTML = `<div class="fth"><span class="ftg" aria-hidden="true">${I.grip}</span><span class="ftn"></span><button class="ftx ftm" data-ft="sound" hidden aria-label="Ton aktivieren" data-tip="Ton ist noch aus: klicken, damit es am Ende klingelt">${I.volOff}</button><button class="ftx" data-ft="hide" aria-label="Schwebendes Fenster ausblenden" data-tip="Ausblenden (Timer läuft weiter)">${I.x}</button></div><div class="ftc" role="timer">00:00</div><div class="ftbar"><i></i></div><div class="ftb"><button data-ft="toggle"></button><button data-ft="plus" aria-label="Eine Minute mehr" data-tip="+1 Minute">+1</button><button data-ft="stop" aria-label="Timer beenden" data-tip="Beenden">${I.stop}</button><button data-ft="open" aria-label="Timer-Seite öffnen" data-tip="Zur Timer-Seite">${I.maximize}</button></div>`;
  document.body.append(f);
  f.addEventListener('click', e => { const b = e.target.closest('[data-ft]'); if (!b || f._moved) return; ({ toggle: toggleTimer, plus: plusMin, stop: stopTimer, sound: () => { unlockAudio(); hideTip(); }, hide: () => setFloat(false), open: () => go('timer') })[b.dataset.ft](); });
  let drag = null;
  f.addEventListener('pointerdown', e => { if (e.button !== 0 || e.target.closest('button')) { f._moved = false; return; } const r = f.getBoundingClientRect(); drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, sx: e.clientX, sy: e.clientY }; f._moved = false; f.setPointerCapture(e.pointerId); f.classList.add('drag'); e.preventDefault(); });
  f.addEventListener('pointermove', e => { if (!drag) return; if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 3) f._moved = true; const w = f.offsetWidth, h = f.offsetHeight; f.style.left = Math.max(8, Math.min(e.clientX - drag.dx, innerWidth - w - 8)) + 'px'; f.style.top = Math.max(8, Math.min(e.clientY - drag.dy, innerHeight - h - 8)) + 'px'; });
  const end = () => { if (!drag) return; drag = null; f.classList.remove('drag'); const x = parseFloat(f.style.left), y = parseFloat(f.style.top), w = f.offsetWidth; lsSet(TPOS, x + w / 2 > innerWidth / 2 ? { right: innerWidth - x - w, y } : { x, y }); };
  f.addEventListener('pointerup', end); f.addEventListener('pointercancel', end);
  f.addEventListener('keydown', e => { if (e.target !== f && !e.target.closest('.fth')) return; const k = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key]; if (!k) return; e.preventDefault(); const p = { x: parseFloat(f.style.left) + k[0], y: parseFloat(f.style.top) + k[1] }; lsSet(TPOS, p); placeFloat(); });
  f.querySelector('.fth').tabIndex = 0; f.querySelector('.fth').setAttribute('aria-label', 'Fenster verschieben: Pfeiltasten');
  addEventListener('resize', placeFloat);
  if (RT && RT.endAt && !RT.done && Date.now() >= RT.endAt) finishTimer(true);
  else if (RT && RT.done) finishTimer(false);
  paintTimer(true);
  setInterval(() => { if (!RT) return; if (tRunning() && tLeft() <= 0) return finishTimer(true); paintTimer(false); }, 250);
  addEventListener('storage', e => { if (e.key === TK) { RT = lsGet(TK); paintTimer(true); } });
}
/* Timer-Seite */
function timerDialog(t) {
  const s = t ? t.seconds : 0; const h0 = Math.floor(s / 3600), m0 = Math.floor(s % 3600 / 60), x0 = s % 60;
  modal(`${mhead(t ? 'Timer bearbeiten' : 'Timer erstellen', 'Bis zu 24 Stunden. Der Name ist optional.')}<div class="bb">
    <div class="field"><label for="tn">Name</label><input type="text" id="tn" value="${esc(t ? t.name : '')}" placeholder="z. B. Lernblock" maxlength="60"></div>
    <div class="field"><span class="flabel">Dauer *</span><div class="tdur"><label><input type="text" inputmode="numeric" id="th" value="${t ? h0 : ''}" placeholder="0" aria-label="Stunden" maxlength="2"><span>Std.</span></label><label><input type="text" inputmode="numeric" id="tm" value="${t ? m0 : ''}" placeholder="0" aria-label="Minuten" maxlength="4"><span>Min.</span></label><label><input type="text" inputmode="numeric" id="ts" value="${t ? x0 : ''}" placeholder="0" aria-label="Sekunden" maxlength="5"><span>Sek.</span></label></div>
      <div class="tchips">${[[25, '25 min'], [50, '50 min'], [90, '90 min'], [5, '5 min Pause'], [10, '10 min Pause']].map(([m, l]) => `<button type="button" class="tag tchip" data-q="${m}">${l}</button>`).join('')}</div>
      <p class="help err" id="terr" hidden></p></div></div>
    <div class="bf"><button class="btn" data-close>Abbrechen</button>${t ? '' : '<button class="btn" id="tsv">Nur speichern</button>'}<button class="btn pri" id="tgo">${t ? 'Speichern' : I.play + 'Speichern und starten'}</button></div>`, (d, close) => {
    const num = id => { const v = d.querySelector(id).value.trim(); return v === '' ? 0 : /^\d+$/.test(v) ? +v : NaN; };
    d.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const m = +b.dataset.q; d.querySelector('#th').value = Math.floor(m / 60) || ''; d.querySelector('#tm').value = m % 60; d.querySelector('#ts').value = ''; if (!d.querySelector('#tn').value.trim() && b.textContent.includes('Pause')) d.querySelector('#tn').value = 'Pause'; d.querySelector('#terr').hidden = true; });
    const submit = async start => {
      const h = num('#th'), m = num('#tm'), x = num('#ts'); const er = d.querySelector('#terr');
      const fail = msg => { er.textContent = msg; er.hidden = false; };
      if ([h, m, x].some(Number.isNaN)) return fail('Bitte nur ganze Zahlen eingeben.');
      const tot = h * 3600 + m * 60 + x; if (tot < 1) return fail('Gib eine Dauer an.'); if (tot > 86400) return fail('Ein Timer geht höchstens 24 Stunden.');
      const nt = t ? { ...t } : { id: uid(), position: Math.max(-1, ...tlist().map(z => z.position)) + 1 };
      nt.name = d.querySelector('#tn').value.trim(); nt.seconds = tot;
      close(); try { await saveTimer(nt); } catch { return; }
      if (RT && t && RT.id === t.id) { RT.name = tName(nt); saveRT(); }
      toast(t ? 'Timer gespeichert' : 'Timer erstellt'); if (route().v === 'timer') vTimer();
      if (start) startTimer(nt);
    };
    d.querySelector('#tgo').onclick = () => submit(!t); if (d.querySelector('#tsv')) d.querySelector('#tsv').onclick = () => submit(false);
    d.querySelectorAll('input').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(!t); } }));
    setTimeout(() => d.querySelector(t ? '#tn' : '#tm').focus(), 30);
  });
}
function vTimer() {
  const list = tlist();
  main.innerHTML = topbar('Timer', 'Timer', 'Lege beliebig viele Timer bis 24 Stunden an. Der laufende Timer kann klein oben rechts mitlaufen und lässt sich frei verschieben.', `<button class="btn pri" id="tnew">${I.plus}Timer erstellen</button>`)
  + `<div class="blk"><div class="stat" id="tcard"></div></div>
  <div class="blk"><div class="shd"><h2>Deine Timer</h2></div>${list.length ? `<div class="tgrid">${list.map(t => `<div class="tmc" data-tid="${esc(t.id)}"><div class="tmt"><span class="tmd">${fmtClock(t.seconds)}</span><span class="tmn">${esc(t.name || fmtDur(t.seconds))}</span></div><div class="tma"><button class="iconbtn" data-tmenu="${esc(t.id)}" aria-label="Weitere Aktionen">${I.dots}</button><button class="tplay" data-tstart="${esc(t.id)}" aria-label="${esc(tName(t))} starten" data-tip="Starten">${I.play}</button></div></div>`).join('')}<button class="tmc tadd" id="tadd">${I.plus}<span>Neuer Timer</span></button></div>`
  : `<div class="tbl"><div class="empty"><span class="ic lg">${I.hourglass}</span><h3>Noch keine Timer</h3><p>Lege deinen ersten Timer an, zum Beispiel 50 Minuten zum Lernen.</p><div class="acts" style="justify-content:center;margin-top:12px;gap:8px;flex-wrap:wrap">${[25, 50, 90].map(m => `<button class="btn" data-qt="${m}">${I.plus}${m} min</button>`).join('')}<button class="btn pri" data-qt="0">${I.plus}Eigener Timer</button></div></div></div>`}</div>`;
  $('#tnew').onclick = () => timerDialog(null); $('#tadd') && ($('#tadd').onclick = () => timerDialog(null));
  main.querySelectorAll('[data-qt]').forEach(b => b.onclick = async () => { const m = +b.dataset.qt; if (!m) return timerDialog(null); const t = { id: uid(), name: '', seconds: m * 60, position: 0 }; await saveTimer(t); vTimer(); });
  main.querySelectorAll('[data-tstart]').forEach(b => b.onclick = () => startTimer(S.timers.get(b.dataset.tstart)));
  main.querySelectorAll('[data-tmenu]').forEach(b => b.onclick = () => { const t = S.timers.get(b.dataset.tmenu); popMenu(b, [
    { label: 'Starten', icon: I.play, act: () => startTimer(t) },
    { label: 'Bearbeiten', icon: I.pen, act: () => timerDialog(t) },
    { label: 'Duplizieren', icon: I.copy, act: async () => { const c = { ...t, id: uid(), createdAt: null, position: Math.max(...tlist().map(z => z.position)) + 1 }; await saveTimer(c); vTimer(); } },
    { sep: 1 }, { label: 'Löschen', icon: I.trash, danger: true, act: async () => { if (await ask('Timer löschen?', `„${tName(t)}“ wird gelöscht.${RT && RT.id === t.id && !RT.done ? ' Der laufende Timer läuft bis zum Ende weiter.' : ''}`, 'Löschen', true)) { await delTimer(t.id); vTimer(); } } }]); });
  drawTCard();
}
(async () => {
  drawSide(); skeleton();
  if (!window.supabase) { setStatus('Keine Verbindung'); render(); return; }
  S.db = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
  const { data: { session } } = await S.db.auth.getSession();
  if (!session) return loginScreen();
  S.uid = session.user.id;
  try { await loadAll(); } catch (e) { setStatus('Fehler beim Laden'); main.innerHTML = topbar('', '§§ Herrmann', 'Die Karten konnten nicht geladen werden: ' + esc(e && e.message || e)); bindTop(); return; }
  initCPanel(); initTimer();
  if (!live().length && !location.hash) location.hash = 'einstellungen';
  if (!location.hash) history.replaceState(null, '', '#home');
  render();
})();
}
