// Saves. Always in this browser; also in the private Claude cloud store when the page is opened from its claude.ai link.
const KEY = 'duckfall:';
const Store = {
  db: null, uid: null, downloads: null, cloud: 'checking', mem: {}, queue: {}, busy: {}, onchange() {},
  put(k, v) { const s = JSON.stringify(v); this.mem[k] = s; try { localStorage.setItem(KEY + k, s); return true; } catch { return false; } },
  get(k) { let s = this.mem[k]; try { s = localStorage.getItem(KEY + k) || s; } catch {} try { return s ? JSON.parse(s) : null; } catch { return null; } },
  drop(k) { delete this.mem[k]; try { localStorage.removeItem(KEY + k); } catch {} },
  async init() {
    try {
      if (!window.claude || !claude.use) { this.cloud = 'none'; return; }
      claude.use('downloads').then(d => { this.downloads = d; this.onchange(); }, () => {});
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); const uid = db && user && await user.id();
      if (!uid) { this.cloud = 'none'; return; } this.db = db; this.uid = uid; this.cloud = 'on';
    } catch { this.cloud = 'none'; } finally { this.onchange(); }
  },
  col() { return this.db.collection('data/users/' + this.uid); },
  // A save is split into parts written to the spare bank first, then the index doc is switched, so a dropped connection can't corrupt it.
  async push(k, box) {
    if (!this.db) return false; this.queue[k] = box; if (this.busy[k]) return true; this.busy[k] = true;
    try {
      while (this.queue[k]) {
        const b = this.queue[k]; delete this.queue[k]; const old = await this.col().doc(k).get(), bank = old.exists && old.data().bank === 'a' ? 'b' : 'a';
        const s = JSON.stringify(b.data), parts = []; for (let i = 0; i < s.length; i += 60000) parts.push(s.slice(i, i + 60000));
        for (let i = 0; i < parts.length; i++) await this.col().doc(`${k}-${bank}-${i}`).set({ s: parts[i] });
        await this.col().doc(k).set({ bank, parts: parts.length, at: b.at, label: b.label || '' });
      }
      this.cloud = 'on'; return true;
    } catch (e) { this.cloud = 'failed'; console.warn('cloud save', e && e.code); return false; } finally { this.busy[k] = false; this.onchange(); }
  },
  async pull(k) {
    if (!this.db) return null;
    try {
      const m = await this.col().doc(k).get(); if (!m.exists) return null; const { bank, parts, at, label } = m.data(); let s = '';
      for (let i = 0; i < parts; i++) { const d = await this.col().doc(`${k}-${bank}-${i}`).get(); if (!d.exists) return null; s += d.data().s; }
      return { at, label, data: JSON.parse(s) };
    } catch { return null; }
  },
  async newest(k) { const a = this.get(k), b = await this.pull(k); return !b ? a : !a || b.at > a.at ? b : a; },
  save(k, data, label, cloud = true) { const box = { at: Date.now(), label, data }; const ok = this.put(k, box); if (cloud) this.push(k, box); return ok; },
};
