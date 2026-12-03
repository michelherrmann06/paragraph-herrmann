{
/* ================= Grundlagen ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main'), side = $('#side'), layer = $('#layer'), appEl = $('#app');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ALLOWED = { ALLOWED_TAGS: ['p', 'br', 'b', 'strong', 'i', 'em', 'u', 's', 'strike', 'span', 'mark', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'div', 'sub', 'sup', 'blockquote', 'font'], ALLOWED_ATTR: ['style', 'color'] };
const strip = h => { const d = document.createElement('div'); d.innerHTML = String(h ?? '').replace(/<(br|\/p|\/li|\/div|\/h\d)>/gi, ' $&'); return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
const clean = h => (window.DOMPurify ? DOMPurify.sanitize(String(h ?? ''), ALLOWED) : esc(strip(h)));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const endOfToday = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); };
const imgOk = n => /^[\w.-]+\.(png|jpe?g|gif|webp)$/i.test(n || '');
const plain = o => JSON.parse(JSON.stringify(o));
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const I = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>',
  sets: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5v14M8 5v14M13 5l5 14"/></svg>',
  repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/></svg>',
  stack: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 4l13 8-13 8z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg>',
  starOn: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg>',
  side: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  std: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16v10H8l-4 4z"/></svg>',
  sch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M8 12h12M12 18h8"/></svg>',
  prob: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M12 3c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
};
const TYPE_LBL = { standard: 'Standard', schema: 'Schema', problem: 'Problem' };
const TYPE_IC = { standard: I.std, schema: I.sch, problem: I.prob };
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 3200); }
function modal(inner, onMount, wide = false) {
  layer.innerHTML = `<div class="dlg" role="dialog" aria-modal="true"><div class="box ${wide ? 'wide' : ''}">${inner}</div></div>`;
  const root = layer.firstElementChild; const close = () => { layer.innerHTML = ''; };
  root.addEventListener('mousedown', e => { if (e.target === root) close(); });
  root.querySelectorAll('[data-close]').forEach(b => b.onclick = close);
  onMount && onMount(root, close); return close;
}
const mhead = t => `<div class="bh"><h3 style="margin:0">${t}</h3><button class="iconbtn" data-close aria-label="Schließen">✕</button></div>`;
function ask(title, text, okLabel = 'OK', danger = false) {
  return new Promise(res => modal(`${mhead(esc(title))}<div class="bb"><p class="mute" style="margin:0">${esc(text)}</p></div><div class="bf"><button class="btn" data-n>Abbrechen</button><button class="btn ${danger ? 'red' : 'pri'}" data-y>${esc(okLabel)}</button></div>`, (r, close) => {
    r.querySelector('[data-n]').onclick = () => { close(); res(false); };
    r.querySelector('[data-y]').onclick = () => { close(); res(true); };
    r.querySelector('[data-close]').onclick = () => { close(); res(false); };
  }));
}
function popMenu(anchor, items) {
  const m = document.createElement('div'); m.className = 'menu';
  m.innerHTML = items.map((it, i) => `<button data-i="${i}" class="${it.danger ? 'dz' : ''}">${esc(it.label)}</button>`).join('');
  document.body.append(m);
  const r = anchor.getBoundingClientRect(); const w = m.offsetWidth, h = m.offsetHeight;
  m.style.left = Math.max(8, Math.min(r.right - w, innerWidth - w - 8)) + 'px';
  m.style.top = (r.bottom + h + 8 > innerHeight ? Math.max(8, r.top - h - 4) : r.bottom + 4) + 'px';
  const off = e => { if (!m.contains(e.target)) { m.remove(); document.removeEventListener('mousedown', off, true); } };
  setTimeout(() => document.addEventListener('mousedown', off, true));
  m.querySelectorAll('button').forEach(b => b.onclick = () => { m.remove(); document.removeEventListener('mousedown', off, true); items[+b.dataset.i].act(); });
}

/* ================= Zustand & Speichern ================= */
const S = { db: null, uid: null, imgUrls: {}, sets: new Map(), cards: new Map(), settings: { newPerDay: 0, retention: 0.9, favorites: [] }, stats: {}, ready: false, open: new Set(), sel: new Set(), kf: { q: '', type: '', status: '', tag: '', sort: 'updated', page: 0 }, sf: { q: '', page: 0 }, setsQ: '' };
let review = null;
const setStatus = t => { const el = $('#status'); if (el) el.textContent = t; S.statusText = t; };
let wq = Promise.resolve();
function write(fn) {
  const run = async () => { for (let i = 0; i < 4; i++) { try { return await fn(); } catch (e) { if (e && (e.code === 'unavailable' || e.code === 'resource_exhausted') && i < 3) { await new Promise(r => setTimeout(r, 600 * (i + 1) + Math.random() * 400)); continue; } toast('Speichern fehlgeschlagen: ' + (e && e.message || e)); throw e; } } };
  wq = wq.then(run, run); return wq;
}
const SB_URL = 'https://xgufigatwredchknozyd.supabase.co', SB_KEY = 'sb_publishable_2vzZ9Ot1HdBbMKuT2LnqMQ_tp2YCXqQ';
const toRow = c => ({ id: c.id, type: c.content?.type || c.type || 'standard', content: c.content, set_ids: c.setIds || [], images: c.images || [], tags: c.tags || [], srs: c.srs || null, created_at: c.createdAt || new Date().toISOString(), updated_at: c.updatedAt || new Date().toISOString(), deleted_at: c.deletedAt || null });
const fromRow = r => ({ id: r.id, type: r.type, content: r.content, setIds: r.set_ids || [], images: r.images || [], tags: r.tags || [], srs: r.srs || undefined, createdAt: r.created_at, updatedAt: r.updated_at, deletedAt: r.deleted_at || undefined });
const setRow = s => ({ id: s.id, name: s.name, description: s.description || '', parent_id: s.parentId || null, position: s.position ?? 0, created_at: s.createdAt || new Date().toISOString(), updated_at: new Date().toISOString() });
const ok = async p => { const { error } = await p; if (error) throw error; };
function saveCard(c) { c.updatedAt = new Date().toISOString(); delete c._t; S.cards.set(c.id, c); return write(() => ok(S.db.from('cards').upsert(toRow(c)))); }
function saveSet(s) { S.sets.set(s.id, s); return write(() => ok(S.db.from('sets').upsert(setRow(s)))); }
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
function fmtIvl(ms) { const m = ms / MIN; if (m < 60) return Math.max(1, Math.round(m)) + ' Min.'; const h = m / 60; if (h < 24) return Math.round(h) + ' Std.'; const d = h / 24; if (d < 31) return Math.round(d) + ' T.'; if (d < 365) return String(+(d / 30.4).toFixed(1)).replace('.', ',') + ' Mon.'; return String(+(d / 365).toFixed(1)).replace('.', ',') + ' J.'; }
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
function numLabel(level, i) { switch (level) { case 1: return letter(i).toUpperCase() + '.'; case 2: return roman(i + 1) + '.'; case 3: return (i + 1) + '.'; case 4: return letter(i) + ')'; case 5: return letter(i).repeat(2) + ')'; case 6: return letter(i).repeat(3) + ')'; case 7: return '(' + (i + 1) + ')'; default: return '(' + letter(i) + ')'; } }
function flatSteps(steps, out = []) { (steps || []).forEach(s => { out.push(s); flatSteps(s.subSteps, out); }); return out; }
function schemaHTML(steps, shown = Infinity, level = 1, ctr = { n: 0 }) {
  let h = '';
  (steps || []).forEach((s, i) => {
    if (ctr.n >= shown) return; ctr.n++;
    const notes = (s.notes || []).filter(n => strip(n)).map(n => `<div class="note rich">${clean(n)}</div>`).join('');
    const sub = s.subSteps && s.subSteps.length ? schemaHTML(s.subSteps, shown, level + 1, ctr) : '';
    h += `<div class="st l${level}"><div class="no">${numLabel(level, i)}</div><div><div class="box rich">${clean(s.title) || '<span class="mute">(ohne Titel)</span>'}</div>${notes}${sub ? `<div class="kids">${sub}</div>` : ''}</div></div>`;
  });
  return h;
}
const imgsHTML = c => (c.images || []).filter(n => imgOk(n) && S.imgUrls[n]).map(n => `<p><img src="${esc(S.imgUrls[n])}" alt="Bild zur Karte" loading="lazy"></p>`).join('');
function backHTML(c) {
  const x = c.content || {}; let h = '';
  if (x.type === 'schema') h = `<div class="sch">${schemaHTML(x.steps)}</div>`;
  else if (x.type === 'problem') h = (x.opinions || []).map(o => `<div class="op ${o.highlight ? 'hl' : ''}"><b>${esc(strip(o.title))}</b><div class="rich">${clean(o.content)}</div></div>`).join('') + (strip(x.case) ? `<h3 style="margin-top:16px">Fallbezug</h3><div class="rich">${clean(x.case)}</div>` : '') + (strip(x.solution) ? `<h3 style="margin-top:16px">Stellungnahme</h3><div class="rich">${clean(x.solution)}</div>` : '');
  else h = `<div class="rich">${clean(x.answer)}</div>`;
  return h + imgsHTML(c);
}
function frontHTML(c) { const x = c.content || {}; if (x.type === 'schema') return `<div class="q serif">${esc(strip(x.title) || 'Schema')}</div>`; if (x.type === 'problem') return `<div class="small mute" style="text-align:center;margin-bottom:6px">Problem</div><div class="q serif">${esc(strip(x.problem))}</div>`; return `<div class="q rich">${clean(x.question)}</div>`; }
function statusTag(c) { if (c.deletedAt) return '<span class="tag">gelöscht</span>'; if (isNew(c)) return '<span class="tag new">Neu</span>'; if (isDue(c)) return `<span class="tag due">${I.clock} Fällig</span>`; return `<span class="tag ok">in ${fmtIvl(Date.parse(c.srs.due) - Date.now())}</span>`; }

/* ================= Laden & Import ================= */
async function loadAll() {
  setStatus('Lade Sets …');
  const ss = await S.db.from('sets').select('*'); if (ss.error) throw ss.error;
  S.sets.clear(); ss.data.forEach(r => S.sets.set(r.id, { id: r.id, name: r.name, description: r.description, parentId: r.parent_id, position: r.position, createdAt: r.created_at }));
  setStatus('Lade Karten …'); S.cards.clear();
  for (let from = 0; from < 200000; from += 1000) {
    const { data, error } = await S.db.from('cards').select('*').order('id').range(from, from + 999); if (error) throw error;
    data.forEach(r => S.cards.set(r.id, fromRow(r))); setStatus(`${S.cards.size} Karten geladen …`);
    if (data.length < 1000) break;
  }
  const st = await S.db.from('settings').select('data').maybeSingle(); if (st.data) Object.assign(S.settings, st.data.data);
  const stats = await S.db.from('stats').select('day,data'); (stats.data || []).forEach(r => { S.stats[r.day] = { ...r.data }; });
  await loadImages();
  S.ready = true; setStatus(`${live().length} Karten gespeichert`);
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
    for (let i = 0; i < sets.length; i += 200) { const part = sets.slice(i, i + 200).map(x => ({ id: x.id, name: x.name, description: x.description || '', parentId: x.parentId || null, position: x.position ?? 0, createdAt: x.createdAt })); await ok(S.db.from('sets').upsert(part.map(setRow))); part.forEach(x => S.sets.set(x.id, x)); done += part.length; tick('gespeichert'); }
    for (let i = 0; i < cards.length; i += 200) { const part = cards.slice(i, i + 200).map(x => ({ id: x.id, type: x.content.type, content: x.content, setIds: x.setIds || [], images: x.images || [], tags: x.tags || [], createdAt: x.createdAt, updatedAt: x.updatedAt || x.createdAt })); await ok(S.db.from('cards').upsert(part.map(toRow))); part.forEach(x => S.cards.set(x.id, x)); done += part.length; tick('gespeichert'); }
    nSets = sets.length; nCards = cards.length;
  }
  if (imgs.length) { total = imgs.length; done = 0; for (const f of imgs) { await S.db.storage.from('bilder').upload(S.uid + '/' + f.name, f, { upsert: true }); done++; tick('Bilder hochgeladen'); } await loadImages(); }
  out(`<p><span style="font-weight:700">Fertig.</span> ${nSets} Sets, ${nCards} Karten und ${imgs.length} Bilder importiert.</p>`); drawSide();
}

/* ================= Seitenleiste ================= */
function route() { const h = location.hash.slice(1); if (h.startsWith('set-')) return { v: 'set', id: h.slice(4) }; return { v: ['home', 'start', 'karten', 'sets', 'wiederholen', 'papierkorb', 'einstellungen'].includes(h) ? h : 'home' }; }
function drawSide() {
  const r = route(); const all = live(); const c = countsOf(all); const todo = c.due + newAllowed(c.nw); const trash = [...S.cards.values()].filter(x => x.deletedAt).length;
  const active = r.v === 'set' ? r.id : null; if (active && S.ready && S.lastActive !== active) { ancestors(active).forEach(a => S.open.add(a.id)); if (kids(active).length) S.open.add(active); S.lastActive = active; }
  const tree = (pid, depth) => kids(pid).map(s => { const k = kids(s.id).length; const op = S.open.has(s.id); return `<div class="tr ${s.id === active ? 'on' : ''}" style="padding-left:${6 + depth * 14}px"><button class="tn" data-open="${esc(s.id)}" title="${esc(pathOf(s.id))}">${k ? I.folder : I.stack}<span>${esc(s.name)}</span></button>${k ? `<button class="tg" data-tog="${esc(s.id)}" aria-label="${op ? 'Zuklappen' : 'Aufklappen'}">${op ? '▴' : '▾'}</button>` : ''}</div>${k && op ? tree(s.id, depth + 1) : ''}`; }).join('');
  const favs = (S.settings.favorites || []).filter(id => S.sets.has(id));
  const nav = (v, ic, lbl, cnt) => `<button class="nv ${r.v === v || (v === 'sets' && r.v === 'set') ? 'on' : ''}" data-go="${v}">${ic}<span>${lbl}</span>${cnt ? `<span class="cnt">${cnt}</span>` : ''}</button>`;
  const ri = (v, on, ic, lbl, extra = '') => `<button class="ri ${on ? 'on' : ''}" data-go="${v}" ${extra}>${ic}<span>${lbl}</span></button>`;
  $('#rail').innerHTML = `<button class="logo" data-go="home" title="§§ Herrmann" aria-label="Zur Übersicht">§§</button>
    ${ri('home', r.v === 'home', I.home, 'Start')}${ri('karten', r.v === 'karten', I.search, 'Suche', 'data-search="1"')}${ri('start', ['start', 'sets', 'set', 'papierkorb', 'karten'].includes(r.v) && !S.searchMode, I.cards, 'Karteikarten')}${ri('wiederholen', r.v === 'wiederholen', I.repeat, 'Wiederholen')}
    <span class="grow"></span>${ri('einstellungen', r.v === 'einstellungen', I.gear, 'Einstellungen')}<div class="me" title="Michel Herrmann">MH</div>`;
  side.innerHTML = `<div class="hd"><b>§§ Herrmann</b><button class="iconbtn" id="col" aria-label="Seitenleiste ein- oder ausblenden">${I.side}</button></div>
  <div class="scroll">
    ${nav('start', I.home, 'Start')}${nav('karten', I.cards, 'Meine Karten')}${nav('sets', I.sets, 'Meine Sets')}${nav('wiederholen', I.repeat, 'Wiederholen', todo > 99 ? '99+' : todo || '')}${nav('papierkorb', I.trash, 'Papierkorb', trash || '')}
    <div class="sec"><div class="lb">Favoriten</div>${favs.length ? favs.map(id => `<div class="tr ${id === active ? 'on' : ''}" style="padding-left:6px"><button class="tn" data-open="${esc(id)}">${I.starOn.replace('<svg', '<svg style="color:#d4a017"')}<span>${esc(S.sets.get(id).name)}</span></button></div>`).join('') : '<p>Markiere ein Set mit dem Stern.</p>'}</div>
    <div class="sec"><div class="lb">Sets<span><button id="sx" title="Alle auf- oder zuklappen" aria-label="Alle auf- oder zuklappen">⇅</button><button id="sn" title="Neues Set" aria-label="Neues Set">+</button></span></div>${tree(null, 0) || '<p>Noch keine Sets.</p>'}</div>
  </div>
  <div class="ft">${nav('einstellungen', I.gear, 'Einstellungen')}<div class="small mute" id="status" style="padding:4px 10px">${esc(S.statusText || '')}</div></div>`;
  $('#col').onclick = () => { if (innerWidth <= 900) appEl.classList.remove('open'); else appEl.classList.toggle('collapsed'); };
  $('#sn').onclick = () => setDialog(null, null);
  $('#sx').onclick = () => { if (S.open.size) S.open.clear(); else S.sets.forEach((_, id) => S.open.add(id)); drawSide(); };
  side.querySelectorAll('[data-tog]').forEach(b => b.onclick = () => { const id = b.dataset.tog; S.open.has(id) ? S.open.delete(id) : S.open.add(id); drawSide(); });
  side.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { appEl.classList.remove('open'); go('set-' + b.dataset.open); });
}
function newAllowed(nw) { const today = S.stats[dayKey()] || {}; return S.settings.newPerDay > 0 ? Math.min(nw, Math.max(0, S.settings.newPerDay - (today.newCards || 0))) : nw; }

/* ================= Navigation ================= */
function go(h) { if (review && !h.startsWith('#')) review = null; if (location.hash !== '#' + h) location.hash = h; else render(); }
window.addEventListener('hashchange', () => { review = null; render(); });
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { e.preventDefault(); appEl.classList.remove('open'); review = null; go(b.dataset.go); if (b.dataset.search) setTimeout(() => { const q = $('#q'); if (q) q.focus(); }, 50); } });
const topbar = (eyebrow, title, sub, btns = '', crumbs = '') => `<div class="top"><div style="display:flex;gap:10px;align-items:flex-start"><button class="iconbtn menubtn" id="mb" aria-label="Menü">${I.side}</button><div>${crumbs ? `<div class="crumbs">${crumbs}</div>` : `<div class="eyebrow">${eyebrow}</div>`}<h1>${title}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}</div></div><div class="row">${btns}</div></div>`;
function bindTop() { const mb = $('#mb'); if (mb) mb.onclick = () => appEl.classList.add('open'); }
function rerender() { if (review) { review.cur = S.cards.get(review.cur.id) || review.cur; if (review.cur.deletedAt) return nextCard(); drawSide(); drawReview(); } else render(); }
function render() {
  if (!S.db) { main.innerHTML = `<h1>§§ Herrmann</h1><p>Die Datenbank ist nicht erreichbar. Bitte Internetverbindung prüfen und die Seite neu laden.</p>`; return; }
  if (!S.ready) return;
  drawSide(); if (review) return drawReview();
  const r = route(); S.sel.clear();
  if (r.v === 'set') { if (S.sets.has(r.id)) vSet(r.id); else go('sets'); }
  else if (r.v === 'wiederholen') startReview({ scope: null, mode: 'sr', label: 'Alle Karten' });
  else ({ home: vHome, start: vStart, karten: vKarten, sets: vSets, papierkorb: vTrash, einstellungen: vSettings })[r.v]();
  bindTop();
}

/* ================= Tabellen ================= */
function setRows(list) {
  return list.map(s => { const c = countsOf(cardsIn(s.id)); const hasK = kids(s.id).length; return `<div class="tw g-set"><button class="nm" data-open="${esc(s.id)}"><span class="ic">${hasK ? I.folder : I.stack}</span><span>${esc(s.name)}</span></button>
    <div class="num hide">${c.all}</div><div class="tags hide">${c.due ? `<span class="tag due">${I.clock} ${c.due} fällig</span>` : ''}${c.nw ? `<span class="tag new">${c.nw} neu</span>` : ''}${!c.due && !c.nw ? '<span class="mute">–</span>' : ''}</div>
    <div class="acts"><button class="btn sm" data-learn="${esc(s.id)}" ${c.all ? '' : 'disabled'}>${I.play} Set abfragen</button><button class="iconbtn star ${isFav(s.id) ? 'on' : ''}" data-fav="${esc(s.id)}" aria-label="Favorit">${isFav(s.id) ? I.starOn : I.star}</button><button class="iconbtn" data-smenu="${esc(s.id)}" aria-label="Weitere Aktionen">${I.dots}</button></div></div>`; }).join('');
}
const setHead = '<div class="th g-set"><span>Set</span><span class="hide">Karten</span><span class="hide">Zu lernen</span><span></span></div>';
function bindSetRows(root = main) {
  root.querySelectorAll('[data-open]').forEach(b => b.onclick = () => go('set-' + b.dataset.open));
  root.querySelectorAll('[data-learn]').forEach(b => b.onclick = () => learnDialog(b.dataset.learn));
  root.querySelectorAll('[data-fav]').forEach(b => b.onclick = () => toggleFav(b.dataset.fav));
  root.querySelectorAll('[data-smenu]').forEach(b => b.onclick = () => setMenu(b.dataset.smenu, b));
}
function cardTable(list, opts) {
  const per = 50; const st = opts.state; const pages = Math.max(1, Math.ceil(list.length / per)); st.page = Math.min(st.page || 0, pages - 1);
  const slice = list.slice(st.page * per, st.page * per + per);
  const allSel = slice.length && slice.every(c => S.sel.has(c.id));
  return `${S.sel.size ? `<div class="selbar"><b>${S.sel.size} ausgewählt</b><span style="flex:1"></span><button class="btn sm" data-bulk="learn">Abfragen</button><button class="btn sm" data-bulk="add">Zu Set hinzufügen</button><button class="btn sm" data-bulk="move">Verschieben</button>${opts.setId ? '<button class="btn sm" data-bulk="remove">Aus diesem Set entfernen</button>' : ''}<button class="btn sm" data-bulk="trash">Löschen</button><button class="btn sm" data-bulk="none">Auswahl aufheben</button></div>` : ''}
  <div class="tbl"><div class="th g-card"><input type="checkbox" id="selall" ${allSel ? 'checked' : ''} aria-label="Alle auf dieser Seite auswählen"><span>Karte</span><span class="hide">Sets</span><span>Fällig</span><span></span></div>
  ${slice.map(c => { const t = c.content?.type || 'standard'; const sets = (c.setIds || []).filter(x => S.sets.has(x)); return `<div class="tw g-card"><input type="checkbox" data-sel="${esc(c.id)}" ${S.sel.has(c.id) ? 'checked' : ''} aria-label="Karte auswählen"><div class="ctitle" data-view="${esc(c.id)}"><span class="ic ${t}" title="${TYPE_LBL[t]}">${TYPE_IC[t]}</span><span class="t">${esc(titleOf(c))}</span></div>
    <div class="hide" style="display:flex;flex-direction:column;min-width:0">${sets.slice(0, 2).map(x => `<button class="setlink" data-open="${esc(x)}" title="${esc(pathOf(x))}">${esc(S.sets.get(x).name)}</button>`).join('')}${sets.length > 2 ? `<span class="small mute">+${sets.length - 2} weitere</span>` : ''}</div>
    <div>${statusTag(c)}</div><button class="iconbtn" data-cmenu="${esc(c.id)}" aria-label="Weitere Aktionen">${I.dots}</button></div>`; }).join('') || `<div class="empty">${opts.empty || 'Keine Karten gefunden.'}</div>`}
  ${pages > 1 ? `<div class="pager"><button class="btn sm" data-pg="-1" ${st.page ? '' : 'disabled'}>‹ Zurück</button><span class="small mute">Seite ${st.page + 1} von ${pages}</span><button class="btn sm" data-pg="1" ${st.page < pages - 1 ? '' : 'disabled'}>Weiter ›</button></div>` : ''}</div>`;
}
function bindCardTable(list, opts, redraw) {
  const per = 50; const st = opts.state; const slice = list.slice(st.page * per, st.page * per + per);
  main.querySelectorAll('[data-view]').forEach(el => el.onclick = () => viewCard(el.dataset.view));
  main.querySelectorAll('[data-sel]').forEach(cb => cb.onchange = () => { cb.checked ? S.sel.add(cb.dataset.sel) : S.sel.delete(cb.dataset.sel); redraw(); });
  const sa = $('#selall'); if (sa) sa.onchange = () => { slice.forEach(c => sa.checked ? S.sel.add(c.id) : S.sel.delete(c.id)); redraw(); };
  main.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { st.page += +b.dataset.pg; redraw(); window.scrollTo(0, 0); });
  main.querySelectorAll('.tw [data-open]').forEach(b => b.onclick = e => { e.stopPropagation(); go('set-' + b.dataset.open); });
  main.querySelectorAll('[data-cmenu]').forEach(b => b.onclick = () => { const c = S.cards.get(b.dataset.cmenu); popMenu(b, [
    { label: 'Ansehen', act: () => viewCard(c.id) }, { label: 'Bearbeiten', act: () => editor(c.id) },
    { label: 'Nur diese Karte abfragen', act: () => startReview({ cardIds: [c.id], mode: 'manual', label: 'Einzelkarte' }) },
    { label: 'Lernstand zurücksetzen', act: async () => { delete c.srs; await saveCard(c); toast('Lernstand zurückgesetzt'); rerender(); } },
    { label: 'In den Papierkorb', danger: true, act: async () => { c.deletedAt = new Date().toISOString(); await saveCard(c); toast('In den Papierkorb gelegt'); rerender(); } }]); });
  main.querySelectorAll('[data-bulk]').forEach(b => b.onclick = () => bulk(b.dataset.bulk, opts.setId));
}
async function bulk(a, setId) {
  const ids = [...S.sel]; const cards = ids.map(i => S.cards.get(i)).filter(Boolean);
  if (a === 'none') { S.sel.clear(); return rerender(); }
  if (a === 'learn') return startReview({ cardIds: ids, mode: 'ask', label: 'Auswahl' });
  if (a === 'trash') { if (!await ask('Karten löschen?', `${plural(cards.length, 'Karte kommt', 'Karten kommen')} in den Papierkorb.`, 'Löschen', true)) return; for (const c of cards) { c.deletedAt = new Date().toISOString(); await saveCard(c); } S.sel.clear(); toast('In den Papierkorb gelegt'); return rerender(); }
  if (a === 'remove') { for (const c of cards) { const left = (c.setIds || []).filter(x => x !== setId); c.setIds = left.length ? left : [await ensureOhneSet()]; await saveCard(c); } S.sel.clear(); toast('Aus dem Set entfernt'); return rerender(); }
  pickSet(a === 'add' ? 'Zu welchem Set hinzufügen?' : 'Wohin verschieben?', async target => { for (const c of cards) { c.setIds = a === 'add' ? [...new Set([...(c.setIds || []), target])] : [target]; await saveCard(c); } S.sel.clear(); toast(a === 'add' ? 'Hinzugefügt' : 'Verschoben'); rerender(); });
}
function pickSet(title, cb, exclude = new Set()) {
  modal(`${mhead(esc(title))}<div class="bb"><input type="search" id="pq" placeholder="Set suchen" style="width:100%;margin-bottom:8px"><div class="pick" id="pl" style="max-height:340px"></div></div>`, (r, close) => {
    const draw = q => { r.querySelector('#pl').innerHTML = flatTree().filter(x => !exclude.has(x.s.id) && (!q || pathOf(x.s.id).toLowerCase().includes(q))).map(x => `<label style="padding-left:${6 + x.depth * 16}px;cursor:pointer" data-p="${esc(x.s.id)}">${esc(x.s.name)}</label>`).join(''); r.querySelectorAll('[data-p]').forEach(l => l.onclick = () => { close(); cb(l.dataset.p); }); };
    draw(''); const q = r.querySelector('#pq'); q.focus(); q.oninput = () => draw(q.value.toLowerCase());
  });
}

/* ================= Ansichten ================= */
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
  const recent = [...all].sort((a, b) => (b.srs?.last_review || '').localeCompare(a.srs?.last_review || '')).filter(x => x.srs?.last_review).slice(0, 5);
  main.innerHTML = topbar('Dein Überblick', `Willkommen zurück, Michel!`, `${WD[now.getDay()]}, ${now.getDate()}. ${now.toLocaleDateString('de-DE', { month: 'long' })} · ${plural(st, 'Tag', 'Tage')} Streak`, `<button class="btn pri" id="wl" ${c.due + nl ? '' : 'disabled'}>Weiterlernen</button>`)
  + `<div class="hgrid">
    <div class="stat hc"><span>${I.clock} Lernzeit heute</span><div class="big"><b>${Math.floor(todayMin / 60)}</b> h <b>${todayMin % 60}</b> min</div>
      <div class="bars">${days.map(d => `<div class="bc" title="${d.name}: ${d.min} min"><span class="bv">${d.min}</span><i class="${d.today ? 'td' : ''}" style="height:${Math.max(2, d.min / mx * 100)}%"></i><span class="bl">${d.lbl}</span></div>`).join('')}</div></div>
    <div class="stat hc"><span>${I.flame} Streak</span><div class="big"><b>${st}</b> ${st === 1 ? 'Tag' : 'Tage'}</div>
      <ul class="wk">${days.map(d => `<li class="${d.act ? 'on' : ''} ${d.today ? 'td' : ''}">${d.name}</li>`).join('')}</ul></div>
    <div class="stat hc"><span>${I.cards.replace('<svg', '<svg width="14" height="14"')} Heute zu lernen</span><div class="big"><b>${c.due + nl}</b> Karten</div>
      <div class="hl"><div><b>${c.due}</b><span>fällig</span></div><div><b>${nl}</b><span>neu</span></div><div><b>${dayStat(dayKey()).reviews || 0}</b><span>heute abgefragt</span></div></div>
      <button class="btn sm" data-go="start" style="margin-top:auto;align-self:flex-start">Zu den Karteikarten</button></div>
  </div>
  <div class="shd" style="margin-top:28px"><h2>Weiterlernen</h2><a href="#sets" class="small">Alle Sets</a></div>
  <div class="tbl">${rows.length ? setRowsOwn(rows) : '<div class="empty">Keine fälligen Karten. Gut gemacht!</div>'}</div>
  ${recent.length ? `<div class="shd"><h2>Zuletzt abgefragt</h2></div><div class="tbl">${recent.map(x => `<div class="tw" style="grid-template-columns:minmax(0,1fr) auto"><div class="ctitle" data-view="${esc(x.id)}"><span class="ic ${x.content?.type}">${TYPE_IC[x.content?.type || 'standard']}</span><span class="t">${esc(titleOf(x))}</span></div>${statusTag(x)}</div>`).join('')}</div>` : ''}`;
  $('#wl').onclick = () => startReview({ scope: null, mode: 'sr', label: 'Alle Karten' });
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

function vStart() {
  const all = live(); const c = countsOf(all); const nl = newAllowed(c.nw);
  const rows = flatTree().map(x => ({ s: x.s, c: countsOf(cardsIn(x.s.id, false)) })).filter(x => x.c.due || x.c.nw).sort((a, b) => b.c.due - a.c.due || b.c.nw - a.c.nw);
  main.innerHTML = topbar('Karteikarten', 'Start', all.length ? `Heute sind ${c.due + nl} Karten zu lernen: fällige und neue.` : 'Noch keine Karten. Importiere sie unter Einstellungen oder erstelle eine.', `<button class="btn" id="nk">${I.plus} Karte erstellen</button><button class="btn pri" id="go" ${c.due + nl ? '' : 'disabled'}>${I.play} Alle abfragen</button>`)
  + `<div class="stats"><div class="stat"><span>${I.repeat.replace('<svg', '<svg width="14" height="14"')} Wiederholungen insgesamt</span><b>${c.reps}</b></div><div class="stat"><span>${I.clock} Fällige Karten</span><b>${c.due}</b></div><div class="stat"><span>${I.cards.replace('<svg', '<svg width="14" height="14"')} Noch nicht gelernt</span><b>${c.nw}</b></div></div>
  <div class="shd"><h2>Heute zu lernen</h2></div><div class="tbl">${setHead}${setRowsOwn(rows) || '<div class="empty">Für heute ist alles gelernt.</div>'}</div>`;
  $('#nk').onclick = () => editor(null); $('#go').onclick = () => startReview({ scope: null, mode: 'sr', label: 'Alle Karten' }); bindSetRows();
}
function setRowsOwn(rows) { return rows.map(({ s, c }) => `<div class="tw g-set"><button class="nm" data-open="${esc(s.id)}"><span class="ic">${kids(s.id).length ? I.folder : I.stack}</span><span title="${esc(pathOf(s.id))}">${esc(s.name)}</span></button><div class="num hide">${c.all}</div><div class="tags hide">${c.due ? `<span class="tag due">${I.clock} ${c.due} fällig</span>` : ''}${c.nw ? `<span class="tag new">${c.nw} neu</span>` : ''}</div><div class="acts"><button class="btn sm" data-learnown="${esc(s.id)}">${I.play} Set abfragen</button><button class="iconbtn star ${isFav(s.id) ? 'on' : ''}" data-fav="${esc(s.id)}" aria-label="Favorit">${isFav(s.id) ? I.starOn : I.star}</button><button class="iconbtn" data-smenu="${esc(s.id)}" aria-label="Weitere Aktionen">${I.dots}</button></div></div>`).join(''); }
document.addEventListener('click', e => { const b = e.target.closest('[data-learnown]'); if (b) startReview({ scope: [b.dataset.learnown], mode: 'ask', label: S.sets.get(b.dataset.learnown)?.name }); });

function vKarten() {
  const f = S.kf; let list = live();
  if (f.type) list = list.filter(c => c.content?.type === f.type);
  if (f.tag) list = list.filter(c => (c.tags || []).includes(f.tag));
  if (f.status === 'due') list = list.filter(isDue); else if (f.status === 'new') list = list.filter(isNew); else if (f.status === 'learned') list = list.filter(c => !isNew(c) && !isDue(c));
  if (f.q) { const q = f.q.toLowerCase().trim(); list = list.filter(c => textOf(c).includes(q)); }
  sortCards(list, f.sort);
  const tags = [...new Set(live().flatMap(c => c.tags || []))].sort((a, b) => a.localeCompare(b, 'de'));
  const opts = { state: f, empty: 'Keine Karten gefunden.' };
  main.innerHTML = topbar('Karteikarten', 'Meine Karten', '', `<button class="btn pri" id="nk">${I.plus} Karte erstellen</button>`)
  + `<div class="toolbar"><input type="search" id="q" placeholder="Karten durchsuchen" value="${esc(f.q)}" style="width:260px">
    <select id="ft" aria-label="Typ"><option value="">Alle Typen</option>${Object.entries(TYPE_LBL).map(([k, v]) => `<option value="${k}" ${f.type === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
    <select id="fst" aria-label="Status"><option value="">Jeder Status</option><option value="due" ${f.status === 'due' ? 'selected' : ''}>Fällig</option><option value="new" ${f.status === 'new' ? 'selected' : ''}>Neu</option><option value="learned" ${f.status === 'learned' ? 'selected' : ''}>Gelernt</option></select>
    ${tags.length ? `<select id="ftg" aria-label="Tag"><option value="">Alle Tags</option>${tags.map(t => `<option ${f.tag === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>` : ''}
    <span class="grow"></span><span class="small mute">Gesamt: ${list.length}</span>${sortSelect(f.sort)}</div>${cardTable(list, opts)}`;
  const redraw = () => vKarten();
  let tm; $('#q').oninput = e => { f.q = e.target.value; f.page = 0; clearTimeout(tm); tm = setTimeout(() => { const p = e.target.selectionStart; redraw(); const q = $('#q'); q.focus(); q.setSelectionRange(p, p); }, 250); };
  $('#ft').onchange = e => { f.type = e.target.value; f.page = 0; redraw(); };
  $('#fst').onchange = e => { f.status = e.target.value; f.page = 0; redraw(); };
  if ($('#ftg')) $('#ftg').onchange = e => { f.tag = e.target.value; f.page = 0; redraw(); };
  $('#srt').onchange = e => { f.sort = e.target.value; redraw(); };
  $('#nk').onclick = () => editor(null);
  bindCardTable(list, opts, redraw); bindTop();
}
const sortSelect = v => `<label class="small mute" style="display:flex;align-items:center;gap:6px">Sortieren:<select id="srt">${[['updated', 'Letzte Änderung'], ['created', 'Erstellt'], ['due', 'Fälligkeit'], ['alpha', 'Alphabetisch']].map(([k, l]) => `<option value="${k}" ${v === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`;
function sortCards(list, by) {
  const due = c => isNew(c) ? Infinity : Date.parse(c.srs.due);
  if (by === 'created') list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  else if (by === 'due') list.sort((a, b) => due(a) - due(b));
  else if (by === 'alpha') list.sort((a, b) => titleOf(a).localeCompare(titleOf(b), 'de'));
  else list.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
}

function vSets() {
  const q = S.setsQ.toLowerCase(); const rows = q ? flatTree().map(x => x.s).filter(s => s.name.toLowerCase().includes(q)) : kids(null);
  main.innerHTML = topbar('Karteikarten', 'Meine Sets', `${S.sets.size} Sets`, `<button class="btn pri" id="ns">${I.plus} Set erstellen</button>`)
  + `<div class="toolbar"><input type="search" id="sq" placeholder="Sets durchsuchen" value="${esc(S.setsQ)}" style="width:260px"></div><div class="tbl">${setHead}${setRows(rows) || '<div class="empty">Keine Sets gefunden.</div>'}</div>`;
  $('#ns').onclick = () => setDialog(null, null);
  let tm; $('#sq').oninput = e => { S.setsQ = e.target.value; clearTimeout(tm); tm = setTimeout(() => { vSets(); const s = $('#sq'); s.focus(); s.setSelectionRange(s.value.length, s.value.length); bindTop(); }, 200); };
  bindSetRows();
}

function vSet(id) {
  const s = S.sets.get(id); const subs = kids(id); const allC = countsOf(cardsIn(id)); const f = S.sf.id === id ? S.sf : (S.sf = { id, q: '', page: 0, sort: 'updated' });
  let own = cardsIn(id, false); const ownN = own.length;
  if (f.q) { const q = f.q.toLowerCase(); own = own.filter(c => textOf(c).includes(q)); }
  sortCards(own, f.sort);
  const crumbs = `<a href="#sets">Meine Sets</a>${ancestors(id).map(a => ` › <a href="#set-${esc(a.id)}">${esc(a.name)}</a>`).join('')} › <b style="color:var(--ink)">${esc(s.name)}</b>`;
  const opts = { state: f, setId: id, empty: subs.length ? 'Direkt in diesem Set liegen keine Karten. Die Karten liegen in den Untersets oben.' : 'Noch keine Karten in diesem Set.' };
  main.innerHTML = topbar('', esc(s.name), `${plural(allC.all, 'Karte', 'Karten')}, davon ${ownN} direkt`, `<button class="iconbtn star ${isFav(id) ? 'on' : ''}" id="fv" aria-label="Favorit">${isFav(id) ? I.starOn : I.star}</button><button class="iconbtn" id="mn" aria-label="Weitere Aktionen">${I.dots}</button><button class="btn" id="nk">${I.plus} Karte erstellen</button><button class="btn pri" id="ln" ${allC.all ? '' : 'disabled'}>${I.play} Set abfragen</button>`, crumbs)
  + `<div class="stats"><div class="stat"><span>${I.repeat.replace('<svg', '<svg width="14" height="14"')} Wiederholungen insgesamt</span><b>${allC.reps}</b></div><div class="stat"><span>${I.clock} Fällige Karten</span><b>${allC.due}</b></div><div class="stat"><span>${I.cards.replace('<svg', '<svg width="14" height="14"')} Noch nicht gelernt</span><b>${allC.nw}</b></div></div>
  <div class="shd"><h2>Untersets</h2><button class="btn sm" id="nu">${I.folder} Unterset erstellen</button></div>
  ${subs.length ? `<div class="tbl">${setHead}${setRows(subs)}</div>` : '<p class="small mute" style="margin:0 0 26px">Keine Untersets.</p>'}
  <div class="shd"><h2>Karten</h2></div>
  <div class="toolbar"><input type="search" id="q" placeholder="Karten durchsuchen" value="${esc(f.q)}" style="width:240px"><span class="grow"></span><span class="small mute">Gesamt: ${own.length}</span>${sortSelect(f.sort)}</div>${cardTable(own, opts)}`;
  $('#fv').onclick = () => toggleFav(id);
  $('#mn').onclick = e => setMenu(id, e.currentTarget);
  $('#nk').onclick = () => editor(null, [id]);
  $('#ln').onclick = () => learnDialog(id);
  $('#nu').onclick = () => setDialog(null, id);
  let tm; $('#q').oninput = e => { f.q = e.target.value; f.page = 0; clearTimeout(tm); tm = setTimeout(() => { vSet(id); const q = $('#q'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); bindTop(); }, 250); };
  $('#srt').onchange = e => { f.sort = e.target.value; vSet(id); bindTop(); };
  bindSetRows(); bindCardTable(own, opts, () => { vSet(id); bindTop(); });
}

function vTrash() {
  const list = [...S.cards.values()].filter(c => c.deletedAt).sort((a, b) => (b.deletedAt || '').localeCompare(a.deletedAt || ''));
  main.innerHTML = topbar('Karteikarten', 'Papierkorb', `${plural(list.length, 'Karte', 'Karten')}`, list.length ? '<button class="btn" id="emp">Papierkorb leeren</button>' : '')
  + `<div class="tbl"><div class="th g-trash"><span>Karte</span><span>Gelöscht am</span><span></span></div>${list.map(c => `<div class="tw g-trash"><div class="ctitle" data-view="${esc(c.id)}"><span class="ic ${c.content?.type}">${TYPE_IC[c.content?.type || 'standard']}</span><span class="t">${esc(titleOf(c))}</span></div><span class="small mute">${new Date(c.deletedAt).toLocaleDateString('de-DE')}</span><div class="acts"><button class="btn sm" data-rs="${esc(c.id)}">Wiederherstellen</button><button class="btn sm" data-df="${esc(c.id)}">Endgültig löschen</button></div></div>`).join('') || '<div class="empty">Der Papierkorb ist leer.</div>'}</div>`;
  main.querySelectorAll('[data-view]').forEach(el => el.onclick = () => viewCard(el.dataset.view));
  main.querySelectorAll('[data-rs]').forEach(b => b.onclick = async () => { const c = S.cards.get(b.dataset.rs); delete c.deletedAt; await saveCard(c); toast('Wiederhergestellt'); render(); });
  main.querySelectorAll('[data-df]').forEach(b => b.onclick = async () => { if (await ask('Endgültig löschen?', 'Die Karte wird unwiderruflich gelöscht.', 'Löschen', true)) { await delCardForever(b.dataset.df); render(); } });
  if ($('#emp')) $('#emp').onclick = async () => { if (!await ask('Papierkorb leeren?', `${plural(list.length, 'Karte wird', 'Karten werden')} unwiderruflich gelöscht.`, 'Leeren', true)) return; for (const c of list) await delCardForever(c.id); toast('Papierkorb geleert'); render(); };
}

function vSettings() {
  const all = live(); const ty = { standard: 0, schema: 0, problem: 0 }; all.forEach(c => { ty[c.content?.type] = (ty[c.content?.type] || 0) + 1; });
  const th = getTheme();
  main.innerHTML = topbar('Karteikarten', 'Einstellungen', '')
  + `<div class="stat" style="margin-bottom:16px"><h3>Darstellung</h3><div class="seg" role="radiogroup" aria-label="Darstellung">${[['light', 'Hell'], ['dark', 'Dunkel'], ['system', 'System']].map(([k, l]) => `<button data-th="${k}" class="${th === k ? 'on' : ''}" role="radio" aria-checked="${th === k}">${l}</button>`).join('')}</div><p class="small mute" style="margin:8px 0 0">„System“ richtet sich nach der Einstellung deines Laptops.</p></div>
  <div class="stats" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))"><div class="stat"><h3>Lernen</h3>
    <div class="field"><label for="npd">Neue Karten pro Tag</label><input type="number" id="npd" min="0" step="5" value="${S.settings.newPerDay || 0}" style="max-width:160px;border-radius:10px"><span class="small mute">0 = keine Begrenzung</span></div>
    <div class="field" style="margin-top:12px"><label for="ret">Gewünschte Behaltensquote</label><select id="ret" style="max-width:220px">${[0.8, 0.85, 0.9, 0.93, 0.95].map(v => `<option value="${v}" ${Math.abs((S.settings.retention || 0.9) - v) < 1e-6 ? 'selected' : ''}>${Math.round(v * 100)} %${v === 0.9 ? ' (empfohlen)' : ''}</option>`).join('')}</select><span class="small mute">Höher heißt: kürzere Abstände, mehr Wiederholungen.</span></div>
    <button class="btn pri" id="sv" style="margin-top:14px">Speichern</button></div>
  <div class="stat"><h3>Bestand</h3><p style="margin:0">${all.length} Karten in ${S.sets.size} Sets</p><p class="small mute">${ty.standard} Standard, ${ty.schema} Schema, ${ty.problem} Problem</p>
    <h3 style="margin-top:14px">Import aus Constellatio</h3><p class="small mute">Wähle die Datei <span style="font-weight:700">karten.json</span> und die Bilder aus dem Ordner „bilder“ (Vault › Projekte › Lern-App › Import). Vorhandenes wird übersprungen.</p><div id="imp"><input type="file" id="imf" multiple accept=".json,image/*"></div></div>
  <div class="stat"><h3>Karten von Claude</h3><p class="small" style="margin:0">Claude kann direkt in diese Kartei schreiben. Sag im Chat zum Beispiel: „Erstell mir 10 Karten zu § 823 BGB im Set Deliktsrecht.“ Danach die Seite neu laden.</p><button class="btn sm" id="lo" style="margin-top:10px">Abmelden</button></div></div>`;
  $('#sv').onclick = async () => { S.settings.newPerDay = Math.max(0, parseInt($('#npd').value, 10) || 0); S.settings.retention = parseFloat($('#ret').value) || 0.9; await saveSettings(); toast('Gespeichert'); drawSide(); };
  $('#lo').onclick = async () => { await S.db.auth.signOut(); location.reload(); };
  $('#imf').onchange = e => runImport($('#imp'), e.target.files);
  main.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { setTheme(b.dataset.th); vSettings(); bindTop(); });
}
function getTheme() { try { return localStorage.getItem('pheTheme') || 'light'; } catch (e) { return S.theme || 'light'; } }
function applyTheme(t) { const r = document.documentElement; r.classList.toggle('t-light', t === 'light'); r.classList.toggle('t-dark', t === 'dark'); }
function setTheme(t) { S.theme = t; try { localStorage.setItem('pheTheme', t); } catch (e) {} applyTheme(t); }
applyTheme(getTheme());

/* ================= Set-Dialoge ================= */
function setMenu(id, anchor) {
  popMenu(anchor, [
    { label: 'Set abfragen', act: () => learnDialog(id) }, { label: 'Karte erstellen', act: () => editor(null, [id]) }, { label: 'Unterset erstellen', act: () => setDialog(null, id) },
    { label: 'Umbenennen oder verschieben', act: () => setDialog(id, S.sets.get(id).parentId) }, { label: isFav(id) ? 'Aus Favoriten entfernen' : 'Zu Favoriten', act: () => toggleFav(id) },
    { label: 'Set löschen', danger: true, act: () => deleteSet(id) }]);
}
function setDialog(id, parentId) {
  const s = id ? S.sets.get(id) : null; const banned = new Set(id ? desc(id) : []);
  const opts = flatTree().filter(x => !banned.has(x.s.id)).map(x => `<option value="${esc(x.s.id)}" ${x.s.id === parentId ? 'selected' : ''}>${'  '.repeat(x.depth)}${esc(x.s.name)}</option>`).join('');
  modal(`${mhead(s ? 'Set bearbeiten' : parentId ? 'Unterset erstellen' : 'Set erstellen')}<div class="bb"><div class="field"><label for="sn2">Name</label><input type="text" id="sn2" value="${esc(s ? s.name : '')}"></div>
  <div class="field" style="margin-top:12px"><label for="sp">Liegt in</label><select id="sp"><option value="">(oberste Ebene)</option>${opts}</select></div></div>
  <div class="bf"><button class="btn" data-close>Abbrechen</button><button class="btn pri" id="ok">${s ? 'Speichern' : 'Erstellen'}</button></div>`, (r, close) => {
    const inp = r.querySelector('#sn2'); inp.focus();
    const ok = async () => { const name = inp.value.trim(); if (!name) return inp.focus(); const pid = r.querySelector('#sp').value || null; const sib = kids(pid).filter(x => x.id !== id); const pos = sib.length ? Math.max(...sib.map(x => x.position || 0)) + 1 : 0;
      const obj = s ? { ...s, name, parentId: pid, position: s.parentId === pid ? s.position : pos } : { id: uid(), name, description: '', parentId: pid, position: pos, createdAt: new Date().toISOString() };
      close(); if (pid) S.open.add(pid); await saveSet(obj); toast(s ? 'Gespeichert' : 'Set erstellt'); render(); };
    r.querySelector('#ok').onclick = ok; inp.onkeydown = e => { if (e.key === 'Enter') ok(); };
  });
}
async function deleteSet(id) {
  const ids = desc(id); const affected = live().filter(c => (c.setIds || []).some(x => ids.includes(x)));
  if (!await ask('Set löschen?', `„${S.sets.get(id).name}“${ids.length > 1 ? ` und ${plural(ids.length - 1, 'Unterset', 'Untersets')}` : ''} werden gelöscht. Die ${affected.length} Karten darin bleiben erhalten; Karten ohne anderes Set kommen nach „Ohne Set“.`, 'Löschen', true)) return;
  for (const c of affected) { const left = (c.setIds || []).filter(x => !ids.includes(x)); c.setIds = left.length ? left : [await ensureOhneSet()]; await saveCard(c); }
  for (const x of [...ids].reverse()) await delSet(x);
  S.settings.favorites = (S.settings.favorites || []).filter(f => !ids.includes(f)); await saveSettings();
  toast('Set gelöscht'); if (route().id && ids.includes(route().id)) go('sets'); else render();
}
function learnDialog(id) { startReview({ scope: [id], mode: 'ask', label: S.sets.get(id)?.name }); }

/* ================= Karte ansehen ================= */
function viewCard(id) {
  const c = S.cards.get(id); const t = c.content?.type || 'standard';
  modal(`${mhead(`<span class="tag">${TYPE_LBL[t]}</span>`)}<div class="bb"><div class="card" style="border:0;padding:0;min-height:0">${frontHTML(c)}<hr>${backHTML(c)}</div>
    <p class="small mute" style="margin-top:18px">${(c.setIds || []).filter(x => S.sets.has(x)).map(x => esc(pathOf(x))).join('<br>')}${(c.tags || []).length ? '<br>Tags: ' + esc(c.tags.join(', ')) : ''}<br>${isNew(c) ? 'Noch nicht gelernt' : `${c.srs.reps} Wiederholungen, nächste Abfrage ${new Date(c.srs.due).toLocaleDateString('de-DE')}`}</p></div>
    <div class="bf">${c.deletedAt ? '' : '<button class="btn" id="vd">In den Papierkorb</button><span class="grow"></span>'}<button class="btn" data-close>Schließen</button>${c.deletedAt ? '' : `<button class="btn pri" id="ve">${I.pen} Bearbeiten</button>`}</div>`, (r, close) => {
    const ve = r.querySelector('#ve'); if (ve) ve.onclick = () => { close(); editor(id); };
    const vd = r.querySelector('#vd'); if (vd) vd.onclick = async () => { close(); c.deletedAt = new Date().toISOString(); await saveCard(c); toast('In den Papierkorb gelegt'); rerender(); };
  }, true);
}

/* ================= Editor (Dialog) ================= */
const COLORS = [['Schwarz', ''], ['Rot', '#c0392b'], ['Blau', '#2e6db4'], ['Grün', '#2f8a4f'], ['Orange', '#d9822b']];
function rich(id, html, mini = false) {
  return `<div class="rt ${mini ? 'mini' : ''}"><div class="tb" role="toolbar"><button type="button" data-cmd="bold" title="Fett"><b>F</b></button><button type="button" data-cmd="italic" title="Kursiv"><i>K</i></button><button type="button" data-cmd="underline" title="Unterstrichen"><u>U</u></button><button type="button" data-cmd="strikeThrough" title="Durchgestrichen"><s>S</s></button>
    ${COLORS.map(([n, c]) => `<button type="button" class="dot" data-color="${c}" title="${n}" style="background:${c || 'var(--ink)'}"></button>`).join('')}
    ${mini ? '' : `<button type="button" data-block="h1" title="Überschrift 1">H1</button><button type="button" data-block="h2" title="Überschrift 2">H2</button><button type="button" data-block="h3" title="Überschrift 3">H3</button><button type="button" data-block="p" title="Normaler Text">¶</button><button type="button" data-cmd="insertUnorderedList" title="Aufzählung">•</button><button type="button" data-cmd="justifyLeft" title="Linksbündig">⇤</button><button type="button" data-cmd="justifyCenter" title="Zentriert">≡</button>`}</div><div contenteditable="true" class="rich" id="${id}">${clean(html)}</div></div>`;
}
function bindRich(root) {
  root.querySelectorAll('.tb button').forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => { const ed = b.closest('.rt').querySelector('[contenteditable]'); ed.focus(); if (b.dataset.cmd) document.execCommand(b.dataset.cmd); else if (b.dataset.block) document.execCommand('formatBlock', false, b.dataset.block); else if (b.dataset.color !== undefined) { if (b.dataset.color) document.execCommand('foreColor', false, b.dataset.color); else document.execCommand('removeFormat'); } }; });
}
const htmlOf = el => { if (!el) return ''; const h = clean(el.innerHTML).trim(); return strip(h) ? h : ''; };
function blank(type) { if (type === 'schema') return { type, title: '', steps: [{ title: '', notes: [], subSteps: [] }] }; if (type === 'problem') return { type, problem: '', opinions: [{ title: 'e. A.', content: '', highlight: false }, { title: 'a. A.', content: '', highlight: false }], case: '', solution: '' }; return { type: 'standard', question: '', answer: '' }; }
function editor(id, presetSets = []) {
  const orig = id ? S.cards.get(id) : null;
  const st = { type: orig?.content?.type || S.lastType || 'standard', sets: new Set(orig ? orig.setIds || [] : presetSets), tags: [...(orig?.tags || [])], setQ: '' };
  st.content = orig ? plain(orig.content) : blank(st.type); const stash = {};
  modal(`${mhead(orig ? 'Karteikarte bearbeiten' : 'Neue Karteikarte erstellen')}<div class="bb" id="edb"></div>
    <div class="bf">${orig ? '<button class="btn" id="dl">In den Papierkorb</button><span class="grow"></span>' : ''}<button class="btn" data-close>Abbrechen</button>${orig ? '' : '<button class="btn" id="sn">Erstellen</button>'}<button class="btn pri" id="sv">${orig ? 'Speichern' : 'Erstellen und schließen'}</button></div>`, (root, close) => {
    const B = root.querySelector('#edb'); const q = s => root.querySelector(s);
    const stepAt = p => { let arr = st.content.steps, s; for (const i of p.split('.').map(Number)) { s = arr[i]; arr = s.subSteps = s.subSteps || []; } return s; };
    const listAt = p => { if (p === '') return st.content.steps; let arr = st.content.steps; for (const i of p.split('.').map(Number)) arr = arr[i].subSteps = arr[i].subSteps || []; return arr; };
    const collect = () => {
      const c = st.content;
      if (st.type === 'standard') { c.question = htmlOf(q('#eq')); c.answer = htmlOf(q('#ea')); }
      if (st.type === 'problem') { c.problem = q('#ep').value.trim(); c.case = htmlOf(q('#ec')); c.solution = htmlOf(q('#es')); B.querySelectorAll('[data-op]').forEach(el => { const o = c.opinions[+el.dataset.op]; o.title = el.querySelector('input[type=text]').value; o.content = htmlOf(el.querySelector('[contenteditable]')); o.highlight = el.querySelector('input[type=checkbox]').checked; }); }
      if (st.type === 'schema') { c.title = q('#et').value.trim(); B.querySelectorAll('[data-path]').forEach(el => { const s = stepAt(el.dataset.path); s.title = el.querySelector(':scope > .hd input').value; s.notes = [...el.querySelectorAll(':scope > .nt [contenteditable]')].map(htmlOf); }); }
    };
    const drawSets = () => { const qq = st.setQ.toLowerCase(); q('#setlist').innerHTML = flatTree().filter(x => !qq || pathOf(x.s.id).toLowerCase().includes(qq)).map(x => `<label style="padding-left:${6 + x.depth * 16}px"><input type="checkbox" value="${esc(x.s.id)}" ${st.sets.has(x.s.id) ? 'checked' : ''}>${esc(x.s.name)}</label>`).join('') || '<p class="small mute">Kein Set gefunden.</p>'; q('#setlist').querySelectorAll('input').forEach(i => i.onchange = () => { i.checked ? st.sets.add(i.value) : st.sets.delete(i.value); q('#setlbl').textContent = `Sets (${st.sets.size} gewählt)`; }); };
    const drawTags = () => { q('#chips').innerHTML = st.tags.map((t, i) => `<span class="tag">${esc(t)} <button type="button" data-rt="${i}" aria-label="Tag entfernen">✕</button></span>`).join('') + '<input type="text" id="tagin" placeholder="Tag eingeben, Enter" list="taglist">'; q('#chips').querySelectorAll('[data-rt]').forEach(b => b.onclick = () => { st.tags.splice(+b.dataset.rt, 1); drawTags(); }); const ti = q('#tagin'); ti.onkeydown = e => { if ((e.key === 'Enter' || e.key === ',') && ti.value.trim()) { e.preventDefault(); const v = ti.value.trim().replace(/,$/, ''); if (!st.tags.includes(v)) st.tags.push(v); drawTags(); q('#tagin').focus(); } }; };
    const drawBody = () => {
      const c = st.content; const box = q('#fields');
      if (st.type === 'standard') box.innerHTML = `<div class="field"><label>Frage *</label>${rich('eq', c.question)}</div><div class="field"><label>Antwort</label>${rich('ea', c.answer)}</div>`;
      if (st.type === 'problem') box.innerHTML = `<div class="field"><label for="ep">Problem *</label><input type="text" id="ep" value="${esc(strip(c.problem))}" placeholder="Problem beschreiben …"></div>
        <div class="field"><label>Meinungen *</label>${c.opinions.map((o, i) => `<div class="est" data-op="${i}"><div class="hd"><input type="text" value="${esc(strip(o.title))}" aria-label="Bezeichnung" placeholder="z. B. h. M., Rspr., a. A."><label class="small row" style="gap:4px"><input type="checkbox" ${o.highlight ? 'checked' : ''}> vorzugswürdig</label><button type="button" class="iconbtn" data-rm="${i}" aria-label="Meinung entfernen">✕</button></div><div style="margin-top:6px">${rich('eo' + i, o.content, true)}</div></div>`).join('')}<button type="button" class="btn sm" id="ao" style="align-self:flex-start;margin-top:8px">${I.plus} Meinung hinzufügen</button></div>
        <div class="field"><label>Fallbezug</label>${rich('ec', c.case, true)}</div><div class="field"><label>Stellungnahme / Lösung</label>${rich('es', c.solution)}</div>`;
      if (st.type === 'schema') {
        const stepHTML = (steps, path, level) => steps.map((s, i) => { const p = path === '' ? String(i) : path + '.' + i; return `<div class="est" data-path="${p}"><div class="hd"><span class="no">${numLabel(level, i)}</span><input type="text" value="${esc(strip(s.title))}" placeholder="Prüfungsschritt Titel eingeben …" aria-label="Prüfungsschritt ${numLabel(level, i)}">
          <div class="mv"><button type="button" data-act="up" title="Nach oben">↑</button><button type="button" data-act="down" title="Nach unten">↓</button><button type="button" data-act="out" title="Ausrücken">←</button><button type="button" data-act="in" title="Einrücken">→</button><button type="button" data-act="del" title="Löschen">✕</button></div></div>
          <div class="nt">${(s.notes || []).map((n, j) => `<div style="margin-top:6px">${rich('n' + p.replace(/\./g, '_') + '_' + j, n, true)}</div>`).join('')}</div>
          <div class="row" style="gap:6px;margin-top:6px"><button type="button" class="btn sm ghost" data-act="note">${I.plus} Anmerkung</button><button type="button" class="btn sm ghost" data-act="sub">${I.plus} Subschritt</button></div>
          ${s.subSteps && s.subSteps.length ? `<div class="kids">${stepHTML(s.subSteps, p, level + 1)}</div>` : ''}</div>`; }).join('');
        box.innerHTML = `<div class="field"><label for="et">Titel *</label><input type="text" id="et" value="${esc(strip(c.title))}" placeholder="z. B. Schema: § 242 StGB"></div><div class="field"><label>Prüfungsschritte *</label><p class="small mute" style="margin:0">Gliederung automatisch: A. → I. → 1. → a) → aa) → aaa). „Subschritt“ legt einen Schritt eine Ebene tiefer an.</p>${stepHTML(c.steps, '', 1)}<div class="row" style="margin-top:8px"><button type="button" class="btn sm" id="as">${I.plus} Prüfungsschritt hinzufügen</button></div></div>`;
        box.querySelectorAll('[data-act]').forEach(btn => btn.onclick = () => {
          collect(); const p = btn.closest('[data-path]').dataset.path; const idx = p.split('.').map(Number); const i = idx[idx.length - 1]; const arr = listAt(idx.slice(0, -1).join('.')); const s = arr[i]; const a = btn.dataset.act;
          if (a === 'up' && i > 0) [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
          if (a === 'down' && i < arr.length - 1) [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]];
          if (a === 'in' && i > 0) { arr.splice(i, 1); (arr[i - 1].subSteps = arr[i - 1].subSteps || []).push(s); }
          if (a === 'out' && idx.length > 1) { arr.splice(i, 1); listAt(idx.slice(0, -2).join('.')).splice(idx[idx.length - 2] + 1, 0, s); }
          if (a === 'sub') (s.subSteps = s.subSteps || []).push({ title: '', notes: [], subSteps: [] });
          if (a === 'note') (s.notes = s.notes || []).push('');
          if (a === 'del') { arr.splice(i, 1); if (!st.content.steps.length) st.content.steps.push({ title: '', notes: [], subSteps: [] }); }
          drawBody();
        });
        q('#as').onclick = () => { collect(); c.steps.push({ title: '', notes: [], subSteps: [] }); drawBody(); };
      }
      if (st.type === 'problem') { q('#ao').onclick = () => { collect(); c.opinions.push({ title: '', content: '', highlight: false }); drawBody(); }; box.querySelectorAll('[data-rm]').forEach(x => x.onclick = () => { collect(); c.opinions.splice(+x.dataset.rm, 1); drawBody(); }); }
      bindRich(box);
    };
    const tagsAll = [...new Set(live().flatMap(c => c.tags || []))];
    B.innerHTML = `<div class="field"><label>Typ</label><div class="tabs">${Object.entries(TYPE_LBL).map(([k, v]) => `<button type="button" data-ty="${k}" class="${st.type === k ? 'on' : ''}">${v}</button>`).join('')}</div></div>
      <div class="field" style="margin-top:14px"><label id="setlbl">Sets (${st.sets.size} gewählt)</label><input type="search" id="sq2" placeholder="Set suchen" style="border-radius:10px"><div class="pick" id="setlist"></div></div>
      <div class="field" style="margin-top:14px"><label>Tags</label><div class="chips" id="chips"></div><datalist id="taglist">${tagsAll.map(t => `<option value="${esc(t)}">`).join('')}</datalist></div>
      <div id="fields" style="margin-top:14px;display:flex;flex-direction:column;gap:14px"></div>`;
    drawSets(); drawTags(); drawBody();
    q('#sq2').oninput = e => { st.setQ = e.target.value; drawSets(); };
    B.querySelectorAll('[data-ty]').forEach(b => b.onclick = () => { collect(); stash[st.type] = st.content; st.type = b.dataset.ty; st.content = stash[st.type] || (orig?.content?.type === st.type ? plain(orig.content) : blank(st.type)); B.querySelectorAll('[data-ty]').forEach(x => x.classList.toggle('on', x.dataset.ty === st.type)); drawBody(); });
    const save = async again => {
      collect(); const c = st.content; c.type = st.type;
      const ti = q('#tagin'); if (ti && ti.value.trim() && !st.tags.includes(ti.value.trim())) st.tags.push(ti.value.trim());
      const empty = st.type === 'standard' ? !strip(c.question) : st.type === 'schema' ? !c.title || !flatSteps(c.steps).some(s => strip(s.title)) : !c.problem;
      if (empty) return toast(st.type === 'schema' ? 'Bitte Titel und mindestens einen Prüfungsschritt eingeben.' : 'Bitte zuerst die Vorderseite ausfüllen.');
      if (!st.sets.size) return toast('Bitte mindestens ein Set wählen.');
      if (st.type === 'schema') { const prune = arr => arr.filter(s => strip(s.title) || (s.subSteps || []).length || (s.notes || []).some(strip)).map(s => ({ title: s.title, notes: (s.notes || []).filter(strip), subSteps: prune(s.subSteps || []) })); c.steps = prune(c.steps); }
      if (st.type === 'problem') c.opinions = c.opinions.filter(o => strip(o.title) || strip(o.content));
      const card = orig ? { ...orig, type: st.type, content: c, setIds: [...st.sets], tags: st.tags } : { id: uid(), type: st.type, content: c, setIds: [...st.sets], images: [], tags: st.tags, createdAt: new Date().toISOString() };
      S.lastType = st.type; await saveCard(card); toast(orig ? 'Karte gespeichert' : 'Karte erstellt');
      if (again) { close(); editor(null, [...st.sets]); } else { close(); } rerender();
    };
    q('#sv').onclick = () => save(false); if (q('#sn')) q('#sn').onclick = () => save(true);
    if (q('#dl')) q('#dl').onclick = async () => { orig.deletedAt = new Date().toISOString(); await saveCard(orig); close(); toast('In den Papierkorb gelegt'); rerender(); };
  }, true);
}

/* ================= Abfrage ================= */
function startReview({ scope, cardIds, mode, label }) {
  let pool = cardIds ? cardIds.map(i => S.cards.get(i)).filter(c => c && !c.deletedAt) : scope ? [...new Map(scope.flatMap(id => cardsIn(id, true)).map(c => [c.id, c])).values()] : live();
  if (mode === 'ask') {
    const one = scope && scope.length === 1 ? scope[0] : null; const hasSubs = one && kids(one).length; const own = one ? countsOf(cardsIn(one, false)) : null; const all = countsOf(pool);
    let sc = 'all';
    return modal(`${mhead('Lernen starten')}<div class="bb">
      ${hasSubs ? `<div class="field" style="margin-bottom:14px"><label>Welche Karten?</label><label class="row small" style="gap:8px"><input type="radio" name="sc" value="all" checked> Mit allen Untersets: ${plural(all.all, 'Karte', 'Karten')}</label><label class="row small" style="gap:8px"><input type="radio" name="sc" value="own"> Nur direkt in „${esc(S.sets.get(one).name)}“: ${plural(own.all, 'Karte', 'Karten')}</label></div>` : ''}
      <p class="small mute" style="margin:0 0 10px">Wähle, wie du deine Karten lernen willst.</p>
      <div class="choice"><button data-m="sr" ${all.due + all.nw ? '' : 'disabled'}><span class="ic">${I.repeat}</span><span><b>Spaced-Repetition-Modus</b><small id="srinfo">${all.due + newAllowed(all.nw)} Karten fällig oder neu. Jede Karte kommt wieder, kurz bevor du sie vergisst.</small></span></button>
      <button data-m="manual"><span class="ic">${I.cards}</span><span><b>Manueller Modus</b><small id="mninfo">Alle ${all.all} Karten nacheinander, in deinem Tempo.</small></span></button></div></div>`, (r, close) => {
      r.querySelectorAll('input[name=sc]').forEach(i => i.onchange = () => { sc = i.value; const p = sc === 'own' ? cardsIn(one, false) : pool; const c = countsOf(p); r.querySelector('#srinfo').textContent = `${c.due + newAllowed(c.nw)} Karten fällig oder neu. Jede Karte kommt wieder, kurz bevor du sie vergisst.`; r.querySelector('#mninfo').textContent = `Alle ${c.all} Karten nacheinander, in deinem Tempo.`; });
      r.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { close(); const p = sc === 'own' ? cardsIn(one, false) : pool; startReview({ cardIds: p.map(c => c.id), mode: b.dataset.m, label }); });
    });
  }
  let queue;
  if (mode === 'sr') { const due = pool.filter(isDue).sort((a, b) => Date.parse(a.srs.due) - Date.parse(b.srs.due)); const nw = pool.filter(isNew).sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || '')).slice(0, newAllowed(Infinity)); queue = [...due, ...nw].map(c => c.id); }
  else queue = pool.sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || '')).map(c => c.id);
  if (!queue.length) { main.innerHTML = topbar('Karteikarten', esc(label || 'Wiederholen'), '') + '<div class="card"><div class="empty"><h2>Alles erledigt</h2><p>Für heute sind keine Karten fällig.</p><button class="btn pri" data-go="start">Zur Startseite</button></div></div>'; bindTop(); return; }
  review = { mode, label, queue, learning: [], done: 0, cur: null, phase: 'front', answer: '', shown: 0 };
  nextCard();
}
function nextCard() {
  const r = review; const now = Date.now(); r.learning.sort((a, b) => a.at - b.at); let id = null;
  if (r.learning.length && r.learning[0].at <= now) id = r.learning.shift().id; else if (r.queue.length) id = r.queue.shift(); else if (r.learning.length) id = r.learning.shift().id;
  if (!id) return finishReview();
  r.cur = S.cards.get(id); r.phase = 'front'; r.answer = ''; r.shown = 0; drawSide(); drawReview();
}
function finishReview() { const r = review; review = null; drawSide(); main.innerHTML = topbar('Karteikarten', esc(r.label || 'Wiederholen'), '') + `<div class="card"><div class="empty"><h2>Geschafft</h2><p>${plural(r.done, 'Karte', 'Karten')} abgefragt.</p><div class="row" style="justify-content:center"><button class="btn pri" data-go="start">Zur Startseite</button><button class="btn" data-go="sets">Zu den Sets</button></div></div></div>`; bindTop(); }
function drawReview() {
  const r = review, c = r.cur, x = c.content || {}, t = x.type || 'standard';
  const left = r.queue.length + r.learning.length + 1, tot = r.done + left;
  const steps = t === 'schema' ? flatSteps(x.steps) : [];
  let back = '';
  if (r.phase !== 'front') back = t === 'schema' ? `<div class="sch">${schemaHTML(x.steps, r.phase === 'steps' ? r.shown : Infinity)}</div>` + (r.phase === 'back' ? imgsHTML(c) : '') : backHTML(c);
  const pv = r.mode === 'sr' && r.phase === 'back' ? (r.pv && r.pvId === c.id ? r.pv : (r.pvId = c.id, r.pv = preview(c))) : null; const now = Date.now(); const lbl = ['', 'Nochmal', 'Schwer', 'Gut', 'Einfach'];
  const revealLbl = t === 'schema' ? 'Prüfungsschritte anzeigen' : t === 'problem' ? 'Meinungen anzeigen' : 'Antwort anzeigen';
  main.innerHTML = topbar('Karteikarten', esc(r.label || 'Alle Karten'), r.mode === 'sr' ? 'Wiederhole deine fälligen Karten und bewerte, wie gut du sie wusstest.' : 'Alle Karten nacheinander, in deinem Tempo.', '<button class="btn" id="ex">Beenden</button>')
  + `<div class="card"><div class="cbar"><span>${r.done + 1} / ${tot}</span><div class="prog"><i style="width:${r.done / tot * 100}%"></i></div><span style="flex:1"></span><span class="tag">${TYPE_LBL[t]}</span><button class="iconbtn" id="ed" title="Karte bearbeiten" aria-label="Karte bearbeiten">${I.pen}</button></div>
    ${frontHTML(c)}${r.phase !== 'front' ? `<div class="ans"><hr>${strip(r.answer) ? `<div class="mine"><b>Deine Überlegungen</b>${esc(r.answer)}</div>` : ''}${back}</div>` : ''}</div>
  ${r.phase === 'front' ? `<div class="reveal"><button class="btn" id="rv">${revealLbl}<span class="kb">Leertaste</span></button></div><textarea id="ans" placeholder="Platz für deine Überlegungen, bevor du dir die Lösung anzeigen lässt.">${esc(r.answer)}</textarea>`
    : r.phase === 'steps' ? `<div class="reveal" style="gap:10px"><button class="btn" id="ns">Nächster Schritt (${r.shown} / ${steps.length})<span class="kb">Leertaste</span></button><button class="btn ghost" id="ra">Alle anzeigen</button></div>`
    : r.mode === 'sr' ? `<div class="rate">${[1, 2, 3, 4].map(g => `<button class="r${g}" data-g="${g}">${lbl[g]}<span>${fmtIvl(Date.parse(pv[g].due) - now)}</span></button>`).join('')}</div><p class="small mute" style="text-align:center">Tasten 1 bis 4</p>`
    : `<div class="reveal" style="gap:10px"><button class="btn ghost" id="mg">Später nochmal</button><button class="btn" id="mn">Weiter<span class="kb">Leertaste</span></button></div>`}`;
  bindTop();
  $('#ex').onclick = () => { const d = r.done; review = null; render(); if (d) toast(`${plural(d, 'Karte', 'Karten')} abgefragt, Fortschritt gespeichert`); };
  $('#ed').onclick = () => editor(c.id);
  const ta = $('#ans'); if (ta) ta.oninput = () => { r.answer = ta.value; };
  if ($('#rv')) $('#rv').onclick = () => { if (t === 'schema' && steps.length > 1) { r.phase = 'steps'; r.shown = 1; } else r.phase = 'back'; drawReview(); };
  if ($('#ra')) $('#ra').onclick = () => { r.phase = 'back'; drawReview(); };
  if ($('#ns')) $('#ns').onclick = () => { r.shown++; if (r.shown >= steps.length) r.phase = 'back'; drawReview(); };
  main.querySelectorAll('[data-g]').forEach(b => b.onclick = () => rate(+b.dataset.g));
  if ($('#mn')) $('#mn').onclick = () => { r.done++; nextCard(); };
  if ($('#mg')) $('#mg').onclick = () => { r.queue.splice(Math.min(5, r.queue.length), 0, c.id); r.done++; nextCard(); };
}
function rate(g) {
  const r = review; const c = S.cards.get(r.cur.id) || r.cur; const was = isNew(c); const ns = (r.pv && r.pvId === c.id ? r.pv : preview(c))[g]; r.pv = null; r.pvId = null; c.srs = ns;
  const k = dayKey(); const s = S.stats[k] = S.stats[k] || { reviews: 0, newCards: 0, again: 0, hard: 0, good: 0, easy: 0 };
  s.reviews++; if (was) s.newCards++; s[['', 'again', 'hard', 'good', 'easy'][g]]++; r.done++;
  const dueMs = Date.parse(ns.due); if (dueMs - Date.now() < 60 * MIN) r.learning.push({ id: c.id, at: dueMs });
  saveCard(c); saveStats(k); nextCard();
}
document.addEventListener('keydown', e => {
  if (!review || layer.innerHTML) return; const r = review;
  if (e.target.matches('textarea,input')) { if (r.phase === 'front' && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); $('#rv')?.click(); } return; }
  if (r.phase === 'front' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); $('#rv')?.click(); }
  else if (r.phase === 'steps' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); $('#ns')?.click(); }
  else if (r.phase === 'back' && r.mode === 'sr' && /^[1-4]$/.test(e.key)) { e.preventDefault(); rate(+e.key); }
  else if (r.phase === 'back' && r.mode !== 'sr' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); $('#mn')?.click(); }
});

/* ================= Anmeldung & Start ================= */
function loginScreen(msg = '') {
  appEl.style.display = 'none';
  let box = $('#login'); if (!box) { box = document.createElement('div'); box.id = 'login'; document.body.prepend(box); }
  box.innerHTML = `<div style="min-height:100vh;display:grid;place-items:center;padding:16px;background:var(--bg)"><form class="stat" id="lf" style="width:100%;max-width:400px;padding:28px">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px"><span style="width:44px;height:44px;border-radius:12px;background:#1d3a6e;color:#fff;display:grid;place-items:center;font:700 17px 'Libre Baskerville',Georgia,serif">§§</span><h1 style="margin:0">§§ Herrmann</h1></div>
    <div class="field"><label for="le">E-Mail</label><input type="text" id="le" autocomplete="username" inputmode="email" style="border-radius:10px" value="michel.herrmann06@gmail.com"></div>
    <div class="field" style="margin-top:12px"><label for="lp">Passwort</label><input type="password" id="lp" autocomplete="current-password" style="min-height:40px;padding:7px 12px;border:1px solid var(--line);border-radius:10px;font-size:15px"></div>
    <p class="small" id="lm" style="color:var(--bad);min-height:1.2em;margin:10px 0">${esc(msg)}</p>
    <div class="row"><button class="btn pri" type="submit" id="lb">Anmelden</button><button class="btn" type="button" id="ls">Konto erstellen</button></div>
    <p class="small mute" style="margin:14px 0 0">Du bleibst auf diesem Gerät angemeldet.</p></form></div>`;
  const m = t => { $('#lm').textContent = t; };
  $('#lf').onsubmit = async e => { e.preventDefault(); m(''); const { error } = await S.db.auth.signInWithPassword({ email: $('#le').value.trim(), password: $('#lp').value }); if (error) m(error.message === 'Invalid login credentials' ? 'E-Mail oder Passwort stimmt nicht.' : error.message === 'Email not confirmed' ? 'Die E-Mail-Adresse ist noch nicht bestätigt.' : error.message); else location.reload(); };
  $('#ls').onclick = async () => { m(''); const pw = $('#lp').value; if (pw.length < 8) return m('Das Passwort braucht mindestens 8 Zeichen.'); const { data, error } = await S.db.auth.signUp({ email: $('#le').value.trim(), password: pw }); if (error) return m(error.message); if (data.session) location.reload(); else m('Konto erstellt. Bitte die E-Mail-Adresse bestätigen (Link in der Mail), dann anmelden.'); };
}
(async () => {
  drawSide();
  if (!window.supabase) { setStatus('Keine Verbindung'); render(); return; }
  S.db = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
  const { data: { session } } = await S.db.auth.getSession();
  if (!session) return loginScreen();
  S.uid = session.user.id;
  try { await loadAll(); } catch (e) { setStatus('Fehler beim Laden'); main.innerHTML = `<h1>§§ Herrmann</h1><p>Die Karten konnten nicht geladen werden: ${esc(e && e.message || e)}</p>`; return; }
  if (!live().length && !location.hash) location.hash = 'einstellungen';
  if (!location.hash) history.replaceState(null, '', '#home');
  render();
})();
}
