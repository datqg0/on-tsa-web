// Tiến bộ: xu hướng số câu đúng, bản đồ năng lực và lịch sử thi
import { escapeHtml } from '../mathFormat.js';
import { loadState } from '../storage.js';
import { getTotalLessonsCount } from '../data/curriculum.js';
import { renderSkillMap } from './home.js';

function trend(history) {
  const pts = history.filter((h) => h.isFull).slice(0, 10).reverse();
  if (!pts.length) return '<p class="muted">Biểu đồ hiện ra sau khi em làm một đề đủ 100 câu. <a href="#/phong-thi">Chọn đề</a></p>';
  const W = 640; const H = 210; const L = 34; const R = 20; const T = 18; const B = 30;
  const X = (i) => (pts.length === 1 ? (L + W - R) / 2 : L + (i / (pts.length - 1)) * (W - L - R));
  const Y = (v) => H - B - (v / 100) * (H - T - B);
  return `<svg class="fig-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Số câu đúng qua các lần thi đủ đề">
    ${[0, 25, 50, 75, 100].map((v) => `<line class="fig-grid" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
    ${pts.length > 1 ? `<path class="fig-line" style="stroke:var(--ink)" d="${pts.map((p, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(p.score)}`).join('')}"/>` : ''}
    ${pts.map((p, i) => `<circle cx="${X(i)}" cy="${Y(p.score)}" r="4.5" style="fill:var(--ink)"/><text x="${X(i)}" y="${Y(p.score) - 10}" text-anchor="middle" class="fig-lab">${p.score}</text><text x="${X(i)}" y="${H - 8}" text-anchor="middle">${new Date(p.date).getDate()}/${new Date(p.date).getMonth() + 1}</text>`).join('')}</svg>`;
}

export function renderReportView() {
  const s = loadState();
  const totalQ = Object.values(s.dayLog).reduce((a, d) => a + (d.q || 0), 0);
  const days = Object.values(s.dayLog).filter((d) => d.q || d.lesson).length;
  const cell = (h, k) => (h.sections?.[k] ? `${h.sections[k].correct}/${h.sections[k].total}` : '');
  return `<header class="page-head"><h1>Tiến bộ</h1><p>${days ? `Em đã học ${days} ngày, làm ${totalQ} câu, xong ${Object.keys(s.readLessons).length} trên ${getTotalLessonsCount()} bài.` : 'Từ hôm nay, mỗi câu em làm sẽ được ghi lại ở đây.'}</p></header>
    <section class="block"><h2>Số câu đúng mỗi lần thi đủ đề</h2>${trend(s.examHistory)}</section>
    <section class="block"><h2>Bản đồ năng lực</h2><p class="lead">Tính từ 30 câu gần nhất của mỗi chuyên đề.</p>${renderSkillMap(s)}</section>
    <section class="block"><h2>So với mặt bằng thật</h2><p>Năm 2026 có gần 60.000 lượt thi TSA. Điểm trung bình khoảng 55. Trên 70 điểm có gần 1.600 em, trên 80 có 175 em, trên 90 có 13 em. Số câu đúng ở đây không đổi thẳng sang điểm TSA, vì điểm thật tính theo độ khó từng câu.</p></section>
    <section class="block"><h2>Các lần thi</h2>${s.examHistory.length ? `<div class="table-scroll"><table class="clean-table"><thead><tr><th>Đề</th><th>Đúng</th><th>Toán</th><th>Đọc hiểu</th><th>Khoa học</th><th>Phút</th><th>Ngày</th></tr></thead><tbody>${s.examHistory.map((h) => `<tr><td>${escapeHtml(h.title)}</td><td><b>${h.rawCorrect}/${h.total}</b></td><td>${cell(h, 'math')}</td><td>${cell(h, 'reading')}</td><td>${cell(h, 'science')}</td><td>${Math.round(h.timeSec / 60)}</td><td>${new Date(h.date).toLocaleDateString('vi-VN')}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Chưa có lần thi nào.</p>'}</section>
    <p class="muted">Dữ liệu nằm trong trình duyệt này. <a href="#/cai-dat">Tải bản sao lưu</a> trước khi đổi máy.</p>`;
}
