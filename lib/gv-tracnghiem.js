// Phần 2: trắc nghiệm trực tiếp
{
const { $, esc, doc, ghi, bip, mung, hop, mo, hoi, nghe, taiVe } = GV;
const DUR = 10000, CHO_THEM = 2000, P = $('p2');
let de = doc('de', null) || CAU_HOI, S = doc('phien', null), net, noi = 0, t0 = 0, hen, chay, s = 0, lan = 0;
const v = Date.now();
// Phần 1 dùng chung phòng, đường truyền và danh sách học sinh với phần 2.
// PHONG.p1: trạng thái câu đang mở ở phần 1 (null nếu không mở), PHONG.nhan: hàm nhận câu trả lời phần 1
window.PHONG = { p1: null, nhan: null, p4: null, nhanTd: null, phat: () => phat(), noi: () => moMang(), sanSang: () => noi > 0, url: duoi => location.protocol.startsWith('http') ? new URL('./', location.href).href + '#' + S.room + '.' + S.key + (duoi || '') : '' };
const phienMoi = () => ({ ...Mang.maMoi(), r: Mang.id(), ph: 'cho', i: -1, qs: null, hs: {}, ban: [] });
if (!S?.room) S = phienMoi();
if (['doc', 'san', 'hoi', 'thu'].includes(S.ph)) { S.i--; S.ph = S.i < 0 ? 'cho' : 'xephang'; } // tải lại trang giữa câu: hỏi lại câu đó
const luu = () => ghi('phien', S);
luu();
const giay = ms => (ms / 1000).toFixed(2).replace('.', ',');
const dem = () => Object.keys(S.hs).length;
const Q = () => S.qs?.[S.i];
// Xếp hạng: nhiều câu đúng hơn trước, bằng nhau thì tổng thời gian trả lời đúng ít hơn
function xepHang() {
  return Object.entries(S.hs).map(([id, h]) => { let d = 0, ms = 0; for (const [i, [k, t]] of Object.entries(h.a)) if (+i <= S.i && S.qs[i] && k === S.qs[i].d) { d++; ms += t; } return { id, n: h.n, c: h.c, d, ms }; }).filter(x => x.d).sort((a, b) => b.d - a.d || a.ms - b.ms);
}
function phat() {
  if (!net) return;
  if (PHONG.p1) return net.phat({ v, s: ++s, r: S.r, ph: 'p1', x: S.ban.slice(-20), ...PHONG.p1() });
  if (PHONG.p4) return net.phat({ v, s: ++s, r: S.r, ph: 'p4', x: S.ban.slice(-20), ...PHONG.p4() });
  const o = { v, s: ++s, r: S.r, ph: S.ph, i: S.i, x: S.ban.slice(-20) }, q = Q();
  if (q && ['doc', 'san', 'hoi', 'dapan'].includes(S.ph)) { o.q = q.q; o.o = q.o; }
  if (S.ph === 'hoi') { o.dur = DUR; o.left = Math.max(0, Math.round(DUR - (performance.now() - t0))); }
  if (S.ph === 'dapan') o.k = q.d;
  if (S.ph === 'xephang' || S.ph === 'ket') o.rk = xepHang().slice(0, 300).map(x => x.id);
  net.phat(o);
}
function nhan(o, luc) {
  if (!o.id || typeof o.id !== 'string' || o.id.length > 12 || S.ban.includes(o.id)) return;
  let moi = false, h = S.hs[o.id];
  if (!h) { const n = String(o.n || '').trim().slice(0, 40), c = String(o.c || '').trim().slice(0, 12); if (!n || !c) return; h = S.hs[o.id] = { n, c, a: {} }; moi = true; }
  if (o.t === 'a' && o.r === S.r && o.i === S.i && ['hoi', 'thu'].includes(S.ph) && !h.a[S.i] && Number.isInteger(o.k) && o.k >= 0 && o.k < Q().o.length && Number.isFinite(o.ms)) {
    const qua = luc - t0; // thời gian do điện thoại đo, kiểm tra lại theo giờ máy giáo viên
    h.a[S.i] = [o.k, Math.round(Math.max(150, Math.min(DUR, Math.max(o.ms, qua - 4000))))];
    const e = $('datl'); if (e) e.textContent = traLoi();
  }
  if (o.t === 'p') PHONG.nhan?.(o, h);
  if (o.t === 'm') PHONG.nhanTd?.(o, h);
  henLuu();
  if (moi && S.ph === 'cho') henDs();
  const e = $('sohs'); if (e) e.textContent = dem();
}
let hl; const henLuu = () => { hl ??= setTimeout(() => { hl = null; luu(); }, 800); };
let hd; const henDs = () => { hd ??= setTimeout(() => { hd = null; veDs(); }, 250); };
const traLoi = () => Object.values(S.hs).filter(h => h.a[S.i]).length + ' học sinh đã trả lời';
async function noiMang() {
  net?.dong(); net = null; noi = 0; const minh = ++lan; trangThai();
  const n = await Mang.giaoVien(S, (o, l) => { if (minh === lan) nhan(o, l); }, k => { if (minh === lan) { noi = k; trangThai(); } });
  if (minh !== lan) return n.dong(); net = n; phat();
}
function trangThai() { for (const i of ['ttm', 'ttm1', 'ttm4']) { const e = $(i); if (e) e.textContent = noi ? 'Đường truyền sẵn sàng' : 'Đang kết nối đường truyền…'; } }
let tim = 0; setInterval(() => { if (net && ++tim % (S.ph === 'hoi' || PHONG.p1 ? 2 : 5) === 0) phat(); }, 1000);
const sang = ph => { S.ph = ph; luu(); phat(); ve(); };

function cauTiep() {
  clearTimeout(hen); clearInterval(chay);
  if (!S.qs) S.qs = de.map(q => ({ q: q.q, o: q.o, d: q.d }));
  if (S.i + 1 >= S.qs.length) return ketThuc();
  S.i++; for (const h of Object.values(S.hs)) delete h.a[S.i];
  sang('doc');
}
// Đọc xong câu hỏi, giáo viên bấm giờ: đếm 3 tiếng rồi mở 10 giây trả lời
function bamGio() {
  sang('san'); [0, 1, 2].forEach(i => setTimeout(() => { const e = $('dh'); if (e && S.ph === 'san') e.textContent = 3 - i; }, i * 1000)); [0, 1, 2].forEach(i => bip(440, .15, i)); bip(880, .4, 3);
  hen = setTimeout(() => {
    t0 = performance.now(); sang('hoi'); let cu = 11;
    chay = setInterval(() => {
      const con = Math.max(0, DUR - (performance.now() - t0)), g = Math.ceil(con / 1000), e = $('dh');
      if (e) { e.textContent = g; e.style.setProperty('--p', con / DUR); }
      if (g < cu) { cu = g; if (g && g < 6) bip(620, .08); }
      if (!con) { clearInterval(chay); bip(240, .5); sang('thu'); hen = setTimeout(() => sang('dapan'), CHO_THEM); }
    }, 80);
  }, 3000);
}
function ketThuc() { sang('ket'); mung(); }

const dau = (t, nut = '') => `<div class="dau"><h1>${t}</h1><p id="ttm"></p>${nut}</div>`;
const bangHang = (r, n, tu = 0) => r.length ? `<table class="bang"><tr><th>Hạng</th><th>Họ tên</th><th>Lớp</th><th class="p">Số câu đúng</th><th class="p">Tổng thời gian</th></tr>${r.slice(tu, n).map((x, i) => `<tr><td>${tu + i + 1}</td><td>${esc(x.n)}</td><td>${esc(x.c)}</td><td class="p">${x.d}</td><td class="p">${giay(x.ms)} giây</td></tr>`).join('')}</table>` : '<p class="trang goi">Chưa có câu trả lời đúng nào.</p>';
function veDs() {
  const e = $('dshs'); if (!e) return; $('sohs').textContent = dem();
  e.innerHTML = Object.entries(S.hs).slice(-80).reverse().map(([id, h]) => `<button data-id="${esc(id)}" title="Bấm để mời nhập lại tên">${esc(h.n)} · ${esc(h.c)}</button>`).join('');
}
function ve() {
  const q = Q(), tong = (S.qs || de).length, cuoi = S.i + 1 >= tong;
  if (S.ph === 'cho') {
    const url = PHONG.url(), web = !!url;
    P.innerHTML = dau('Trắc nghiệm nhanh', `<button class="mo" id="sua">${de.length ? `Sửa câu hỏi (${de.length})` : 'Nhập câu hỏi'}</button><button class="mo" id="moi">Mở phòng mới</button>`) + (web ? '' : '<p class="canh">App đang mở từ máy tính nên học sinh chưa quét mã vào được. Hãy đưa thư mục app lên mạng rồi mở trang này bằng địa chỉ web.</p>') +
      `<div class="khung">${web ? '<div id="qr"></div>' : '<div></div>'}<div class="trang"><h2>Quét mã bằng camera điện thoại, nhập họ tên và lớp</h2><div class="so" id="sohs">0</div><p>học sinh đã vào phòng thi</p><div class="hang"><button class="chinh" id="bd" ${de.length ? '' : 'disabled'}>${de.length ? `Bắt đầu ${de.length} câu hỏi` : 'Chưa có câu hỏi'}</button>${web ? '<button class="mo" id="chep">Chép liên kết</button>' : ''}</div><div class="ds" id="dshs"></div></div></div>`;
    if (web) { const c = qrcode(0, 'M'); c.addData(url); c.make(); $('qr').innerHTML = c.createSvgTag({ scalable: true, margin: 2 }); $('chep').onclick = async e => { try { await navigator.clipboard.writeText(url); e.target.textContent = 'Đã chép'; } catch { mo(`<h2>Liên kết vào thi</h2><p style="overflow-wrap:anywhere">${esc(url)}</p><div class="nut"><button class="chinh" data-dong>Đóng</button></div>`, true); } }; }
    $('sua').onclick = suaDe; $('bd').onclick = cauTiep; veDs();
    $('moi').onclick = () => hoi('Mở phòng thi mới?', 'Mã QR sẽ đổi, danh sách học sinh và kết quả cũ sẽ bị xóa.', 'Mở phòng mới', phongMoi);
    $('dshs').onclick = e => { const id = e.target.dataset.id; if (id && S.hs[id]) hoi('Mời nhập lại tên?', `${S.hs[id].n} · ${S.hs[id].c} sẽ ra khỏi phòng và phải nhập lại họ tên, lớp.`, 'Mời nhập lại', () => { delete S.hs[id]; S.ban.push(id); luu(); phat(); veDs(); }); };
  } else if (['doc', 'san', 'hoi', 'thu', 'dapan'].includes(S.ph)) {
    const lo = S.ph === 'dapan', cho = S.ph === 'doc' || S.ph === 'san', dai = q.q.length + q.o.join('').length > 260, n = q.o.map((_, k) => Object.values(S.hs).filter(h => h.a[S.i]?.[0] === k).length);
    const nhanh = lo ? Object.values(S.hs).filter(h => h.a[S.i]?.[0] === q.d).sort((a, b) => a.a[S.i][1] - b.a[S.i][1]).slice(0, 5) : [];
    P.innerHTML = dau(`Câu ${S.i + 1} trên ${tong}`, lo ? '<button class="chinh" id="tiep">Xem bảng xếp hạng</button>' : S.ph === 'doc' ? '<button class="chinh" id="bamgio">Bắt đầu 10 giây</button>' : '') + `<div class="${dai ? 'dai' : ''}"><div class="cauhoi"><h2>${esc(q.q)}</h2><div class="dongho" id="dh" style="--p:${S.ph === 'hoi' || cho ? 1 : 0}">${S.ph === 'san' ? 3 : S.ph === 'hoi' || cho ? 10 : 0}</div></div>
<div class="lc">${q.o.map((o, k) => `<div class="${lo ? k === q.d ? 'dung' : 'sai' : ''}"><b>${'ABCD'[k]}</b><span>${esc(o)}</span>${lo ? `<em>${n[k]}</em>` : ''}</div>`).join('')}</div></div>` +
      (lo ? `<div class="trang"><h2>Trả lời đúng nhanh nhất</h2>${nhanh.length ? `<div class="nhanh">${nhanh.map((h, j) => `<div><b>${j + 1}. ${esc(h.n)}</b>${esc(h.c)} · ${giay(h.a[S.i][1])} giây</div>`).join('')}</div>` : '<p>Câu này chưa có bạn nào trả lời đúng.</p>'}</div>` : `<p class="trang goi" id="datl" role="status">${S.ph === 'doc' ? 'Đọc kỹ câu hỏi, rồi bấm “Bắt đầu 10 giây”.' : S.ph === 'san' ? 'Chuẩn bị!' : traLoi()}</p>`);
    if (S.ph === 'doc') $('bamgio').onclick = bamGio;
    if (lo) $('tiep').onclick = () => cuoi ? ketThuc() : sang('xephang');
    if (lo && cuoi) $('tiep').textContent = 'Công bố kết quả';
  } else if (S.ph === 'xephang') {
    P.innerHTML = dau(`Xếp hạng sau câu ${S.i + 1}`, `<button class="mo" id="kt">Kết thúc sớm</button><button class="chinh" id="tiep">Câu ${S.i + 2}</button>`) + bangHang(xepHang(), 10);
    $('tiep').onclick = cauTiep; $('kt').onclick = () => hoi('Kết thúc phần thi?', 'Kết quả sẽ tính đến câu vừa rồi.', 'Kết thúc', ketThuc);
  } else {
    const r = xepHang(), b = r.slice(0, 3);
    P.innerHTML = dau('Kết quả chung cuộc', '<button class="mo" id="tai">Tải kết quả</button><button class="mo" id="lai">Thi lại, giữ học sinh</button><button class="chinh" id="moi">Mở phòng mới</button>') +
      `<div class="buc">${[1, 0, 2].map(i => b[i] ? `<div><b>${esc(b[i].n)}</b>${esc(b[i].c)} · ${b[i].d} câu đúng · ${giay(b[i].ms)} giây<i style="height:${[230, 170, 125][i]}px">${i + 1}</i></div>` : '<div></div>').join('')}</div>` + (r.length > 3 || !r.length ? bangHang(r, 20, r.length ? 3 : 0) : '');
    $('lai').onclick = () => hoi('Thi lại từ đầu?', 'Học sinh vẫn ở trong phòng, kết quả cũ sẽ bị xóa.', 'Thi lại', () => { S.r = Mang.id(); S.i = -1; S.qs = null; for (const h of Object.values(S.hs)) h.a = {}; sang('cho'); });
    $('moi').onclick = () => hoi('Mở phòng thi mới?', 'Mã QR sẽ đổi, danh sách học sinh và kết quả cũ sẽ bị xóa.', 'Mở phòng mới', phongMoi);
    $('tai').onclick = () => { const o = x => '"' + String(x).replace(/^([=+\-@])/, "'$1").replace(/"/g, '""') + '"', coDiem = new Set(r.map(x => x.id)); taiVe('ket-qua-trac-nghiem.csv', '\ufeff' + [['Hạng', 'Họ tên', 'Lớp', 'Số câu đúng', 'Tổng thời gian (giây)'], ...r.map((x, i) => [i + 1, x.n, x.c, x.d, giay(x.ms)]), ...Object.entries(S.hs).filter(([id]) => !coDiem.has(id)).map(([, h]) => ['', h.n, h.c, 0, ''])].map(d => d.map(o).join(';')).join('\r\n'), 'text/csv'); };
  }
  trangThai();
}
function phongMoi() { S = phienMoi(); luu(); ve(); noiMang(); }

// ----- Sửa câu hỏi -----
// Đọc văn bản dán từ Word: "Câu 1: ...", "A. ...", đáp án đúng có dấu * hoặc dòng "Đáp án: B"
function docDe(t) {
  const r = []; let q = null, truoc = null;
  t = t.replace(/\r/g, '').replace(/[ \t\u00a0]+(?=\*?[B-D][.)]\s)/g, '\n');
  for (let l of t.split('\n').map(x => x.trim()).filter(Boolean)) {
    let m;
    if (m = l.match(/^(?:đáp\s*án|đ\/?a)(?:\s*đúng)?\s*[:.\-]?\s*([A-D])\b/i)) { if (q) q.d = 'ABCD'.indexOf(m[1].toUpperCase()); continue; }
    if (q && (m = l.match(/^(\*?)\s*([A-Da-d])\s*[.)]\s*(.+)$/)) && 'abcd'.indexOf(m[2].toLowerCase()) === q.o.length) { let x = m[3].trim(); if (m[1] || /\*$/.test(x)) { q.d = q.o.length; x = x.replace(/\s*\*$/, ''); } q.o.push(x); truoc = 'o'; continue; }
    const ten = l.match(/^(?:câu\s*(?:hỏi\s*)?\d*\s*[:.)]|\d+\s*[.):])\s*(.*)$/i);
    if (ten || !q || q.o.length >= 4) { q = { q: ten ? ten[1] : l, o: [], d: -1 }; r.push(q); truoc = 'q'; }
    else if (truoc === 'q') q.q = (q.q + ' ' + l).trim(); else q.o[q.o.length - 1] += ' ' + l;
  }
  return r.filter(x => x.q && x.o.length >= 2);
}
window.docDe = docDe;
function suaDe() {
  let b = structuredClone(de);
  const gom = () => { document.querySelectorAll('.sua fieldset').forEach((f, i) => { b[i].q = f.querySelector('textarea').value.trim(); b[i].o = [...f.querySelectorAll('[data-o]')].map(x => x.value.trim()); b[i].d = +(f.querySelector('[type=radio]:checked')?.value ?? -1); }); };
  const dung = (bao = '') => {
    mo(`<h2>Câu hỏi trắc nghiệm</h2><p>Chọn nút tròn ở đáp án đúng. Có thể để trống đáp án C, D.</p>${b.length ? '' : '<p>Chưa có câu hỏi nào. Bấm “Dán từ Word” để nhập nhanh cả bộ, hoặc “Thêm câu”.</p>'}<p id="bao" role="alert" style="color:#b00010;font-weight:700" ${bao ? '' : 'hidden'}>${esc(bao)}</p><div class="sua">${b.map((q, i) => `<fieldset><label class="r">Câu ${i + 1}<textarea id="q${i}" rows="2">${esc(q.q)}</textarea></label>${[0, 1, 2, 3].map(k => `<div class="d"><input type="radio" id="d${i}_${k}" name="d${i}" value="${k}" ${q.d === k ? 'checked' : ''} aria-label="Đáp án đúng của câu ${i + 1} là ${'ABCD'[k]}">${'ABCD'[k]}<input data-o id="o${i}_${k}" value="${esc(q.o[k] || '')}" aria-label="Câu ${i + 1}, đáp án ${'ABCD'[k]}"></div>`).join('')}<div class="r nut"><button class="phu" data-xoa="${i}">Xóa câu ${i + 1}</button></div></fieldset>`).join('')}</div>
<div class="nut"><button class="phu trai" data-dong>Bỏ thay đổi</button><button class="phu" id="dan">Dán từ Word</button><button class="phu" id="them">Thêm câu</button><button class="chinh" id="luude">Lưu câu hỏi</button></div>`);
    hop.querySelectorAll('[data-xoa]').forEach(x => x.onclick = () => { gom(); b.splice(+x.dataset.xoa, 1); dung(); });
    $('them').onclick = () => { gom(); b.push({ q: '', o: ['', '', '', ''], d: -1 }); dung(); $('q' + (b.length - 1)).focus(); };
    $('dan').onclick = () => { gom(); danDe(); };
    $('luude').onclick = () => {
      gom(); const sai = [];
      const kq = b.map((q, i) => { const giu = q.o.map((x, k) => [x, k]).filter(x => x[0]); if (!q.q || giu.length < 2 || !q.o[q.d]) sai.push(i + 1); return { q: q.q, o: giu.map(x => x[0]), d: giu.findIndex(x => x[1] === q.d) }; });
      if (sai.length) { $('bao').textContent = `Câu ${sai.join(', ')} còn thiếu nội dung, thiếu đáp án hoặc chưa chọn đáp án đúng.`; $('bao').hidden = false; return; }
      de = kq; ghi('de', de); hop.close(); ve();
    };
  };
  const danDe = () => {
    mo(`<h2>Dán câu hỏi từ Word</h2><p>Mỗi câu gồm nội dung và các đáp án A, B, C, D. Đánh dấu * trước đáp án đúng hoặc thêm dòng “Đáp án: B”.</p><textarea id="vb" rows="12" aria-label="Nội dung câu hỏi" placeholder="Câu 1: Nội dung câu hỏi?&#10;A. Đáp án thứ nhất&#10;*B. Đáp án đúng&#10;C. Đáp án thứ ba&#10;D. Đáp án thứ tư"></textarea><p id="bao2" role="alert"></p><div class="nut"><button class="phu trai" id="ve">Quay lại</button><button class="phu" id="noithem">Thêm vào sau</button><button class="chinh" id="thay">Thay toàn bộ</button></div>`);
    $('ve').onclick = () => dung();
    const nap = thay => { const r = docDe($('vb').value); if (!r.length) { $('bao2').textContent = 'Chưa đọc được câu hỏi nào. Kiểm tra lại các dòng A., B., C., D.'; return; } b = thay ? r : [...b, ...r]; const thieu = r.filter(x => x.d < 0).length; dung(`Đã đọc ${r.length} câu.` + (thieu ? ` Còn ${thieu} câu chưa có đáp án đúng, thầy cô chọn giúp.` : ' Thầy cô kiểm tra rồi bấm Lưu câu hỏi.')); };
    $('thay').onclick = () => nap(true); $('noithem').onclick = () => nap(false);
  };
  dung();
}
ve();
// Bộ câu hỏi của trường được mã hoá trong lib/de.js; khoá nằm ở đường link riêng của giáo viên (giaovien.html#de=...)
async function napDe() {
  const m = location.hash.match(/^#de=([\w-]+)$/); if (!m) return;
  history.replaceState(null, '', location.pathname + location.search);
  const b = await Mang.giai(m[1], DE_KHOA).catch(() => null);
  if (!b) return mo('<h2>Đường link chưa đúng</h2><p>Hãy chép lại toàn bộ đường link của giáo viên.</p><div class="nut"><button class="chinh" data-dong>Đóng</button></div>', true);
  const nap = () => { de = b; ghi('de', de); if (S.ph === 'cho') ve(); };
  if (!de.length) nap(); else if (JSON.stringify(de) !== JSON.stringify(b)) hoi('Nạp bộ câu hỏi của trường?', `${b.length} câu hỏi này sẽ thay cho ${de.length} câu đang có trên máy.`, 'Nạp câu hỏi', nap);
}
napDe(); addEventListener('hashchange', napDe);
let daNoi = false; const moMang = () => { if (!daNoi) { daNoi = true; noiMang(); } };
nghe.push(m => { if (m === 'p2') moMang(); }); if (dem()) moMang();
}
