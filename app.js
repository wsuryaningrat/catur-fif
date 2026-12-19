/* ChessTurnament: aplikasi turnamen catur (tampilan & interaksi) */
{
const E = window.Engine, C = window.Cert;
const $ = s => document.querySelector(s);
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const fmtPts = x => { x = Number(x) || 0; const w = Math.floor(x), h = x - w > 0.25; return (w || !h ? String(w) : '') + (h ? '½' : ''); };
const BASE = () => location.origin + location.pathname;
const FMT = { swiss: 'Swiss', rr: 'Round robin', ko: 'Sistem gugur' };
const fmtName = t => t.format === 'rr' ? (t.double ? 'Double round robin' : 'Single round robin') : FMT[t.format];
const RRMODE = { berger: 'Jadwal otomatis', manual: 'Pairing manual', async: 'Bebas urutan (async)' };
const GROUPS = ['Dosen', 'Mahasiswa', 'Tendik', 'Alumni', 'Umum'];
const THEMES = { casual: ['Santai', '#3ea85f', '#e7892b'], esports: ['Esports', '#00d1ff', '#ffd23f'], kids: ['Anak', '#3ea85f', '#ffcf4a'], modern: ['Modern', '#4d5cff', '#ff5c8a'] };
const LIBS = {
  qr: 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',
  zip: 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
  pdf: 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  xlsx: 'vendor/xlsx.bundle.js'
};

/* ---------- ikon (garis, gaya lucide) ---------- */
const P = {
  plus: 'M12 5v14M5 12h14', grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3', clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 6v6l4 2',
  timer: 'M10 2h4M12 14l3-3M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16', tv: 'M2 7h20v13H2zM17 2l-5 5-5-5', share: 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6M8.6 13.5l6.8 4M15.4 6.5l-6.8 4',
  award: 'M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14M8.2 13.9 7 23l5-3 5 3-1.2-9.1', play: 'M6 4l14 8-14 8z', edit: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z', copy: 'M9 9h13v13H9zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1',
  trash: 'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6', back: 'M19 12H5M12 19l-7-7 7-7', check: 'M20 6 9 17l-5-5', x: 'M18 6 6 18M6 6l12 12', search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.35-4.35',
  chart: 'M3 3v18h18M7 16v-4M12 16V8M17 16v-7', gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.82 1.17V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 7 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 2.6 15H2.5a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6V4.5a2 2 0 1 1 4 0v.09A1.65 1.65 0 0 0 15 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
  crown: 'M2 18h20M3 7l5 5 4-7 4 7 5-5-2 11H5z', link: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71', dl: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8', box: 'M21 16V8l-9-5-9 5v8l9 5zM3.3 7 12 12l8.7-5M12 22V12', eye: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
  more: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2M19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2M5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2', ticket: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4zM13 5v2M13 17v2M13 11v2',
  shuffle: 'M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5', repeat: 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3', map: 'M12 22s-8-6-8-12a8 8 0 0 1 16 0c0 6-8 12-8 12M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
  cal: 'M3 5h18v16H3zM16 3v4M8 3v4M3 10h18', scale: 'M12 3v18M5 21h14M3 7h18M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z', userplus: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M19 8v6M22 11h-6',
  undo: 'M3 7v6h6M21 17a9 9 0 0 0-15-6.7L3 13', swords: 'M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M9.5 6.5 21 18v3h-3L6.5 9.5', flag: 'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7',
  upload: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12', chev: 'M6 9l6 6 6-6', star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z', medal: 'M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15M11 12 5.12 2.2M13 12l5.88-9.8M8 7h8M12 22a5 5 0 1 0 0-10 5 5 0 0 0 0 10'
};
const I = (n, cls) => `<svg class="i ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n] || ''}"/></svg>`;
const CROWN = `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5z"/><path d="M5 21h14"/></svg>`;

/* ---------- status ---------- */
const S = {
  view: 'home', id: null, tournaments: null, roster: null, t: null, tLoaded: false, games: [], cert: null,
  tab: null, round: null, open: new Set(), rfilter: 'all', search: '', aplayer: '', builder: null,
  certSel: null, certPrev: null, certFilter: 'all', club: null, unsub: [], lastUndo: null, joined: null, lbTab: 'standings', pendPage: 0,
  fold: new Set(JSON.parse(localStorage.getItem('caturfif.fold') || '[]'))
};

function toast(msg, undo) {
  const el = $('#toast');
  el.innerHTML = `<span>${esc(msg)}</span>${undo ? `<button id="tundo">${I('undo')} Urungkan</button>` : ''}`;
  el.classList.add('on'); clearTimeout(toast.h);
  if (undo) $('#tundo').onclick = () => { el.classList.remove('on'); undo(); };
  toast.h = setTimeout(() => el.classList.remove('on'), undo ? 6000 : 3200);
}
function modal(html, onOpen) {
  const m = $('#modal'); m.innerHTML = `<div class="mbox">${html}</div>`; m.classList.remove('hide');
  const close = () => { m.classList.add('hide'); m.innerHTML = ''; };
  m.onclick = e => { if (e.target === m || e.target.closest('[data-close]')) close(); };
  m.onkeydown = e => { if (e.key === 'Escape') close(); };
  const f = m.querySelector('[data-focus]') || m.querySelector('button'); f && f.focus();
  onOpen && onOpen(m, close);
  return close;
}
function mhead(icon, title, sub) { return `<div class="mhead"><div class="ic">${I(icon)}</div><div class="grow"><h3>${esc(title)}</h3>${sub ? `<p>${esc(sub)}</p>` : ''}</div><button class="x" data-close aria-label="Tutup">${I('x')}</button></div>`; }
function ask(title, body, yes, danger) {
  return new Promise(res => {
    modal(`${mhead(danger ? 'trash' : 'flag', title)}<div class="mbody"><p>${esc(body || '')}</p></div><div class="mfoot"><button class="btn" data-close data-no>Batal</button><button class="btn ${danger ? 'danger' : 'g'}" data-yes data-focus>${esc(yes || 'Lanjutkan')}</button></div>`, (m, close) => {
      m.querySelector('[data-yes]').onclick = () => { close(); res(true); };
      m.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => res(false)));
    });
  });
}
async function save(p) {
  try { return await p; } catch (e) {
    console.log(e);
    const c = e && e.code || '';
    if (c === 'need-login' || c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request') toast('Masuk dengan Google dulu untuk menyimpan perubahan.');
    else if (c === 'permission-denied') toast('Akun ini tidak punya izin mengubah data.');
    else toast('Gagal menyimpan. Periksa koneksi atau aturan database.');
    throw e;
  }
}
async function copyText(txt, msg) {
  try { await navigator.clipboard.writeText(txt); toast(msg || 'Disalin.'); }
  catch (e) { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast(msg || 'Disalin.'); } catch (x) { toast('Salin manual: ' + txt); } ta.remove(); }
}
function fmtDate(d, long) {
  if (!d) return ''; try { const [y, m, dd] = d.split('-').map(Number); return new Date(y, m - 1, dd).toLocaleDateString('id-ID', long ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' } : { weekday: 'short', day: 'numeric', month: 'short' }); } catch (e) { return d; }
}
const initials = n => String(n || '?').split(/\s+/).filter(w => !/^(pak|bu|ibu|mas|mbak)$/i.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';
function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'sertifikat';

/* ---------- turunan data ---------- */
const pmap = () => { const m = {}; (S.t ? S.t.players : []).forEach(p => m[p.id] = p); return m; };
const pname = (id, m) => id ? ((m = m || pmap())[id] ? m[id].name : 'Pemain terhapus') : 'Bye';
function totalRounds(t, n) {
  n = n == null ? t.players.length : n;
  if (t.format === 'swiss') return t.rounds;
  if (t.format === 'ko') return n >= 2 ? E.koRounds(n) : 0;
  return (n % 2 ? n : n - 1) * (t.double ? 2 : 1);
}
function estTime(t) {
  if (t.format === 'rr' && t.rrMode === 'async') return 'Fleksibel';
  const r = totalRounds(t), per = 2 * (Number(t.clock) || 10) + 2 * (Number(t.inc) || 0) * 40 / 60 + 5;
  const m = Math.round(r * per); if (!r) return '–';
  return '~' + (m >= 60 ? Math.floor(m / 60) + 'j ' + (m % 60 ? (m % 60) + 'm' : '') : m + 'm');
}
function roundsInfo(games) {
  const byR = {}; (games || S.games).forEach(g => (byR[g.r] = byR[g.r] || []).push(g));
  const nums = Object.keys(byR).map(Number).sort((a, b) => a - b);
  return { byR, nums, max: nums.length ? nums[nums.length - 1] : 0 };
}
const roundDone = gs => gs && gs.length && gs.every(g => g.res);
const order = t => t.format === 'rr' ? 'rr' : 'swiss';
function curRoundLabel(t) {
  if (t.status === 'setup') return 'Pendaftaran';
  if (t.status === 'done') return 'Selesai';
  if (t.format === 'rr' && t.rrMode === 'async') return 'Partai bebas urutan';
  const { max } = roundsInfo(t.id === (S.t && S.t.id) ? S.games : []);
  return max ? `Ronde ${max} dari ${totalRounds(t)}` : 'Berjalan';
}
function statusBadge(t) {
  return t.status === 'setup' ? `<span class="badge draft">${I('edit')} Draf</span>` : t.status === 'running' ? '<span class="badge live">Live</span>' : '<span class="badge done">Selesai</span>';
}

/* hasil per pemain untuk chip ronde */
function playerRounds(pid, games, R) {
  const out = [];
  for (let r = 1; r <= R; r++) {
    const g = games.find(x => x.r === r && (x.w === pid || x.b === pid));
    if (!g) { out.push(['N', '–', null]); continue; }
    if (!g.b) { out.push(g.res === 'bye' ? ['B', 'B', g] : ['N', '–', g]); continue; }
    const pts = E.points(g); if (!pts) { out.push(['N', '·', g]); continue; }
    const mine = g.w === pid ? pts[0] : pts[1], opp = g.w === pid ? pts[1] : pts[0];
    out.push(mine > opp ? ['W', 'M', g] : mine < opp ? ['L', 'K', g] : ['D', 'R', g]);
  }
  return out;
}
function tieExplain(t, st) {
  const lines = [], swiss = t.format === 'swiss';
  const keys = swiss
    ? [['bhc1', 'karena lawan-lawannya lebih kuat (Buchholz cut 1)'], ['bh', 'karena total skor lawannya lebih tinggi (Buchholz)'], ['sb', 'karena mengalahkan lawan yang lebih kuat (Sonneborn-Berger)'], ['wins', 'karena lebih banyak menang']]
    : [['sb', 'karena mengalahkan lawan yang lebih kuat (Sonneborn-Berger)'], ['wins', 'karena lebih banyak menang']];
  const groups = {}; st.forEach(s => { if (s.games || s.score) (groups[s.score] = groups[s.score] || []).push(s); });
  Object.keys(groups).map(Number).sort((a, b) => b - a).forEach(sc => {
    const g = groups[sc]; if (g.length < 2) return;
    const names = g.map(s => s.p.name);
    const list = names.length > 2 ? names.slice(0, -1).join(', ') + ' dan ' + names[names.length - 1] : names.join(' dan ');
    const a = g[0], b = g[1];
    const k = keys.find(([k]) => Math.abs(a[k] - b[k]) > 1e-9);
    if (a.rank === b.rank) lines.push(`${list} sama-sama ${fmtPts(sc)} poin dan belum bisa dipisahkan, jadi berbagi peringkat ${a.rank}.`);
    else lines.push(`${list} sama-sama ${fmtPts(sc)} poin. ${a.p.name} di peringkat ${a.rank} ${k ? k[1] : 'karena rating lebih tinggi'}.`);
  });
  return lines;
}

/* ---------- routing ---------- */
function parseHash() {
  const h = location.hash.slice(1);
  const m = /^(t|lb|tv|join)-(.+)$/.exec(h);
  if (m) return { view: m[1], id: m[2] };
  if (['new', 'players', 'club', 'publik'].includes(h)) return { view: h, id: null };
  return { view: 'home', id: null };
}
function route() {
  const r = parseHash(); r.id = resolveId(r.id);
  const idChanged = r.id !== S.id;
  S.view = r.view;
  if (idChanged) {
    S.unsub.forEach(f => { try { f(); } catch (e) {} }); S.unsub = [];
    Object.assign(S, { id: r.id, t: null, tLoaded: false, games: [], cert: null, round: null, open: new Set(), builder: null, certSel: null, style: null, aplayer: '', search: '', joined: null, tab: null });
    if (r.id) {
      const timer = setTimeout(() => { if (!S.tLoaded) { S.tLoaded = 'timeout'; render(); } }, 12000);
      S.unsub.push(Store.watchDoc('tournaments/' + r.id, t => { clearTimeout(timer); S.t = t; S.tLoaded = true; render(); }, () => { S.tLoaded = 'error'; render(); }));
      S.unsub.push(Store.watchCol('tournaments/' + r.id + '/games', gs => { S.games = gs; render(); }));
      S.unsub.push(Store.watchDoc('tournaments/' + r.id + '/meta/style', d => { S.style = d; render(); }));
      S.unsub.push(Store.watchDoc('tournaments/' + r.id + '/meta/cert', c => { S.cert = c; if (S.view === 't' && S.tab === 'cert') render(); }));
    }
  }
  if (S.view === 'club') loadClub();
  window.scrollTo(0, 0);
  render();
}

/* ---------- render ---------- */
let rq = 0;
function render() {
  cancelAnimationFrame(rq);
  rq = requestAnimationFrame(doRender);
}
function doRender() {
  const app = $('#app');
  const act = document.activeElement, keep = act && act.id, sel = keep && act.selectionStart;
  let html;
  const pubView = S.view === 'lb' || S.view === 'tv' || (S.view === 't' && S.t && !canEdit(S.t));
  const bg = pubView && S.style && S.style.bg && (S.view !== 'tv' || S.style.tv !== false) ? S.style.bg : null;
  app.classList.toggle('hasbg', !!bg); if (bg) { app.style.setProperty('--lbbg', `url("${bg}")`); app.style.setProperty('--lbdim', String((S.style.dim ?? 35) / 100)); } else app.style.removeProperty('--lbbg');
  if (S.view === 'lb' || (S.view === 't' && S.t && !canEdit(S.t))) html = (S.view === 't' ? viewOnlyBar() : '') + renderPublic();
  else if (S.view === 'tv') html = renderTV();
  else if (S.view === 'join') html = renderJoin();
  else html = shell(S.view === 'new' ? renderNew() : S.view === 'players' ? renderRoster() : S.view === 'club' ? renderClub() : S.view === 'publik' ? renderPublik() : S.view === 't' ? renderT() : renderHome());
  app.innerHTML = html;
  if (keep) { const el = document.getElementById(keep); if (el) { el.focus(); try { if (sel != null && el.setSelectionRange) el.setSelectionRange(sel, sel); } catch (e) {} } }
  document.title = S.t && S.view !== 'home' ? S.t.name + ' · ChessTurnament' : 'ChessTurnament';
  afterRender();
}
function afterRender() {
  if (S.view === 't' && S.tab === 'cert') drawCertPreview();
  if (S.view === 'new') syncNew();
}

/* ---------- hak akses ---------- */
const DB = () => Store.mode === 'db';
const me = () => Store.user;
function canEdit(t) {
  if (!DB()) return true;
  const u = me(); if (!u || !t) return false;
  return t.ownerUid === u.uid || (t.editors || []).includes((u.email || '').toLowerCase());
}
const isOwner = t => !DB() || (me() && t && t.ownerUid === me().uid);
const mineR = r => !DB() || (me() && r.ownerUid === me().uid);
function ownerFields() { const u = me(); return u ? { ownerUid: u.uid, ownerEmail: (u.email || '').toLowerCase(), ownerName: u.name || '' } : {}; }
const loginCard = msg => `<div class="card pad" style="text-align:center"><h3>${esc(msg)}</h3><p class="mute sm" style="margin:8px 0 14px">Leaderboard publik tetap bisa dilihat tanpa masuk.</p><button class="btn g" data-act="login">Masuk dengan Google</button></div>`;
function avatar(u) {
  const ini = esc((u.name || u.email || '?').trim().charAt(0).toUpperCase());
  return u.photo ? `<img class="avimg" src="${esc(u.photo)}" alt="" referrerpolicy="no-referrer">` : `<span class="avimg">${ini}</span>`;
}
function acctBox() {
  const u = Store.user, nLocal = Object.keys(Store.localDocs()).filter(k => /^tournaments\/[^/]+$|^roster\/[^/]+$/.test(k)).length;
  const mig = u && nLocal && !localStorage.getItem('caturfif.migrated') ? `<button class="btn sm" style="width:100%;margin-top:8px" data-act="migrate">${I('repeat')} Unggah data lokal browser ini</button>` : '';
  if (!u) return `<div class="acct"><button class="btn gl" data-act="login"><span class="gl-g">G</span> Masuk dengan Google</button><span class="mute xs">Masuk untuk membuat turnamen dan mencatat hasil. Leaderboard bisa dilihat tanpa masuk.</span></div>`;
  return `<div class="acct in">${avatar(u)}<div class="grow"><b>${esc(u.name || '')}</b><span class="mute xs">${esc(u.email || '')}</span></div><button class="ibtn" data-act="logout" aria-label="Keluar" title="Keluar">⎋</button></div>${mig}`;
}
function shell(content) {
  const nav = [['home', 'grid', 'Turnamen saya'], ['publik', 'eye', 'Turnamen publik'], ['players', 'users', 'Pemain saya'], ['club', 'trophy', 'Leaderboard klub']];
  const on = k => (S.view === k || (k === 'home' && S.view === 't')) ? 'on' : '';
  const live = Store.mode === 'db';
  return `<div class="shell">
    <aside class="side">
      <a class="logo" href="#" title="Ke beranda"><b>♚</b>ChessTurnament</a>${I18N.toggleHtml()}
      <a class="btn g new" href="#new">${I('plus')} Turnamen baru</a>
      <div class="nav-l">WORKSPACE</div>
      <nav class="nav">${nav.map(([k, i, l]) => `<a class="${on(k)}" href="#${k === 'home' ? '' : k}">${I(i)} ${l}</a>`).join('')}</nav>
      <div class="foot">
        ${live ? acctBox() : ''}
        <div class="mode ${live ? 'live' : ''}"><span class="dot"></span><div><b>${live ? 'Data bersama aktif' : 'Mode lokal'}</b><span class="mute">${live ? 'Tersimpan di Firebase, semua perangkat sinkron.' : 'Data hanya di browser ini. Lihat README untuk Firebase.'}</span></div></div>
        <div class="devby">Developed by <b>WHS</b> ${I18N.toggleHtml()}</div>
      </div>
    </aside>
    <div class="main">
      <div class="mtop"><a class="logo" href="#" title="Ke beranda"><b>♚</b>ChessTurnament</a>${I18N.toggleHtml()}
        <a class="ml" href="#new" aria-label="Turnamen baru">${I('plus')}</a>
        ${nav.map(([k, i, l]) => `<a class="ml ${on(k)}" href="#${k === 'home' ? '' : k}" aria-label="${l}">${I(i)}</a>`).join('')}
        ${live ? (Store.user ? `<button class="ml av" data-act="logout" aria-label="Keluar (${esc(Store.user.email || '')})" title="Keluar">${avatar(Store.user)}</button>` : `<button class="ml gbtn" data-act="login" aria-label="Masuk dengan Google">G</button>`) : ''}</div>
      ${content}
    </div></div>`;
}
const top = (icon, title, sub, acts, back) => `<div class="top"><div class="ti">${back ? `<a class="back" href="${back}" aria-label="Kembali">${I('back')}</a>` : `<div class="tico">${I(icon)}</div>`}<div><h1>${title}</h1>${sub ? `<div class="sub">${sub}</div>` : ''}</div></div>${acts ? `<div class="acts">${acts}</div>` : ''}</div>`;

/* ---------- daftar turnamen publik ---------- */
function renderPublik() {
  if (S.tournaments === null) return top('eye', 'Turnamen publik') + '<div class="loading"><div class="spin"></div>Memuat…</div>';
  const list = S.tournaments.slice().sort((a, b) => ({ running: 0, setup: 1, done: 2 }[a.status] - { running: 0, setup: 1, done: 2 }[b.status]) || (b.created || 0) - (a.created || 0));
  const q = (S.search || '').toLowerCase(), shown = q ? list.filter(t => (t.name + ' ' + (t.ownerName || '')).toLowerCase().includes(q)) : list;
  const card = t => { const st = t.status === 'running' ? '<span class="badge live">LIVE</span>' : t.status === 'done' ? '<span class="badge">SELESAI</span>' : '<span class="badge draft">PENDAFTARAN</span>';
    return `<div class="card pcard"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px"><div style="min-width:0"><h3>${esc(t.name)}</h3><div class="mute sm">${[fmtName(t), t.players.length + ' pemain', t.date ? fmtDate(t.date) : '', t.place].filter(Boolean).map(esc).join(' · ')}</div>${t.ownerName ? `<div class="mute xs" style="margin-top:2px">Panitia: ${esc(t.ownerName)}</div>` : ''}</div>${st}</div>
      <div class="row" style="margin-top:12px;gap:8px"><a class="btn g sm" href="#lb-${esc(tkey(t))}">${I('chart')} Leaderboard</a><a class="btn sm" href="#tv-${esc(tkey(t))}" target="_blank">${I('tv')} TV</a>${canEdit(t) ? `<a class="btn sm" href="#t-${esc(t.id)}">${I('gear')} Kelola</a>` : ''}${t.status === 'setup' ? `<a class="btn sm" href="#join-${esc(tkey(t))}">${I('userplus')} Daftar</a>` : ''}</div></div>`; };
  return top('eye', 'Turnamen publik', `${list.length} turnamen · bisa dilihat siapa saja tanpa login`) + `<div class="page narrow">
    <input class="in" style="margin-bottom:14px" id="pub-search" placeholder="Cari turnamen atau panitia…" value="${esc(S.search)}" data-inp="search">
    <div class="pgrid2">${shown.map(card).join('') || '<div class="empty">Belum ada turnamen.</div>'}</div></div>`;
}

/* ---------- dashboard ---------- */
function renderHome() {
  if (S.tournaments === null) return top('grid', 'Turnamen saya') + '<div class="loading"><div class="spin"></div>Memuat turnamen…</div>';
  const all = S.tournaments.slice().sort((a, b) => (b.created || 0) - (a.created || 0));
  const list = all.filter(canEdit), others = all.filter(t => !canEdit(t));
  const otherBlock = others.length ? `<div class="sec">${I('eye')} Turnamen lain di klub <span class="n grey">${others.length}</span></div><div class="card hist">${others.map(t => `<div class="hrow"><div class="tr">${I('trophy')}</div><div class="t"><b>${esc(t.name)}</b><span class="chip">${fmtName(t)}</span><span class="mute sm">${t.players.length} pemain${t.ownerName ? ' · oleh ' + esc(t.ownerName) : ''}</span></div><a class="btn sm" href="#lb-${esc(tkey(t))}">${I('chart')} Lihat</a></div>`).join('')}</div>` : '';
  if (DB() && !me()) return top('grid', 'Turnamen saya') + `<div class="page narrow">${loginCard('Masuk dengan Google untuk mengelola turnamen kamu')}${otherBlock}</div>`;
  const active = list.filter(t => t.status !== 'done'), hist = list.filter(t => t.status === 'done');
  const nPlayers = (S.roster || []).length;
  return top('grid', 'Turnamen saya') + `<div class="page narrow">
    <div class="card hero"><div class="hi">${I('ticket')}</div><div class="grow"><div class="lbl">Klub Catur FIF</div><h3 style="margin-top:4px">${active.length ? `${active.length} turnamen aktif` : 'Siap menggelar turnamen berikutnya'}</h3>
      <div class="kp"><span>${I('trophy')} ${list.length} turnamen</span><span>${I('users')} ${nPlayers} pemain tersimpan</span><span>${I('award')} Sertifikat, leaderboard live, dan tampilan TV gratis</span></div></div>
      <a class="btn a" href="#new">${I('plus')} Buat turnamen</a></div>
    <div class="sec"><span class="live"></span>Aktif <span class="n">${active.length}</span></div>
    ${active.length ? active.map(tCard).join('<div style="height:18px"></div>') : `<div class="empty">Belum ada turnamen aktif. <a href="#new">Buat turnamen baru</a>.</div>`}
    <div class="sec">${I('clock')} Riwayat <span class="n grey">${hist.length}</span></div>
    ${hist.length ? `<div class="card hist">${hist.map(t => `<div class="hrow"><div class="tr">${I('trophy')}</div><div class="t"><b>${esc(t.name)}</b><span class="chip">${fmtName(t)}</span><span class="mute sm">${t.players.length} pemain${t.date ? ' · ' + esc(fmtDate(t.date)) : ''}</span></div>
      <a class="btn a sm" href="#t-${esc(t.id)}" data-tab="cert">${I('award')} Sertifikat</a><a class="btn sm" href="#lb-${esc(tkey(t))}">${I('chart')} Hasil</a>
      <button class="ibtn" data-act="dup" data-id="${esc(t.id)}" aria-label="Jalankan lagi" title="Jalankan lagi">${I('repeat')}</button><button class="ibtn" data-act="tdel" data-id="${esc(t.id)}" aria-label="Hapus" title="Hapus">${I('trash')}</button></div>`).join('')}</div>` : '<div class="empty">Turnamen yang selesai muncul di sini.</div>'}
    ${otherBlock}
  </div>`;
}
function tCard(t, inside) {
  const n = t.players.length, names = t.players.map(p => p.name);
  const shown = names.slice(0, 12).join(', ') + (names.length > 12 ? `, +${names.length - 12} lainnya` : '');
  const setup = t.status === 'setup';
  return `<div class="card tcard">
    <div class="hd">${statusBadge(t)}<span class="badge fmt">${fmtName(t)}${t.format === 'rr' ? ' · ' + RRMODE[t.rrMode] : ''}</span><span class="sp"></span>
      <a class="ibtn" href="#t-${esc(t.id)}" data-tab="settings" aria-label="Ubah" title="Ubah">${I('edit')}</a><button class="ibtn" data-act="dup" data-id="${esc(t.id)}" aria-label="Duplikat" title="Duplikat">${I('copy')}</button><button class="ibtn" data-act="tdel" data-id="${esc(t.id)}" aria-label="Hapus" title="Hapus">${I('trash')}</button></div>
    <div class="bd"><a href="#t-${esc(t.id)}" style="text-decoration:none"><h2>${esc(t.name)}</h2></a>
      <div class="meta">${[fmtName(t), t.date ? fmtDate(t.date) : '', t.place].filter(Boolean).map(esc).join(' · ')}</div>
      <div class="stats"><div><div class="lbl">${I('users')} Pemain</div><div class="v">${n}</div></div><div><div class="lbl" style="color:var(--ad)">${I('timer')} Waktu main</div><div class="v am">${estTime(t)}</div></div><div><div class="lbl">${I('trophy')} Ronde</div><div class="v">${totalRounds(t) || '–'}</div></div><div><div class="lbl">${I('clock')} Waktu</div><div class="v">${Number(t.clock) || 10} mnt${Number(t.inc) ? ' +' + Number(t.inc) : ''}</div></div></div>
      <div class="signed"><p><b>${n} terdaftar</b> ${esc(shown) || '<span class="mute">Belum ada pemain.</span>'}</p><a class="btn g" href="#t-${esc(t.id)}" data-tab="players">${I('userplus')} ${setup ? 'Atur pemain' : 'Pemain'}</a></div></div>
    <div class="ft">${setup ? (inside ? `<button class="btn a lg" data-act="start" ${n < 2 ? 'disabled' : ''}>${I('play')} Mulai turnamen</button>` : `<a class="btn a lg" href="#t-${esc(t.id)}" data-tab="players">${I('play')} Mulai turnamen</a>`) : `<a class="btn a lg" href="#t-${esc(t.id)}" data-tab="rounds">${I('play')} Lanjutkan</a>`}
      <span class="sp"></span><button class="btn" data-act="tvdlg" data-id="${esc(t.id)}">${I('tv')} Tampilan TV</button>
      ${setup ? `<button class="btn" data-act="joindlg" data-id="${esc(t.id)}">${I('userplus')} Undang pemain</button>` : `<button class="btn" data-act="sharedlg" data-id="${esc(t.id)}">${I('share')} Bagikan</button>`}</div>
  </div>`;
}

/* ---------- buat turnamen ---------- */
function renderNew() {
  if (DB() && !me()) return top('plus', 'Turnamen baru', '', '', '#') + `<div class="page narrow">${loginCard('Masuk dengan Google untuk membuat turnamen')}</div>`;
  return top('plus', 'Turnamen baru', '', '', '#') + `<div class="page narrow"><form id="createForm" class="card pad fg">
    <div><label class="f" for="cf-name">Nama turnamen</label><input class="in" id="cf-name" required maxlength="80" placeholder="Contoh: Klub Catur FIF 2027-Jan" data-focus></div>
    <div><label class="f">Format</label><div class="opts">
      <label class="opt"><input type="radio" name="fmt" value="swiss" checked><span class="oi">${I('shuffle')}</span><b>Swiss</b><span>Lawan seimbang tiap ronde, tidak ada yang gugur</span></label>
      <label class="opt"><input type="radio" name="fmt" value="rr"><span class="oi">${I('repeat')}</span><b>Round robin</b><span>Semua bertemu semua</span></label>
      <label class="opt"><input type="radio" name="fmt" value="ko"><span class="oi">${I('swords')}</span><b>Sistem gugur</b><span>Bracket eliminasi sampai juara</span></label></div></div>
    <div id="o-swiss"><label class="f" for="cf-rounds">Jumlah ronde</label><input class="in" id="cf-rounds" type="number" min="1" max="20" value="5"><div class="hint">Saran: log₂(jumlah pemain) + 1. Bisa diubah nanti.</div></div>
    <div id="o-rr" class="fg hide">
      <div><label class="f" for="cf-rrmode">Cara bertanding</label><select class="in" id="cf-rrmode">
        <option value="berger">Jadwal otomatis per ronde</option>
        <option value="manual">Pairing manual: panitia menentukan siapa lawan siapa tiap ronde</option>
        <option value="async">Bebas urutan (async): pemain pilih lawan dan waktu sendiri, cocok untuk dosen yang sibuk</option></select></div>
      <label class="check"><input type="checkbox" id="cf-double"> Double round robin (bertemu dua kali, tukar warna)</label>
      <div id="o-dl" class="hide"><label class="f" for="cf-deadline">Batas waktu semua partai (opsional)</label><input class="in" id="cf-deadline" type="date"></div>
    </div>
    <div class="row"><div class="grow"><label class="f" for="cf-clock">Waktu per pemain (menit)</label><input class="in" id="cf-clock" type="number" min="1" max="180" value="10"></div>
      <div class="grow"><label class="f" for="cf-inc">Tambahan per langkah (detik)</label><input class="in" id="cf-inc" type="number" min="0" max="60" value="0"></div></div>
    <div class="row"><div class="grow"><label class="f" for="cf-date">Tanggal</label><input class="in" id="cf-date" type="date"></div>
      <div class="grow"><label class="f" for="cf-place">Tempat</label><input class="in" id="cf-place" maxlength="80" placeholder="Telkom University"></div></div>
    <button class="btn g lg" type="submit">${I('plus')} Buat turnamen</button>
  </form></div>`;
}
function syncNew() {
  const f = $('#createForm'); if (!f) return;
  const fmt = (f.querySelector('input[name=fmt]:checked') || {}).value;
  $('#o-swiss').classList.toggle('hide', fmt !== 'swiss');
  $('#o-rr').classList.toggle('hide', fmt !== 'rr');
  $('#o-dl').classList.toggle('hide', $('#cf-rrmode').value !== 'async');
}

/* ---------- halaman turnamen (panitia) ---------- */
function renderT() {
  const t = S.t;
  if (!t) return top('grid', S.tLoaded === true ? 'Turnamen tidak ditemukan' : 'Memuat…', '', '', '#') + (S.tLoaded === true ? '<div class="page"><div class="empty">Turnamen ini tidak ada atau sudah dihapus.</div></div>' : '<div class="loading"><div class="spin"></div></div>');
  const tabs = [['players', 'users', `Pemain (${t.players.length})`]];
  if (t.format === 'ko') tabs.push(['rounds', 'swords', 'Bracket']);
  else tabs.push(['rounds', 'swords', t.format === 'rr' && t.rrMode === 'async' ? 'Partai' : 'Ronde'], ['standings', 'chart', 'Klasemen']);
  tabs.push(['cert', 'award', 'Sertifikat'], ['settings', 'gear', 'Pengaturan']);
  if (!S.tab || !tabs.find(x => x[0] === S.tab)) S.tab = t.status === 'setup' ? 'players' : t.status === 'done' ? (t.format === 'ko' ? 'rounds' : 'standings') : 'rounds';
  const sub = `<span>${I('cal')} ${esc(t.date ? fmtDate(t.date) : 'Tanpa tanggal')}</span>${t.place ? `<span>${I('map')} ${esc(t.place)}</span>` : ''}<span>${I('shuffle')} ${fmtName(t)}</span><span>${esc(curRoundLabel(t))}</span>`;
  const acts = `<button class="btn gs" data-act="tvdlg" data-id="${esc(t.id)}">${I('tv')} Tampilan TV</button><button class="btn gs" data-act="sharedlg" data-id="${esc(t.id)}">${I('share')} Bagikan</button>`;
  let body;
  if (S.tab === 'players') body = renderPlayers();
  else if (S.tab === 'rounds') body = t.status === 'setup' ? notStarted() : t.format === 'ko' ? renderBracket(true) : (t.format === 'rr' && t.rrMode === 'async') ? renderAsync() : renderRounds();
  else if (S.tab === 'standings') body = `<div class="page">${leaderboardBody(t, S.games, true)}</div>`;
  else if (S.tab === 'cert') body = renderCert();
  else body = renderSettings();
  return `${top('grid', esc(t.name) + ' ' + statusBadge(t), sub, acts, '#')}
    <div class="tabs" role="tablist">${tabs.map(([k, i, l]) => `<button role="tab" data-act="tab" data-v="${k}" aria-selected="${S.tab === k}">${I(i)} ${esc(l)}</button>`).join('')}</div>${body}`;
}
const notStarted = () => `<div class="page narrow"><div class="empty">Turnamen belum dimulai. Atur pemain lalu tekan <b>Mulai turnamen</b> di tab Pemain.</div></div>`;

/* --- pemain --- */
function renderPlayers() {
  const t = S.t, setup = t.status === 'setup', late = t.status === 'running' && t.format === 'swiss';
  const canAdd = setup || late;
  const rows = t.players.map((p, i) => `<div class="prow ${p.withdrawn ? 'wd' : ''}"><div class="av">${esc(initials(p.name))}</div>
    ${setup ? `<div class="grow"><input class="in" aria-label="Nama" data-chg="pname" data-id="${esc(p.id)}" value="${esc(p.name)}" maxlength="60"></div>
      <select class="in" style="width:130px" aria-label="Kategori" data-chg="pgroup" data-id="${esc(p.id)}">${GROUPS.map(g => `<option ${g === p.group ? 'selected' : ''}>${g}</option>`).join('')}</select>
      <input class="in" style="width:96px" type="number" aria-label="Rating" placeholder="Rating" data-chg="prating" data-id="${esc(p.id)}" value="${esc(p.rating || '')}">
      <button class="ibtn" data-act="pdel" data-id="${esc(p.id)}" aria-label="Hapus ${esc(p.name)}">${I('trash')}</button>`
      : `<div class="grow"><b>${esc(p.name)}</b><div class="mute sm">${esc(p.group || '')}${p.rating ? ' · ' + esc(p.rating) : ''}${p.withdrawn ? ' · mundur' : ''}</div></div>
      ${t.format !== 'ko' && t.status === 'running' ? `<button class="btn sm" data-act="pwd" data-id="${esc(p.id)}">${p.withdrawn ? 'Aktifkan lagi' : 'Mundur'}</button>` : ''}`}</div>`).join('');
  return `<div class="page">${setup ? tCard(t, true) + '<div style="height:22px"></div>' : ''}
  <div class="g2"><section class="card pad">
      <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:14px"><h2>Daftar pemain</h2>${setup ? `<span class="mute sm">${esc(startHint(t))}</span>` : ''}</div>
      ${late ? '<p class="mute sm" style="margin-bottom:12px">Pemain terlambat tetap bisa ditambahkan; ia ikut dipasangkan mulai ronde berikutnya dengan skor 0.</p>' : ''}
      <div class="plist">${rows || '<div class="empty">Belum ada pemain. Tambahkan di samping atau ambil dari Pemain saya.</div>'}</div>
    </section>
    ${canAdd ? `<section class="fg">
      <form id="addForm" class="card pad fg"><h3>Tambah pemain</h3>
        <div><label class="f" for="pf-name">Nama</label><input class="in" id="pf-name" required maxlength="60" list="rosterNames" autocomplete="off"><datalist id="rosterNames">${(S.roster || []).map(r => `<option value="${esc(r.name)}">`).join('')}</datalist></div>
        <div class="row"><div class="grow"><label class="f" for="pf-group">Kategori</label><select class="in" id="pf-group">${GROUPS.map(g => `<option>${g}</option>`).join('')}</select></div>
          <div class="grow"><label class="f" for="pf-rating">Rating</label><input class="in" id="pf-rating" type="number" min="0" max="3500" placeholder="opsional"></div></div>
        <button class="btn g" type="submit">${I('plus')} Tambah</button></form>
      <div class="card pad fg"><h3>Cara cepat</h3>
        <button class="btn" data-act="pickroster">${I('users')} Ambil dari Pemain saya (${(S.roster || []).length})</button>
        ${setup ? `<button class="btn" data-act="joindlg" data-id="${esc(t.id)}">${I('userplus')} Link pendaftaran mandiri + QR</button>` : ''}
        <form id="bulkForm" class="fg"><div><label class="f" for="pf-bulk">Tempel banyak nama</label><textarea class="in" id="pf-bulk" placeholder="Satu pemain per baris: Nama, rating, kategori&#10;Pak Andy Maulana Yusuf, 1650, Dosen&#10;Bu Hilya Tsaniya"></textarea></div><button class="btn" type="submit">Tambahkan semua</button></form></div>
    </section>` : ''}</div></div>`;
}
function startHint(t) {
  const n = t.players.length;
  if (t.format === 'swiss') return `Saran ${E.suggestSwissRounds(n)} ronde untuk ${n} pemain.`;
  if (t.format === 'ko') return n >= 2 ? `Bracket ${E.koSize(n)} slot, ${E.koRounds(n)} babak.` : 'Minimal 2 pemain.';
  const g = n * (n - 1) / 2 * (t.double ? 2 : 1);
  return t.rrMode === 'async' ? `${g} partai, bebas urutan.` : `${totalRounds(t)} ronde, ${g} partai.`;
}

/* --- kartu papan (lapor hasil) --- */
function boardCard(g, label, ro) {
  const m = pmap();
  if (!g.b) return `<div class="bc bye"><span class="pill">${esc(label)}</span><div class="half w">${CROWN}<span class="nm">${esc(pname(g.w, m))}</span><span class="tag">BYE · ${fmtPts(g.byePts == null ? 1 : g.byePts)} POIN</span></div></div>`;
  const pts = E.points(g), r = pts ? (pts[0] > pts[1] ? 'w' : pts[1] > pts[0] ? 'b' : 'd') : '';
  const ko = S.t.format === 'ko';
  const wo = ['+-', '-+', '--'].includes(g.res);
  const half = (side, id) => {
    const won = r === side || (ko && g.res === '1/2' && g.tb === side);
    const tag = won ? `<span class="tag">${wo ? 'MENANG WO' : 'MENANG'}</span>` : (r === 'd' ? `<span class="tag d">REMIS</span>` : '');
    const inner = `${CROWN}<span class="nm">${esc(pname(id, m))}</span>${tag}`;
    return ro ? `<div class="half ${side}">${inner}</div>` : `<button class="half ${side}" data-act="win" data-id="${esc(g.id)}" data-v="${side}" aria-label="${esc(pname(id, m))} menang">${inner}</button>`;
  };
  const more = ro ? '' : `<details class="more"><summary aria-label="Opsi lain">${I('more')}</summary><div class="menu">
      <button data-act="setres" data-id="${esc(g.id)}" data-v="+-">Putih menang WO</button><button data-act="setres" data-id="${esc(g.id)}" data-v="-+">Hitam menang WO</button>
      ${ko ? '' : `<button data-act="setres" data-id="${esc(g.id)}" data-v="--">Keduanya tidak hadir</button>`}
      ${!g.res && !ko ? `<button data-act="gswap" data-id="${esc(g.id)}">Tukar warna</button>` : ''}
      ${g.res ? `<button data-act="setres" data-id="${esc(g.id)}" data-v="clear">Kosongkan hasil</button>` : ''}
      ${S.t.format === 'rr' && S.t.rrMode === 'manual' && !g.res ? `<button data-act="gdel" data-id="${esc(g.id)}">Hapus partai ini</button>` : ''}</div></details>`;
  const seg = ro ? '' : `<div class="seg"><button class="sw" data-act="win" data-id="${esc(g.id)}" data-v="w" aria-pressed="${g.res === '1-0' || g.res === '+-'}">PUTIH</button><button class="sd" data-act="win" data-id="${esc(g.id)}" data-v="d" aria-pressed="${g.res === '1/2'}">REMIS</button><button class="sb" data-act="win" data-id="${esc(g.id)}" data-v="b" aria-pressed="${g.res === '0-1' || g.res === '-+'}">HITAM</button></div>`;
  const tb = !ro && ko && g.res === '1/2' && !g.tb ? `<div class="tb">Remis. Siapa lolos lewat partai tiebreak? <button class="btn sm" data-act="tb" data-id="${esc(g.id)}" data-v="w">${esc(pname(g.w, m))}</button><button class="btn sm" data-act="tb" data-id="${esc(g.id)}" data-v="b">${esc(pname(g.b, m))}</button></div>` : '';
  return `<div class="bc ${r ? 'res-' + r : ''}"><span class="pill">${esc(label)}</span>${more}${half('w', g.w)}<span class="vs">VS</span>${half('b', g.b)}${seg}${tb}</div>`;
}

function liveSide(t) {
  const st = E.standings(t.players, S.games, order(t));
  return `<aside class="card live"><div class="hd"><div class="lbl" style="color:var(--ink)">${I('trophy')} Klasemen live</div><div class="mute xs" style="font-weight:700">Diperbarui setiap hasil masuk</div></div>
    <div style="padding:8px 0;max-height:70vh;overflow:auto">${st.map(s => `<div class="lrow"><span class="rk ${s.score || s.games ? 'r' + s.rank : ''}">${s.rank}</span><div class="nm"><b>${esc(s.p.name)}</b><span>${s.wins}M · ${s.draws}R · ${s.losses}K</span></div><span class="pts">${fmtPts(s.score)}</span></div>`).join('')}</div>
    <div style="padding:12px 20px;border-top:1px solid var(--line)"><a class="btn sm" style="width:100%" href="#lb-${esc(tkey(t))}">${I('chart')} Leaderboard publik</a></div></aside>`;
}

function renderRounds() {
  const t = S.t, { byR, max } = roundsInfo();
  const planned = t.format === 'swiss' ? Math.max(t.rounds, max) : max;
  if (S.round == null || (S.round !== 'new' && S.round > max)) S.round = max || (t.rrMode === 'manual' ? 'new' : 1);
  const chips = [];
  for (let r = 1; r <= planned; r++) chips.push(`<button class="rc ${roundDone(byR[r]) ? 'ok' : ''}" data-act="round" data-v="${r}" aria-pressed="${S.round === r}" ${byR[r] ? '' : 'disabled'}>R${r}</button>`);
  if (t.format === 'rr' && t.rrMode === 'manual' && t.status === 'running') chips.push(`<button class="rc" data-act="round" data-v="new" aria-pressed="${S.round === 'new'}">${I('plus')} Ronde baru</button>`);
  let main;
  if (S.round === 'new') main = renderBuilder();
  else {
    let gs = (byR[S.round] || []).slice().sort((a, b) => (a.b ? 0 : 1) - (b.b ? 0 : 1) || (a.board || 0) - (b.board || 0));
    const done = gs.filter(g => g.res).length, real = gs.filter(g => g.b).length, doneReal = gs.filter(g => g.b && g.res).length;
    const shown = S.rfilter === 'open' ? gs.filter(g => !g.res) : gs;
    main = `<div class="filterbar"><div class="seg2"><button data-act="rfilter" data-v="all" aria-pressed="${S.rfilter === 'all'}">Semua papan</button><button data-act="rfilter" data-v="open" aria-pressed="${S.rfilter === 'open'}">Belum selesai (${gs.length - done})</button></div>
        <span class="mute sm">Ketuk nama pemenang, atau REMIS. Ketuk lagi untuk membatalkan.</span></div>
      <div class="boards">${shown.map(g => boardCard(g, g.b ? 'PAPAN ' + (g.board || '') : 'BYE')).join('') || '<div class="empty" style="grid-column:1/-1">Semua hasil ronde ini sudah masuk. 🎉</div>'}</div>
      ${statusBar(doneReal, real, S.round === max)}
      ${roundCta(byR, max)}`;
  }
  return `<div class="page"><div class="rgrid"><div><div class="rchips">${chips.join('')}<span class="sp" style="flex:1"></span>${S.round === max && t.status === 'running' && (t.format === 'swiss' || (t.rrMode === 'manual' && (byR[max] || []).every(g => !g.res))) ? `<button class="btn sm danger" data-act="delround">${I('trash')} Hapus ronde ${max}</button>` : ''}</div>${main}</div>${liveSide(t)}</div></div>`;
}
function statusBar(done, total, cur) {
  const left = total - done;
  return `<div class="status"><span class="ck">${I(left ? 'clock' : 'check')}</span><b>${done}/${total} hasil masuk</b><span class="sp"></span>${left ? `<span class="pl">${left} partai masih berjalan</span>` : `<span class="pl">Ronde lengkap</span>`}</div>`;
}
function roundCta(byR, max) {
  const t = S.t, cur = byR[max] || [], complete = roundDone(cur);
  if (t.status !== 'running' || S.round !== max) return t.status === 'done' ? `<div class="cta"><span class="ce">🏆</span><div class="grow"><h3>Turnamen selesai</h3><p class="mute">Hasil masih bisa dikoreksi; klasemen dan sertifikat ikut diperbarui.</p></div><a class="btn g" href="#lb-${esc(tkey(t))}">${I('chart')} Lihat podium</a></div>` : '';
  if (!complete) return '';
  if (t.format === 'swiss') {
    if (max < t.rounds) return `<div class="cta"><span class="ce">✅</span><div class="grow"><h3>Ronde ${max} selesai!</h3><p class="mute">Semua hasil sudah masuk. Pairing ronde ${max + 1} dibuat otomatis berdasarkan skor.</p></div><button class="btn a lg" data-act="pairnext">${I('play')} Mulai ronde ${max + 1}</button></div>`;
    return `<div class="cta"><span class="ce">🏁</span><div class="grow"><h3>Ronde terakhir selesai!</h3><p class="mute">Umumkan juara dan buka podium.</p></div><button class="btn a lg" data-act="finish">${I('trophy')} Selesaikan & lihat podium</button></div>`;
  }
  const all = S.games.length && S.games.every(g => g.res);
  if (t.rrMode === 'manual') {
    const need = t.players.length * (t.players.length - 1) / 2 * (t.double ? 2 : 1), have = S.games.filter(g => g.b).length;
    if (have < need) return `<div class="cta"><span class="ce">✅</span><div class="grow"><h3>Ronde ${max} selesai!</h3><p class="mute">${have}/${need} pasangan sudah dijadwalkan. Susun ronde berikutnya.</p></div><button class="btn a lg" data-act="round" data-v="new">${I('plus')} Susun ronde ${max + 1}</button></div>`;
  }
  if (all) return `<div class="cta"><span class="ce">🏁</span><div class="grow"><h3>Semua partai selesai!</h3><p class="mute">Umumkan juara dan buka podium.</p></div><button class="btn a lg" data-act="finish">${I('trophy')} Selesaikan & lihat podium</button></div>`;
  const nxt = max + 1; if (byR[nxt]) return `<div class="cta"><span class="ce">✅</span><div class="grow"><h3>Ronde ${max} selesai!</h3></div><button class="btn a lg" data-act="round" data-v="${nxt}">${I('play')} Ke ronde ${nxt}</button></div>`;
  return '';
}

/* builder ronde manual */
const pairKey = (a, b) => [a, b].sort().join('|');
function remainingPairs() {
  const t = S.t, act = t.players.filter(p => !p.withdrawn), cnt = {};
  S.games.forEach(g => { if (g.b) { const k = pairKey(g.w, g.b); cnt[k] = (cnt[k] || 0) + 1; } });
  const lim = t.double ? 2 : 1, out = [];
  for (let i = 0; i < act.length; i++) for (let j = i + 1; j < act.length; j++) if ((cnt[pairKey(act[i].id, act[j].id)] || 0) < lim) out.push([act[i].id, act[j].id]);
  return out;
}
function renderBuilder() {
  const t = S.t, m = pmap(), act = t.players.filter(p => !p.withdrawn);
  if (!S.builder) S.builder = [['', '']];
  const used = new Set(S.builder.flat().filter(Boolean)), rem = remainingPairs(), { max } = roundsInfo();
  const opt = sel => '<option value="">— pilih —</option>' + act.map(p => `<option value="${esc(p.id)}" ${p.id === sel ? 'selected' : ''} ${used.has(p.id) && p.id !== sel ? 'disabled' : ''}>${esc(p.name)}</option>`).join('');
  const free = act.filter(p => !used.has(p.id));
  return `<div class="g2"><section class="card pad fg"><div><h2>Susun ronde ${max + 1}</h2><p class="mute sm" style="margin-top:4px">Tentukan siapa lawan siapa. Kolom kiri main putih. Yang tidak dipasangkan libur di ronde ini.</p></div>
    ${S.builder.map((r, i) => `<div class="row" style="align-items:center"><span class="chip">${i + 1}</span><div class="grow"><select class="in" aria-label="Putih papan ${i + 1}" data-chg="bw" data-i="${i}">${opt(r[0])}</select></div><span class="mute">vs</span><div class="grow"><select class="in" aria-label="Hitam papan ${i + 1}" data-chg="bb" data-i="${i}">${opt(r[1])}</select></div><button class="ibtn" data-act="brm" data-i="${i}" aria-label="Hapus baris">${I('x')}</button></div>`).join('')}
    <div class="row"><button class="btn" data-act="badd">${I('plus')} Papan</button><button class="btn" data-act="bauto">${I('shuffle')} Isi otomatis</button><button class="btn g" data-act="bsave">${I('check')} Simpan ronde ${max + 1}</button></div>
    ${free.length && free.length < act.length ? `<p class="mute sm">Belum dipasangkan: ${free.map(p => esc(p.name)).join(', ')}</p>` : ''}</section>
    <section class="card pad"><h3>Pasangan yang belum bertanding (${rem.length})</h3><div style="max-height:420px;overflow:auto;margin-top:10px">${rem.length ? rem.map(([a, b]) => `<div class="prow" style="margin-bottom:6px"><span class="grow">${esc(pname(a, m))} <span class="mute">vs</span> ${esc(pname(b, m))}</span></div>`).join('') : '<p class="mute">Semua pasangan sudah dijadwalkan.</p>'}</div></section></div>`;
}

/* round robin async */
function renderAsync() {
  const t = S.t, m = pmap(), total = S.games.length, done = S.games.filter(g => g.res).length;
  let gs = S.games.filter(g => g.b);
  if (S.aplayer) gs = gs.filter(g => g.w === S.aplayer || g.b === S.aplayer);
  if (S.rfilter === 'open') gs = gs.filter(g => !g.res);
  if (S.search) { const q = S.search.toLowerCase(); gs = gs.filter(g => (pname(g.w, m) + ' ' + pname(g.b, m)).toLowerCase().includes(q)); }
  gs.sort((a, b) => (a.res ? 1 : 0) - (b.res ? 1 : 0) || (a.res ? (b.at || 0) - (a.at || 0) : a.r - b.r || (a.board || 0) - (b.board || 0)));
  const all = total && done === total;
  return `<div class="page"><div class="rgrid"><div>
    <div class="card pad" style="margin-bottom:18px"><div class="row" style="align-items:center"><div class="grow"><div class="lbl">${I('swords')} Progres partai</div><h2 style="margin:4px 0 10px">${done} dari ${total} selesai</h2><div class="prog"><i style="width:${total ? done / total * 100 : 0}%"></i></div></div>
      ${t.deadline ? `<div><div class="lbl">${I('cal')} Batas waktu</div><b>${esc(fmtDate(t.deadline, true))}</b></div>` : ''}</div>
      <p class="mute sm" style="margin-top:12px">Pemain bebas memilih lawan dan waktu main. Begitu partai selesai, ketuk nama pemenangnya di kartu. Bagikan link agar setiap dosen bisa melapor dari HP.</p></div>
    <div class="filterbar"><select class="in" style="max-width:260px" id="af-player" data-chg="aplayer" aria-label="Pilih pemain"><option value="">Semua pemain</option>${t.players.map(p => `<option value="${esc(p.id)}" ${p.id === S.aplayer ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select>
      <div class="seg2"><button data-act="rfilter" data-v="all" aria-pressed="${S.rfilter === 'all'}">Semua</button><button data-act="rfilter" data-v="open" aria-pressed="${S.rfilter === 'open'}">Belum main</button></div>
      <input class="in" style="max-width:220px" id="af-search" placeholder="Cari nama…" value="${esc(S.search)}" data-inp="search"></div>
    <div class="boards">${gs.map(g => boardCard(g, (g.res ? 'SELESAI' : 'PARTAI') + (t.double ? ' · PUTARAN ' + (g.r > totalRounds(t) / 2 ? 2 : 1) : ''))).join('') || '<div class="empty" style="grid-column:1/-1">Tidak ada partai untuk filter ini.</div>'}</div>
    ${all && t.status === 'running' ? `<div class="cta"><span class="ce">🏁</span><div class="grow"><h3>Semua partai selesai!</h3></div><button class="btn a lg" data-act="finish">${I('trophy')} Selesaikan & lihat podium</button></div>` : ''}
  </div>${liveSide(t)}</div></div>`;
}

/* bracket */
function koData(t, games) {
  const n = t.players.length, R = E.koRounds(n), exp = E.koExpected(n, games), at = {};
  games.forEach(g => at[g.r + ':' + g.slot] = g);
  const cols = [];
  for (let r = 1; r <= R; r++) {
    const slots = E.koSize(n) / Math.pow(2, r), col = [];
    for (let s = 0; s < slots; s++) {
      const g = at[r + ':' + s];
      if (g) col.push(g); else if (r === 1) col.push(null);
      else col.push(Object.assign({ virtual: true }, exp.find(x => x.r === r && x.slot === s)));
    }
    cols.push(col);
  }
  return { R, cols };
}
function koRanking(t, games) {
  const { R, cols } = koData(t, games), out = [];
  const fin = cols[R - 1] && cols[R - 1][0];
  if (fin && !fin.virtual && E.koWinner(fin)) { out.push({ id: E.koWinner(fin), rank: 1, role: 'Juara' }); out.push({ id: E.koLoser(fin), rank: 2, role: 'Runner-up' }); }
  for (let r = R - 1; r >= 1; r--) {
    const losers = cols[r - 1].filter(g => g && !g.virtual).map(E.koLoser).filter(Boolean);
    const rank = Math.pow(2, R - r) + 1;
    losers.forEach(id => out.push({ id, rank, role: r === R - 1 ? 'Semifinalis' : 'Gugur di ' + E.koRoundName(r, R).toLowerCase() }));
  }
  return out;
}
function renderBracket(admin) {
  const t = S.t, m = pmap(), { R, cols } = koData(t, S.games);
  const seed = {}; (t.seeds || []).forEach((id, i) => seed[id] = i + 1);
  const html = cols.map((col, ri) => `<div class="bcol"><h3>${E.koRoundName(ri + 1, R)}</h3><div class="bm">${col.map(g => {
    if (!g) return '<div class="mc" style="visibility:hidden"><div class="p"></div><div class="p"></div></div>';
    const w = E.koWinner(g), canTap = admin && !g.virtual && g.b;
    const row = side => {
      const id = g[side], cls = id ? (w ? (w === id ? 'win' : 'lose') : '') : 'tbd';
      const inner = `<span class="sd">${id ? seed[id] || '' : ''}</span><span class="nm">${id ? esc(pname(id, m)) : (g.virtual ? 'Menunggu pemenang' : 'Bye')}</span>`;
      return canTap ? `<button class="p ${cls}" data-act="kowin" data-id="${esc(g.id)}" data-v="${side}" aria-label="${esc(pname(id, m))} menang">${inner}</button>` : `<div class="p ${cls}">${inner}</div>`;
    };
    const x = canTap ? (g.res === '1/2' && !g.tb ? `<div class="x"><span class="sm" style="width:100%;font-weight:800">Remis. Siapa lolos tiebreak?</span><button class="btn sm" data-act="tb" data-id="${esc(g.id)}" data-v="w">${esc(pname(g.w, m))}</button><button class="btn sm" data-act="tb" data-id="${esc(g.id)}" data-v="b">${esc(pname(g.b, m))}</button></div>`
      : `<div class="x"><button class="btn sm" data-act="kodraw" data-id="${esc(g.id)}">½ Remis</button>${g.res ? `<button class="btn sm" data-act="setres" data-id="${esc(g.id)}" data-v="clear">${I('undo')} Batal</button>` : ''}</div>`) : '';
    return `<div class="mc">${row('w')}${row('b')}${x}</div>`;
  }).join('')}</div></div>`).join('');
  const rk = koRanking(t, S.games);
  const champ = rk.find(x => x.rank === 1);
  return `<div class="${admin ? 'page' : ''}">${champ ? podiumBlock(t, rk.slice(0, 4).map(x => ({ id: x.id, name: pname(x.id, m), rank: x.rank, sub: x.rank === 3 ? 'Semifinalis' : '' })), S.games) + '<div style="height:20px"></div>' : ''}
    ${admin ? `<p class="mute sm" style="margin-bottom:14px">Ketuk nama pemenang. Pemenang otomatis maju ke babak berikutnya. Untuk remis, tekan ½ Remis lalu pilih siapa yang lolos lewat partai tiebreak (blitz/armageddon). Angka kecil = unggulan.</p>` : ''}
    <div class="card pad"><div class="bracket">${html}</div></div></div>`;
}

/* klasemen & podium (dipakai panitia + publik) */
function roundKpi(t) {
  if (t.format === 'rr' && t.rrMode === 'async') return `<div class="kpi"><b>${t.double ? 'Double' : 'Single'}</b><span>ROUND ROBIN</span></div>`;
  if (t.format === 'ko') return '';
  const { max } = roundsInfo(); return `<div class="kpi"><b>${t.status === 'done' ? totalRounds(t) : (max || 0) + '/' + totalRounds(t)}</b><span>${t.status === 'done' ? 'RONDE' : 'RONDE BERJALAN'}</span></div>`;
}
const PODIUM = { hijau: ['Papan hijau', '#203a2a'], malam: ['Biru malam', '#14213d'], marun: ['Marun', '#5a1a2b'], ungu: ['Ungu', '#3b1f5c'], emas: ['Emas gelap', '#4a3510'], arang: ['Arang', '#1f2326'] };
function podiumStyle() {
  const st = S.style || {};
  if (st.podium === 'kustom' && st.podiumBg) return { cls: 'pt-kustom', css: `background-image:linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.45)),url('${st.podiumBg}')` };
  const k = PODIUM[st.podium] ? st.podium : 'hijau';
  return { cls: 'pt-' + k, css: `background-color:${PODIUM[k][1]}` };
}
function podiumBlock(t, top3, games, compact) {
  const [a, b, c] = [top3.find(x => x.rank === 1), top3.find(x => x.rank === 2), top3.filter(x => x.rank === 3)[0] || top3[2]];
  const real = games.filter(g => g.b && g.res).length, draws = games.filter(g => g.res === '1/2').length, totalG = games.filter(g => g.b).length;
  const done = t.status === 'done';
  const step = (x, k, role) => x ? `<div class="step s${k}">${k === 1 ? `<div class="crown">${CROWN}</div>` : ''}<div class="med">${k === 1 ? '🏆' : k === 2 ? '🥈' : '🥉'}</div><div class="nm">${esc(x.name)}</div><div class="role">${role}</div><div class="pp">${esc(x.sub || '')}</div><div class="blk">${k}</div></div>` : `<div class="step s${k}"><div class="blk" style="opacity:.3">${k}</div></div>`;
  const ps = podiumStyle();
  return `<div class="podium fold ${compact ? 'compact' : ''} ${compact && isF('pod') ? 'folded' : ''} ${ps.cls}" style="${ps.css}"><div class="ph">${compact ? fbtn('pod') : ''}<div class="grow"><div class="lbl">${I('trophy')} ${done ? 'Podium' : 'Sementara memimpin'}</div><h2>${a ? esc(a.name) + (done ? ' juara!' : ' memimpin') : 'Menunggu hasil pertama'}</h2></div>
    <div class="kpis fb"><div class="kpi"><b>${t.players.length}</b><span>PEMAIN</span></div>${roundKpi(t)}<div class="kpi" title="Partai yang sudah ada hasilnya dari seluruh partai"><b>${real}/${totalG}</b><span>PARTAI SELESAI</span></div></div></div>
    <div class="steps fb">${step(b, 2, 'RUNNER-UP')}${step(a, 1, 'JUARA')}${step(c, 3, 'PERINGKAT 3')}</div></div>`;
}
function crossHtml(st, games, extra) {
  const X = crossData(st, games);
  const cell = v => v === null ? '' : esc(v);
  return `<div class="card pad fold ${isF('cross') ? 'folded' : ''}" style="${extra || ''}"><div class="row fh" style="justify-content:space-between;align-items:center;flex-wrap:nowrap"><h3>Tabel silang <span class="mute xs legend"><span class="cw">♔ P</span> putih · <span class="cb">♚ H</span> hitam</span></h3>
      <span class="row" style="gap:8px;align-items:center;flex-wrap:nowrap"><button class="btn sm" data-act="xlsx">${I('dl')} Excel</button>${fbtn('cross')}</span></div><div class="scroll fb" style="margin-top:10px"><table class="cross"><thead><tr><th class="nm" rowspan="2">Pemain</th>${st.map((s, i) => `<th colspan="2" class="op">${i + 1}</th>`).join('')}<th rowspan="2">Poin</th></tr>
      <tr>${st.map(() => '<th class="cw">P</th><th class="cb">H</th>').join('')}</tr></thead><tbody>
      ${X.map((r, i) => `<tr><td class="nm">${i + 1}. ${esc(r.name)}</td>${r.cells.map(c => c.self ? '<td class="self" colspan="2"></td>' : `<td class="cw">${cell(c.w)}</td><td class="cb">${cell(c.b)}</td>`).join('')}<td><b>${fmtPts(r.score)}</b></td></tr>`).join('')}</tbody></table></div></div>`;
}
/* tabel silang per warna: untuk tiap pasangan, hasil pemain baris saat putih (w) dan saat hitam (b) */
function crossData(st, games) {
  const val = (g, asW) => { const p = E.points(g); if (!p) return null; const v = asW ? p[0] : p[1]; return fmtPts(v) || '0'; };
  return st.map(s => ({ id: s.id, name: s.p.name, score: s.score, cells: st.map(o => {
    if (o.id === s.id) return { self: true };
    const asW = games.filter(g => g.w === s.id && g.b === o.id).map(g => val(g, true)).filter(v => v !== null);
    const asB = games.filter(g => g.b === s.id && g.w === o.id).map(g => val(g, false)).filter(v => v !== null);
    return { w: asW.length ? asW.join(' ') : null, b: asB.length ? asB.join(' ') : null };
  }) }));
}
async function exportXlsx(t, games) {
  await loadScript(LIBS.xlsx);
  const st = E.standings(t.players, games, order(t)), X = crossData(st, games), n = st.length;
  const thin = { style: 'thin', color: { rgb: 'C9D3CC' } }, border = { top: thin, bottom: thin, left: thin, right: thin };
  const W = { fill: { fgColor: { rgb: 'FFFFFF' } }, font: { color: { rgb: '1D2A22' }, bold: true }, alignment: { horizontal: 'center' }, border };
  const B = { fill: { fgColor: { rgb: '2B2F2C' } }, font: { color: { rgb: 'FFFFFF' }, bold: true }, alignment: { horizontal: 'center' }, border };
  const H = { fill: { fgColor: { rgb: '1F7A4D' } }, font: { color: { rgb: 'FFFFFF' }, bold: true }, alignment: { horizontal: 'center', vertical: 'center' }, border };
  const SELF = { fill: { fgColor: { rgb: 'D9DED9' } }, border };
  const c = (v, st) => ({ v: v === null || v === undefined ? '' : v, t: typeof v === 'number' ? 'n' : 's', s: st });
  const toNum = v => v === null ? '' : v.split(' ').reduce((a, x) => a + (x === '½' ? 0.5 : x.endsWith('½') ? parseFloat(x) + 0.5 : parseFloat(x) || 0), 0);
  const title = [c(t.name, { font: { bold: true, sz: 14 } })];
  const sub = [c([t.date ? fmtDate(t.date, true) : '', t.place, fmtName(t)].filter(Boolean).join(' · '), { font: { italic: true, color: { rgb: '5B6B60' } } })];
  const h1 = [c('No', H), c('Pemain', H)], h2 = [c('', H), c('', H)];
  st.forEach((s, i) => { h1.push(c(i + 1, H), c('', H)); h2.push(c('Putih', W), c('Hitam', B)); });
  h1.push(c('Poin', H), c('M', H), c('R', H), c('K', H), c('Buchholz', H), c('SB', H)); h2.push(c('', H), c('', H), c('', H), c('', H), c('', H), c('', H));
  const rows = X.map((r, i) => { const s = st[i]; const row = [c(i + 1, { alignment: { horizontal: 'center' }, border }), c(r.name, { font: { bold: true }, border })];
    r.cells.forEach(x => { if (x.self) row.push(c('', SELF), c('', SELF)); else row.push(c(x.w === null ? '' : (x.w.includes(' ') ? x.w : toNum(x.w)), W), c(x.b === null ? '' : (x.b.includes(' ') ? x.b : toNum(x.b)), B)); });
    row.push(c(s.score, Object.assign({}, W, { font: { bold: true } })), c(s.wins, W), c(s.draws, W), c(s.losses, W), c(s.bh, W), c(s.sb, W)); return row; });
  const aoa = [title, sub, [], h1, h2].concat(rows, [[], [c('Putih = hasil pemain baris saat memegang bidak putih; Hitam = saat memegang bidak hitam. 1 = menang, ½ = remis, 0 = kalah.', { font: { italic: true, color: { rgb: '5B6B60' } } })]]);
  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws['!merges'] = [{ s: { r: 3, c: 0 }, e: { r: 4, c: 0 } }, { s: { r: 3, c: 1 }, e: { r: 4, c: 1 } }].concat(st.map((_, i) => ({ s: { r: 3, c: 2 + i * 2 }, e: { r: 3, c: 3 + i * 2 } })), [0, 1, 2, 3, 4, 5].map(k => ({ s: { r: 3, c: 2 + n * 2 + k }, e: { r: 4, c: 2 + n * 2 + k } })));
  ws['!cols'] = [{ wch: 5 }, { wch: 26 }].concat(Array(n * 2).fill({ wch: 6 }), [{ wch: 7 }, { wch: 5 }, { wch: 5 }, { wch: 5 }, { wch: 9 }, { wch: 7 }]);
  ws['!freeze'] = { xSplit: 2, ySplit: 5 };
  const ks = [['Peringkat', 'Nama', 'Kategori', 'Rating', 'Poin', 'Main', 'Menang', 'Remis', 'Kalah', 'Buchholz', 'Sonneborn-Berger']].concat(st.map(s => [s.rank, s.p.name, s.p.group || '', s.p.rating || '', s.score, s.games, s.wins, s.draws, s.losses, s.bh, s.sb]));
  const ws2 = XLSX.utils.aoa_to_sheet(ks); ws2['!cols'] = [{ wch: 10 }, { wch: 26 }, { wch: 12 }, { wch: 8 }, { wch: 7 }, { wch: 7 }, { wch: 8 }, { wch: 7 }, { wch: 7 }, { wch: 10 }, { wch: 16 }];
  ks[0].forEach((_, i) => { const a = XLSX.utils.encode_cell({ r: 0, c: i }); ws2[a].s = H; });
  const m = pmap();
  const ps = [['Ronde', 'Papan', 'Putih', 'Hitam', 'Hasil']].concat(games.filter(g => g.b).sort((a, b) => a.r - b.r || (a.board || 0) - (b.board || 0)).map(g => [g.r, g.board || '', pname(g.w, m), pname(g.b, m), g.res ? ({ '1/2': '½-½', '+-': '1-0 (WO)', '-+': '0-1 (WO)', '--': '0-0 (WO)' }[g.res] || g.res) : 'belum']));
  const ws3 = XLSX.utils.aoa_to_sheet(ps); ws3['!cols'] = [{ wch: 7 }, { wch: 7 }, { wch: 26 }, { wch: 26 }, { wch: 10 }];
  ps[0].forEach((_, i) => { ws3[XLSX.utils.encode_cell({ r: 0, c: i })].s = H; });
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Tabel silang'); XLSX.utils.book_append_sheet(wb, ws2, 'Klasemen'); XLSX.utils.book_append_sheet(wb, ws3, 'Partai');
  XLSX.writeFile(wb, (t.name || 'turnamen').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-') + '.xlsx');
}
function standingsBlock(t, games, admin) {
  if (!t.players.length) return '<div class="empty">Belum ada pemain.</div>';
  const st = E.standings(t.players, games, order(t)), m = pmap();
  const R = Math.max(roundsInfo(games).max, t.format === 'swiss' ? 0 : 0);
  const async = t.format === 'rr' && t.rrMode === 'async';
  const q = (S.search || '').toLowerCase();
  const rows = st.filter(s => !q || s.p.name.toLowerCase().includes(q)).map(s => {
    const rr = async ? [] : playerRounds(s.id, games, R);
    const open = S.open.has(s.id), rk = (s.score || s.games) && s.rank <= 3 ? 'r' + s.rank : '';
    const mine = games.filter(g => g.b && (g.w === s.id || g.b === s.id)).sort((a, b) => a.r - b.r);
    const gh = open ? `<div class="gh"><div class="lbl" style="margin-top:10px">Riwayat partai</div><div class="mute sm" style="font-weight:700;margin-top:4px">Total skor lawan <b style="color:var(--ink)">${fmtPts(s.bh)}</b> · Skor lawan yang dikalahkan <b style="color:var(--ink)">${fmtPts(s.sb)}</b></div>
      <div class="ghg">${mine.map(g => { const w = g.w === s.id, pts = E.points(g); const k = !pts ? 'N' : (w ? pts[0] - pts[1] : pts[1] - pts[0]) > 0 ? 'W' : (w ? pts[0] - pts[1] : pts[1] - pts[0]) < 0 ? 'L' : 'D';
        return `<div class="gi"><span class="r">${async ? '' : 'R'}${async ? (g.res ? '✓' : '·') : g.r}</span><div class="o"><span>${w ? '♔ putih' : '♚ hitam'}</span><b>${esc(pname(w ? g.b : g.w, m))}</b></div><span class="res ${k}">${{ W: 'MENANG', L: 'KALAH', D: 'REMIS', N: 'BELUM' }[k]}</span></div>`; }).join('') || '<span class="mute">Belum ada partai.</span>'}</div></div>` : '';
    return `<div class="srow ${rk} ${open ? 'open' : ''}"><button class="sh" data-act="srow" data-id="${esc(s.id)}" aria-expanded="${open}"><span class="rk">${s.rank}</span><span class="nm"><b>${esc(s.p.name)}</b><span>${s.wins} menang, ${s.draws} remis, ${s.losses} kalah${s.p.withdrawn ? ' · mundur' : ''}</span></span>
      ${rr.length ? `<span class="rr">${rr.map(([k, l]) => `<i class="${k}" title="${k}">${l}</i>`).join('')}</span>` : ''}<span class="bp"><b>${fmtPts(s.score)}</b><span>POIN</span></span><span class="chev">${I('chev')}</span></button>${gh}</div>`;
  }).join('');
  const top3 = st.filter(s => s.score || s.games).slice(0, 3).map(s => ({ id: s.id, name: s.p.name, rank: s.rank, sub: fmtPts(s.score) + ' poin' }));
  const tie = tieExplain(t, st);
  const cross = t.format === 'rr' ? crossHtml(st, games, 'margin-top:20px') : '';
  const summary = `<div class="card pad"><div class="lbl">${I('file')} Ringkasan</div><div class="sumg">
      <div><div class="lbl">${I('cal')} Tanggal</div><b>${esc(t.date ? fmtDate(t.date) : '–')}</b></div><div><div class="lbl">${I('map')} Tempat</div><b>${esc(t.place || '–')}</b></div>
      <div><div class="lbl">${I('shuffle')} Sistem</div><b>${fmtName(t)}</b></div><div><div class="lbl">${I('clock')} Waktu</div><b>${Number(t.clock) || 10} mnt${Number(t.inc) ? ' +' + t.inc + 'd' : ''}</b></div>
      <div><div class="lbl">${I('users')} Pemain</div><b>${t.players.length}</b></div><div><div class="lbl">${I('repeat')} Ronde</div><b>${totalRounds(t)}</b></div>
      <div><div class="lbl">${I('swords')} Partai</div><b>${games.filter(g => g.b && g.res).length}/${games.filter(g => g.b).length}</b></div><div><div class="lbl">${I('scale')} Menang/remis</div><b>${games.filter(g => g.b && g.res && g.res !== '1/2').length} / ${games.filter(g => g.res === '1/2').length}</b></div></div></div>
    ${tie.length ? `<div class="tbx"><div class="ic">${I('scale')}</div><div><div class="lbl">Penentu peringkat</div>${tie.slice(0, 5).map(l => `<p>${esc(l)}</p>`).join('')}${tie.length > 5 ? `<p>Ditambah ${tie.length - 5} kelompok poin sama lainnya.</p>` : ''}</div></div>` : ''}
    ${admin ? `<button class="btn" style="width:100%;margin-top:16px" data-act="copystand">${I('copy')} Salin klasemen (teks)</button>` : ''}`;
  return `${podiumBlock(t, top3, games)}<div style="height:24px"></div><div class="lgrid"><div>
    <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:12px"><div><h2>${t.status === 'done' ? 'Klasemen akhir' : 'Klasemen'}</h2><p class="mute sm">Ketuk pemain untuk melihat semua partainya</p></div><input class="in" style="max-width:260px" id="st-search" placeholder="Cari pemain…" value="${esc(S.search)}" data-inp="search"></div>
    ${rows}${cross}</div><aside>${summary}</aside></div>`;
}

/* --- pengaturan --- */
function renderSettings() {
  const t = S.t;
  return `<div class="page narrow"><div class="g2"><form id="setForm" class="card pad fg"><h2>Pengaturan</h2>
    <div><label class="f" for="sf-name">Nama turnamen</label><input class="in" id="sf-name" maxlength="80" value="${esc(t.name)}" required></div>
    <div class="row"><div class="grow"><label class="f" for="sf-date">Tanggal</label><input class="in" id="sf-date" type="date" value="${esc(t.date || '')}"></div><div class="grow"><label class="f" for="sf-place">Tempat</label><input class="in" id="sf-place" maxlength="80" value="${esc(t.place || '')}"></div></div>
    <div class="row"><div class="grow"><label class="f" for="sf-clock">Waktu (menit)</label><input class="in" id="sf-clock" type="number" min="1" max="180" value="${esc(t.clock || 10)}"></div><div class="grow"><label class="f" for="sf-inc">Tambahan (detik)</label><input class="in" id="sf-inc" type="number" min="0" max="60" value="${esc(t.inc || 0)}"></div></div>
    ${t.format === 'swiss' ? `<div class="row"><div class="grow"><label class="f" for="sf-rounds">Jumlah ronde</label><input class="in" id="sf-rounds" type="number" min="1" max="20" value="${t.rounds}"></div><div class="grow"><label class="f" for="sf-bye">Poin bye</label><select class="in" id="sf-bye"><option value="1" ${t.byePts !== 0.5 ? 'selected' : ''}>1 poin</option><option value="0.5" ${t.byePts === 0.5 ? 'selected' : ''}>½ poin</option></select></div></div>` : ''}
    ${t.format === 'rr' && t.rrMode === 'async' ? `<div><label class="f" for="sf-deadline">Batas waktu</label><input class="in" id="sf-deadline" type="date" value="${esc(t.deadline || '')}"></div>` : ''}
    <div><label class="f" for="sf-slug">Alamat link</label><div class="slugin"><span>${esc(BASE().replace(/^https?:\/\//, ''))}#lb-</span><input class="in" id="sf-slug" maxlength="50" value="${esc(t.slug || '')}" placeholder="${esc(slugify(t.name))}"></div><p class="mute xs" style="margin-top:4px">Huruf kecil, angka, dan tanda hubung. Link lama dengan kode acak tetap bisa dibuka.</p></div>
    ${DB() ? `<div><label class="f" for="sf-editors">Panitia tambahan (email Gmail, pisahkan dengan koma)</label><input class="in" id="sf-editors" placeholder="kosongkan bila hanya kamu" value="${esc((t.editors || []).join(', '))}" ${isOwner(t) ? '' : 'disabled'}><p class="mute xs" style="margin-top:4px">Pembuat: ${esc(t.ownerEmail || '-')}. Panitia boleh mencatat hasil dan mengatur turnamen, tetapi tidak bisa menghapusnya.</p></div>` : ''}
    <button class="btn g" type="submit">${I('check')} Simpan</button></form>
  <section class="card pad fg"><h3>Background leaderboard</h3><p class="mute sm">Gambar latar untuk halaman leaderboard publik dan tampilan TV turnamen ini.</p>
    ${S.style && S.style.bg ? `<div class="bgprev" style="background-image:url('${S.style.bg}')"></div>` : ''}
    <div class="row"><label class="btn" style="flex:1">${I('upload')} ${S.style && S.style.bg ? 'Ganti gambar' : 'Unggah gambar'}<input type="file" accept="image/*" data-file="lbbg" hidden></label>${S.style && S.style.bg ? `<button class="btn" data-act="lbbgclr">${I('trash')} Hapus</button>` : ''}</div>
    ${S.style && S.style.bg ? `<label class="f" for="lb-dim">Gelapkan gambar: <b>${S.style.dim ?? 35}%</b></label><input id="lb-dim" type="range" min="0" max="80" step="5" value="${S.style.dim ?? 35}" data-lbstyle="dim">
    <label class="row" style="gap:8px;font-weight:700"><input type="checkbox" data-lbstyle="tv" ${S.style.tv !== false ? 'checked' : ''}> Pakai juga di tampilan TV</label>
    <a class="btn sm" href="#lb-${esc(tkey(t))}" target="_blank">${I('eye')} Lihat hasilnya</a>` : ''}</section>
  <section class="card pad fg"><h3>Background podium (3 besar)</h3><p class="mute sm">Dipakai di tab Klasemen, leaderboard publik, dan tampilan TV.</p>
    <div class="ptpl">${Object.entries(PODIUM).map(([k, [l, c]]) => `<button class="ptb ${((S.style || {}).podium || 'hijau') === k ? 'on' : ''}" data-act="ptpl" data-v="${k}" style="background:${c}" aria-label="${l}"><span>${l}</span></button>`).join('')}
      ${(S.style || {}).podiumBg ? `<button class="ptb ${(S.style || {}).podium === 'kustom' ? 'on' : ''}" data-act="ptpl" data-v="kustom" style="background:url('${S.style.podiumBg}') center/cover"><span>Gambar sendiri</span></button>` : ''}</div>
    <div class="row"><label class="btn" style="flex:1">${I('upload')} ${(S.style || {}).podiumBg ? 'Ganti gambar podium' : 'Unggah gambar podium'}<input type="file" accept="image/*" data-file="podbg" hidden></label>${(S.style || {}).podiumBg ? `<button class="btn" data-act="podbgclr">${I('trash')} Hapus</button>` : ''}</div></section>
  <section class="card pad fg"><h3>Status turnamen</h3>
    ${t.status === 'running' ? `<button class="btn a" data-act="finish">${I('flag')} Selesaikan sekarang</button><button class="btn danger" data-act="reset">${I('undo')} Kembali ke ronde 1 (hapus semua hasil)</button>` : ''}
    ${t.status === 'done' ? `<button class="btn" data-act="reopen">${I('play')} Buka kembali</button>` : ''}
    <button class="btn" data-act="dup" data-id="${esc(t.id)}">${I('copy')} Duplikat dengan pemain yang sama</button>
    ${isOwner(t) ? `<button class="btn danger" data-act="tdel" data-id="${esc(t.id)}">${I('trash')} Hapus turnamen</button>` : ''}
    <p class="mute sm">${Store.mode === 'db' ? 'Data tersimpan bersama: semua orang yang membuka link melihat data yang sama.' : 'Mode lokal: data hanya tersimpan di browser ini.'}</p></section></div></div>`;
}

/* ---------- sertifikat ---------- */
const certCfg = () => Object.assign(C.defaults(), S.cert || {});
function certRecipients(t, games, cfg) {
  const m = pmap(); let list;
  if (t.format === 'ko') {
    const rk = koRanking(t, games), seen = new Set(rk.map(x => x.id));
    list = rk.map(x => ({ id: x.id, rank: x.rank })).concat(t.players.filter(p => !seen.has(p.id)).map(p => ({ id: p.id, rank: t.players.length })));
    list.forEach(x => { const s = games.filter(g => g.b && (g.w === x.id || g.b === x.id) && E.koWinner(g) === x.id).length; x.score = s + ' menang'; });
  } else {
    list = E.standings(t.players, games, order(t)).map(s => ({ id: s.id, rank: s.rank, score: fmtPts(s.score) + ' poin', wins: s.wins, draws: s.draws, losses: s.losses }));
  }
  const year = (t.date || new Date().getFullYear() + '').slice(0, 4);
  return list.map((x, i) => {
    const ov = (cfg.overrides || {})[x.id] || {};
    const winner = x.rank <= (Number(cfg.winners) || 0);
    const rankTitle = ov.title || (x.rank <= 3 ? 'Juara ' + x.rank : 'Juara Harapan ' + (x.rank - 3));
    return { id: x.id, name: ov.name || pname(x.id, m), rank: x.rank, rankTitle, winner, score: x.score, tournament: t.name, date: t.date ? fmtDate(t.date, true).replace(/^\w+, /, '') : '', place: t.place || '', format: fmtName(t), certNo: `CF-${year}-${t.id.slice(-4).toUpperCase()}-${String(i + 1).padStart(2, '0')}`, stats: x.wins != null ? `${x.wins}M ${x.draws}R ${x.losses}K` : '' };
  });
}
function renderCert() {
  const t = S.t, cfg = certCfg(), recs = certRecipients(t, S.games, cfg);
  const excluded = new Set(cfg.excluded || []);
  if (!S.certPrev || !recs.find(r => r.id === S.certPrev)) S.certPrev = recs[0] && recs[0].id;
  const shown = S.certFilter === 'podium' ? recs.filter(r => r.winner) : recs;
  const nSel = recs.filter(r => !excluded.has(r.id)).length;
  const tplColors = { royal_marun: '#6b1d2f,#c9a03a', royal_hijau: '#16503a,#c9a03a', klasik_biru: '#f3f6fb,#1c3f7a', modern_ungu: '#5a2d8c,#ffffff', royal: '#1c2f5a,#c9a03a', klasik: '#fbf7ec,#b8892b', modern: '#1f7a4a,#ffffff', esports: '#0b1611,#3ef08a', kustom: '#eef1ed,#9aa69e' };
  const fld = (id, label, val, type) => `<div><label class="f" for="${id}">${label}</label>${type === 'ta' ? `<textarea class="in" id="${id}" data-cert="${id.slice(3)}" rows="3">${esc(val)}</textarea>` : `<input class="in" id="${id}" data-cert="${id.slice(3)}" value="${esc(val)}" ${type ? `type="${type}"` : ''}>`}</div>`;
  return `<div class="page"><div class="cgrid">
    <div class="card cprev"><canvas id="certCanvas" width="2000" height="1414" aria-label="Pratinjau sertifikat"></canvas>${t.status !== 'done' ? '<p class="mute sm" style="margin-top:12px">Turnamen belum selesai: peringkat di sertifikat masih sementara.</p>' : ''}</div>
    <div class="fg">
      <div class="card pad"><button class="btn g lg" style="width:100%" data-act="certpdf" ${nSel ? '' : 'disabled'}>${I('file')} Unduh PDF, ${nSel} pemain</button>
        <div class="dl"><button class="png" data-act="certpng">${I('dl')} PNG</button><button class="shr" data-act="sharedlg" data-id="${esc(t.id)}">${I('share')} Bagikan</button><button class="zip" data-act="certzip" ${nSel ? '' : 'disabled'}>${I('box')} ZIP</button></div></div>
      <div class="card pad"><h3 style="margin-bottom:12px">Desain sertifikat</h3>
        <div class="tpls">${Object.entries(C.TEMPLATES).map(([k, l]) => `<button class="tpl" data-act="certtpl" data-v="${k}" aria-pressed="${cfg.template === k}"><i style="background:linear-gradient(135deg,${tplColors[k]})"></i>${esc(l.split(' (')[0])}</button>`).join('')}</div>
        <div class="fg" style="margin-top:14px">
          <div class="row"><div class="grow"><label class="f" for="cc-accent">Warna utama</label><input class="in" id="cc-accent" data-cert="accent" type="color" value="${esc(cfg.accent)}" style="padding:4px;height:46px"></div>
            <div class="grow"><label class="f" for="cc-winners">Jumlah juara</label><select class="in" id="cc-winners" data-cert="winners">${[0, 1, 2, 3, 4, 5, 6].map(n => `<option value="${n}" ${Number(cfg.winners) === n ? 'selected' : ''}>${n === 0 ? 'Semua peserta' : 'Top ' + n}</option>`).join('')}</select></div></div>
          <div class="row"><label class="btn sm" style="flex:1">${I('upload')} Logo<input type="file" accept="image/*" data-file="logo" hidden></label>${cfg.logo ? `<button class="btn sm" data-act="certclr" data-v="logo">Hapus logo</button>` : ''}
            ${cfg.template === 'kustom' ? `<label class="btn sm" style="flex:1">${I('upload')} ${cfg.bg ? 'Ganti latar' : 'Latar desain'}<input type="file" accept="image/*" data-file="bg" hidden></label>${cfg.bg ? `<button class="btn sm" data-act="certclr" data-v="bg">${I('trash')} Hapus latar</button>` : ''}` : ''}</div>
          ${cfg.template === 'kustom' ? `<div class="hint">Unggah desain sertifikat Anda sendiri (A4 lanskap, misalnya dari Canva) tanpa nama; teks ditimpa otomatis.</div><div><label class="f" for="cc-textColor">Warna teks</label><input class="in" id="cc-textColor" data-cert="textColor" type="color" value="${esc(cfg.textColor)}" style="padding:4px;height:46px"></div>` : ''}
          <div><label class="f" for="cc-nameY">Geser posisi nama</label><input id="cc-nameY" data-cert="nameY" type="range" min="-120" max="160" step="10" value="${esc(cfg.nameY)}" style="width:100%;accent-color:var(--g)"></div>
          <div class="row" style="align-items:center;gap:10px"><label class="f" style="margin:0">Jumlah penanda tangan</label><div class="seg2">${[1, 2].map(n => `<button class="${(cfg.signerCount || 2) === n ? 'on' : ''}" data-act="certsig" data-v="${n}">${n}</button>`).join('')}</div></div>
          <div class="row"><div class="grow"><label class="f" for="cc-s0n">Penanda tangan${(cfg.signerCount || 2) === 2 ? ' 1' : ''}</label><input class="in" id="cc-s0n" data-sig="0.name" value="${esc(cfg.signers[0] && cfg.signers[0].name)}" placeholder="Nama"><input class="in" style="margin-top:6px" id="cc-s0r" data-sig="0.role" value="${esc(cfg.signers[0] && cfg.signers[0].role)}" placeholder="Jabatan"></div>
            <div class="grow" ${(cfg.signerCount || 2) === 1 ? 'hidden' : ''}><label class="f" for="cc-s1n">Penanda tangan 2</label><input class="in" id="cc-s1n" data-sig="1.name" value="${esc(cfg.signers[1] && cfg.signers[1].name)}" placeholder="Nama"><input class="in" style="margin-top:6px" id="cc-s1r" data-sig="1.role" value="${esc(cfg.signers[1] && cfg.signers[1].role)}" placeholder="Jabatan"></div></div>
          <details class="acc"><summary>Teks sertifikat</summary><div class="fg">
            ${fld('cc-heading', 'Judul', cfg.heading)}${fld('cc-winTitle', 'Subjudul juara', cfg.winTitle)}${fld('cc-partTitle', 'Subjudul peserta', cfg.partTitle)}${fld('cc-intro', 'Kalimat pembuka', cfg.intro)}
            ${fld('cc-winBody', 'Isi untuk juara', cfg.winBody, 'ta')}${fld('cc-partBody', 'Isi untuk peserta', cfg.partBody, 'ta')}${fld('cc-org', 'Penyelenggara (kaki sertifikat)', cfg.org)}
            <div class="hint">Kata kunci: {nama} {peringkat} {turnamen} {tanggal} {tempat} {poin} {format}</div>
            <button class="btn sm" data-act="certreset">${I('undo')} Kembalikan teks bawaan</button></div></details>
        </div></div>
      <div class="card pad"><div class="row" style="justify-content:space-between;align-items:center;margin-bottom:12px"><div><h3>Pemain</h3><span class="mute sm">${nSel} dari ${recs.length} disertakan</span></div>
        <div class="seg2"><button data-act="certfilter" data-v="all" aria-pressed="${S.certFilter === 'all'}">Semua</button><button data-act="certfilter" data-v="podium" aria-pressed="${S.certFilter === 'podium'}">Juara</button></div></div>
        ${shown.map(r => `<div class="crow ${r.id === S.certPrev ? 'on' : ''}"><input type="checkbox" aria-label="Sertakan ${esc(r.name)}" data-chg="certinc" data-id="${esc(r.id)}" ${excluded.has(r.id) ? '' : 'checked'}>
          <span class="md ${r.rank <= 3 ? 'm' + r.rank : ''}">${r.rank}</span><div class="grow"><b>${esc(r.name)}</b><span>${r.winner ? esc(r.rankTitle) + ' · ' : ''}${esc(r.score || '')}</span></div>
          <button class="ibtn" data-act="certprev" data-id="${esc(r.id)}" aria-label="Pratinjau ${esc(r.name)}">${I('eye')}</button><button class="ibtn" data-act="certedit" data-id="${esc(r.id)}" aria-label="Ubah ${esc(r.name)}">${I('edit')}</button></div>`).join('')}
      </div></div></div></div>`;
}
let certTimer = 0, certSaveTimer = 0;
function drawCertPreview() {
  clearTimeout(certTimer);
  certTimer = setTimeout(async () => {
    const cv = $('#certCanvas'); if (!cv || !S.t) return;
    const cfg = certCfg(), r = certRecipients(S.t, S.games, cfg).find(x => x.id === S.certPrev);
    if (!r) return;
    await C.draw(cv, cfg, r);
  }, 60);
}
function certPatch(p) {
  S.cert = Object.assign(certCfg(), p);
  drawCertPreview();
  clearTimeout(certSaveTimer);
  certSaveTimer = setTimeout(() => save(Store.set('tournaments/' + S.t.id + '/meta/cert', S.cert)).catch(() => {}), 600);
}
async function certImages(type) {
  const cfg = certCfg(), ex = new Set(cfg.excluded || []);
  const recs = certRecipients(S.t, S.games, cfg).filter(r => !ex.has(r.id));
  const out = [], cv = document.createElement('canvas');
  for (const [i, r] of recs.entries()) {
    toast(`Membuat sertifikat ${i + 1}/${recs.length}…`);
    await C.draw(cv, cfg, r);
    out.push({ r, w: cv.width, h: cv.height, data: type === 'png' ? await new Promise(ok => cv.toBlob(ok, 'image/png')) : cv.toDataURL('image/jpeg', 0.9) });
  }
  return out;
}

/* ---------- Pemain saya ---------- */
function renderRoster() {
  if (DB() && !me()) return top('users', 'Pemain saya') + `<div class="page narrow">${loginCard('Masuk untuk melihat daftar pemain kamu')}</div>`;
  const list = (S.roster || []).filter(mineR).slice().sort((a, b) => a.name.localeCompare(b.name));
  const q = S.search.toLowerCase(), shown = q ? list.filter(r => r.name.toLowerCase().includes(q)) : list;
  const count = {}; (S.tournaments || []).forEach(t => t.players.forEach(p => { const k = p.name.toLowerCase(); count[k] = (count[k] || 0) + 1; }));
  return top('users', 'Pemain saya', `${list.length} pemain tersimpan`, `<label class="btn">${I('upload')} Impor CSV<input type="file" accept=".csv,text/csv,text/plain" data-file="csv" hidden></label><button class="btn" data-act="csvout">${I('dl')} Ekspor CSV</button>`) + `<div class="page"><div class="g2">
    <section class="card pad"><div class="row" style="margin-bottom:14px"><input class="in grow" id="ro-search" placeholder="Cari pemain…" value="${esc(S.search)}" data-inp="search"></div>
      <div class="plist">${shown.map(r => `<div class="prow"><div class="av">${esc(initials(r.name))}</div><div class="grow"><input class="in" aria-label="Nama" data-rchg="name" data-id="${esc(r.id)}" value="${esc(r.name)}"></div>
        <select class="in" style="width:130px" aria-label="Kategori" data-rchg="group" data-id="${esc(r.id)}">${GROUPS.map(g => `<option ${g === r.group ? 'selected' : ''}>${g}</option>`).join('')}</select>
        <input class="in" style="width:96px" type="number" placeholder="Rating" aria-label="Rating" data-rchg="rating" data-id="${esc(r.id)}" value="${esc(r.rating || '')}">
        <span class="chip" title="Jumlah turnamen">${count[r.name.toLowerCase()] || 0} turnamen</span><button class="ibtn" data-act="rdel" data-id="${esc(r.id)}" aria-label="Hapus ${esc(r.name)}">${I('trash')}</button></div>`).join('') || '<div class="empty">Belum ada pemain tersimpan. Pemain yang ditambahkan ke turnamen otomatis tersimpan di sini.</div>'}</div></section>
    <section class="fg"><form id="rosterForm" class="card pad fg"><h3>Tambah pemain</h3><div><label class="f" for="ro-name">Nama</label><input class="in" id="ro-name" required maxlength="60"></div>
      <div class="row"><div class="grow"><label class="f" for="ro-group">Kategori</label><select class="in" id="ro-group">${GROUPS.map(g => `<option>${g}</option>`).join('')}</select></div><div class="grow"><label class="f" for="ro-rating">Rating</label><input class="in" id="ro-rating" type="number"></div></div>
      <button class="btn g" type="submit">${I('plus')} Simpan</button></form>
      <div class="card pad"><h3>Format CSV</h3><p class="mute sm" style="margin-top:6px">Kolom: nama, rating, kategori. Baris judul boleh ada.</p></div></section></div></div>`;
}

/* ---------- Leaderboard klub ---------- */
async function loadClub() {
  const ts = (S.tournaments || []).filter(t => t.status !== 'setup');
  const res = {};
  for (const t of ts) { try { res[t.id] = await Store.getCol('tournaments/' + t.id + '/games'); } catch (e) { res[t.id] = []; } }
  S.club = res; if (S.view === 'club') render();
}
function clubStats() {
  const ts = (S.tournaments || []).filter(t => t.status !== 'setup' && S.club && S.club[t.id]);
  const P = {};
  ts.forEach(t => {
    const games = S.club[t.id];
    const get = p => { const k = p.name.trim().toLowerCase(); return P[k] = P[k] || { name: p.name, group: p.group, t: 0, pts: 0, w: 0, d: 0, l: 0, g: 0, gold: 0, silver: 0, bronze: 0, events: [] }; };
    let ranks;
    if (t.format === 'ko') ranks = koRanking(t, games).map(x => ({ id: x.id, rank: x.rank }));
    else ranks = E.standings(t.players, games, order(t)).map(s => ({ id: s.id, rank: s.rank, s }));
    const st = E.standings(t.players, games, order(t)); const sm = {}; st.forEach(s => sm[s.id] = s);
    t.players.forEach(p => {
      const x = get(p), s = sm[p.id]; x.t++; if (s) { x.pts += s.score; x.w += s.wins; x.d += s.draws; x.l += s.losses; x.g += s.games; }
      const rk = ranks.find(r => r.id === p.id); if (t.status === 'done' && rk && (s && (s.games || s.score) || t.format === 'ko')) { if (rk.rank === 1) x.gold++; else if (rk.rank === 2) x.silver++; else if (rk.rank === 3) x.bronze++; }
    });
  });
  return Object.values(P).sort((a, b) => b.gold - a.gold || b.silver - a.silver || b.bronze - a.bronze || b.pts - a.pts || b.w - a.w || a.name.localeCompare(b.name));
}
function renderClub() {
  if (!S.club) return top('trophy', 'Leaderboard klub') + '<div class="loading"><div class="spin"></div>Menghitung…</div>';
  const list = clubStats(), n = (S.tournaments || []).filter(t => t.status !== 'setup').length;
  const top3 = list.slice(0, 3).map((x, i) => ({ name: x.name, rank: i + 1, sub: `${x.gold}× juara · ${fmtPts(x.pts)} poin` }));
  const fake = { players: list, status: 'done', format: 'swiss', rounds: n };
  return top('trophy', 'Leaderboard klub', `Gabungan ${n} turnamen`, `<button class="btn gs" data-act="copyclub">${I('copy')} Salin</button>`) + `<div class="page">
    ${list.length ? `<div class="podium"><div class="ph"><div class="grow"><div class="lbl">${I('trophy')} Hall of fame Klub Catur FIF</div><h2>${esc(list[0].name)} memimpin klub</h2></div><div class="kpis"><div class="kpi"><b>${n}</b><span>TURNAMEN</span></div><div class="kpi"><b>${list.length}</b><span>PEMAIN</span></div></div></div>
      <div class="steps">${[1, 0, 2].map(i => top3[i] ? `<div class="step s${i + 1}">${i === 0 ? `<div class="crown">${CROWN}</div>` : ''}<div class="med">${['🏆', '🥈', '🥉'][i]}</div><div class="nm">${esc(top3[i].name)}</div><div class="role">${['PERINGKAT 1', 'PERINGKAT 2', 'PERINGKAT 3'][i]}</div><div class="pp">${esc(top3[i].sub)}</div><div class="blk">${i + 1}</div></div>` : `<div class="step s${i + 1}"></div>`).join('')}</div></div>
    <div class="card" style="margin-top:22px"><div class="scroll"><table class="t"><thead><tr><th class="n">#</th><th>Pemain</th><th class="n">Turnamen</th><th class="n">🥇</th><th class="n">🥈</th><th class="n">🥉</th><th class="n">Poin</th><th class="n">M-R-K</th><th class="n">% menang</th></tr></thead><tbody>
      ${list.map((x, i) => `<tr><td class="n"><b>${i + 1}</b></td><td><b>${esc(x.name)}</b><div class="mute xs">${esc(x.group || '')}</div></td><td class="n">${x.t}</td><td class="n">${x.gold || ''}</td><td class="n">${x.silver || ''}</td><td class="n">${x.bronze || ''}</td><td class="n"><b>${fmtPts(x.pts)}</b></td><td class="n">${x.w}-${x.d}-${x.l}</td><td class="n">${x.g ? Math.round((x.w + x.d / 2) / x.g * 100) + '%' : '–'}</td></tr>`).join('')}</tbody></table></div></div>
    <p class="mute sm" style="margin-top:12px">Urutan: jumlah juara 1, juara 2, juara 3, lalu total poin. Pemain dicocokkan berdasarkan nama yang sama persis.</p>` : '<div class="empty">Leaderboard klub terisi setelah ada turnamen yang dimulai.</div>'}</div>`;
}

/* ---------- publik: leaderboard ---------- */
const isF = k => S.view !== 'tv' && S.fold.has(k);
const fbtn = k => `<button class="fbtn" data-act="fold" data-v="${k}" aria-expanded="${!isF(k)}" title="Lipat / buka">${I('chev')}</button>`;
function progressHtml(t, st, games) {
  const real = games.filter(g => g.b), done = real.filter(g => g.res).length, tot = real.length;
  if (!tot) return '';
  const pct = Math.round(done / tot * 100);
  const per = st.map(s => { const mine = real.filter(g => g.w === s.id || g.b === s.id); const d = mine.filter(g => g.res).length; return { name: s.p.name, d, n: mine.length }; }).sort((a, b) => b.d / (b.n || 1) - a.d / (a.n || 1) || a.name.localeCompare(b.name));
  return `<div class="card pad fold ${isF('prog') ? 'folded' : ''}" style="margin-top:14px"><div class="row fh" style="justify-content:space-between;align-items:center;flex-wrap:nowrap"><h3>Progres permainan</h3><span class="row" style="gap:8px;align-items:center;flex-wrap:nowrap"><span class="mute sm"><b style="color:var(--ink)">${done}</b> dari ${tot} partai selesai (${pct}%)</span>${fbtn('prog')}</span></div>
    <div class="pbar big"><i style="width:${pct}%"></i></div>
    <div class="pgrid fb">${per.map(p => `<div class="pp"><span class="n">${esc(p.name)}</span><div class="pbar"><i style="width:${p.n ? Math.round(p.d / p.n * 100) : 0}%"></i></div><span class="c">${p.d}/${p.n}</span></div>`).join('')}</div></div>`;
}
function playerGames(s, games) {
  const m = pmap(), mine = games.filter(g => g.b && (g.w === s.id || g.b === s.id)).sort((a, b) => (a.res ? 0 : 1) - (b.res ? 0 : 1) || a.r - b.r);
  const done = mine.filter(g => g.res).length;
  const item = g => { const w = g.w === s.id, opp = w ? g.b : g.w, p = E.points(g); let k = 'N', lbl = 'Belum';
    if (p) { const d = w ? p[0] - p[1] : p[1] - p[0]; k = d > 0 ? 'W' : d < 0 ? 'L' : 'D'; lbl = { W: 'Menang', L: 'Kalah', D: 'Remis' }[k]; }
    return `<div class="pgi ${k}"><span class="cl ${w ? 'cw' : 'cb'}">${w ? '♔ P' : '♚ H'}</span><span class="o">${esc(pname(opp, m))}</span><span class="rs">${lbl}</span></div>`; };
  return `<div class="pgx"><div class="pgh"><b>${done}</b> sudah dimainkan · <b>${mine.length - done}</b> belum</div><div class="pgl">${mine.map(item).join('') || '<span class="mute sm">Belum ada jadwal.</span>'}</div></div>`;
}
function standTable(t, st, games, admin) {
  const sty = S.style || {}, wr = sty.showWr !== false, bh = sty.showBh !== false;
  const toggles = admin ? `<div class="coltg"><span class="mute xs">Tampilkan kolom:</span><label><input type="checkbox" data-lbstyle="showWr" ${wr ? 'checked' : ''}> Win rate</label><label><input type="checkbox" data-lbstyle="showBh" ${bh ? 'checked' : ''}> Buchholz</label></div>` : '';
  return `<div class="card pubst fold ${isF('st') ? 'folded' : ''} ${wr ? '' : 'nowr'} ${bh ? '' : 'nobh'}"><div class="hd"><h3>${t.status === 'done' ? 'Klasemen akhir' : 'Klasemen sementara'}</h3><span class="chip">${esc(fmtName(t))}${t.format === 'rr' && t.rrMode === 'async' ? ' · bebas urutan' : ''}</span><span class="grow"></span>${fbtn('st')}</div><div class="fb">${toggles}
    <div class="str sth"><span>#</span><span>Pemain</span><span title="Menang / Remis / Kalah">M-R-K</span><span title="Persentase menang dari partai yang sudah dimainkan"><i class="lgl">Win rate</i><i class="sml">WR</i></span><span title="Buchholz: jumlah poin semua lawan, penentu bila poin sama"><i class="lgl">Buchholz</i><i class="sml">BH</i></span><span>Poin</span></div>
    <div class="stt">${st.map(s => `<button class="str ${(s.score || s.games) && s.rank <= 3 ? 'r' + s.rank : ''} ${S.open.has(s.id) ? 'open' : ''}" data-act="srow" data-id="${esc(s.id)}" aria-expanded="${S.open.has(s.id)}" title="Lihat partai ${esc(s.p.name)}"><span class="k">${s.rank}</span><span class="n"><b>${esc(s.p.name)}</b>${s.p.withdrawn ? ' <span class="mute xs">mundur</span>' : ''}</span><span class="wdl">${s.wins}-${s.draws}-${s.losses}</span><span class="wr">${s.games ? `<i style="--w:${Math.round(s.wins / s.games * 100)}%"></i>${Math.round(s.wins / s.games * 100)}%` : '–'}</span><span class="bh">${fmtPts(s.bh) || '0'}</span><span class="p">${fmtPts(s.score) || '0'}</span></button>${S.open.has(s.id) ? playerGames(s, games) : ''}`).join('')}</div></div></div>`;
}
function leaderboardBody(t, games, admin) {
  const m = pmap(), st = E.standings(t.players, games, order(t));
  const top3 = st.filter(s => s.score || s.games).slice(0, 3).map(s => ({ id: s.id, name: s.p.name, rank: s.rank, sub: fmtPts(s.score) + ' poin' }));
  const table = standTable(t, st, games, admin);
  const row1 = `<div class="pubrow1">${podiumBlock(t, top3, games, true)}${table}</div>`;
  const cross = t.format === 'rr' ? crossHtml(st, games, 'margin-top:14px') : '';
  const prog = progressHtml(t, st, games);
  let pend = '';
  if (t.status === 'running') {
    const { byR, max } = roundsInfo();
    const async = t.rrMode === 'async';
    const gs = (async ? games.filter(g => g.b && !g.res) : (byR[max] || []).filter(g => g.b && !g.res)).sort((a, b) => (a.r - b.r) || (a.board || 0) - (b.board || 0));
    const PER = 10, pages = Math.ceil(gs.length / PER), pg = Math.min(S.pendPage, Math.max(pages - 1, 0)), shown = gs.slice(pg * PER, pg * PER + PER);
    const pager = pages > 1 ? `<div class="pager"><button class="btn sm" data-act="pendpg" data-v="${pg - 1}" ${pg ? '' : 'disabled'}>‹</button><span class="mute sm">${pg * PER + 1}–${pg * PER + shown.length} dari ${gs.length}</span><button class="btn sm" data-act="pendpg" data-v="${pg + 1}" ${pg < pages - 1 ? '' : 'disabled'}>›</button></div>` : '';
    if (gs.length) pend = `<div class="card pad fold ${isF('pend') ? 'folded' : ''}" style="margin-top:14px"><div class="row fh" style="justify-content:space-between;align-items:center;flex-wrap:nowrap"><h3>${async ? 'Partai yang belum dimainkan' : 'Ronde ' + max + ' berjalan'} <span class="chip">${gs.length}</span></h3>${fbtn('pend')}</div>
      <div class="fb"><div class="pendg">${shown.map(g => `<div class="pg"><span class="pr">${async ? 'P' + g.r : 'Papan ' + (g.board || '')}</span><span class="pw">♔ ${esc(pname(g.w, m))}</span><span class="vs">vs</span><span class="pb">♚ ${esc(pname(g.b, m))}</span></div>`).join('')}</div>${pager}</div></div>`;
  }
  return `${row1}${prog}${cross}${pend}${admin ? `<div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn sm" data-act="copystand">${I('copy')} Salin klasemen (teks)</button></div>` : ''}`;
}
function viewOnlyBar() {
  return `<div class="vobar">${I('eye')} Kamu melihat sebagai penonton. Hanya pembuat turnamen${S.t && S.t.ownerName ? ' (' + esc(S.t.ownerName) + ')' : ''} dan panitia yang ditunjuk yang bisa mengubah.${me() ? '' : ' <button class="btn sm" data-act="login">Masuk</button>'} <a class="btn sm" href="#">Kembali</a></div>`;
}
function renderPublic() {
  const t = S.t;
  const head = `<div class="pubtop"><a class="logo" href="${esc(BASE())}#" title="Ke beranda"><b>♚</b>ChessTurnament</a>${I18N.toggleHtml()}${t ? `<div style="flex:1;min-width:200px"><h1 style="font-size:20px">${esc(t.name)} ${t.status === 'done' ? '<span class="badge live" style="animation:none">HASIL AKHIR</span>' : t.status === 'running' ? '<span class="badge live">LIVE</span>' : '<span class="badge draft">PENDAFTARAN</span>'}</h1><div class="mute sm" style="font-weight:700">${[t.date ? fmtDate(t.date) : '', t.place, fmtName(t), curRoundLabel(t)].filter(Boolean).map(esc).join(' · ')}</div></div>
    <button class="btn g" data-act="sharedlg" data-id="${esc(t.id)}">${I('share')} Bagikan</button>` : ''}</div>`;
  if (!t) return head + (S.tLoaded === true ? '<div class="pub"><div class="empty">Turnamen tidak ditemukan.</div></div>' : '<div class="loading"><div class="spin"></div></div>');
  if (t.status === 'setup') return head + `<div class="pub"><div class="card pad" style="text-align:center"><h2>Turnamen belum dimulai</h2><p class="mute" style="margin:8px 0 16px">${t.players.length} pemain terdaftar. Halaman ini otomatis berubah menjadi leaderboard live saat turnamen dimulai.</p><a class="btn g" href="#join-${esc(tkey(t))}">${I('userplus')} Daftar sebagai pemain</a></div></div>`;
  if (t.format === 'ko') return head + `<div class="pub">${renderBracket(false)}<p class="mute sm pubfoot" style="text-align:center;margin-top:28px">Halaman ini diperbarui otomatis. · Developed by <b>WHS</b></p></div>`;
  return head + `<div class="pub">${leaderboardBody(t, S.games, false)}<p class="mute sm pubfoot" style="text-align:center;margin-top:28px">Halaman ini diperbarui otomatis. · Developed by <b>WHS</b></p></div>`;
}

/* ---------- TV ---------- */
function renderTV() {
  const t = S.t; if (!t) return '<div class="loading"><div class="spin"></div></div>';
  if (t.format !== 'ko') {
    const games = S.games, st = E.standings(t.players, games, order(t));
    const top3 = st.filter(s => s.score || s.games).slice(0, 3).map(s => ({ id: s.id, name: s.p.name, rank: s.rank, sub: fmtPts(s.score) + ' poin' }));
    const theme = THEMES[t.tvTheme] ? t.tvTheme : 'casual';
    return `<div class="tvl ${theme}"><div class="tvhead"><h1>♚ ${esc(t.name)}</h1>${t.status === 'running' ? '<span class="badge live">LIVE</span>' : t.status === 'done' ? '<span class="badge live" style="animation:none">HASIL AKHIR</span>' : ''}<span class="grow"></span><span class="tvurl">${esc(BASE().replace(/^https?:\/\//, ''))}#lb-${esc(tkey(t))}</span></div>
      <div class="pubrow1 tvrow">${podiumBlock(t, top3, games, true)}${standTable(t, st, games)}</div>
      <div class="tvfoot">Diperbarui otomatis · Developed by WHS</div></div>`;
  }
  const theme = THEMES[t.tvTheme] ? t.tvTheme : 'casual', m = pmap();
  const st = E.standings(t.players, S.games, order(t)).slice(0, 12);
  const { byR, max } = roundsInfo();
  let gs = t.format === 'ko' ? S.games.filter(g => g.b && !g.res) : (t.rrMode === 'async' ? S.games.filter(g => g.b).sort((a, b) => (a.res ? 1 : 0) - (b.res ? 1 : 0)).slice(0, 10) : (byR[max] || []));
  if (t.format === 'ko' && !gs.length) gs = S.games.filter(g => g.r === E.koRounds(t.players.length));
  const res = g => !g.res ? 'vs' : g.res === 'bye' ? 'BYE' : g.res === '1/2' ? '½ – ½' : ({ '1-0': '1 – 0', '0-1': '0 – 1', '+-': '1 – 0', '-+': '0 – 1', '--': '0 – 0' })[g.res];
  const pairs = gs.slice().sort((a, b) => (a.board || a.slot || 0) - (b.board || b.slot || 0)).map((g, i) => { const w = E.koWinner(g); return `<div class="tpr"><span class="bn">${g.board || i + 1}</span><span class="wh ${g.res && (g.res === '1-0' || g.res === '+-' || g.res === 'bye' || w === g.w && g.b) ? 'won' : ''}">${esc(pname(g.w, m))}</span><span class="res">${res(g)}</span><span class="bl ${g.b && (g.res === '0-1' || g.res === '-+' || w === g.b) ? 'won' : ''}">${g.b ? esc(pname(g.b, m)) : '—'}</span></div>`; }).join('');
  const label = t.status === 'done' ? 'Hasil akhir' : t.format === 'ko' ? 'Sistem gugur' : t.rrMode === 'async' ? 'Partai' : 'Ronde ' + max + ' / ' + totalRounds(t);
  return `<div class="tv ${theme}"><div class="th"><h1>♚ ${esc(t.name)}</h1><span class="r">${esc(label)}</span></div>
    <div class="tb2"><div><h3>${t.status === 'done' ? 'Partai terakhir' : 'Pairing'}</h3><div class="tp">${pairs || '<p>Menunggu pairing…</p>'}</div></div>
    <div class="ts"><h3>Klasemen</h3>${t.format === 'ko' ? koRanking(t, S.games).slice(0, 8).map(x => `<div class="tsr"><span class="k">${x.rank}</span><span class="n">${esc(pname(x.id, m))}</span><span class="p xs">${esc(x.role)}</span></div>`).join('') || '<p>Bracket berjalan…</p>' : st.map(s => `<div class="tsr"><span class="k">${s.rank}</span><span class="n">${esc(s.p.name)}</span><span class="p">${fmtPts(s.score)}</span></div>`).join('')}</div></div>
    <div style="opacity:.6;font-weight:700;font-size:.9em">Pindai QR di layar panitia atau buka ${esc(BASE().replace(/^https?:\/\//, ''))}#lb-${esc(tkey(t))} · Developed by WHS</div></div>`;
}

/* ---------- pendaftaran mandiri ---------- */
function renderJoin() {
  const t = S.t;
  const wrap = c => `<div class="pubtop"><a class="logo" href="#" title="Ke beranda"><b>♚</b>ChessTurnament</a>${I18N.toggleHtml()}</div><div class="pub" style="max-width:560px">${c}</div>`;
  if (!t) return wrap(S.tLoaded === true ? '<div class="empty">Turnamen tidak ditemukan.</div>' : '<div class="loading"><div class="spin"></div></div>');
  if (S.joined) return wrap(`<div class="card pad" style="text-align:center"><div style="font-size:48px">🎉</div><h2>Terdaftar!</h2><p class="mute" style="margin:8px 0 16px">${esc(S.joined)} sudah masuk daftar pemain ${esc(t.name)}.</p><a class="btn g" href="#lb-${esc(tkey(t))}">${I('chart')} Buka leaderboard</a></div>`);
  if (t.status !== 'setup') return wrap(`<div class="card pad" style="text-align:center"><h2>Pendaftaran sudah ditutup</h2><p class="mute" style="margin:8px 0 16px">Turnamen sudah dimulai. Hubungi panitia bila Anda terlambat.</p><a class="btn g" href="#lb-${esc(tkey(t))}">${I('chart')} Lihat leaderboard</a></div>`);
  return wrap(`<form id="joinForm" class="card pad fg"><div><div class="lbl">${I('userplus')} Pendaftaran pemain</div><h2 style="margin-top:6px">${esc(t.name)}</h2><p class="mute">${[fmtName(t), t.date ? fmtDate(t.date, true) : '', t.place].filter(Boolean).map(esc).join(' · ')}</p></div>
    <div><label class="f" for="jf-name">Nama lengkap</label><input class="in" id="jf-name" required maxlength="60" placeholder="Contoh: Pak Andy Maulana Yusuf" data-focus></div>
    <div class="row"><div class="grow"><label class="f" for="jf-group">Kategori</label><select class="in" id="jf-group">${GROUPS.map(g => `<option>${g}</option>`).join('')}</select></div><div class="grow"><label class="f" for="jf-rating">Rating (opsional)</label><input class="in" id="jf-rating" type="number" min="0" max="3500"></div></div>
    <button class="btn g lg" type="submit">${I('check')} Daftar</button><p class="mute sm">${t.players.length} pemain sudah terdaftar.</p></form>`);
}

/* ---------- dialog ---------- */
async function qrInto(el, text) {
  try { await loadScript(LIBS.qr); el.innerHTML = ''; new QRCode(el, { text, width: 196, height: 196, colorDark: '#1d2a22', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M }); }
  catch (e) { el.innerHTML = '<span class="mute sm">QR tidak bisa dimuat</span>'; }
}
const tkey = t => t ? (t.slug || t.id) : '';
function slugify(name) {
  return (name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50).replace(/-+$/, '') || 'turnamen';
}
function uniqueSlug(base, selfId) {
  const taken = new Set((S.tournaments || []).filter(x => x.id !== selfId).flatMap(x => [x.slug, x.id]).filter(Boolean));
  let k = base, n = 2; while (taken.has(k)) k = base + '-' + n++; return k;
}
function resolveId(x) {
  if (!x) return x; const list = S.tournaments || [];
  if (list.some(t => t.id === x)) return x;
  const f = list.find(t => t.slug === x); return f ? f.id : x;
}
function findT(id) { return (S.t && S.t.id === id) ? S.t : (S.tournaments || []).find(x => x.id === id); }
function shareDialog(id) {
  const t = findT(id); if (!t) return;
  const url = BASE() + '#lb-' + tkey(t);
  modal(`${mhead('share', 'Bagikan leaderboard', 'Pemain dan penonton melihat pairing dan klasemen live di HP mereka')}<div class="mbody"><div class="qr" id="qrBox"></div><p class="mute sm" style="text-align:center;margin-top:10px">${I('eye')} Pindai dengan kamera HP. Tanpa aplikasi atau akun.</p>
    <div class="copy"><input readonly value="${esc(url)}" aria-label="Link leaderboard"><button data-copy="${esc(url)}">${I('copy')} Salin</button></div>
    <div class="row" style="margin-top:12px"><a class="btn grow" href="${esc(url)}" target="_blank" rel="noopener">${I('link')} Buka</a><a class="btn grow" href="https://wa.me/?text=${encodeURIComponent('Leaderboard ' + t.name + ': ' + url)}" target="_blank" rel="noopener">WhatsApp</a></div>
    <p class="mute xs" style="text-align:center;margin-top:12px">Link ini selalu menampilkan ronde terbaru dan tidak meminta login.</p></div>`, m => qrInto(m.querySelector('#qrBox'), url));
}
function joinDialog(id) {
  const t = findT(id); if (!t) return;
  const url = BASE() + '#join-' + tkey(t);
  modal(`${mhead('userplus', 'Undang pemain', 'Pemain mendaftar sendiri lewat HP sebelum turnamen dimulai')}<div class="mbody"><div class="qr" id="qrBox"></div>
    <div class="copy"><input readonly value="${esc(url)}" aria-label="Link pendaftaran"><button data-copy="${esc(url)}">${I('copy')} Salin</button></div>
    <p class="mute xs" style="text-align:center;margin-top:12px">Pendaftaran otomatis ditutup saat turnamen dimulai.${Store.mode !== 'db' ? ' Catatan: mode lokal tidak bisa menerima pendaftaran dari perangkat lain.' : ''}</p></div>`, m => qrInto(m.querySelector('#qrBox'), url));
}
function tvDialog(id) {
  const t = findT(id); if (!t) return;
  const url = BASE() + '#tv-' + tkey(t);
  const draw = cur => `${mhead('tv', 'Tampilan TV', 'Pairing dan klasemen live untuk layar besar atau proyektor')}<div class="mbody">
    <div class="themes">${Object.entries(THEMES).map(([k, [l, c1, c2]]) => `<button data-act="tvtheme" data-id="${esc(id)}" data-v="${k}" aria-pressed="${cur === k}"><i style="--c1:${c1};--c2:${c2};background:${k === 'casual' ? '#f6ecd9' : k === 'kids' ? '#eefaf0' : k === 'esports' ? '#06080d' : '#0f1430'}"></i>${l}</button>`).join('')}</div>
    <div class="copy"><input readonly value="${esc(url)}" aria-label="Link TV"><button data-copy="${esc(url)}">${I('copy')} Salin</button></div>
    <a class="btn g" style="width:100%;margin-top:12px" href="${esc(url)}" target="_blank" rel="noopener">${I('tv')} Buka tampilan TV</a></div>`;
  modal(draw(t.tvTheme || 'casual'));
}
function pickRoster() {
  const t = S.t, have = new Set(t.players.map(p => p.name.toLowerCase()));
  const list = (S.roster || []).filter(r => !have.has(r.name.toLowerCase())).sort((a, b) => a.name.localeCompare(b.name));
  modal(`${mhead('users', 'Ambil dari Pemain saya', `${list.length} pemain belum ada di turnamen ini`)}<div class="mbody">${list.length ? `<label class="check"><input type="checkbox" id="pkAll"> Pilih semua</label>${list.map(r => `<label class="crow"><input type="checkbox" value="${esc(r.id)}" class="pk"><div class="grow"><b>${esc(r.name)}</b><span>${esc(r.group || '')}${r.rating ? ' · ' + esc(r.rating) : ''}</span></div></label>`).join('')}` : '<p class="mute">Semua pemain tersimpan sudah ada di turnamen ini.</p>'}</div>
    <div class="mfoot"><button class="btn" data-close>Batal</button><button class="btn g" id="pkGo" ${list.length ? '' : 'disabled'}>${I('plus')} Tambahkan</button></div>`, (m, close) => {
    const all = m.querySelector('#pkAll'); if (all) all.onchange = () => m.querySelectorAll('.pk').forEach(c => c.checked = all.checked);
    m.querySelector('#pkGo').onclick = async () => {
      const ids = [...m.querySelectorAll('.pk:checked')].map(c => c.value);
      const add = list.filter(r => ids.includes(r.id)).map(r => ({ id: uid(), name: r.name, rating: r.rating || '', group: r.group || 'Umum', withdrawn: false }));
      close(); if (add.length) { await addPlayers(add); toast(`${add.length} pemain ditambahkan.`); }
    };
  });
}

/* ---------- aksi data ---------- */
const tPath = id => 'tournaments/' + (id || S.t.id);
function parseLine(line) {
  const [name, rating, group] = line.split(/[,;\t]/).map(s => (s || '').trim());
  if (!name || /^nama$/i.test(name)) return null;
  return { id: uid(), name: name.slice(0, 60), rating: parseInt(rating) || '', group: GROUPS.find(x => x.toLowerCase() === (group || '').toLowerCase()) || 'Umum', withdrawn: false };
}
async function rosterUpsert(players) {
  const have = {}; (S.roster || []).forEach(r => have[r.name.toLowerCase()] = r);
  for (const p of players) if (!have[p.name.toLowerCase()]) { const r = Object.assign({ id: uid(), name: p.name, rating: p.rating || '', group: p.group || 'Umum' }, ownerFields()); have[p.name.toLowerCase()] = r; await Store.set('roster/' + r.id, r).catch(() => {}); }
}
async function addPlayers(list) {
  const t = S.t, names = new Set(t.players.map(p => p.name.toLowerCase()));
  const fresh = []; list.forEach(p => { if (p && !names.has(p.name.toLowerCase())) { names.add(p.name.toLowerCase()); fresh.push(p); } });
  if (fresh.length < list.filter(Boolean).length) toast('Nama yang sudah terdaftar dilewati.');
  if (!fresh.length) return;
  await save(Store.update(tPath(), { players: t.players.concat(fresh) }));
  rosterUpsert(fresh);
}
function newGames(pairs, r) {
  const t = S.t; return pairs.map(([w, b], i) => ({ id: uid(), r, board: i + 1, w, b: b || null, res: b ? null : 'bye', byePts: b ? null : (t.byePts == null ? 1 : t.byePts), at: b ? null : Date.now() }));
}
async function start() {
  const t = S.t, ps = t.players; if (ps.length < 2) return;
  if (!(await ask('Mulai turnamen?', t.format === 'swiss' ? `Pairing ronde 1 dibuat untuk ${ps.length} pemain. Pemain terlambat masih bisa ditambahkan.` : 'Daftar pemain dikunci dan jadwal dibuat.', 'Mulai'))) return;
  const seeds = ps.map((p, i) => ({ p, i })).sort((a, b) => (Number(b.p.rating) || 0) - (Number(a.p.rating) || 0) || a.i - b.i).map(x => x.p.id);
  let games = [];
  if (t.format === 'swiss') games = newGames(E.swissPair(ps, []).pairs, 1);
  else if (t.format === 'rr') { if (t.rrMode !== 'manual') { const per = {}; games = E.berger(seeds, t.double).filter(g => g.b).map(g => { per[g.r] = (per[g.r] || 0) + 1; return { id: uid(), r: g.r, board: per[g.r], w: g.w, b: g.b, res: null, at: null }; }); } }
  else games = E.koFirstRound(seeds).map(g => Object.assign({ id: uid(), res: null, tb: null, at: null }, g));
  for (const g of games) await save(Store.set(tPath() + '/games/' + g.id, g));
  S.games = games;
  await save(Store.update(tPath(), { status: 'running', seeds, startedAt: Date.now() }));
  if (t.format === 'ko') await koSync();
  S.tab = 'rounds'; S.round = null; render();
  toast(t.format === 'swiss' ? 'Ronde 1 dimulai. Ketuk nama pemenang saat partai selesai.' : 'Turnamen dimulai!');
}
async function pairNext() {
  const t = S.t, { max } = roundsInfo();
  const { pairs, rematch, failed } = E.swissPair(t.players, S.games);
  if (failed || !pairs.length) return toast('Pairing tidak bisa dibuat. Periksa jumlah pemain aktif.');
  const games = newGames(pairs, max + 1);
  for (const g of games) await save(Store.set(tPath() + '/games/' + g.id, g));
  S.games = S.games.concat(games); S.round = max + 1; S.rfilter = 'all'; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
  toast(rematch ? 'Pairing dibuat, ada pertemuan ulang karena tidak ada pilihan lain.' : `Ronde ${max + 1} dimulai!`);
}
async function koSync() {
  const t = S.t, exp = E.koExpected(t.players.length, S.games), at = {};
  S.games.forEach(g => at[g.r + ':' + g.slot] = g);
  for (const e of exp) {
    const g = at[e.r + ':' + e.slot];
    if (e.w && e.b) {
      if (!g) { const ng = { id: uid(), r: e.r, slot: e.slot, w: e.w, b: e.b, res: null, tb: null, at: null }; S.games.push(ng); await save(Store.set(tPath() + '/games/' + ng.id, ng)); }
      else if (g.w !== e.w || g.b !== e.b) { Object.assign(g, { w: e.w, b: e.b, res: null, tb: null }); await save(Store.update(tPath() + '/games/' + g.id, { w: e.w, b: e.b, res: null, tb: null })); }
    } else if (g) { S.games = S.games.filter(x => x !== g); await save(Store.del(tPath() + '/games/' + g.id)); }
  }
  if (t.format === 'ko') {
    const rk = koRanking(t, S.games), champ = rk.find(x => x.rank === 1);
    if (champ && t.status === 'running') { await save(Store.update(tPath(), { status: 'done' })); toast(`${pname(champ.id)} juara! 🏆`); }
    else if (!champ && t.status === 'done') await save(Store.update(tPath(), { status: 'running' }));
  }
}
async function applyResult(gid, patch, msg) {
  const g = S.games.find(x => x.id === gid); if (!g) return;
  const prev = { res: g.res || null, tb: g.tb || null, at: g.at || null };
  const sameR = S.games.filter(x => x.r === g.r), wasDone = roundDone(sameR);
  Object.assign(g, patch); render();
  if (!wasDone && roundDone(sameR) && S.t.format !== 'ko') setTimeout(() => { const c = $('.cta'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 120);
  try { await Store.update(tPath() + '/games/' + gid, patch); }
  catch (e) { Object.assign(g, prev); render(); toast('Gagal menyimpan hasil.'); return; }
  if (S.t.format === 'ko') await koSync();
  if (msg) toast(msg, () => applyResult(gid, prev));
}
function resultMsg(g, res) {
  const m = pmap(), lbl = g.board && !(S.t.format === 'rr' && S.t.rrMode === 'async') ? 'Papan ' + g.board : 'Partai';
  if (!res) return lbl + ': hasil dikosongkan';
  if (res === '1/2') return `${lbl}: remis`;
  if (res === '--') return `${lbl}: keduanya tidak hadir`;
  const w = (res === '1-0' || res === '+-') ? g.w : g.b;
  return `${lbl}: ${pname(w, m)} menang${res.length === 2 && res !== '--' && res.includes('+') ? ' WO' : ''}`;
}
async function setWin(gid, side) {
  const g = S.games.find(x => x.id === gid); if (!g) return;
  const map = { w: '1-0', b: '0-1', d: '1/2' };
  let res = map[side];
  if (g.res === res || (side === 'w' && g.res === '+-') || (side === 'b' && g.res === '-+')) res = null;
  await applyResult(gid, { res, tb: null, at: res ? Date.now() : null }, resultMsg(g, res));
}
function standingsText() {
  const t = S.t, st = E.standings(t.players, S.games, order(t));
  return `${t.name}\n` + st.map(s => `${s.rank}. ${s.p.name} — ${fmtPts(s.score) || 0} poin (${s.wins}M ${s.draws}R ${s.losses}K)`).join('\n') + `\n\nLeaderboard live: ${BASE()}#lb-${tkey(t)}`;
}
async function duplicate(id) {
  const src = findT(id); if (!src) return;
  const t = Object.assign({}, src, { id: uid(), name: src.name + ' (salinan)', status: 'setup', created: Date.now(), seeds: null, startedAt: null, players: src.players.map(p => Object.assign({}, p, { id: uid(), withdrawn: false })) });
  await save(Store.needUser()); Object.assign(t, ownerFields(), { editors: [], slug: uniqueSlug(slugify(t.name)) });
  await save(Store.set('tournaments/' + t.id, t)); location.hash = 't-' + t.id; S.tab = 'players';
}

/* ---------- event ---------- */
document.addEventListener('click', async e => {
  const a0 = e.target.closest('a[data-tab]');
  if (a0) { if (a0.getAttribute('href') === location.hash) { e.preventDefault(); S.tab = a0.dataset.tab; render(); return; } S.pendingTab = a0.dataset.tab; }
  const cp = e.target.closest('[data-copy]'); if (cp) return copyText(cp.dataset.copy, 'Link disalin.');
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const a = b.dataset.act, id = b.dataset.id, v = b.dataset.v, t = S.t;
  const det = b.closest('details'); if (det && a !== undefined) det.open = false;
  try {
    switch (a) {
      case 'login': try { await Store.signIn(); toast('Berhasil masuk.'); } catch (err) { if (err.code !== 'auth/popup-closed-by-user') toast('Gagal masuk: ' + (err.code || err.message)); } break;
      case 'logout': if (await ask('Keluar dari akun Google?', 'Leaderboard tetap bisa dilihat, tetapi mencatat hasil perlu masuk lagi.', 'Keluar')) { await Store.signOut(); toast('Sudah keluar.'); } break;
      case 'migrate': { b.disabled = true; toast('Mengunggah data lokal…'); const n = await save(Store.uploadLocal()); localStorage.setItem('caturfif.migrated', '1'); toast(n ? `${n} data dari browser ini diunggah ke database.` : 'Semua data lokal sudah ada di database.'); render(); break; }
      case 'xlsx': try { toast('Menyiapkan file Excel…'); await exportXlsx(S.t, S.games); } catch (err) { console.log(err); toast('Gagal membuat file Excel.'); } break;
      case 'ptpl': await save(Store.set(tPath() + '/meta/style', Object.assign({}, S.style || {}, { podium: v }))); toast('Background podium diganti.'); break;
      case 'podbgclr': await save(Store.set(tPath() + '/meta/style', Object.assign({}, S.style || {}, { podiumBg: null, podium: (S.style || {}).podium === 'kustom' ? 'hijau' : (S.style || {}).podium }))); toast('Gambar podium dihapus.'); break;
      case 'lbbgclr': await save(Store.set(tPath() + '/meta/style', Object.assign({}, S.style || {}, { bg: null }))); toast('Background dihapus.'); break;
      case 'tab': S.tab = v; S.search = ''; render(); break;
      case 'round': S.round = v === 'new' ? 'new' : Number(v); render(); break;
      case 'rfilter': S.rfilter = v; render(); break;
      case 'fold': { S.fold.has(v) ? S.fold.delete(v) : S.fold.add(v); localStorage.setItem('caturfif.fold', JSON.stringify([...S.fold])); document.querySelectorAll(`[data-act=fold][data-v="${v}"]`).forEach(x => { const c = x.closest('.fold'); c && c.classList.toggle('folded', S.fold.has(v)); x.setAttribute('aria-expanded', !S.fold.has(v)); }); break; }
      case 'pendpg': S.pendPage = Math.max(0, Number(v)); render(); break;
      case 'srow': S.open.has(id) ? S.open.delete(id) : S.open.add(id); render(); break;
      case 'win': await setWin(id, v); break;
      case 'setres': { const g = S.games.find(x => x.id === id); const res = v === 'clear' ? null : v; await applyResult(id, { res, tb: null, at: res ? Date.now() : null }, resultMsg(g, res)); break; }
      case 'kowin': { const g = S.games.find(x => x.id === id); const res = v === 'w' ? '1-0' : '0-1'; const same = g.res === res; await applyResult(id, { res: same ? null : res, tb: null, at: same ? null : Date.now() }, same ? resultMsg(g, null) : `${pname(g[v])} lolos ke babak berikutnya`); break; }
      case 'kodraw': await applyResult(id, { res: '1/2', tb: null, at: Date.now() }); break;
      case 'tb': { const g = S.games.find(x => x.id === id); await applyResult(id, { tb: v }, `${pname(g[v])} lolos lewat tiebreak`); break; }
      case 'gswap': { const g = S.games.find(x => x.id === id); await save(Store.update(tPath() + '/games/' + id, { w: g.b, b: g.w })); break; }
      case 'gdel': await save(Store.del(tPath() + '/games/' + id)); break;
      case 'start': await start(); break;
      case 'pairnext': await pairNext(); break;
      case 'delround': { const { byR, max } = roundsInfo(); if (await ask(`Hapus ronde ${max}?`, 'Semua partai dan hasil di ronde ini dihapus. Anda bisa membuat pairing ulang.', 'Hapus ronde', true)) { for (const g of byR[max]) await save(Store.del(tPath() + '/games/' + g.id)); S.games = S.games.filter(g => g.r !== max); S.round = null; render(); } break; }
      case 'finish': if (await ask('Selesaikan turnamen?', 'Status menjadi selesai dan podium diumumkan. Hasil masih bisa dikoreksi.', 'Selesaikan')) { await save(Store.update(tPath(), { status: 'done' })); S.tab = t.format === 'ko' ? 'rounds' : 'standings'; render(); toast('Turnamen selesai! 🏆'); } break;
      case 'reopen': await save(Store.update(tPath(), { status: 'running' })); break;
      case 'reset': if (await ask('Kembali ke ronde 1?', 'Semua partai dan hasil dihapus permanen. Daftar pemain tetap ada.', 'Hapus semua hasil', true)) { for (const g of S.games) await save(Store.del(tPath() + '/games/' + g.id)); S.games = []; await save(Store.update(tPath(), { status: 'setup', players: t.players.map(p => Object.assign({}, p, { withdrawn: false })) })); S.tab = 'players'; S.round = null; render(); } break;
      case 'tdel': { const tt = findT(id); if (tt && await ask('Hapus turnamen?', `"${tt.name}" beserta semua pemain, partai, dan sertifikatnya dihapus permanen.`, 'Hapus permanen', true)) { await Store.delTree('tournaments/' + id, ['games', 'meta']); if (S.id === id) location.hash = ''; toast('Turnamen dihapus.'); } break; }
      case 'dup': await duplicate(id); break;
      case 'pdel': await save(Store.update(tPath(), { players: t.players.filter(p => p.id !== id) })); break;
      case 'pwd': await save(Store.update(tPath(), { players: t.players.map(p => p.id === id ? Object.assign({}, p, { withdrawn: !p.withdrawn }) : p) })); break;
      case 'pickroster': pickRoster(); break;
      case 'sharedlg': shareDialog(id); break;
      case 'joindlg': joinDialog(id); break;
      case 'tvdlg': tvDialog(id); break;
      case 'tvtheme': await save(Store.update('tournaments/' + id, { tvTheme: v })); document.querySelectorAll('[data-act=tvtheme]').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === v)); break;
      case 'copystand': copyText(standingsText(), 'Klasemen disalin.'); break;
      case 'copyclub': copyText('Leaderboard Klub Catur FIF\n' + clubStats().map((x, i) => `${i + 1}. ${x.name} — ${x.gold}🥇 ${x.silver}🥈 ${x.bronze}🥉, ${fmtPts(x.pts)} poin`).join('\n'), 'Leaderboard disalin.'); break;
      case 'badd': S.builder.push(['', '']); render(); break;
      case 'brm': S.builder.splice(Number(b.dataset.i), 1); if (!S.builder.length) S.builder.push(['', '']); render(); break;
      case 'bauto': { const rows = S.builder.filter(r => r[0] && r[1]), used = new Set(rows.flat()); remainingPairs().sort(() => Math.random() - .5).forEach(([x, y]) => { if (!used.has(x) && !used.has(y)) { rows.push(Math.random() < .5 ? [x, y] : [y, x]); used.add(x); used.add(y); } }); S.builder = rows.length ? rows : [['', '']]; render(); break; }
      case 'bsave': {
        const rows = S.builder.filter(r => r[0] && r[1]); if (!rows.length) return toast('Isi minimal satu pasangan.');
        const lim = t.double ? 2 : 1, cnt = {}; S.games.forEach(g => { if (g.b) { const k = pairKey(g.w, g.b); cnt[k] = (cnt[k] || 0) + 1; } });
        if (rows.some(r => (cnt[pairKey(r[0], r[1])] || 0) >= lim) && !(await ask('Pasangan sudah pernah bertanding', 'Ada pasangan yang melebihi jumlah pertemuan round robin. Tetap simpan?', 'Tetap simpan'))) return;
        const { max } = roundsInfo(), games = rows.map((r, i) => ({ id: uid(), r: max + 1, board: i + 1, w: r[0], b: r[1], res: null, at: null }));
        for (const g of games) await save(Store.set(tPath() + '/games/' + g.id, g));
        S.games = S.games.concat(games); S.builder = null; S.round = max + 1; render(); toast(`Ronde ${max + 1} dimulai!`); break;
      }
      case 'rdel': await save(Store.del('roster/' + id)); break;
      case 'csvout': { const rows = [['nama', 'rating', 'kategori']].concat((S.roster || []).map(r => [r.name, r.rating || '', r.group || ''])); download(new Blob([rows.map(r => r.map(c => /[",\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c).join(',')).join('\n')], { type: 'text/csv' }), 'pemain-catur-fif.csv'); break; }
      case 'certtpl': certPatch({ template: v, accent: C.ACCENTS[v] || certCfg().accent }); render(); break;
      case 'certfilter': S.certFilter = v; render(); break;
      case 'certprev': S.certPrev = id; render(); break;
      case 'certclr': certPatch({ [v]: null }); render(); break;
      case 'certsig': certPatch({ signerCount: Number(v) }); render(); break;
      case 'certreset': { const d = C.defaults(); certPatch({ heading: d.heading, winTitle: d.winTitle, partTitle: d.partTitle, intro: d.intro, winBody: d.winBody, partBody: d.partBody, org: d.org }); render(); break; }
      case 'certedit': {
        const cfg = certCfg(), r = certRecipients(t, S.games, cfg).find(x => x.id === id), ov = (cfg.overrides || {})[id] || {};
        modal(`${mhead('edit', 'Ubah sertifikat', r.name)}<div class="mbody fg"><div><label class="f" for="ov-name">Nama di sertifikat</label><input class="in" id="ov-name" value="${esc(ov.name || r.name)}" data-focus></div>
          <div><label class="f" for="ov-title">Gelar (untuk juara)</label><input class="in" id="ov-title" value="${esc(ov.title || r.rankTitle)}"></div></div>
          <div class="mfoot"><button class="btn" data-close>Batal</button><button class="btn g" id="ovSave">${I('check')} Simpan</button></div>`, (m, close) => {
          m.querySelector('#ovSave').onclick = () => { const o = Object.assign({}, cfg.overrides || {}); o[id] = { name: m.querySelector('#ov-name').value.trim(), title: m.querySelector('#ov-title').value.trim() }; certPatch({ overrides: o }); S.certPrev = id; close(); render(); };
        });
        break;
      }
      case 'certpng': {
        const cfg = certCfg(), r = certRecipients(t, S.games, cfg).find(x => x.id === S.certPrev); if (!r) return;
        const cv = document.createElement('canvas'); await C.draw(cv, cfg, r); cv.toBlob(bl => download(bl, `sertifikat-${slug(r.name)}.png`), 'image/png'); break;
      }
      case 'certzip': {
        await loadScript(LIBS.zip); const imgs = await certImages('png'), zip = new JSZip();
        imgs.forEach(({ r, data }) => zip.file(`${String(r.rank).padStart(2, '0')}-${slug(r.name)}.png`, data));
        download(await zip.generateAsync({ type: 'blob' }), `sertifikat-${slug(t.name)}.zip`); toast(`${imgs.length} sertifikat diunduh (ZIP).`); break;
      }
      case 'certpdf': {
        await loadScript(LIBS.pdf); const imgs = await certImages('jpg'); const { jsPDF } = window.jspdf;
        const land = imgs[0] && imgs[0].w > imgs[0].h, doc = new jsPDF({ orientation: land ? 'landscape' : 'portrait', unit: 'mm', format: 'a4' });
        const W = land ? 297 : 210, H = land ? 210 : 297;
        imgs.forEach(({ data }, i) => { if (i) doc.addPage('a4', land ? 'landscape' : 'portrait'); doc.addImage(data, 'JPEG', 0, 0, W, H); });
        doc.save(`sertifikat-${slug(t.name)}.pdf`); toast(`PDF ${imgs.length} sertifikat diunduh.`); break;
      }
    }
  } catch (err) { console.log(err); }
});

document.addEventListener('change', async e => {
  const el = e.target, d = el.dataset || {}, t = S.t;
  if (el.name === 'fmt' || el.id === 'cf-rrmode') return syncNew();
  try {
    if (d.chg === 'pname' || d.chg === 'prating' || d.chg === 'pgroup') {
      const f = { pname: 'name', prating: 'rating', pgroup: 'group' }[d.chg];
      let val = el.value.trim(); if (f === 'rating') val = parseInt(val) || ''; if (f === 'name' && !val) return render();
      await save(Store.update(tPath(), { players: t.players.map(p => p.id === d.id ? Object.assign({}, p, { [f]: val }) : p) }));
    } else if (d.chg === 'aplayer') { S.aplayer = el.value; render(); }
    else if (d.chg === 'bw' || d.chg === 'bb') { S.builder[Number(d.i)][d.chg === 'bw' ? 0 : 1] = el.value; render(); }
    else if (d.chg === 'certinc') { const ex = new Set(certCfg().excluded || []); el.checked ? ex.delete(d.id) : ex.add(d.id); certPatch({ excluded: [...ex] }); render(); }
    else if (d.rchg) { let val = el.value.trim(); if (d.rchg === 'rating') val = parseInt(val) || ''; if (d.rchg === 'name' && !val) return render(); await save(Store.update('roster/' + d.id, { [d.rchg]: val })); }
    else if (d.cert === 'winners' || d.cert === 'accent' || d.cert === 'textColor') { certPatch({ [d.cert]: d.cert === 'winners' ? Number(el.value) : el.value }); render(); }
    else if (d.lbstyle) { await save(Store.set(tPath() + '/meta/style', Object.assign({}, S.style || {}, { [d.lbstyle]: (d.lbstyle === 'tv' || d.lbstyle.startsWith('show')) ? el.checked : Number(el.value) }))); }
    else if (d.file) {
      const f = el.files && el.files[0]; if (!f) return;
      if (d.file === 'podbg') { let url = ''; for (const side of [1400, 1000, 700]) { url = await C.shrink(f, side, 'image/jpeg'); if (url.length < 450000) break; } if (url.length > 600000) return toast('Gambar terlalu besar, coba gambar lain.'); await save(Store.set(tPath() + '/meta/style', Object.assign({}, S.style || {}, { podiumBg: url, podium: 'kustom' }))); toast('Gambar podium dipasang.'); }
      else if (d.file === 'lbbg') { let url = ''; for (const side of [1920, 1500, 1100, 800]) { url = await C.shrink(f, side, 'image/jpeg'); if (url.length < 700000) break; } if (url.length > 900000) return toast('Gambar terlalu besar, coba gambar lain.'); await save(Store.set(tPath() + '/meta/style', Object.assign({ dim: 35, tv: true }, S.style || {}, { bg: url }))); toast('Background leaderboard dipasang.'); }
      else if (d.file === 'csv') { const txt = await f.text(); const list = txt.split(/\r?\n/).map(parseLine).filter(Boolean); await rosterUpsert(list); toast(`${list.length} baris diimpor.`); }
      else { const url = await C.shrink(f, d.file === 'bg' ? 2000 : 400, d.file === 'bg' ? 'image/jpeg' : 'image/png'); certPatch({ [d.file]: url }); render(); }
    }
  } catch (err) { console.log(err); }
});

document.addEventListener('input', e => {
  const el = e.target, d = el.dataset || {};
  if (d.inp === 'search') { S.search = el.value; render(); }
  else if (d.cert) { if (['winners', 'accent', 'textColor'].includes(d.cert)) { if (d.cert !== 'winners') certPatch({ [d.cert]: el.value }); return; } certPatch({ [d.cert]: d.cert === 'nameY' ? Number(el.value) : el.value }); }
  else if (d.sig) { const [i, k] = d.sig.split('.'); const sg = JSON.parse(JSON.stringify(certCfg().signers || [{}, {}])); while (sg.length < 2) sg.push({}); sg[i][k] = el.value; certPatch({ signers: sg }); }
});

document.addEventListener('submit', async e => {
  e.preventDefault();
  const id = e.target.id, t = S.t;
  try {
    if (id === 'createForm') {
      const fmt = e.target.querySelector('input[name=fmt]:checked').value, rm = $('#cf-rrmode').value;
      const nt = { id: uid(), name: $('#cf-name').value.trim(), format: fmt, status: 'setup', players: [], created: Date.now(), date: $('#cf-date').value || '', place: $('#cf-place').value.trim(),
        rounds: Math.max(1, Math.min(20, parseInt($('#cf-rounds').value) || 5)), byePts: 1, clock: parseInt($('#cf-clock').value) || 10, inc: parseInt($('#cf-inc').value) || 0,
        rrMode: fmt === 'rr' ? rm : null, double: fmt === 'rr' && $('#cf-double').checked, deadline: fmt === 'rr' && rm === 'async' ? ($('#cf-deadline').value || '') : '', tvTheme: 'casual' };
      if (!nt.name) return;
      await save(Store.needUser()); Object.assign(nt, ownerFields(), { editors: [], slug: uniqueSlug(slugify(nt.name)) });
      await save(Store.set('tournaments/' + nt.id, nt)); S.pendingTab = 'players'; location.hash = 't-' + nt.id;
    } else if (id === 'addForm') {
      const p = parseLine([$('#pf-name').value, $('#pf-rating').value, $('#pf-group').value].join(','));
      if (p) { const r = (S.roster || []).find(x => x.name.toLowerCase() === p.name.toLowerCase()); if (r) { p.rating = p.rating || r.rating || ''; } await addPlayers([p]); $('#pf-name').value = ''; $('#pf-rating').value = ''; $('#pf-name').focus(); }
    } else if (id === 'bulkForm') {
      const list = $('#pf-bulk').value.split('\n').map(parseLine).filter(Boolean); await addPlayers(list); $('#pf-bulk').value = ''; if (list.length) toast(`${list.length} baris diproses.`);
    } else if (id === 'setForm') {
      const p = { name: $('#sf-name').value.trim() || t.name, date: $('#sf-date').value, place: $('#sf-place').value.trim(), clock: parseInt($('#sf-clock').value) || 10, inc: parseInt($('#sf-inc').value) || 0 };
      if (t.format === 'swiss') { p.rounds = Math.max(1, Math.min(20, parseInt($('#sf-rounds').value) || t.rounds)); p.byePts = Number($('#sf-bye').value); }
      if ($('#sf-deadline')) p.deadline = $('#sf-deadline').value;
      if ($('#sf-slug')) { const raw = $('#sf-slug').value.trim(); const sl = slugify(raw || p.name); if (sl !== t.slug) { const u = uniqueSlug(sl, t.id); if (u !== sl) toast('Alamat itu sudah dipakai, diganti menjadi ' + u); p.slug = u; } }
      if ($('#sf-editors') && isOwner(t)) p.editors = [...new Set($('#sf-editors').value.split(/[\s,;]+/).map(x => x.trim().toLowerCase()).filter(x => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)))];
      await save(Store.update(tPath(), p)); toast('Pengaturan disimpan.');
    } else if (id === 'rosterForm') {
      await save(Store.needUser());
      const r = Object.assign({ id: uid(), name: $('#ro-name').value.trim(), group: $('#ro-group').value, rating: parseInt($('#ro-rating').value) || '' }, ownerFields());
      if (!r.name) return; if ((S.roster || []).some(x => x.name.toLowerCase() === r.name.toLowerCase())) return toast('Nama ini sudah tersimpan.');
      await save(Store.set('roster/' + r.id, r)); $('#ro-name').value = ''; $('#ro-rating').value = ''; $('#ro-name').focus();
    } else if (id === 'joinForm') {
      const name = $('#jf-name').value.trim().slice(0, 60); if (!name) return;
      if (t.players.some(p => p.name.toLowerCase() === name.toLowerCase())) return toast('Nama ini sudah terdaftar.');
      await save(Store.arrayAdd(tPath(), 'players', { id: uid(), name, group: $('#jf-group').value, rating: parseInt($('#jf-rating').value) || '', withdrawn: false }));
      S.joined = name; render();
    }
  } catch (err) { console.log(err); }
});

window.addEventListener('hashchange', () => { route(); if (S.pendingTab && S.view === 't') { S.tab = S.pendingTab; S.pendingTab = null; render(); } });

/* ---------- mulai ---------- */
(async () => {
  await Store.init();
  Store.onAuth(() => render());
  const timer = setTimeout(() => { if (S.tournaments === null) { S.tournaments = []; render(); } }, 12000);
  Store.watchCol('tournaments', list => { clearTimeout(timer); S.tournaments = list; { const r = parseHash(); if (r.id && resolveId(r.id) !== S.id) route(); } if (['home', 'club', 'players', 'publik'].includes(S.view)) { if (S.view === 'club' && !S.club) loadClub(); render(); } }, () => { S.tournaments = S.tournaments || []; render(); });
  Store.watchCol('roster', list => { S.roster = list; if (['players', 't', 'home'].includes(S.view)) render(); });
  route();
})();
}
