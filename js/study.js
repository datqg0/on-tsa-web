// Bộ não học tập: chọn đợt thi, chia lịch tuần, việc hôm nay, và dựng đề theo ma trận.
import { EXAM_ROUNDS } from './config.js';
import { MODULES } from './data/curriculum.js';
import { EXAM_POOL, MOCK_EXAMS, PASSAGES, SCIENCE_CASES, getExamById, getQuestionById, groupKeyOf } from './data/bank.js';
import { isGoc } from './data/goc/index.js';
import { getDueIds, localDay, skillOf } from './storage.js';

const DAY = 86400000;
export const parseDay = (str) => { const [y, m, d] = String(str).split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => parseDay(localDay());
export const daysUntil = (str) => Math.round((parseDay(str) - today()) / DAY);

// ---------- Đợt thi ----------
export function upcomingRounds() { return EXAM_ROUNDS.filter((r) => daysUntil(r.date) >= 0); }

export function currentTarget(s) {
  const chosen = EXAM_ROUNDS.find((r) => r.id === s.roundId && daysUntil(r.date) >= 0);
  if (chosen) return { ...chosen, daysLeft: daysUntil(chosen.date) };
  if (s.roundId === 'custom' && daysUntil(s.targetExamDate) >= 0) return { id: 'custom', label: 'Ngày em chọn', date: s.targetExamDate, days: parseDay(s.targetExamDate).toLocaleDateString('vi-VN'), daysLeft: daysUntil(s.targetExamDate) };
  // Mặc định: đợt gần nhất mà học sinh còn kịp đăng ký
  const open = EXAM_ROUNDS.find((r) => daysUntil(r.regTo) >= 0) || upcomingRounds()[0];
  if (open) return { ...open, daysLeft: daysUntil(open.date) };
  return { id: 'custom', label: 'Chưa có lịch', date: s.targetExamDate, days: 'Chọn ngày thi trong Lộ trình', daysLeft: Math.max(0, daysUntil(s.targetExamDate)) };
}

export function registrationNote(round) {
  if (!round.regTo) return '';
  if (daysUntil(round.regTo) < 0) return `Đã hết hạn đăng ký (${round.reg}).`;
  if (daysUntil(round.regFrom) <= 0) return `Đang mở đăng ký đến ${round.reg.split('–')[1]}.`;
  return `Mở đăng ký ${round.reg}, còn ${daysUntil(round.regFrom)} ngày.`;
}

// ---------- Thứ tự học: xen kẽ ba phần để không bỏ quên phần nào ----------
const GOC_ORDER = ['g01', 'g02', 'g03'];
const ORDER = ['t01', 't02', 't05', 't03', 't04', 't06'];
const SCI = ['kh01', 'kh02', 'kh03', 'kh04'];
const READ = ['dh01', 'dh02'];
const lessonsOf = (ids) => ids.flatMap((id) => { const m = MODULES.find((x) => x.id === id); return m.lessons.map((l) => ({ key: `${id}/${l.n}`, code: m.code, section: m.section, moduleId: id, n: l.n, title: l.title })); });

export const LESSON_SEQUENCE = (() => {
  const queues = [lessonsOf(ORDER), lessonsOf(SCI), lessonsOf(READ)];
  const total = queues.map((q) => q.length);
  const used = [0, 0, 0];
  const out = [];
  while (out.length < total[0] + total[1] + total[2]) {
    let best = 0;
    for (let i = 1; i < 3; i += 1) if (used[i] / total[i] < used[best] / total[best]) best = i;
    out.push(queues[best][used[best]]);
    used[best] += 1;
  }
  return [...lessonsOf(GOC_ORDER), ...out]; // gốc học trước, xong mới xen kẽ ba phần
})();

export const lessonsLeft = (s) => LESSON_SEQUENCE.filter((l) => !s.readLessons[l.key] && !(s.skipGoc && isGoc(l.moduleId)));
export const nextLesson = (s) => lessonsLeft(s)[0] || null;

// ---------- Lịch theo tuần, tự co theo số ngày còn lại ----------
export function buildPlan(s) {
  const target = currentTarget(s);
  const weeks = Math.max(1, Math.min(30, Math.ceil(target.daysLeft / 7)));
  const left = lessonsLeft(s);
  const examWeeks = weeks <= 3 ? weeks : Math.max(2, Math.round(weeks * 0.3));
  const learnWeeks = weeks - examWeeks;
  const cap = s.pace === 'vua' ? 7 : 4; // nhịp chậm: mỗi bài hai buổi, còn ngày để ôn sổ lỗi
  const perWeek = learnWeeks ? Math.min(cap, Math.ceil(left.length / learnWeeks)) : 0;
  const weak = MODULES.filter((m) => !isGoc(m.id)).map((m) => ({ m, k: skillOf(s, m.id) })).sort((a, b) => (a.k.pct ?? 50) - (b.k.pct ?? 50)).map((x) => x.m);
  const fullIds = MOCK_EXAMS.map((e) => e.id);
  const start = today();
  const out = [];
  let cursor = 0;
  for (let w = 0; w < weeks; w += 1) {
    const from = new Date(start.getTime() + w * 7 * DAY);
    const to = new Date(Math.min(from.getTime() + 6 * DAY, parseDay(target.date).getTime()));
    const wk = { index: w + 1, from, to, lessons: [], tasks: [] };
    if (w < learnWeeks) {
      wk.kind = 'learn';
      wk.lessons = left.slice(cursor, cursor + perWeek);
      cursor += perWeek;
      if (!wk.lessons.length) wk.tasks.push({ text: `Luyện sâu ${weak[w % 4].code}: ${weak[w % 4].title}`, href: `#/luyen-tap?module=${weak[w % 4].id}` });
      const quick = [['Toán 15 câu, 22 phút', 'nhanh-toan'], ['Khoa học 15 câu, 22 phút', 'nhanh-khoa-hoc'], ['Đọc hiểu 1 văn bản, 15 phút', 'nhanh-doc-hieu']][w % 3];
      const basics = wk.lessons.length && wk.lessons.every((l) => isGoc(l.moduleId)); // tuần lấy gốc thì chưa bấm giờ
      wk.tasks.push(basics ? { text: 'Cuối tuần: ôn lại các câu sai trong sổ lỗi', href: '#/so-loi' } : { text: `Kiểm tra nhanh: ${quick[0]}`, href: `#/thi/${quick[1]}` });
      if (w % 4 === 3 && !basics) wk.tasks.push({ text: `Thi thử đủ 150 phút: ${getExamById(fullIds[2 + (w >> 2) % 3]).title}`, href: `#/thi/${fullIds[2 + (w >> 2) % 3]}` });
    } else {
      wk.kind = 'exam';
      const i = w - learnWeeks;
      const last = w === weeks - 1;
      if (last && weeks > 1) {
        wk.tasks.push({ text: 'Đọc lại sổ lỗi, làm một bài kiểm tra nhanh mỗi phần, ngủ đủ giấc', href: '#/so-loi' });
      } else {
        const id = i < 2 ? fullIds[i] : 'tron';
        wk.tasks.push({ text: `Thi thử đủ 150 phút: ${id === 'tron' ? 'đề trộn mới' : getExamById(id).title}`, href: `#/thi/${id}` });
        wk.tasks.push({ text: `Sửa đề, rồi luyện lại ${weak[i % 5].code}: ${weak[i % 5].title}`, href: `#/luyen-tap?module=${weak[i % 5].id}` });
      }
    }
    out.push(wk);
  }
  return { target, weeks: out, perWeek, learnWeeks, examWeeks, remaining: left.length, dropped: Math.max(0, left.length - cursor) };
}

// ---------- Việc hôm nay ----------
export function todayTasks(s) {
  const log = s.dayLog[localDay()] || { q: 0, review: 0, lesson: 0, exam: 0 };
  const due = getDueIds(s).filter(getQuestionById).length;
  const tasks = [];
  const diagnosed = MODULES.filter((m) => !isGoc(m.id) && skillOf(s, m.id).pct !== null).length;
  if (!s.examResults['dau-vao'] && diagnosed < 6) {
    tasks.push({ title: 'Làm bài đo đầu vào', why: '24 câu, 35 phút. Biết mình yếu ở đâu thì mới biết học gì trước.', href: '#/thi/dau-vao', cta: 'Bắt đầu đo', done: false });
  }
  if (due > 0 || log.review > 0) {
    tasks.push({ title: due ? `Ôn ${Math.min(due, 15)} câu từng làm sai` : 'Ôn câu từng làm sai', why: due ? 'Đến hạn nhớ lại hôm nay. Làm trước khi học bài mới.' : 'Đã ôn hết câu đến hạn.', href: '#/so-loi?start=1', cta: 'Ôn ngay', done: due === 0 });
  }
  const nl = nextLesson(s);
  if (nl || log.lesson) {
    tasks.push({ title: nl ? `Học ${nl.code} bài ${nl.n}: ${nl.title}` : 'Đã học hết các bài', why: nl && isGoc(nl.moduleId) ? 'Bốn bước nhỏ, mỗi bước năm câu. Hôm nay làm hai bước cũng được, web nhớ chỗ.' : 'Học lý thuyết và các dạng bài, rồi làm vở bài tập của bài đó.', href: nl ? `#/bai-hoc/${nl.key}` : '#/bai-hoc', cta: 'Vào bài', done: log.lesson > 0 });
  }
  const weak = MODULES.map((m) => ({ m, k: skillOf(s, m.id) })).filter((x) => x.k.pct !== null).sort((a, b) => a.k.pct - b.k.pct)[0];
  if (weak) {
    tasks.push({ title: `Luyện 10 câu ${weak.m.code}: ${weak.m.title}`, why: `Gần đây đúng ${weak.k.pct}%, thấp nhất trong các chuyên đề em đã làm.`, href: `#/luyen-tap?module=${weak.m.id}&n=10&start=1`, cta: 'Luyện', done: log.q - log.review >= 10 });
  } else if (tasks.length < 3 && !(nl && isGoc(nl.moduleId))) {
    tasks.push({ title: 'Kiểm tra nhanh 15 câu Toán', why: '22 phút, đúng nhịp phòng thi: khoảng 1 phút 30 giây một câu.', href: '#/thi/nhanh-toan', cta: 'Làm bài', done: log.exam > 0 });
  }
  return tasks.slice(0, 4);
}

// ---------- Dựng đề ----------
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const part = (id, section, label, minutes, questions) => ({ id, section, label, minutes, count: questions.length, questions });
const MATRIX = { t01: 7, t02: 8, t03: 5, t04: 7, t05: 6, t06: 7 };
const bySection = (sec) => EXAM_POOL.filter((q) => q.section === sec);

function mixMath(total = 40) {
  const want = { 1: Math.round(total * 0.4), 2: Math.round(total * 0.3), 3: total - Math.round(total * 0.4) - Math.round(total * 0.3) };
  const quota = Object.fromEntries(Object.entries(MATRIX).map(([k, v]) => [k, Math.max(1, Math.round((v * total) / 40))]));
  const pool = shuffle(bySection('toan'));
  const chosen = [];
  const take = (d, strict) => { for (const q of pool) { if (want[d] <= 0) return; if (q.difficulty !== d || chosen.includes(q) || (strict && quota[q.moduleId] <= 0)) continue; chosen.push(q); want[d] -= 1; quota[q.moduleId] -= 1; } };
  [3, 2, 1].forEach((d) => take(d, true));
  [3, 2, 1].forEach((d) => take(d, false));
  for (const q of pool) { if (chosen.length >= total) break; if (!chosen.includes(q)) chosen.push(q); }
  return chosen.sort((a, b) => a.difficulty - b.difficulty);
}

const groupsOf = (sec) => { const g = new Map(); bySection(sec).forEach((q) => { const k = groupKeyOf(q); if (!k) return; if (!g.has(k)) g.set(k, []); g.get(k).push(q); }); return [...g.entries()]; };
const isNew = (key) => /^T[45]-/.test(key);

function mixReading(n) {
  const g = shuffle(groupsOf('doc-hieu'));
  return [...g.filter(([k]) => isNew(k)), ...g.filter(([k]) => !isNew(k))].slice(0, n).flatMap(([, qs]) => qs);
}

function mixScience(total) {
  const g = groupsOf('khoa-hoc');
  const fresh = shuffle(g.filter(([k]) => isNew(k)));
  const base = shuffle(g.filter(([k]) => !isNew(k)));
  const topics = new Set();
  const pickList = [];
  const all = [...fresh.slice(0, 4), ...base, ...fresh.slice(4)];
  let count = 0;
  for (const [k, qs] of all) {
    if (count >= total) break;
    const topic = SCIENCE_CASES[k]?.topic || SCIENCE_CASES[k]?.title;
    if (topics.has(topic) && all.length - pickList.length > 6) continue;
    topics.add(topic);
    const room = total - count;
    pickList.push(...qs.slice(0, room));
    count += Math.min(room, qs.length);
  }
  return pickList;
}

const DYNAMIC = {
  tron: () => ({ title: 'Đề trộn', parts: [part('math', 'toan', 'Tư duy Toán học', 60, mixMath(40)), part('reading', 'doc-hieu', 'Tư duy Đọc hiểu', 30, mixReading(2)), part('science', 'khoa-hoc', 'Tư duy Khoa học', 60, mixScience(40))] }),
  'nhanh-toan': () => ({ title: 'Kiểm tra nhanh Toán', parts: [part('math', 'toan', 'Tư duy Toán học', 22, mixMath(15))] }),
  'nhanh-doc-hieu': () => ({ title: 'Kiểm tra nhanh Đọc hiểu', parts: [part('reading', 'doc-hieu', 'Tư duy Đọc hiểu', 15, mixReading(1))] }),
  'nhanh-khoa-hoc': () => ({ title: 'Kiểm tra nhanh Khoa học', parts: [part('science', 'khoa-hoc', 'Tư duy Khoa học', 22, mixScience(15))] }),
  'dau-vao': () => {
    const one = (m, d) => shuffle(EXAM_POOL.filter((q) => q.moduleId === m && q.difficulty === d && !q.caseId))[0];
    const math = [...Object.keys(MATRIX).map((m) => one(m, 1)), ...Object.keys(MATRIX).map((m) => one(m, 2))].filter(Boolean);
    const passage = shuffle(groupsOf('doc-hieu').filter(([k]) => !isNew(k)))[0][1].slice(0, 5);
    const cases = shuffle(groupsOf('khoa-hoc').filter(([k]) => isNew(k)));
    return { title: 'Bài đo đầu vào', parts: [part('math', 'toan', 'Tư duy Toán học', 18, math), part('reading', 'doc-hieu', 'Tư duy Đọc hiểu', 6, passage), part('science', 'khoa-hoc', 'Tư duy Khoa học', 11, cases[0][1].slice(0, 7))] };
  },
};

export const isDynamicExam = (id) => Boolean(DYNAMIC[id]);

// Trả về đề đã sẵn sàng để thi: parts[] kèm danh sách câu
export function resolveExam(id, onlyPart = null, qids = null) {
  const fixed = getExamById(id);
  if (!fixed && !DYNAMIC[id]) return null;
  if (fixed) {
    const parts = fixed.parts.filter((p) => !onlyPart || p.id === onlyPart).map((p) => ({ ...p, questions: fixed.questions.filter((q) => q.section === p.section) }));
    return parts.length ? { id, title: fixed.title, parts, isFull: !onlyPart } : null;
  }
  const built = DYNAMIC[id]();
  if (qids) built.parts.forEach((p, i) => { p.questions = (qids[i] || []).map(getQuestionById).filter(Boolean); p.count = p.questions.length; });
  return { id, ...built, isFull: id === 'tron' };
}

// Giữ các câu chung ngữ liệu đi liền nhau khi luyện tập
export function pickPractice(pool, limit) {
  const singles = [];
  const groups = new Map();
  pool.forEach((q) => { const k = groupKeyOf(q); if (!k) singles.push(q); else { if (!groups.has(k)) groups.set(k, []); groups.get(k).push(q); } });
  const blocks = shuffle([...singles.map((q) => [q]), ...groups.values()]);
  const out = [];
  for (const b of blocks) { if (limit && out.length >= limit) break; out.push(...b); }
  return limit ? out.slice(0, limit) : out;
}

export function contextTextOf(q) {
  if (q.passageId && PASSAGES[q.passageId]) return PASSAGES[q.passageId].paragraphs.join('\n');
  const c = q.caseId && SCIENCE_CASES[q.caseId];
  if (!c) return '';
  const tables = [c.table, ...(c.tables || [])].filter(Boolean).map((t) => [t.headers, ...t.rows].map((r) => r.join(' | ')).join('\n'));
  return [c.title, c.text, ...tables].join('\n');
}
