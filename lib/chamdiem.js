// Nghe cao độ và chấm điểm hát
{
// Cao độ (số MIDI lẻ) hoặc 0 nếu không phải giọng hát. Tự tương quan chuẩn hoá.
function caoDo(b, sr, nguong = .01) {
  let e = 0; for (let i = 0; i < b.length; i++) e += b[i] * b[i];
  const rms = Math.sqrt(e / b.length); if (rms < nguong) return { m: 0, rms };
  const lo = Math.floor(sr / 900), hi = Math.min(Math.ceil(sr / 80), b.length >> 1), N = b.length - hi, r = new Float32Array(hi + 1);
  let max = 0;
  for (let l = lo; l <= hi; l++) { let a = 0, p = 0; for (let i = 0; i < N; i += 2) { const x = b[i], y = b[i + l]; a += x * y; p += x * x + y * y; } r[l] = p ? 2 * a / p : 0; if (r[l] > max) max = r[l]; }
  if (max < .6) return { m: 0, rms };
  for (let l = lo + 1; l < hi; l++) if (r[l] > max * .92 && r[l] >= r[l - 1] && r[l] >= r[l + 1]) {
    const d = r[l - 1] - 2 * r[l] + r[l + 1], x = l + (d ? .5 * (r[l - 1] - r[l + 1]) / d : 0);
    return { m: 69 + 12 * Math.log2(sr / x / 440), rms };
  }
  return { m: 0, rms };
}
// Video không kèm nốt chuẩn: độ đầy của giọng, độ vững của nốt, đúng giọng
function chamTuDo(f) {
  const v = f.filter(x => x.m), ti = v.length / (f.length || 1);
  if (v.length < 20 || ti < .05) return { diem: 0, muc: [], co: false };
  let vung = 0, cap = 0;
  for (let i = 1; i < f.length; i++) if (f[i].m && f[i - 1].m) { cap++; if (Math.abs(f[i].m - f[i - 1].m) < .6) vung++; }
  const h = Array(12).fill(0); let lechNot = 0;
  // chỉnh theo độ lệch chung của người hát so với âm chuẩn
  let sx = 0, sy = 0; for (const x of v) { sx += Math.cos(x.m * 2 * Math.PI); sy += Math.sin(x.m * 2 * Math.PI); }
  const g = Math.atan2(sy, sx) / 2 / Math.PI;
  for (const x of v) { const y = x.m - g, r = Math.round(y); h[(r % 12 + 12) % 12]++; lechNot += Math.abs(y - r); }
  let giong = 0; for (let k = 0; k < 12; k++) giong = Math.max(giong, [0, 2, 4, 5, 7, 9, 11].reduce((a, s) => a + h[(k + s) % 12], 0) / v.length);
  const kep = x => Math.max(0, Math.min(1, x)), day = kep(ti / .45), on = kep((cap ? vung / cap : 0) / .85), dg = kep((giong - .58) / .37) * .6 + kep((.25 - lechNot / v.length) / .12) * .4;
  return { diem: Math.round(100 * (.35 * day + .3 * on + .35 * dg)), muc: [['Hát đầy đặn, liên tục', day], ['Giữ nốt vững', on], ['Đúng giọng', dg]], co: true };
}
const o = { caoDo, chamTuDo };
if (typeof module !== 'undefined') module.exports = o; else window.Cham = o;
}
