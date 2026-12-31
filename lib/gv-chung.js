// Dùng chung cho trang giáo viên
window.GV = (() => {
  const $ = i => document.getElementById(i);
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const doc = (k, d) => { try { return JSON.parse(localStorage.getItem('shdc.' + k)) ?? d; } catch { return d; } };
  const ghi = (k, v) => { try { v === null ? localStorage.removeItem('shdc.' + k) : localStorage.setItem('shdc.' + k, JSON.stringify(v)); } catch { } };
  let ac; const am = () => { ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume(); return ac; };
  const bip = (f, d = .12, sau = 0, v = .15) => { const a = am(), o = a.createOscillator(), g = a.createGain(), t = a.currentTime + sau; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(a.destination); o.start(t); o.stop(t + d); };
  const mung = () => { [523, 659, 784, 1047].forEach((f, i) => bip(f, .3, i * .12)); $('phao').innerHTML = Array.from({ length: 70 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${['#ffd21f', '#fff', '#1553b0', '#0b7a4b', '#ff7a1a'][i % 5]};animation-delay:${Math.random()}s"></i>`).join(''); setTimeout(() => $('phao').textContent = '', 4500); };
  const hop = $('hop');
  const mo = (html, nho) => { hop.className = nho ? 'nho' : ''; hop.innerHTML = html; if (!hop.open) hop.showModal(); };
  hop.addEventListener('click', e => { if (e.target.closest('[data-dong]')) hop.close(); });
  const hoi = (tieuDe, loi, nut, lam) => { mo(`<h2>${esc(tieuDe)}</h2><p>${esc(loi)}</p><div class="nut"><button class="phu" data-dong>Không</button><button class="chinh" id="hop-ok">${esc(nut)}</button></div>`, true); $('hop-ok').onclick = () => { hop.close(); lam(); }; };
  const nghe = [];
  const den = m => { for (const s of document.querySelectorAll('main>section')) s.hidden = s.id !== m; for (const b of document.querySelectorAll('nav [data-m]')) b.toggleAttribute('aria-current', b.dataset.m === m); ghi('man', m); nghe.forEach(f => f(m)); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) den(b.dataset.m); });
  $('full').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => { });
  const taiVe = (ten, nd, loai) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([nd], { type: loai })); a.download = ten; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  // Tranh sân trường
  const em = (x, y, s, ao, toc, gai) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 92v62M24 92v62" stroke="#24344f" stroke-width="26"/><path d="M-36 158h26M12 158h26" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M-30 20L-84 66M30 20l54 46" stroke="${ao}" stroke-width="24" stroke-linecap="round"/><circle cx="-88" cy="70" r="13" fill="#f2bb92"/><circle cx="88" cy="70" r="13" fill="#f2bb92"/><path d="M-42 104V28q0-26 42-26t42 26v76z" fill="${ao}"/><path d="M0 104V2q42 0 42 26v76z" fill="#000" opacity=".07"/><path d="M-22 4L0 30 22 4l-6 46-16-16-16 16z" fill="#d5161f"/>${gai ? `<path d="M-46-40q-8 62 10 66h72q18-4 10-66z" fill="${toc}"/>` : ''}<circle cy="-34" r="40" fill="#f2bb92"/><path d="M-42-32q-4-50 42-50t42 50q-20-24-46-22-22 2-38 22z" fill="${toc}"/><circle cx="-14" cy="-30" r="4.500" fill="#2a1410"/><circle cx="14" cy="-30" r="4.500" fill="#2a1410"/><path d="M-13-15q13 14 26 0" fill="none" stroke="#a3372c" stroke-width="5" stroke-linecap="round"/></g>`;
  const tranh = chu => {
    const cua = Array.from({ length: 14 }, (_, i) => `<rect x="${455 + (i % 7) * 88 + (i % 7 > 2 ? 26 : 0)}" y="${385 + (i / 7 | 0) * 92}" width="52" height="56" rx="4" fill="#4d9fd1"/><path d="M${455 + (i % 7) * 88 + (i % 7 > 2 ? 26 : 0)} ${441 + (i / 7 | 0) * 92}l52-56v56z" fill="#7fc0e6"/>`).join('');
    return `<defs><linearGradient id="troi${chu ? 1 : 0}" x2="0" y2="1"><stop offset="${chu ? 0 : .42}" stop-color="${chu ? '#ffb81f' : '#c4141d'}"/><stop offset="1" stop-color="#ffe48a"/></linearGradient></defs><rect width="1500" height="900" fill="url(#troi${chu ? 1 : 0})"/><circle cx="1210" cy="${chu ? 300 : 500}" r="${chu ? 120 : 75}" fill="#fff3bd"/>
<path d="M0 560q220-190 430-60 260-190 520-20 240-130 550 40v380H0z" fill="#e9a23a"/><path d="M0 610q300-110 620-30 420-100 880 20v300H0z" fill="#5d9e54"/>
<g transform="${chu ? '' : 'translate(330 244) scale(.6)'}"><path d="M420 350h690v260H420z" fill="#fff6df"/><path d="M940 350h170v260H940z" fill="#f1dfba"/><path d="M395 350l45-62h650l45 62z" fill="#b63a1f"/><path d="M700 350l75-105 75 105z" fill="#d4502f"/>${cua}<path d="M735 520h80v90h-80z" fill="#7b3f22"/></g>
<g transform="${chu ? '' : 'translate(100 310) scale(.55)'}"><path d="M250 640V190" stroke="#f7f2e8" stroke-width="12"/><path d="M256 196h190v126H256z" fill="#da251d"/><path fill="#ffde00" d="M351 219l9.500 29h30.500l-24.700 18 9.400 29-24.700-18-24.700 18 9.400-29-24.700-18h30.500z"/></g>
<path d="M0 640q700-70 1500 0v260H0z" fill="#e3c08a"/><path d="M0 850q700-50 1500 0v50H0z" fill="#c99f63"/>
${[['#fff', '#2b1a14', 0], ['#fff', '#3a2018', 1], ['#fff', '#1f1512', 0], ['#fff', '#4b2a1c', 1], ['#fff', '#2b1a14', 0], ['#fff', '#1f1512', 1], ['#fff', '#3a2018', 0], ['#fff', '#2b1a14', 1]].map((x, i) => em(134 + i * 176, 712 + (i % 2) * 6, 1, ...x)).join('')}
${chu ? `<g font-family="Be Vietnam Pro,Arial" font-weight="900" text-anchor="middle" font-size="190" fill="#c4141d" stroke="#fff" stroke-width="26" stroke-linejoin="round" paint-order="stroke"><text x="750" y="350">XÂY DỰNG</text><text x="750" y="610">CỘNG ĐỒNG</text></g>` : ''}`;
  };
  $('tranh-mo').innerHTML = tranh(false);
  return { $, esc, doc, ghi, am, bip, mung, hop, mo, hoi, den, nghe, taiVe, tranh };
})();
