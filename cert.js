/* Pembuat sertifikat (canvas). Ukuran A4 lanskap 2000x1414 px. */
(function () {
  const W = 2000, H = 1414;
  const C = {};
  C.W = W; C.H = H;

  C.defaults = () => ({
    template: 'royal',
    accent: '#1c2f5a',
    heading: 'SERTIFIKAT',
    winTitle: 'PENGHARGAAN',
    partTitle: 'KEIKUTSERTAAN',
    intro: 'Diberikan kepada',
    winBody: 'Atas prestasinya meraih {peringkat} dalam {turnamen} yang diselenggarakan pada {tanggal} di {tempat}.',
    partBody: 'Atas partisipasinya sebagai peserta {turnamen} yang diselenggarakan pada {tanggal} di {tempat}.',
    org: 'Klub Catur FIF · Telkom University',
    winners: 3,
    signers: [{ name: '', role: 'Ketua Panitia' }, { name: '', role: 'Pembina Klub Catur FIF' }],
    logo: null, bg: null, textColor: '#1b1b1b', nameY: 0
  });

  C.TEMPLATES = { royal: 'Royal biru-emas (potret)', royal_marun: 'Royal marun (potret)', royal_hijau: 'Royal hijau (potret)', klasik: 'Klasik emas', klasik_biru: 'Klasik biru', modern: 'Modern hijau', modern_ungu: 'Modern ungu', esports: 'Esports gelap', kustom: 'Desain sendiri (unggah latar)' };
  C.base = t => String(t || 'royal').split('_')[0];
  C.portrait = t => C.base(t) === 'royal';
  C.ACCENTS = { royal: '#1c2f5a', royal_marun: '#6b1d2f', royal_hijau: '#16503a', klasik: '#1f7a4a', klasik_biru: '#1c3f7a', modern: '#1f7a4a', modern_ungu: '#5a2d8c', esports: '#3ef08a', kustom: '#1f7a4a' };
  const MEDAL = ['#d4a72c', '#a7b1ba', '#c07a3e'];

  const imgCache = {};
  function loadImg(src) {
    if (!src) return Promise.resolve(null);
    if (imgCache[src]) return imgCache[src];
    return imgCache[src] = new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  }
  let fontsReady = null;
  C.fonts = function () {
    if (!fontsReady) fontsReady = Promise.all(['800 40px Nunito', '600 40px Nunito', '700 40px "Playfair Display"', '400 40px "Great Vibes"', '800 40px Orbitron'].map(f => document.fonts.load(f).catch(() => {}))).then(() => document.fonts.ready);
    return fontsReady;
  };

  C.fill = function (text, d) {
    return String(text || '').replace(/\{(\w+)\}/g, (m, k) => ({
      nama: d.name, peringkat: d.rankTitle, turnamen: d.tournament, tanggal: d.date || '-', tempat: d.place || '-', poin: d.score == null ? '-' : d.score, format: d.format || ''
    }[k] ?? m));
  };

  function wrap(ctx, text, x, y, maxW, lh, align) {
    const words = text.split(/\s+/); let line = '', lines = [];
    words.forEach(w => { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line);
    ctx.textAlign = align || 'center';
    lines.forEach((l, i) => ctx.fillText(l, x, y + i * lh));
    return lines.length * lh;
  }
  function fitFont(ctx, text, font, size, maxW) {
    let s = size; do { ctx.font = font.replace('{s}', s); s -= 4; } while (ctx.measureText(text).width > maxW && s > 30);
  }
  function drawImgFit(ctx, img, x, y, w, h) {
    const r = Math.min(w / img.width, h / img.height), iw = img.width * r, ih = img.height * r;
    ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
  }
  function cover(ctx, img) {
    const r = Math.max(W / img.width, H / img.height), iw = img.width * r, ih = img.height * r;
    ctx.drawImage(img, (W - iw) / 2, (H - ih) / 2, iw, ih);
  }
  function medal(ctx, x, y, r, rank, ink) {
    const col = MEDAL[rank - 1] || '#6c8f7a';
    ctx.save();
    ctx.fillStyle = col; ctx.beginPath();
    ctx.moveTo(x - r * .55, y - r * 1.9); ctx.lineTo(x - r * .1, y - r * .6); ctx.lineTo(x - r * .9, y - r * .6); ctx.closePath(); ctx.globalAlpha = .7; ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + r * .55, y - r * 1.9); ctx.lineTo(x + r * .1, y - r * .6); ctx.lineTo(x + r * .9, y - r * .6); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = r * .12; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(x, y, r * .78, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = ink || '#fff'; ctx.font = `800 ${Math.round(r * 1.05)}px Nunito`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(rank <= 3 ? String(rank) : '★', x, y + r * .05);
    ctx.restore();
  }
  function signatures(ctx, cfg, y, color, font, x0, x1) {
    const ss = (cfg.signers || []).slice(0, cfg.signerCount || 2).filter(s => s && (s.name || s.role));
    if (!ss.length) return;
    const span = x1 - x0, step = span / ss.length;
    ss.forEach((s, i) => {
      const cx = x0 + step * (i + .5);
      ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx - 220, y); ctx.lineTo(cx + 220, y); ctx.stroke();
      ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.font = `700 40px ${font}`; ctx.fillText(s.name || ' ', cx, y + 52);
      ctx.font = `400 32px ${font}`; ctx.globalAlpha = .75; ctx.fillText(s.role || '', cx, y + 96); ctx.globalAlpha = 1;
    });
  }

  // d: {name, rank, rankTitle, winner, tournament, date, place, score, format}
  C.draw = async function (canvas, cfg, d) {
    cfg = Object.assign(C.defaults(), cfg || {});
    await C.fonts();
    const ctx = canvas.getContext('2d');
    if (C.portrait(cfg.template)) { canvas.width = H; canvas.height = W; } else { canvas.width = W; canvas.height = H; }
    const [logo, bg] = await Promise.all([loadImg(cfg.logo), loadImg(cfg.bg)]);
    const t = C.base(cfg.template), acc = cfg.accent || '#1f7a4a';
    const title = d.winner ? cfg.winTitle : cfg.partTitle;
    const body = C.fill(d.winner ? cfg.winBody : cfg.partBody, d);
    ctx.textBaseline = 'alphabetic';

    if (t === 'royal') {
      const PW = H, PH = W, navy = cfg.accent || '#1c2f5a', gold = '#c9a03a', ink = navy;
      ctx.fillStyle = navy; ctx.fillRect(0, 0, PW, PH);
      ctx.fillStyle = '#fbf8ef'; ctx.fillRect(40, 40, PW - 80, PH - 80);
      // pita kotak catur atas & bawah
      const band = (y, h) => { ctx.fillStyle = navy; ctx.fillRect(40, y, PW - 80, h); const sq = 44; ctx.fillStyle = 'rgba(255,255,255,.07)'; for (let yy = y; yy < y + h; yy += sq) for (let x = 40; x < PW - 40; x += sq) if (((x - 40) / sq + (yy - y) / sq) % 2 < 1) ctx.fillRect(x, yy, sq, sq); ctx.fillStyle = gold; ctx.fillRect(40, y + (y < 100 ? h : -6), PW - 80, 6); };
      band(40, 360); band(PH - 140, 100);
      ctx.strokeStyle = gold; ctx.lineWidth = 4; ctx.strokeRect(60, 60, PW - 120, PH - 120);
      if (logo) drawImgFit(ctx, logo, 90, 80, 120, 120);
      ctx.textAlign = 'center'; ctx.fillStyle = gold; ctx.font = '700 30px Nunito'; spaced(ctx, 'TURNAMEN CATUR', PW / 2, 150, 12);
      ctx.fillStyle = '#ffffff'; ctx.font = '700 130px "Playfair Display"'; fitFont(ctx, cfg.heading, '700 {s}px "Playfair Display"', 130, PW - 300); ctx.fillText(cfg.heading, PW / 2, 290);
      ctx.fillStyle = gold; ctx.font = 'italic 400 44px "Playfair Display"'; ctx.fillText(title.charAt(0) + title.slice(1).toLowerCase(), PW / 2, 360);
      ctx.save(); ctx.globalAlpha = .035; ctx.fillStyle = navy; ctx.font = '400 700px serif'; ctx.fillText('♛', PW / 2, 1380); ctx.restore();
      ctx.fillStyle = '#9a8a5a'; ctx.font = '600 28px Nunito'; spaced(ctx, cfg.intro.toUpperCase(), PW / 2, 560 + cfg.nameY, 8);
      ctx.strokeStyle = gold; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(200, 550 + cfg.nameY); ctx.lineTo(PW / 2 - 260, 550 + cfg.nameY); ctx.moveTo(PW / 2 + 260, 550 + cfg.nameY); ctx.lineTo(PW - 200, 550 + cfg.nameY); ctx.stroke();
      fitFont(ctx, d.name, 'italic 700 {s}px "Playfair Display"', 130, PW - 260); ctx.fillStyle = ink; ctx.fillText(d.name, PW / 2, 720 + cfg.nameY);
      let y = 800 + cfg.nameY;
      if (d.winner) {
        const rw = 640, rh = 110, rx = PW / 2 - rw / 2; const col = MEDAL[d.rank - 1] || gold;
        const g = ctx.createLinearGradient(0, y, 0, y + rh); g.addColorStop(0, col); g.addColorStop(1, shade(col, -30)); ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(rx + 40, y); ctx.lineTo(rx + rw - 40, y); ctx.lineTo(rx + rw, y + rh / 2); ctx.lineTo(rx + rw - 40, y + rh); ctx.lineTo(rx + 40, y + rh); ctx.lineTo(rx, y + rh / 2); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '800 46px Nunito'; spaced(ctx, d.rankTitle.toUpperCase(), PW / 2, y + 72, 6);
        ctx.fillStyle = col; ctx.font = '400 60px serif'; ctx.fillText('★  ★  ★', PW / 2, y + 200); y += 260;
      } else y += 40;
      ctx.fillStyle = '#4a4a4a'; ctx.font = 'italic 400 38px "Playfair Display"'; y += wrap(ctx, body, PW / 2, y + 20, PW - 360, 56);
      ctx.strokeStyle = gold; ctx.beginPath(); ctx.moveTo(PW / 2 - 300, y + 60); ctx.lineTo(PW / 2 + 300, y + 60); ctx.stroke();
      ctx.fillStyle = ink; ctx.font = '700 52px "Playfair Display"'; fitFont(ctx, d.tournament, '700 {s}px "Playfair Display"', 52, PW - 300); ctx.fillText(d.tournament, PW / 2, y + 150);
      ctx.fillStyle = '#7a7a7a'; ctx.font = '600 30px Nunito'; ctx.fillText([d.date, d.place].filter(Boolean).join(' · '), PW / 2, y + 200);
      signatures(ctx, cfg, PH - 380, ink, 'Nunito', 120, PW - 120);
      ctx.fillStyle = '#8a8a8a'; ctx.font = '600 24px Nunito'; ctx.textAlign = 'left'; ctx.fillText(cfg.org, 100, PH - 175);
      ctx.textAlign = 'right'; ctx.fillText(d.certNo || '', PW - 100, PH - 175);
      return canvas;
    }

    if (t === 'modern') {
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
      const bw = 460;
      ctx.fillStyle = acc; ctx.fillRect(0, 0, bw, H);
      ctx.fillStyle = 'rgba(255,255,255,.08)';
      const sq = 92; for (let y = 0; y < H; y += sq) for (let x = 0; x < bw; x += sq) if (((x + y) / sq) % 2 === 0) ctx.fillRect(x, y, sq, sq);
      ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.font = '400 340px serif'; ctx.textAlign = 'center'; ctx.fillText('♚', bw / 2, H / 2 + 120);
      if (logo) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(bw / 2, 210, 120, 0, 7); ctx.fill(); drawImgFit(ctx, logo, bw / 2 - 90, 120, 180, 180); }
      const x = bw + 120, mw = W - x - 120, ink = '#15231b';
      ctx.fillStyle = acc; ctx.font = '800 120px Nunito'; ctx.textAlign = 'left'; ctx.fillText(cfg.heading, x, 250);
      ctx.fillStyle = ink; ctx.font = '600 52px Nunito'; ctx.fillText(title, x, 330);
      if (d.winner) medal(ctx, W - 260, 250, 90, d.rank);
      ctx.globalAlpha = .7; ctx.font = '600 40px Nunito'; ctx.fillText(cfg.intro, x, 470 + cfg.nameY); ctx.globalAlpha = 1;
      fitFont(ctx, d.name, '800 {s}px Nunito', 130, mw); ctx.fillStyle = ink; ctx.fillText(d.name, x, 610 + cfg.nameY);
      ctx.fillStyle = acc; ctx.fillRect(x, 650 + cfg.nameY, 260, 10);
      if (d.winner) { ctx.fillStyle = acc; ctx.font = '800 64px Nunito'; ctx.fillText(d.rankTitle, x, 760 + cfg.nameY); }
      ctx.fillStyle = ink; ctx.font = '400 40px Nunito'; wrap(ctx, body, x, (d.winner ? 850 : 770) + cfg.nameY, mw, 58, 'left');
      signatures(ctx, cfg, 1200, ink, 'Nunito', x - 40, W - 60);
      ctx.globalAlpha = .6; ctx.font = '600 30px Nunito'; ctx.textAlign = 'left'; ctx.fillStyle = ink; ctx.fillText(cfg.org, x, H - 50); ctx.globalAlpha = 1;
      return canvas;
    }

    if (t === 'esports') {
      ctx.fillStyle = '#0b1611'; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.globalAlpha = .07; ctx.strokeStyle = acc; ctx.lineWidth = 40;
      for (let i = -H; i < W; i += 140) { ctx.beginPath(); ctx.moveTo(i, H); ctx.lineTo(i + H, 0); ctx.stroke(); }
      ctx.restore();
      const g = ctx.createRadialGradient(W / 2, H * .45, 100, W / 2, H * .45, 1000); g.addColorStop(0, hexA(acc, .35)); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = acc; ctx.lineWidth = 8; ctx.shadowColor = acc; ctx.shadowBlur = 30;
      clipCorner(ctx, 60, 60, W - 120, H - 120, 70); ctx.stroke(); ctx.shadowBlur = 0;
      const ink = '#eaf6ee';
      if (logo) drawImgFit(ctx, logo, W / 2 - 80, 110, 160, 160);
      ctx.textAlign = 'center'; ctx.fillStyle = acc; ctx.font = '800 110px Orbitron'; ctx.fillText(cfg.heading, W / 2, logo ? 380 : 300);
      ctx.fillStyle = ink; ctx.font = '600 46px Nunito'; ctx.fillText(title, W / 2, logo ? 450 : 370);
      ctx.globalAlpha = .7; ctx.font = '600 40px Nunito'; ctx.fillText(cfg.intro, W / 2, 560 + cfg.nameY); ctx.globalAlpha = 1;
      fitFont(ctx, d.name.toUpperCase(), '800 {s}px Orbitron', 120, W - 400); ctx.fillStyle = '#fff'; ctx.shadowColor = acc; ctx.shadowBlur = 24; ctx.fillText(d.name.toUpperCase(), W / 2, 700 + cfg.nameY); ctx.shadowBlur = 0;
      if (d.winner) { ctx.fillStyle = acc; ctx.font = '800 66px Orbitron'; ctx.fillText(d.rankTitle.toUpperCase(), W / 2, 810 + cfg.nameY); medal(ctx, 260, 300, 95, d.rank, '#0b1611'); medal(ctx, W - 260, 300, 95, d.rank, '#0b1611'); }
      ctx.fillStyle = ink; ctx.font = '400 40px Nunito'; wrap(ctx, body, W / 2, (d.winner ? 900 : 820) + cfg.nameY, 1400, 58);
      signatures(ctx, cfg, 1180, ink, 'Nunito', 200, W - 200);
      ctx.globalAlpha = .55; ctx.font = '600 28px Nunito'; ctx.textAlign = 'center'; ctx.fillStyle = ink; ctx.fillText(cfg.org, W / 2, H - 90); ctx.globalAlpha = 1;
      return canvas;
    }

    if (t === 'kustom') {
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
      if (bg) cover(ctx, bg);
      else { ctx.fillStyle = '#f1f3ef'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#8a958d'; ctx.font = '600 44px Nunito'; ctx.textAlign = 'center'; ctx.fillText('Unggah gambar latar sertifikat Anda (A4 lanskap)', W / 2, 120); }
      const ink = cfg.textColor || '#1b1b1b';
      if (logo) drawImgFit(ctx, logo, W / 2 - 80, 120, 160, 160);
      ctx.textAlign = 'center'; ctx.fillStyle = ink;
      if (cfg.heading) { ctx.font = '700 110px "Playfair Display"'; ctx.fillText(cfg.heading, W / 2, 390); }
      ctx.font = '600 46px Nunito'; ctx.fillText(title, W / 2, 460);
      ctx.globalAlpha = .8; ctx.font = '400 40px Nunito'; ctx.fillText(cfg.intro, W / 2, 570 + cfg.nameY); ctx.globalAlpha = 1;
      fitFont(ctx, d.name, '400 {s}px "Great Vibes"', 170, W - 400); ctx.fillText(d.name, W / 2, 730 + cfg.nameY);
      if (d.winner) { ctx.font = '800 60px Nunito'; ctx.fillText(d.rankTitle, W / 2, 830 + cfg.nameY); }
      ctx.font = '400 40px Nunito'; wrap(ctx, body, W / 2, (d.winner ? 910 : 840) + cfg.nameY, 1400, 58);
      signatures(ctx, cfg, 1190, ink, 'Nunito', 200, W - 200);
      return canvas;
    }

    // klasik
    ctx.fillStyle = '#fbf7ec'; ctx.fillRect(0, 0, W, H);
    const gold = '#b8892b';
    ctx.strokeStyle = acc; ctx.lineWidth = 34; ctx.strokeRect(17, 17, W - 34, H - 34);
    ctx.strokeStyle = gold; ctx.lineWidth = 6; ctx.strokeRect(70, 70, W - 140, H - 140);
    ctx.lineWidth = 2; ctx.strokeRect(90, 90, W - 180, H - 180);
    // sudut papan catur
    [[90, 90], [W - 90 - 120, 90], [90, H - 90 - 120], [W - 90 - 120, H - 90 - 120]].forEach(([x, y]) => {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) { ctx.fillStyle = hexA(acc, .85); ctx.fillRect(x + i * 30, y + j * 30, 30, 30); }
    });
    ctx.save(); ctx.globalAlpha = .06; ctx.fillStyle = acc; ctx.font = '400 900px serif'; ctx.textAlign = 'center'; ctx.fillText('♞', W / 2, H / 2 + 330); ctx.restore();
    const ink = '#2a2418';
    if (logo) drawImgFit(ctx, logo, W / 2 - 80, 130, 160, 160);
    ctx.textAlign = 'center'; ctx.fillStyle = acc; ctx.font = '700 120px "Playfair Display"'; ctx.fillText(cfg.heading, W / 2, logo ? 410 : 330);
    ctx.fillStyle = gold; ctx.font = '600 46px Nunito'; spaced(ctx, title, W / 2, logo ? 480 : 400, 10);
    ctx.fillStyle = ink; ctx.globalAlpha = .75; ctx.font = '400 40px Nunito'; ctx.fillText(cfg.intro, W / 2, 590 + cfg.nameY); ctx.globalAlpha = 1;
    fitFont(ctx, d.name, '400 {s}px "Great Vibes"', 170, W - 500); ctx.fillStyle = ink; ctx.fillText(d.name, W / 2, 750 + cfg.nameY);
    ctx.strokeStyle = gold; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(W / 2 - 500, 790 + cfg.nameY); ctx.lineTo(W / 2 + 500, 790 + cfg.nameY); ctx.stroke();
    if (d.winner) { ctx.fillStyle = acc; ctx.font = '700 64px "Playfair Display"'; ctx.fillText(d.rankTitle, W / 2, 880 + cfg.nameY); medal(ctx, 330, 360, 100, d.rank); medal(ctx, W - 330, 360, 100, d.rank); }
    ctx.fillStyle = ink; ctx.font = '400 40px Nunito'; wrap(ctx, body, W / 2, (d.winner ? 960 : 880) + cfg.nameY, 1350, 58);
    signatures(ctx, cfg, 1110, ink, 'Nunito', 260, W - 260);
    ctx.globalAlpha = .6; ctx.fillStyle = ink; ctx.font = '600 28px Nunito'; ctx.textAlign = 'center'; ctx.fillText(cfg.org, W / 2, H - 150); ctx.font = '600 22px Nunito'; ctx.fillText(d.certNo || '', W / 2, H - 112); ctx.globalAlpha = 1;
    return canvas;
  };

  function spaced(ctx, text, x, y, sp) {
    const chars = [...text], w = chars.reduce((a, c) => a + ctx.measureText(c).width + sp, -sp);
    let cx = x - w / 2; ctx.textAlign = 'left';
    chars.forEach(c => { ctx.fillText(c, cx, y); cx += ctx.measureText(c).width + sp; });
    ctx.textAlign = 'center';
  }
  function clipCorner(ctx, x, y, w, h, c) {
    ctx.beginPath(); ctx.moveTo(x + c, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h - c); ctx.lineTo(x + w - c, y + h); ctx.lineTo(x, y + h); ctx.lineTo(x, y + c); ctx.closePath();
  }
  function shade(hex, p) {
    const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex || ''); if (!m) return hex;
    return '#' + [1, 2, 3].map(i => Math.max(0, Math.min(255, parseInt(m[i], 16) + p)).toString(16).padStart(2, '0')).join('');
  }
  function hexA(hex, a) {
    const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex || ''); if (!m) return `rgba(31,122,74,${a})`;
    return `rgba(${parseInt(m[1], 16)},${parseInt(m[2], 16)},${parseInt(m[3], 16)},${a})`;
  }

  // Perkecil gambar unggahan agar muat di database
  C.shrink = function (file, maxSide, type) {
    return new Promise((ok, no) => {
      const r = new FileReader();
      r.onload = () => { const i = new Image(); i.onload = () => {
        const s = Math.min(1, maxSide / Math.max(i.width, i.height)), c = document.createElement('canvas');
        c.width = Math.round(i.width * s); c.height = Math.round(i.height * s);
        c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
        ok(c.toDataURL(type || 'image/png', .82));
      }; i.onerror = no; i.src = r.result; };
      r.onerror = no; r.readAsDataURL(file);
    });
  };

  window.Cert = C;
})();
