// Kết nối giữa máy giáo viên và điện thoại học sinh. Mọi tin đều được mã hoá AES-GCM;
// khoá nằm trong mã QR (sau dấu #) nên máy chủ trung gian không đọc được họ tên học sinh.
{
const b64 = u => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const rnd = n => crypto.getRandomValues(new Uint8Array(n));
async function hop(key) {
  const k = await crypto.subtle.importKey('raw', un64(key), 'AES-GCM', false, ['encrypt', 'decrypt']);
  return {
    async dong(o) {
      const iv = rnd(12), d = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(JSON.stringify(o))));
      const r = new Uint8Array(12 + d.length); r.set(iv); r.set(d, 12); return r;
    },
    async mo(u) {
      try { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(0, 12) }, k, u.slice(12)))); } catch { return null; }
    }
  };
}
const goc = r => 'shdc-vn/' + r;
const OPT = { protocolVersion: 4, clean: true, keepalive: 25, connectTimeout: 7000, reconnectPeriod: 2000 };

window.Mang = {
  maMoi: () => ({ room: b64(rnd(6)), key: b64(rnd(16)) }),
  id: () => b64(rnd(5)),
  giai: async (key, s) => (await hop(key)).mo(un64(s)),
  // Giáo viên: nối mọi máy chủ, phát trạng thái, nhận tin học sinh
  async giaoVien({ room, key }, nhan, trangThai) {
    const h = await hop(key), T = goc(room), thay = new Set;
    const cs = MAY_CHU.map(u => {
      const c = mqtt.connect(u, { ...OPT, clientId: 'gv' + b64(rnd(9)) });
      c.on('connect', () => { c.subscribe(T + '/u', { qos: 1 }); if (cuoi) c.publish(T + '/h', cuoi, { qos: 1, retain: true }); trangThai(cs.filter(x => x.connected).length); });
      c.on('close', () => trangThai(cs.filter(x => x.connected).length));
      c.on('error', () => { });
      c.on('message', async (_, p) => { const luc = performance.now(), o = await h.mo(new Uint8Array(p)); if (o) nhan(o, luc); });
      return c;
    });
    let cuoi = null, hang = Promise.resolve();
    return {
      phat(o) { return hang = hang.then(async () => { cuoi = await h.dong(o); for (const c of cs) if (c.connected) c.publish(T + '/h', cuoi, { qos: 1, retain: true }); }); },
      dong() { for (const c of cs) { if (c.connected) c.publish(T + '/h', '', { retain: true, qos: 0 }); c.end(false); } }
    };
  },
  // Học sinh: thử lần lượt từng máy chủ đến khi nghe được máy giáo viên
  async hocSinh({ room, key }, nhan, trangThai) {
    const h = await hop(key), T = goc(room);
    let c, n = 0, nghe = 0, lan = 0;
    const noi = () => {
      c?.end(true); lan++; nghe = 0; bat = Date.now();
      const minh = lan, k = c = mqtt.connect(MAY_CHU[n++ % MAY_CHU.length], { ...OPT, clientId: 'hs' + b64(rnd(9)) });
      let phien = 0;
      k.on('connect', () => { phien++; k.subscribe(T + '/h', { qos: 1 }); });
      k.on('error', () => { });
      k.on('close', () => { if (k === c) trangThai(false); });
      k.on('message', async (_, p) => { if (!p.length) return; const o = await h.mo(new Uint8Array(p)); if (!o || k !== c) return; nghe = Date.now(); trangThai(true); nhan(o, minh + '.' + phien); });
    };
    let bat = Date.now(); noi();
    setInterval(() => { if (Date.now() - (nghe || bat) > (nghe ? 14000 : 7500)) { trangThai(false); noi(); } }, 1000 + Math.random() * 500);
    return { gui: async o => { const p = await h.dong(o); return new Promise((ok, loi) => c.publish(T + '/u', p, { qos: 1 }, e => e ? loi(e) : ok())); } };
  }
};
}
