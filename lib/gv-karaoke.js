// Phần 3: karaoke chấm điểm
{
const { $, esc, doc, ghi, am, bip, mung, hoi, nghe, den } = GV, { caoDo, chamTuDo } = Cham;
const SK = $('sankhau');
let mic = null, ana, buf, bx = doc('bxh', []), dangHat = null, vong;
async function batMic() {
  if (mic?.getAudioTracks()[0].readyState === 'live') return true;
  const a = am();
  try { mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: true } }); }
  catch { $('mucmic').textContent = 'Chưa dùng được micro. Hãy cắm micro và cho phép trình duyệt dùng micro.'; return false; }
  ana = a.createAnalyser(); ana.fftSize = 2048; buf = new Float32Array(2048); a.createMediaStreamSource(mic).connect(ana);
  $('batmic').hidden = true; clearInterval(vong); vong = setInterval(nhip, 50); return true;
}
let dem = 0;
function nhip() {
  if ($('p3').hidden && !dangHat) return;
  ana.getFloatTimeDomainData(buf); const r = caoDo(buf, ana.context.sampleRate);
  if (++dem % 6 === 0) $('mucmic').textContent = r.rms < .004 ? 'Micro đã bật, chưa có tiếng' : r.m ? 'Micro nghe rõ giọng hát' : 'Micro có tiếng';
  const e = $('vu'); if (e) e.style.transform = `scaleX(${Math.min(1, r.rms * 6)})`;
  dangHat?.khung(r);
}
$('batmic').onclick = batMic;

const khungYt = id => `<iframe title="Video karaoke" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; fullscreen" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0"></iframe>`;
const theNhac = (src, v) => `<${v ? 'video' : 'audio'} id="nhac" controls autoplay src="${esc(src)}"></${v ? 'video' : 'audio'}>`;
function chonBai() {
  dangHat = null;
  SK.innerHTML = `<div class="bai">${BAI_HAT.length ? `<div class="rong"><h2>Chọn bài hát</h2><div class="chonbai">${BAI_HAT.map((x, i) => `<button class="chinh" data-b="${i}">${esc(x.ten)}</button>`).join('')}</div></div>` : ''}
<form id="fyt"><h2>Video YouTube</h2><p>Tìm bài hát có chữ karaoke trên YouTube rồi dán liên kết vào đây.</p><input id="yt" inputmode="url" aria-label="Liên kết YouTube" placeholder="https://www.youtube.com/watch?v=..."><p id="lyt" role="alert" style="color:#b00010" hidden></p><button class="chinh">Mở video và hát</button></form>
<form id="ftep"><h2>Nhạc trong máy</h2><p>Chọn tệp MP3 hoặc MP4. Có thể dán thêm lời để chiếu lên màn hình.</p><input type="file" id="tep" accept="audio/*,video/*" aria-label="Tệp nhạc"><textarea id="loi" rows="3" aria-label="Lời bài hát" placeholder="Lời bài hát (không bắt buộc)"></textarea><p id="ltep" role="alert" style="color:#b00010" hidden></p><button class="chinh">Mở nhạc và hát</button></form></div>`;
  SK.querySelectorAll('[data-b]').forEach(n => n.onclick = async () => { const x = BAI_HAT[+n.dataset.b]; if (await batMic()) x.yt ? hatNgoai(khungYt(x.yt)) : hatNgoai(theNhac(x.tep, !/\.(mp3|wav|m4a|ogg)$/i.test(x.tep)), true); });
  $('fyt').onsubmit = async e => {
    e.preventDefault(); const id = $('yt').value.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/)?.[1];
    if (!id) { $('lyt').textContent = 'Liên kết chưa đúng. Hãy chép lại từ thanh địa chỉ YouTube.'; $('lyt').hidden = false; return; }
    if (await batMic()) hatNgoai(khungYt(id));
  };
  $('ftep').onsubmit = async e => {
    e.preventDefault(); const f = $('tep').files[0], loi = $('loi').value.trim(); if (!f) { $('ltep').textContent = 'Hãy chọn một tệp nhạc.'; $('ltep').hidden = false; return; }
    if (await batMic()) { hatNgoai(`${theNhac(URL.createObjectURL(f), f.type.startsWith('video'))}${loi ? `<div class="cuon" id="cuon">${esc(loi)}</div>` : ''}`, true); }
  };
}
// Mở bài hát, nghe micro và chấm
function hatNgoai(html, tep) {
  const f = []; let bd = performance.now();
  SK.innerHTML = `<div class="rap">${html}<div class="vu"><i id="vu"></i></div><div class="nut"><button class="phu trai" id="thoi">Dừng, không chấm</button><button class="phu" id="tu">Chấm lại từ đầu</button><button class="chinh" id="cham">Hát xong, chấm điểm</button></div></div>`;
  const n = tep && $('nhac');
  const ket = () => { if (n) { n.onended = null; n.pause(); URL.revokeObjectURL(n.src); } dangHat = null; ketQua(chamTuDo(f)); };
  dangHat = { khung(r) { if (n && n.paused) return; f.push({ t: (performance.now() - bd) / 1000, m: r.m }); if (n && $('cuon') && n.duration) $('cuon').scrollTop = ($('cuon').scrollHeight - $('cuon').clientHeight) * n.currentTime / n.duration; }, dung() { if (n) { n.pause(); URL.revokeObjectURL(n.src); } } };
  if (n) n.onended = ket;
  $('cham').onclick = ket; $('tu').onclick = () => { f.length = 0; if (n) { n.currentTime = 0; n.play(); } }; $('thoi').onclick = () => { dangHat?.dung(); chonBai(); };
}
function ketQua(k) {
  if (!k.co || !Number.isFinite(k.diem)) { SK.innerHTML = '<div class="kq"><h2>App chưa nghe đủ giọng hát để chấm</h2><p>Hãy đưa micro lại gần, kiểm tra vạch âm lượng rồi hát lại.</p><button class="chinh" id="lai">Chọn bài hát</button></div>'; $('lai').onclick = chonBai; return; }
  SK.innerHTML = `<div class="kq"><h2>Điểm của tiết mục</h2><div class="so" id="sd">0</div><p style="font-size:22px;font-weight:700">${k.diem >= 90 ? 'Quá xuất sắc!' : k.diem >= 75 ? 'Hát rất hay!' : k.diem >= 55 ? 'Khá lắm, cố thêm chút nữa!' : 'Tinh thần tuyệt vời, cùng vỗ tay nào!'}</p><div class="muc">${k.muc.map(([t, x]) => `<div><span>${t}</span><u><i style="width:${Math.round(x * 100)}%"></i></u><b>${Math.round(x * 100)}%</b></div>`).join('')}</div>
<form id="fkq"><label>Tên đội hoặc học sinh<input id="tenhat" maxlength="40" list="dsdoi" required><datalist id="dsdoi">${CAC_DOI.map(x => `<option value="${esc(x)}">`).join('')}</datalist></label><label>Điểm<input id="diem" type="number" min="0" max="100" value="${k.diem}" required></label><button class="chinh">Ghi vào bảng điểm</button></form><button class="phu" id="lai">Bỏ qua, chọn bài khác</button></div>`;
  $('lai').onclick = chonBai; $('fkq').onsubmit = e => { e.preventDefault(); bx.push({ n: $('tenhat').value.trim() || 'Tiết mục ' + (bx.length + 1), d: Math.max(0, Math.min(100, Math.round(+$('diem').value))) }); veBx(); chonBai(); };
  let i = 0; const z = matchMedia('(prefers-reduced-motion:reduce)').matches ? k.diem : 0; i = z; const h = setInterval(() => { const e = $('sd'); if (!e) return clearInterval(h); e.textContent = i; if (i >= k.diem) { clearInterval(h); if (k.diem >= 55) mung(); } else { i++; if (i % 5 === 0) bip(300 + i * 5, .05, 0, .06); } }, 25);
}
function veBx() {
  bx.sort((a, b) => b.d - a.d); ghi('bxh', bx); $('xoabxh').hidden = !bx.length;
  $('bxh').innerHTML = bx.map((x, i) => `<li><span>${i + 1}. ${esc(x.n)}</span><b>${x.d}</b><button data-x="${i}" aria-label="Xóa ${esc(x.n)}">Xóa</button></li>`).join('') || '<li>Chưa có tiết mục nào.</li>';
}
$('bxh').onclick = e => { const i = e.target.dataset.x; if (i !== undefined) { const [x] = bx.slice(+i); hoi('Xóa tiết mục này?', `${x.n}: ${x.d} điểm`, 'Xóa', () => { bx.splice(+i, 1); veBx(); }); } };
$('xoabxh').onclick = () => hoi('Xóa bảng điểm karaoke?', 'Tất cả điểm đã ghi sẽ mất.', 'Xóa', () => { bx = []; veBx(); });
// rời phần 3 thì dừng bài đang hát
nghe.push(m => { if (m !== 'p3' && dangHat) { dangHat.dung(); chonBai(); } });
chonBai(); veBx();
den(doc('man', 'mo'));
}
