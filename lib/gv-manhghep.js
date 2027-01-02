// Phần 1: đuổi hình bắt chữ, 13 mảnh ghép
{
const { $, esc, doc, ghi, bip, mung, hop, mo, hoi, tranh } = GV;
let da = new Set(doc('manh', [])), xong = doc('manhxong', false);
let doi = doc('doi9', CAC_DOI.map(ten => ({ ten, d: 0 })));
// Cắt tranh thành 3 hàng 4 + 5 + 4 mảnh có khớp nối
const W = 1500, H = 900, hangSo = [4, 5, 4], hh = H / 3, R = 27;
const khop = (x, y, dx, dy, s) => { // đoạn nối có núm, đi theo hướng (dx,dy) đơn vị, s: phía lồi
  const nx = -dy * s, ny = dx * s, P = (a, b) => `${(x + dx * a + nx * b).toFixed(1)} ${(y + dy * a + ny * b).toFixed(1)}`;
  return `L${P(-R * .6, 0)}C${P(-R * .3, R * .5)} ${P(-R * 1.5, R * .8)} ${P(-R * 1.1, R * 1.5)}C${P(-R * .7, R * 2.2)} ${P(R * .7, R * 2.2)} ${P(R * 1.1, R * 1.5)}C${P(R * 1.5, R * .8)} ${P(R * .3, R * .5)} ${P(R * .6, 0)}`;
};
const nums = [0, 1].map(b => { // vị trí núm trên hai đường ngang
  const c = [...new Set([hangSo[b], hangSo[b + 1]].flatMap(n => Array.from({ length: n + 1 }, (_, i) => i * W / n)))].sort((a, z) => a - z), r = [];
  for (let i = 1; i < c.length; i++) if (c[i] - c[i - 1] > 170) r.push([(c[i] + c[i - 1]) / 2, r.length % 2 ? 1 : -1]);
  return r;
});
const manh = []; hangSo.forEach((n, r) => { for (let i = 0; i < n; i++) {
  const w = W / n, x0 = i * w, x1 = x0 + w, y0 = r * hh, y1 = y0 + hh; let d = `M${x0} ${y0}`;
  if (r) for (const [x, s] of nums[r - 1]) if (x > x0 && x < x1) d += khop(x, y0, 1, 0, s);
  d += `L${x1} ${y0}`; if (i < n - 1) d += khop(x1, (y0 + y1) / 2, 0, 1, (i + r) % 2 ? 1 : -1); d += `L${x1} ${y1}`;
  if (r < 2) for (const [x, s] of [...nums[r]].reverse()) if (x > x0 && x < x1) d += khop(x, y1, -1, 0, -s);
  d += `L${x0} ${y1}`; if (i) d += khop(x0, (y0 + y1) / 2, 0, -1, (i - 1 + r) % 2 ? -1 : 1);
  manh.push({ d: d + 'z', x: (x0 + x1) / 2, y: (y0 + y1) / 2 });
} });
// Số thứ tự rải khắp bảng để mở lần lượt không lộ từ khóa chung quá sớm
const CHO = [4, 10, 1, 7, 9, 12, 6, 13, 3, 2, 8, 5, 11];
const MAU = ['#1553b0', '#c2540a', '#0b7a4b', '#6a35b5'];
$('bang').innerHTML = `<clipPath id="kh"><rect width="1500" height="900" rx="26"/></clipPath><g clip-path="url(#kh)">${tranh(true)}${manh.map((m, i) => `<g class="m" role="button" tabindex="0" data-i="${CHO[i] - 1}" aria-label="Mảnh ghép ${CHO[i]}"><path d="${m.d}" fill="${MAU[[0, 1, 2, 3, 2, 3, 0, 1, 2, 0, 1, 3, 1][i]]}"/><text x="${m.x}" y="${m.y + 32}">${CHO[i]}</text></g>`).join('')}</g>`;
function veBang() {
  $('bang').querySelectorAll('.m').forEach(g => { const h = xong || da.has(+g.dataset.i); g.classList.toggle('bay', h); g.setAttribute('tabindex', h ? -1 : 0); g.toggleAttribute('aria-hidden', h); });
  $('p1dem').textContent = xong ? 'Từ khóa chung: Xây dựng cộng đồng' : `Đã mở ${da.size} trên ${TU_KHOA.length} mảnh ghép`; $('doan').hidden = xong;
  ghi('manh', [...da]); ghi('manhxong', xong);
}
const thang = () => { xong = true; veBang(); mung(); };
// Từ gây nhiễu cho kiểu chọn 1 trong 4
const NHIEU = ['Hòa bình', 'Công bằng', 'Khoan dung', 'Lễ phép', 'Chăm chỉ', 'Tiết kiệm', 'Dũng cảm', 'Khiêm tốn', 'Hợp tác', 'Sẻ chia'];
const GIAY = 5000, CHO_THEM = 1500; // 5 giây trả lời; chờ thêm để nhận câu trả lời gửi sát giờ
const tron = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const gon = s => String(s).toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
let kieu = doc('kieu1', 'chon');
$('kieu').value = kieu; $('kieu').onchange = () => { kieu = $('kieu').value; ghi('kieu1', kieu); };

// Mỗi câu có mã QR riêng. Giáo viên chọn lớp đầu tiên, lớp đó có 5 giây; hết giờ hoặc sai thì các lớp còn lại bấm giành quyền.
// Mỗi hình có hai nấc gợi ý: hiện câu gợi ý còn trống, rồi điền chữ. Đáp án chỉ mở khi giáo viên bấm.
function moCau(i) {
  const k = TU_KHOA[i], tieng = k.t.toUpperCase().split(' '), nac = [0, 0]; let lo = false;
  const the = Mang.id(), url = PHONG.url('.' + i + '.' + the), cu = TU_KHOA.filter((x, j) => j !== i && !da.has(j)).map(x => x.t);
  const lc = tron([k.t, ...tron([...new Set([...cu, ...NHIEU])]).slice(0, 3)]);
  // g: cho (chờ chọn lớp), san (đếm 3 tiếng), tl (đang trả lời), thu (chờ tin cuối), nhan (đã có câu trả lời), dung, sai, het (hết giờ), gianh (bấm giành quyền), dap (đã mở đáp án)
  let g = 'cho', lop = '', luot = 0, t0 = 0, tra = null, hen, chay, dot = 0, bam = []; const roi = new Map;
  mo(`<div class="p1hop"><div><h2>Mảnh ghép ${i + 1}</h2><div class="hinh">${k.h.map((h, j) => `<figure><div class="canh-hinh"><svg viewBox="0 0 320 220" role="img" aria-label="Hình ${j + 1}">${CANH[h]}</svg><figcaption id="cg${j}" aria-live="polite" hidden></figcaption></div><button class="phu" id="g${j}">Gợi ý hình ${j + 1}</button></figure>`).join('<i>+</i>')}</div>
<div class="o" id="oc">${tieng.map(w => `<span>${[...w].map(() => '<b></b>').join('')}</span>`).join('')}</div><p class="goi" id="ch">${esc(k.q)}</p></div>
<aside>${url ? `<button id="qr1" aria-label="Phóng to mã QR"></button><p id="ttm1"></p>` : '<p class="canh">Mở app bằng địa chỉ web để có mã QR.</p>'}<div id="luot" role="status"></div><div id="lop"></div></aside></div>
<div class="nut"><button class="phu trai" data-dong>Đóng</button><button class="chinh" id="dapan">Mở đáp án</button></div>`);
  hop.className = 'rong';
  if (url) { const c = qrcode(0, 'M'); c.addData(url); c.make(); $('qr1').innerHTML = c.createSvgTag({ scalable: true, margin: 2 }); $('qr1').onclick = () => $('qr1').classList.toggle('to'); $('ttm1').textContent = PHONG.sanSang() ? 'Đường truyền sẵn sàng' : 'Đang kết nối đường truyền…'; }
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) hop.querySelectorAll('.canh-hinh svg').forEach(s => { s.setCurrentTime(1); s.pauseAnimations(); });

  PHONG.p1 = () => ({ i, g, lop, luot, dot, roi: [...roi.keys()].map(x => x.toUpperCase()), ...(g === 'tl' ? { dur: GIAY, left: Math.max(0, Math.round(GIAY - (performance.now() - t0))), lc: kieu === 'chon' ? lc : null } : {}), ...(g === 'dap' ? { t: k.t } : {}) });
  PHONG.nhan = (o, h) => {
    if (o.k === 'g') { // giành quyền: đợi 0,7 giây gom các lượt bấm, lấy người bấm nhanh nhất theo đồng hồ điện thoại để mạng chậm không bị thiệt
      const d = doi.find(x => x.ten.toUpperCase() === h.c.toUpperCase()), qua = performance.now() - t0;
      if (g !== 'gianh' || o.i !== i || o.tk !== the || o.dot !== dot || !d || roi.has(d.ten) || !Number.isFinite(o.ms)) return;
      bam.push([Math.max(0, o.ms, qua - 3000), d.ten, h.n]); if (bam.length === 1) hen = setTimeout(() => { const [, ten, n] = bam.sort((a, b) => a[0] - b[0])[0]; chon(ten, n); }, 700);
      return;
    }
    if (!['tl', 'thu'].includes(g) || o.i !== i || o.tk !== the || o.luot !== luot || h.c.toUpperCase() !== lop.toUpperCase() || !String(o.x || '').trim()) return;
    tra = { n: h.n, x: String(o.x).trim().slice(0, 30) }; bip(780, .2); sang('nhan');
  };
  PHONG.noi();
  const sang = x => { clearTimeout(hen); clearInterval(chay); g = x; PHONG.phat(); veLuot(); };
  const moGianh = () => { // báo kết quả lượt trước 2,5 giây rồi mở nút giành quyền
    if (doi.every(d => roi.has(d.ten))) return;
    hen = setTimeout(() => { dot++; bam = []; t0 = performance.now(); bip(980, .35); sang('gianh'); }, 2500);
  };
  let ai = '';
  const chon = (l, n = '') => {
    lop = l; ai = n; luot++; tra = null; sang('san'); [0, 1, 2].forEach(n => bip(440, .15, n)); bip(880, .4, 3);
    hen = setTimeout(() => {
      t0 = performance.now(); sang('tl'); let c0 = 9;
      chay = setInterval(() => {
        const con = Math.max(0, GIAY - (performance.now() - t0)), s = Math.ceil(con / 1000), e = $('dh1');
        if (e) { e.textContent = s; e.style.setProperty('--p', con / GIAY); } if (s < c0) { c0 = s; if (s) bip(620, .08); }
        if (!con) { bip(240, .5); sang('thu'); hen = setTimeout(() => { roi.set(lop, 'hết giờ'); sang('het'); moGianh(); }, CHO_THEM); }
      }, 60);
    }, 3000);
  };
  const veLuot = () => {
    const ban = ['san', 'tl', 'thu', 'nhan'].includes(g), L = esc(lop);
    $('luot').innerHTML = lo ? '' : g === 'cho' ? '<b>Chọn lớp trả lời trước</b>' : g === 'san' ? `<b>Lớp ${L}${ai ? ' giành quyền!' : ''}</b>${ai ? esc(ai) + '. ' : ''}Chuẩn bị!` : g === 'gianh' ? '<b>Giành quyền trả lời!</b>Các lớp còn lại bấm nút trên điện thoại' : g === 'tl' ? `<div class="dongho" id="dh1" style="--p:1">5</div><b>Lớp ${L} trả lời</b>` : g === 'thu' ? `<b>Lớp ${L}</b>Hết 5 giây!`
      : g === 'nhan' ? `<b>Lớp ${L} đã trả lời</b>${esc(tra.n)}<button class="chinh" id="ktra">Kiểm tra</button>` : g === 'dung' ? `<b class="ok">“${esc(tra.x)}” là đúng!</b>Lớp ${L} được cộng 10 điểm.` : g === 'sai' ? `<b class="ko">“${esc(tra.x)}” chưa đúng</b>${doi.every(d => roi.has(d.ten)) ? 'Các lớp đều đã trả lời' : 'Chuẩn bị giành quyền'}` : `<b class="ko">Lớp ${L} hết giờ</b>${doi.every(d => roi.has(d.ten)) ? 'Các lớp đều đã trả lời' : 'Chuẩn bị giành quyền'}`;
    $('lop').innerHTML = lo || ban || g === 'dung' ? '' : doi.map((d, j) => `<button data-j="${j}" ${roi.has(d.ten) ? `disabled title="Đã trả lời: ${roi.get(d.ten)}"` : ''}>${esc(d.ten)}</button>`).join('') + (doi.some(d => !roi.has(d.ten)) ? '<button class="chinh" data-j="nn">Ngẫu nhiên</button>' : '<button class="chinh" data-j="lai">Cho các lớp trả lời lại</button>');
    if (g === 'nhan') $('ktra').onclick = () => {
      if (gon(tra.x) === gon(k.t)) { const d = doi.find(x => x.ten === lop); if (d) { d.d += 10; veDoi(); }[660, 880, 1100].forEach((f, j) => bip(f, .2, j * .12)); sang('dung'); $('dapan').focus(); }
      else { roi.set(lop, 'chưa đúng'); bip(200, .5); sang('sai'); moGianh(); }
    };
  };
  $('lop').onclick = e => { const j = e.target.dataset.j; if (!j) return; if (j === 'lai') { roi.clear(); return sang('cho'); } const con = doi.filter(d => !roi.has(d.ten)); chon(j === 'nn' ? con[Math.random() * con.length | 0].ten : doi[j].ten); };
  hop.addEventListener('close', () => { clearTimeout(hen); clearInterval(chay); PHONG.p1 = PHONG.nhan = null; PHONG.phat(); }, { once: true });

  const ve = () => k.h.forEach((_, j) => {
    const c = $('cg' + j), g = $('g' + j), [truoc, sau] = k.c[j].split('…'), day = nac[j] > 1;
    c.hidden = !nac[j]; c.innerHTML = esc(truoc) + `<b class="${day ? 'day' : ''}">${day ? esc(tieng[j]) : '&nbsp;'}</b>` + esc(sau);
    g.textContent = day ? 'Đã điền chữ' : nac[j] ? `Điền chữ hình ${j + 1}` : `Gợi ý hình ${j + 1}`; g.disabled = day;
    [...$('oc').children[j].children].forEach((b, n) => { b.textContent = day ? [...tieng[j]][n] : ''; b.className = day ? 'co' : ''; });
  });
  [0, 1].forEach(j => $('g' + j).onclick = () => { nac[j]++; bip(nac[j] > 1 ? 660 : 520, .15); ve(); });
  $('dapan').onclick = () => {
    if (lo) { hop.close(); da.add(i); bip(700, .2); if (da.size === TU_KHOA.length) thang(); else veBang(); return; }
    lo = true; nac.fill(2); ve(); $('oc').className = 'o mo'; $('ch').textContent = k.y; $('dapan').textContent = 'Mở mảnh ghép'; sang('dap');[660, 880, 1100].forEach((f, j) => bip(f, .2, j * .12));
  };
  veLuot(); PHONG.phat();
}
$('bang').onclick = e => { const g = e.target.closest('.m'); if (g) moCau(+g.dataset.i); };
$('bang').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { const g = e.target.closest('.m'); if (g) { e.preventDefault(); moCau(+g.dataset.i); } } };
$('doan').onclick = () => hoi('Có đội đoán từ khóa chung?', 'Nếu đội trả lời đúng, bấm “Đúng” để mở toàn bộ tranh.', 'Đúng, mở tranh', thang);
$('p1lai').onclick = () => hoi('Chơi lại từ đầu?', 'Các mảnh ghép sẽ được úp lại và điểm các đội về 0.', 'Chơi lại', () => { da = new Set; xong = false; doi.forEach(d => d.d = 0); veBang(); veDoi(); });
function veDoi() {
  ghi('doi9', doi);
  $('doi').innerHTML = doi.map((d, i) => `<div><input id="doi${i}" aria-label="Tên đội ${i + 1}" maxlength="20" value="${esc(d.ten)}"><button data-c="${i},-10" aria-label="Trừ 10 điểm ${esc(d.ten)}">−</button><output>${d.d}</output><button data-c="${i},10" aria-label="Cộng 10 điểm ${esc(d.ten)}">+10</button></div>`).join('') + `<button class="mo" data-c="them" ${doi.length > 11 ? 'disabled' : ''}>Thêm đội</button><button class="mo" data-c="bot" ${doi.length < 2 ? 'disabled' : ''}>Bớt đội</button>`;
}
$('doi').onclick = e => { const c = e.target.dataset.c; if (!c) return; if (c === 'them') doi.push({ ten: 'Đội ' + (doi.length + 1), d: 0 }); else if (c === 'bot') doi.pop(); else { const [i, n] = c.split(','); doi[i].d += +n; } veDoi(); };
$('doi').oninput = e => { doi[+e.target.id.slice(3)].ten = e.target.value; ghi('doi9', doi); };
veBang(); veDoi();
}
