/* Mesin turnamen catur: poin, klasemen, tiebreak, pairing Swiss, Berger (round robin), dan bracket eliminasi. */
(function (root) {
  const E = {};

  // Hasil: '1-0', '0-1', '1/2', '+-' (putih menang WO), '-+' (hitam menang WO), '--' (keduanya WO), 'bye'
  E.RESULTS = ['1-0', '1/2', '0-1', '+-', '-+', '--'];

  E.points = function (g) {
    switch (g.res) {
      case '1-0': case '+-': return [1, 0];
      case '0-1': case '-+': return [0, 1];
      case '1/2': return [0.5, 0.5];
      case '--': return [0, 0];
      case 'bye': return [g.byePts == null ? 1 : g.byePts, 0];
      default: return null;
    }
  };

  const played = g => g.res && g.b && !['+-', '-+', '--', 'bye'].includes(g.res);

  // Klasemen dengan tiebreak. order: 'swiss' | 'rr'
  E.standings = function (players, games, order) {
    const S = {};
    players.forEach(p => {
      S[p.id] = { id: p.id, p, score: 0, games: 0, wins: 0, draws: 0, losses: 0, opps: [], colors: [], bye: false, whites: 0, blacks: 0, res: {} };
    });
    const done = games.filter(g => E.points(g)).sort((a, b) => (a.r || 0) - (b.r || 0));
    done.forEach(g => {
      const [pw, pb] = E.points(g);
      const W = S[g.w], B = g.b ? S[g.b] : null;
      if (W) {
        W.score += pw;
        if (g.res === 'bye') W.bye = true;
        if (B) {
          W.games++; W.colors.push('w'); W.whites++;
          if (pw === 1) W.wins++; else if (pw === 0.5) W.draws++; else W.losses++;
          W.res[g.b] = (W.res[g.b] || []).concat(pw);
          if (played(g)) W.opps.push({ id: g.b, pts: pw });
        }
      }
      if (B) {
        B.score += pb;
        B.games++; B.colors.push('b'); B.blacks++;
        if (pb === 1) B.wins++; else if (pb === 0.5) B.draws++; else B.losses++;
        B.res[g.w] = (B.res[g.w] || []).concat(pb);
        if (played(g)) B.opps.push({ id: g.w, pts: pb });
      }
    });
    const list = Object.values(S);
    list.forEach(s => {
      const os = s.opps.map(o => S[o.id] ? S[o.id].score : 0);
      s.bh = os.reduce((a, b) => a + b, 0);
      s.bhc1 = os.length > 1 ? s.bh - Math.min(...os) : s.bh;
      s.sb = s.opps.reduce((a, o) => a + (S[o.id] ? S[o.id].score * o.pts : 0), 0);
    });
    const r = p => Number(p.p.rating) || 0;
    const keys = order === 'rr'
      ? [s => s.score, s => s.sb, s => s.wins, s => r(s)]
      : [s => s.score, s => s.bhc1, s => s.bh, s => s.sb, s => s.wins, s => r(s)];
    list.sort((a, b) => {
      for (const k of keys) { const d = k(b) - k(a); if (Math.abs(d) > 1e-9) return d; }
      return String(a.p.name).localeCompare(String(b.p.name));
    });
    // Peringkat bersama bila semua kunci (kecuali rating) sama
    list.forEach((s, i) => {
      const prev = list[i - 1];
      const same = prev && keys.slice(0, -1).every(k => Math.abs(k(prev) - k(s)) < 1e-9);
      s.rank = same ? prev.rank : i + 1;
    });
    return list;
  };

  // ---------- SWISS ----------
  function colorPref(s) {
    // positif = butuh putih, negatif = butuh hitam; |2| = wajib
    const c = s.colors, d = s.whites - s.blacks;
    if (c.length >= 2 && c[c.length - 1] === c[c.length - 2]) return c[c.length - 1] === 'w' ? -2 : 2;
    if (d >= 2) return -2;
    if (d <= -2) return 2;
    if (d > 0) return -1;
    if (d < 0) return 1;
    if (c.length) return c[c.length - 1] === 'w' ? -0.5 : 0.5;
    return 0;
  }

  function assignColors(a, b, board) {
    // a peringkat lebih tinggi
    const pa = colorPref(a), pb = colorPref(b);
    if (pa > pb) return [a, b];
    if (pb > pa) return [b, a];
    if (!a.colors.length && !b.colors.length) return board % 2 === 0 ? [a, b] : [b, a];
    // sama: berikan peringkat lebih tinggi warna kebalikan dari terakhirnya
    const last = a.colors[a.colors.length - 1];
    if (last === 'w') return [b, a];
    if (last === 'b') return [a, b];
    return [a, b];
  }

  // pairs: [[whiteId, blackId|null]]
  E.swissPair = function (players, games) {
    const active = players.filter(p => !p.withdrawn);
    const st = E.standings(players, games, 'swiss').filter(s => !s.p.withdrawn);
    // urut: skor, lalu rating (urutan awal), bukan tiebreak, sesuai pairing Swiss umum
    st.sort((a, b) => b.score - a.score || (Number(b.p.rating) || 0) - (Number(a.p.rating) || 0) || active.indexOf(a.p) - active.indexOf(b.p));
    const met = {};
    games.forEach(g => { if (g.b) { met[g.w + '|' + g.b] = met[g.b + '|' + g.w] = 1; } });
    const hasMet = (a, b) => met[a.id + '|' + b.id];

    let bye = null, pool = st.slice();
    let budget = 200000;

    function pairList(list, allowRematch) {
      if (!list.length) return [];
      if (--budget < 0) return null;
      const p = list[0], rest = list.slice(1);
      // kelompok skor p dalam list
      const grp = list.filter(x => x.score === p.score);
      const half = Math.floor(grp.length / 2);
      const desired = grp.length > 1 ? half : 1; // indeks lawan ideal (relatif terhadap p di posisi 0)
      const cands = rest.map((c, i) => ({ c, i: i + 1 }))
        .filter(o => allowRematch || !hasMet(p, o.c))
        .sort((x, y) => {
          const dx = Math.abs(p.score - x.c.score), dy = Math.abs(p.score - y.c.score);
          if (dx !== dy) return dx - dy;
          const cx = Math.abs(colorPref(p)) === 2 && Math.sign(colorPref(p)) === Math.sign(colorPref(x.c)) && Math.abs(colorPref(x.c)) === 2 ? 1 : 0;
          const cy = Math.abs(colorPref(p)) === 2 && Math.sign(colorPref(p)) === Math.sign(colorPref(y.c)) && Math.abs(colorPref(y.c)) === 2 ? 1 : 0;
          if (cx !== cy) return cx - cy;
          return Math.abs(x.i - desired) - Math.abs(y.i - desired);
        });
      for (const o of cands) {
        const r = pairList(rest.filter(x => x !== o.c), allowRematch);
        if (r) return [[p, o.c]].concat(r);
        if (budget < 0) return null;
      }
      return null;
    }

    function attempt(allowRematch) {
      if (pool.length % 2 === 1) {
        // bye: dari bawah, yang belum pernah bye
        const order = pool.slice().reverse();
        const cands = order.filter(s => !s.bye).concat(order.filter(s => s.bye));
        for (const c of cands) {
          budget = 200000;
          const r = pairList(pool.filter(x => x !== c), allowRematch);
          if (r) { bye = c; return r; }
        }
        return null;
      }
      budget = 200000;
      return pairList(pool, allowRematch);
    }

    let pairs = attempt(false), rematch = false;
    if (!pairs) { pairs = attempt(true); rematch = true; }
    if (!pairs) return { pairs: [], rematch: true, failed: true };
    // urutkan papan: skor tertinggi dulu
    pairs.sort((x, y) => Math.max(y[0].score, y[1].score) - Math.max(x[0].score, x[1].score) || (y[0].score + y[1].score) - (x[0].score + x[1].score));
    const out = pairs.map((pr, i) => {
      const [a, b] = st.indexOf(pr[0]) < st.indexOf(pr[1]) ? pr : [pr[1], pr[0]];
      const [w, bl] = assignColors(a, b, i);
      return [w.id, bl.id];
    });
    if (bye) out.push([bye.id, null]);
    return { pairs: out, rematch };
  };

  E.suggestSwissRounds = n => Math.max(3, Math.ceil(Math.log2(Math.max(n, 2))) + 1);

  // ---------- ROUND ROBIN (Berger / metode lingkaran) ----------
  // returns [{r, w, b}] b bisa null (bye)
  E.berger = function (ids, double) {
    const arr = ids.slice();
    if (arr.length % 2) arr.push(null);
    const n = arr.length, out = [];
    let a = arr.slice();
    for (let r = 0; r < n - 1; r++) {
      for (let i = 0; i < n / 2; i++) {
        let x = a[i], y = a[n - 1 - i];
        let w, b;
        if (i === 0) { [w, b] = r % 2 === 0 ? [x, y] : [y, x]; }
        else { [w, b] = i % 2 === 1 ? [y, x] : [x, y]; }
        if (w === null) { w = b; b = null; }
        if (w !== null) out.push({ r: r + 1, w, b });
      }
      // putar: elemen terakhir tetap
      const last = a[n - 1];
      a = [a[n - 2]].concat(a.slice(0, n - 2)).concat([last]);
    }
    if (double) {
      const R = n - 1;
      out.slice().forEach(g => out.push({ r: g.r + R, w: g.b === null ? g.w : g.b, b: g.b === null ? null : g.w }));
    }
    return out;
  };

  // ---------- ELIMINASI ----------
  E.seedOrder = function (size) {
    let a = [1, 2];
    while (a.length < size) {
      const m = a.length * 2 + 1, nx = [];
      a.forEach(s => nx.push(s, m - s));
      a = nx;
    }
    return a;
  };
  E.koSize = n => { let s = 2; while (s < n) s *= 2; return s; };
  E.koRounds = n => Math.log2(E.koSize(n));

  // seeds: id terurut unggulan 1..n
  E.koFirstRound = function (seeds) {
    const size = E.koSize(seeds.length), ord = E.seedOrder(size), out = [];
    for (let s = 0; s < size / 2; s++) {
      const A = seeds[ord[2 * s] - 1] || null, B = seeds[ord[2 * s + 1] - 1] || null;
      if (A && B) out.push({ r: 1, slot: s, w: A, b: B });
      else if (A || B) out.push({ r: 1, slot: s, w: A || B, b: null, res: 'bye' });
    }
    return out;
  };

  E.koWinner = function (g) {
    if (!g || !g.res) return null;
    if (g.res === 'bye' || g.res === '1-0' || g.res === '+-') return g.w;
    if (g.res === '0-1' || g.res === '-+') return g.b;
    if (g.res === '1/2') return g.tb === 'w' ? g.w : g.tb === 'b' ? g.b : null;
    return null;
  };
  E.koLoser = function (g) {
    const w = E.koWinner(g);
    if (!w || !g.b) return null;
    return w === g.w ? g.b : g.w;
  };

  // Kembalikan daftar game ronde ≥2 yang harus ada {r, slot, w, b}; pemain null bila belum diketahui
  E.koExpected = function (nPlayers, games) {
    const R = E.koRounds(nPlayers), size = E.koSize(nPlayers);
    const at = {};
    games.forEach(g => { at[g.r + ':' + g.slot] = g; });
    const out = [];
    for (let r = 2; r <= R; r++) {
      const slots = size / Math.pow(2, r);
      for (let s = 0; s < slots; s++) {
        const w = E.koWinner(at[(r - 1) + ':' + (2 * s)]);
        const b = E.koWinner(at[(r - 1) + ':' + (2 * s + 1)]);
        const exp = { r, slot: s, w: w || null, b: b || null };
        out.push(exp);
        at[r + ':' + s] = at[r + ':' + s] && at[r + ':' + s].w === exp.w && at[r + ':' + s].b === exp.b ? at[r + ':' + s] : Object.assign({}, exp, { res: null });
      }
    }
    return out;
  };

  E.koRoundName = function (r, R) {
    const left = R - r;
    if (left === 0) return 'Final';
    if (left === 1) return 'Semifinal';
    if (left === 2) return 'Perempat final';
    return 'Babak ' + Math.pow(2, left + 1) + ' besar';
  };

  if (typeof module !== 'undefined') module.exports = E;
  else root.Engine = E;
})(this);
