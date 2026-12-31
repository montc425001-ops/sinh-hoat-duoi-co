// Phần 1: đuổi hình bắt chữ, 13 mảnh ghép
{
const { $, esc, doc, ghi, bip, mung, hop, mo, hoi, tranh } = GV;
let da = new Set(doc('manh', [])), xong = doc('manhxong', false);
const DOI = [1, 2, 3, 4].map(i => ({ ten: 'Đội ' + i, d: 0 }));
let doi = doc('doi', DOI);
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
// Mỗi hình có hai nấc gợi ý: hiện câu gợi ý còn trống, rồi điền chữ. Cuối cùng mới mở đáp án.
function moCau(i) {
  const k = TU_KHOA[i], tieng = k.t.toUpperCase().split(' '), nac = [0, 0]; let lo = false;
  mo(`<h2>Mảnh ghép ${i + 1}</h2><div class="hinh">${k.h.map((h, j) => `<figure><div class="canh-hinh"><svg viewBox="0 0 320 220" role="img" aria-label="Hình ${j + 1}">${CANH[h]}</svg><figcaption id="cg${j}" aria-live="polite" hidden></figcaption></div><button class="phu" id="g${j}">Gợi ý hình ${j + 1}</button></figure>`).join('<i>+</i>')}</div>
<div class="o" id="oc">${tieng.map(w => `<span>${[...w].map(() => '<b></b>').join('')}</span>`).join('')}</div><p class="goi" id="ch">${esc(k.q)}</p>
<div class="nut"><button class="phu trai" data-dong>Đóng</button><button class="chinh" id="dapan">Mở đáp án</button></div>`);
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) hop.querySelectorAll('.canh-hinh svg').forEach(s => { s.setCurrentTime(1); s.pauseAnimations(); });
  const ve = () => k.h.forEach((_, j) => {
    const c = $('cg' + j), g = $('g' + j), [truoc, sau] = k.c[j].split('…'), day = nac[j] > 1;
    c.hidden = !nac[j]; c.innerHTML = esc(truoc) + `<b class="${day ? 'day' : ''}">${day ? esc(tieng[j]) : '&nbsp;'}</b>` + esc(sau);
    g.textContent = day ? 'Đã điền chữ' : nac[j] ? `Điền chữ hình ${j + 1}` : `Gợi ý hình ${j + 1}`; g.disabled = day;
    [...$('oc').children[j].children].forEach((b, n) => { b.textContent = day ? [...tieng[j]][n] : ''; b.className = day ? 'co' : ''; });
  });
  [0, 1].forEach(j => $('g' + j).onclick = () => { nac[j]++; bip(nac[j] > 1 ? 660 : 520, .15); ve(); });
  $('dapan').onclick = () => {
    if (lo) { hop.close(); da.add(i); bip(700, .2); if (da.size === TU_KHOA.length) thang(); else veBang(); return; }
    lo = true; nac.fill(2); ve(); $('oc').className = 'o mo'; $('ch').textContent = k.y; $('dapan').textContent = 'Mở mảnh ghép';[660, 880, 1100].forEach((f, j) => bip(f, .2, j * .12));
  };
  $('g0').focus();
}
$('bang').onclick = e => { const g = e.target.closest('.m'); if (g) moCau(+g.dataset.i); };
$('bang').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { const g = e.target.closest('.m'); if (g) { e.preventDefault(); moCau(+g.dataset.i); } } };
$('doan').onclick = () => hoi('Có đội đoán từ khóa chung?', 'Nếu đội trả lời đúng, bấm “Đúng” để mở toàn bộ tranh.', 'Đúng, mở tranh', thang);
$('p1lai').onclick = () => hoi('Chơi lại từ đầu?', 'Các mảnh ghép sẽ được úp lại và điểm các đội về 0.', 'Chơi lại', () => { da = new Set; xong = false; doi.forEach(d => d.d = 0); veBang(); veDoi(); });
function veDoi() {
  ghi('doi', doi);
  $('doi').innerHTML = doi.map((d, i) => `<div><input id="doi${i}" aria-label="Tên đội ${i + 1}" maxlength="20" value="${esc(d.ten)}"><button data-c="${i},-10" aria-label="Trừ 10 điểm ${esc(d.ten)}">−</button><output>${d.d}</output><button data-c="${i},10" aria-label="Cộng 10 điểm ${esc(d.ten)}">+10</button></div>`).join('') + `<button class="mo" data-c="them" ${doi.length > 7 ? 'disabled' : ''}>Thêm đội</button><button class="mo" data-c="bot" ${doi.length < 2 ? 'disabled' : ''}>Bớt đội</button>`;
}
$('doi').onclick = e => { const c = e.target.dataset.c; if (!c) return; if (c === 'them') doi.push({ ten: 'Đội ' + (doi.length + 1), d: 0 }); else if (c === 'bot') doi.pop(); else { const [i, n] = c.split(','); doi[i].d += +n; } veDoi(); };
$('doi').oninput = e => { doi[+e.target.id.slice(3)].ten = e.target.value; ghi('doi', doi); };
veBang(); veDoi();
}
