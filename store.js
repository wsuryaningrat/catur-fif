/* Penyimpanan data: Firebase Firestore (bila config.js diisi) atau localStorage (mode lokal).
   Semua akses memakai path ala Firestore: koleksi = jumlah segmen ganjil, dokumen = genap. */
(function () {
  const KEY = 'caturfif.v2';
  const clone = o => JSON.parse(JSON.stringify(o));
  const parent = p => p.split('/').slice(0, -1).join('/');

  const Store = {
    mode: 'local', db: null, queues: {}, docs: {}, subs: [], user: null, authSubs: [], authReady: false,

    async init() {
      const cfg = window.FIREBASE_CONFIG;
      if (cfg && cfg.projectId) {
        try {
          const v = '10.12.2';
          await loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-app-compat.js`);
          await loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-firestore-compat.js`);
          await loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-auth-compat.js`);
          firebase.initializeApp(cfg);
          this.db = firebase.firestore();
          this.auth = firebase.auth();
          this.auth.languageCode = (localStorage.getItem('caturfif.lang') || 'en');
          this.mode = 'db';
          await new Promise(ok => {
            this.auth.onAuthStateChanged(u => {
              this.user = u ? { uid: u.uid, name: u.displayName || u.email, email: u.email, photo: u.photoURL } : null;
              const first = !this.authReady; this.authReady = true;
              this.authSubs.forEach(f => f(this.user));
              if (first) ok();
            });
          });
          this.auth.getRedirectResult().catch(e => console.log('redirect', e));
        } catch (e) { console.log('Firebase gagal dimuat', e); }
      }
      if (this.mode === 'local') {
        try { this.docs = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { this.docs = {}; }
        addEventListener('storage', e => { if (e.key === KEY) { try { this.docs = JSON.parse(e.newValue) || {}; } catch (x) {} this.emit(); } });
      }
    },

    // ---- login Google (hanya mode database)
    onAuth(f) { this.authSubs.push(f); },
    async signIn() {
      if (this.mode !== 'db') return null;
      const p = new firebase.auth.GoogleAuthProvider();
      p.setCustomParameters({ prompt: 'select_account' });
      try { await this.auth.signInWithPopup(p); }
      catch (e) {
        if (['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment'].includes(e.code)) return this.auth.signInWithRedirect(p);
        throw e;
      }
      return this.user;
    },
    signOut() { return this.mode === 'db' ? this.auth.signOut() : Promise.resolve(); },
    async needUser() {
      if (this.mode !== 'db' || this.user) return;
      await this.signIn();
      if (!this.user) { const e = new Error('Perlu masuk dengan Google'); e.code = 'need-login'; throw e; }
    },
    localDocs() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
    // Salin data mode lokal (browser ini) ke database bersama. Dokumen yang sudah ada tidak ditimpa.
    async uploadLocal() {
      const docs = this.localDocs(); let n = 0;
      await this.needUser();
      const u = this.user, own = { ownerUid: u.uid, ownerEmail: (u.email || '').toLowerCase(), ownerName: u.name || '' };
      // dokumen induk dulu (turnamen), baru partai/sertifikat, supaya aturan kepemilikan terpenuhi
      const paths = Object.keys(docs).sort((a, b) => a.split('/').length - b.split('/').length);
      for (const path of paths) {
        let d = docs[path];
        if (/^(tournaments|roster)\/[^/]+$/.test(path)) d = Object.assign({}, d, own, path.startsWith('t') ? { editors: d.editors || [] } : {});
        const s = await this.db.doc(path).get();
        if (!s.exists) { await this.db.doc(path).set(d); n++; }
      }
      return n;
    },

    // ---- lokal
    persist() { try { localStorage.setItem(KEY, JSON.stringify(this.docs)); } catch (e) { console.log(e); } this.emit(); },
    emit() { this.subs.slice().forEach(f => f()); },
    sub(f) { this.subs.push(f); setTimeout(f, 0); return () => { this.subs = this.subs.filter(x => x !== f); }; },
    q(path, fn) { const p = (this.queues[path] || Promise.resolve()).then(fn, fn); this.queues[path] = p.catch(() => {}); return p; },
    localCol(path) { return Object.keys(this.docs).filter(k => parent(k) === path).map(k => this.docs[k]); },

    // ---- API
    watchCol(path, cb, err) {
      if (this.mode === 'db') return this.db.collection(path).onSnapshot(s => cb(s.docs.map(d => d.data())), err);
      return this.sub(() => cb(this.localCol(path).map(clone)));
    },
    watchDoc(path, cb, err) {
      if (this.mode === 'db') return this.db.doc(path).onSnapshot(s => cb(s.exists ? s.data() : null), err);
      return this.sub(() => cb(this.docs[path] ? clone(this.docs[path]) : null));
    },
    async getCol(path) {
      if (this.mode === 'db') { const s = await this.db.collection(path).get(); return s.docs.map(d => d.data()); }
      return this.localCol(path).map(clone);
    },
    async getDoc(path) {
      if (this.mode === 'db') { const s = await this.db.doc(path).get(); return s.exists ? s.data() : null; }
      return this.docs[path] ? clone(this.docs[path]) : null;
    },
    set(path, data) {
      if (this.mode === 'db') return this.q(path, async () => { await this.needUser(); return this.db.doc(path).set(data); });
      this.docs[path] = clone(data); this.persist(); return Promise.resolve();
    },
    update(path, data) {
      if (this.mode === 'db') return this.q(path, async () => { await this.needUser(); return this.db.doc(path).update(data); });
      if (!this.docs[path]) return Promise.reject(new Error('not found'));
      Object.assign(this.docs[path], clone(data)); this.persist(); return Promise.resolve();
    },
    arrayAdd(path, field, item) {
      if (this.mode === 'db') return this.q(path, async () => { await this.needUser(); return this.db.doc(path).update({ [field]: firebase.firestore.FieldValue.arrayUnion(item) }); });
      const d = this.docs[path]; if (!d) return Promise.reject(new Error('not found'));
      d[field] = (d[field] || []).concat([clone(item)]); this.persist(); return Promise.resolve();
    },
    del(path) {
      if (this.mode === 'db') return this.q(path, async () => { await this.needUser(); return this.db.doc(path).delete(); });
      delete this.docs[path]; this.persist(); return Promise.resolve();
    },
    async delTree(path, subcols) {
      for (const c of subcols) for (const d of await this.getCol(path + '/' + c)) await this.del(path + '/' + c + '/' + d.id);
      await this.del(path);
    }
  };

  function loadScript(src) {
    return new Promise((ok, no) => {
      if (document.querySelector(`script[src="${src}"]`)) return ok();
      const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s);
    });
  }
  window.loadScript = loadScript;
  window.Store = Store;
})();
