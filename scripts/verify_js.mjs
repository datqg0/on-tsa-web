// Kiểm tra toàn bộ ngân hàng câu hỏi, bộ sinh câu luyện và cách chấm bằng Node.
import assert from 'node:assert/strict';
import { ALL_QUESTIONS, MOCK_EXAMS, PASSAGES, SCIENCE_CASES } from '../js/data/bank.js';
import { GENERATORS, tidy } from '../js/data/generators.js';
import { LESSON_CONTENT } from '../js/data/lessons.js';
import { LESSON_PLUS } from '../js/data/lessonsPlus.js';
import { BOOK, BOOK_QUESTIONS } from '../js/data/book/index.js';
import { GOC, GOC_GEN, GOC_QUESTIONS } from '../js/data/goc/index.js';
import { MODULES } from '../js/data/curriculum.js';
import { lessonKeyOf } from '../js/data/lessonMap.js';
import { evaluateQuestion, formatAnswerSummary, isNumericCorrect, isTextAnswerCorrect, normalizeTextAnswer, parseNumericValue } from '../js/mathFormat.js';

for (const ex of MOCK_EXAMS) {
  for (const [sec, n] of [['toan', 40], ['doc-hieu', 20], ['khoa-hoc', 40]]) assert.equal(ex.questions.filter((q) => q.section === sec).length, n, `${ex.id} ${sec}`);
  if (ex.tier === 'sat-thi') {
    const pos = [0, 0, 0, 0];
    ex.questions.filter((q) => q.type === 'mcq').forEach((q) => { pos[q.answer] += 1; });
    assert.ok(Math.max(...pos) - Math.min(...pos) <= 6, `${ex.id}: đáp án dồn về một chữ cái ${pos}`);
  }
}
assert.equal(new Set(ALL_QUESTIONS.map((q) => q.id)).size, ALL_QUESTIONS.length, 'trùng mã câu');

for (const q of ALL_QUESTIONS) {
  let good; let bad;
  if (q.type === 'mcq') { assert.equal(new Set(q.options).size, 4, `${q.id} trùng phương án`); good = q.answer; bad = (q.answer + 1) % 4; }
  if (q.type === 'multi') { assert.ok(q.answer.length >= 2 && q.answer.length < q.options.length, `${q.id} số đáp án`); good = [...q.answer].reverse(); bad = q.answer.slice(1); }
  if (q.type === 'number') { good = q.displayAnswer ?? String(q.answer); bad = String(Number(q.answer) + 12345); }
  if (q.type === 'text') { good = q.answer[0]; bad = 'chắc chắn sai'; }
  if (q.type === 'tf') { good = q.statements.map((s) => s.answer); bad = good.map((v, i) => (i ? v : !v)); }
  if (q.type === 'drag') { good = q.blanks.map((b) => { assert.ok(q.bank.includes(b.answer), `${q.id}: ${b.answer} không có trong mảnh ghép`); return b.answer; }); bad = good.map(() => 'sai'); }
  assert.equal(evaluateQuestion(q, good).correct, true, `${q.id}: đáp án chuẩn bị chấm sai`);
  assert.equal(evaluateQuestion(q, bad).correct, false, `${q.id}: đáp án sai được chấm đúng`);
  assert.ok(formatAnswerSummary(q).length && q.explanation.length > 10, `${q.id}: thiếu đáp án hoặc lời giải`);
  if (q.passageId) assert.ok(PASSAGES[q.passageId], q.id);
  if (q.caseId) assert.ok(SCIENCE_CASES[q.caseId], q.id);
  if (q.type === 'text' && q.passageId && /nguyên văn/i.test(q.stem)) assert.ok(normalizeTextAnswer(PASSAGES[q.passageId].paragraphs.join(' ')).includes(normalizeTextAnswer(q.answer[0])), `${q.id}: "${q.answer[0]}" không có trong văn bản`);
  const k = lessonKeyOf(q);
  assert.ok(!k || LESSON_CONTENT[k] || GOC[k], `${q.id}: bài học ${k} không tồn tại`);
}

for (const [key, list] of Object.entries(GENERATORS)) {
  assert.ok(LESSON_CONTENT[key] || GOC[key], key);
  for (const make of list) {
    for (let i = 0; i < 300; i += 1) {
      const q = make();
      const text = tidy(q.stem) + tidy(q.explanation);
      assert.ok(Number.isFinite(q.answer) && Math.abs(parseNumericValue(q.displayAnswer) - q.answer) <= q.tol, `${key}: ${q.stem}`);
      assert.ok(!/NaN|undefined|Infinity|\+ -/.test(text), `${key}: ${text}`);
    }
  }
}
for (const key of Object.keys(LESSON_CONTENT)) assert.ok(LESSON_PLUS[key]?.why && LESSON_PLUS[key].how.length >= 2, `${key} thiếu phần dạy hiểu`);

for (const key of Object.keys(LESSON_CONTENT)) {
  const b = BOOK[key];
  assert.ok(b?.theory.length >= 4 && b.types.length === 3 && b.ex.length >= 6, `${key}: giáo trình chưa đủ`);
  for (const d of [1, 2, 3]) assert.ok(b.ex.some((q) => q.difficulty === d), `${key}: thiếu bài mức ${d}`);
  for (const [name, how, problem, steps] of b.types) assert.ok(name && how && problem && steps.length >= 2, `${key}: ${name}`);
}

for (const m of MODULES) for (const l of m.lessons) assert.ok(BOOK[`${m.id}/${l.n}`] || GOC[`${m.id}/${l.n}`], `${m.id}/${l.n} chưa có nội dung`);
for (const [key, L] of Object.entries(GOC)) {
  assert.equal(L.steps.length, 4, key);
  assert.equal(L.all.length, 26, key);
  assert.equal(GOC_GEN[key].length, 4, key);
  for (const s of L.steps) assert.ok(s.title && s.text.length > 80 && s.problem && s.solution.length >= 2 && s.qs.length === 5, `${key}: ${s.title}`);
}

assert.equal(isNumericCorrect('12,875', 103 / 8, 1e-4), true);
assert.equal(isNumericCorrect('−1925', -1925, 1e-6), true);
assert.equal(isTextAnswerCorrect('Đổi chỗ đối chứng.', ['đổi chỗ đối chứng']), true);
console.log(`Đạt: ${MOCK_EXAMS.length} đề, ${ALL_QUESTIONS.length} câu, ${Object.values(GENERATORS).flat().length} khuôn sinh câu cho ${Object.keys(GENERATORS).length} bài học, ${BOOK_QUESTIONS.length} bài tập trong giáo trình, ${GOC_QUESTIONS.length} câu lấy gốc`);
