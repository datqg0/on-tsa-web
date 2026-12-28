// Cú pháp gọn để thầy cô soạn đề. Mỗi hàm trả về một câu hỏi thuần dữ liệu.
//   mc = chọn 1 · mu = chọn nhiều · nu = điền số · tf = đúng/sai · dr = kéo thả · tx = điền cụm từ
// Tham số chung: (mã chuyên đề, mức 1–3, đề bài, ..., lời giải, { hint, trap, figure, table })

const base = (moduleId, difficulty, type, stem, explanation, extra = {}) => ({ moduleId, difficulty, type, stem, explanation, ...extra });

export const mc = (m, d, stem, options, answer, ex, x) => ({ ...base(m, d, 'mcq', stem, ex, x), options, answer });
export const mu = (m, d, stem, options, answer, ex, x) => ({ ...base(m, d, 'multi', stem, ex, x), options, answer });
export const nu = (m, d, stem, answer, display, ex, x) => ({ ...base(m, d, 'number', stem, ex, x), answer, displayAnswer: display, tol: x?.tol ?? 0.001 });
export const tf = (m, d, stem, statements, ex, x) => ({ ...base(m, d, 'tf', stem, ex, x), statements: statements.map(([text, answer]) => ({ text, answer })) });
export const dr = (m, d, stem, bank, blanks, ex, x) => ({ ...base(m, d, 'drag', stem, ex, x), bank, blanks: blanks.map(([label, answer]) => ({ label, answer })) });
export const tx = (m, d, stem, accepted, ex, x) => ({ ...base(m, d, 'text', stem, ex, x), answer: accepted });

// Bản rút gọn cho giáo trình: gắn sẵn mã chuyên đề, tham số đầu là mức độ
export const forModule = (id) => Object.fromEntries(Object.entries({ mc, mu, nu, tf, dr, tx }).map(([k, fn]) => [k, (...args) => fn(id, ...args)]));

const PARTS = [
  { id: 'math', section: 'toan', label: 'Tư duy Toán học', minutes: 60, count: 40, points: 40 },
  { id: 'reading', section: 'doc-hieu', label: 'Tư duy Đọc hiểu', minutes: 30, count: 20, points: 20 },
  { id: 'science', section: 'khoa-hoc', label: 'Tư duy Khoa học', minutes: 60, count: 40, points: 40 },
];

// Xếp lại phương án như đề thật: toàn số thì tăng dần; còn lại thì đưa đáp án đúng về vị trí đang ít dùng nhất.
// Chữ cái nhắc trong lời giải (phần Đọc hiểu) được đổi theo.
const LETTERS = 'ABCD';
const isClosing = (t) => /^(không|cả )/i.test(t);

function asNumber(opt) {
  const m = opt.match(/^\$?(-?\d+(?:(?:\{,\}|,)\d+)?)(.*)$/s);
  return m ? { v: Number(m[1].replace('{,}', '.').replace(',', '.')), rest: m[2] } : null;
}

export function balance(q, used, remapLetters) {
  if (q.type !== 'mcq') return q;
  const nums = q.options.map(asNumber);
  let order = [0, 1, 2, 3];
  if (nums.every((n) => n && n.rest === nums[0].rest)) {
    order.sort((x, y) => nums[x].v - nums[y].v);
  } else if (!isClosing(q.options[q.answer])) {
    const free = order.filter((i) => !isClosing(q.options[i]));
    const to = free.reduce((best, i) => (used[i] < used[best] ? i : best), free[free.length - 1]);
    order[to] = q.answer;
    order[q.answer] = to;
  }
  const answer = order.indexOf(q.answer);
  used[answer] += 1;
  const swap = (text) => (text && remapLetters
    ? text.replace(/(?<![\p{L}\d/])([A-D])(?![\p{L}\d/])/gu, (m) => LETTERS[order.indexOf(LETTERS.indexOf(m))])
    : text);
  return { ...q, options: order.map((i) => q.options[i]), answer, explanation: swap(q.explanation), hint: swap(q.hint), trap: swap(q.trap) };
}

const pad = (n) => String(n).padStart(2, '0');

export function buildExam(prefix, meta, { math, reading, science }) {
  const passages = {};
  const cases = {};
  const questions = [];
  const used = {};
  const place = (q, remap) => (q.type === 'mcq' ? balance(q, (used[q.moduleId[0]] ??= [0, 0, 0, 0]), remap) : q);
  math.forEach((q, i) => questions.push({ ...place(q, false), id: `${prefix}-M${pad(i + 1)}`, section: 'toan' }));
  let r = 0;
  reading.forEach((p, pi) => {
    const pid = `${prefix}-P${pi + 1}`;
    passages[pid] = { id: pid, title: p.title, topic: p.topic, paragraphs: p.paragraphs.map((t, i) => `[${i + 1}] ${t}`) };
    p.questions.forEach((q) => { r += 1; questions.push({ ...place(q, true), id: `${prefix}-R${pad(r)}`, section: 'doc-hieu', passageId: pid }); });
  });
  let s = 0;
  science.forEach((c, ci) => {
    const cid = `${prefix}-C${ci + 1}`;
    const { questions: qs, ...rest } = c;
    cases[cid] = { id: cid, ...rest };
    qs.forEach((q) => { s += 1; questions.push({ ...place(q, q.letterRefs), id: `${prefix}-S${pad(s)}`, section: 'khoa-hoc', caseId: cid }); });
  });
  return { exam: { ...meta, tier: 'sat-thi', parts: PARTS, questions }, passages, cases };
}
