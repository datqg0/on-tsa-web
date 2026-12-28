// Node end-to-end verifier for js/data/questionBank.js and js/mathFormat.js
import assert from 'node:assert/strict';
import { MOCK_EXAMS, BONUS_DRILLS, ALL_QUESTIONS, PASSAGES, SCIENCE_CASES } from '../js/data/questionBank.js';
import { evaluateQuestion, formatAnswerSummary, isNumericCorrect, isTextAnswerCorrect } from '../js/mathFormat.js';

assert.equal(MOCK_EXAMS.length, 3, 'Must have 3 full mock exams');
for (const ex of MOCK_EXAMS) {
  assert.equal(ex.questions.length, 100, `${ex.id} must have 100 Qs`);
  assert.equal(ex.questions.filter((q) => q.section === 'toan').length, 40, `${ex.id} math count`);
  assert.equal(ex.questions.filter((q) => q.section === 'doc-hieu').length, 20, `${ex.id} reading count`);
  assert.equal(ex.questions.filter((q) => q.section === 'khoa-hoc').length, 40, `${ex.id} science count`);
}

// Verify EVERY question grades itself as 100% correct when given its canonical answer,
// and grades as incorrect when given a deliberately wrong answer.
for (const q of ALL_QUESTIONS) {
  let goodAns;
  let badAns;
  if (q.type === 'mcq') {
    goodAns = q.answer;
    badAns = (q.answer + 1) % 4;
  } else if (q.type === 'number') {
    goodAns = q.displayAnswer ?? String(q.answer);
    badAns = String(Number(q.answer) + 12345);
  } else if (q.type === 'text') {
    goodAns = q.answer[0];
    badAns = 'đáp án chắc chắn sai xyz';
  } else if (q.type === 'tf') {
    goodAns = q.statements.map((s) => s.answer);
    badAns = q.statements.map((s, idx) => (idx === 0 ? !s.answer : s.answer));
  } else if (q.type === 'drag') {
    goodAns = q.blanks.map((b) => b.answer);
    badAns = q.blanks.map(() => 'sai_hoan_toan');
  }
  const evGood = evaluateQuestion(q, goodAns);
  const evBad = evaluateQuestion(q, badAns);
  assert.equal(evGood.correct, true, `Self-check failed for ${q.id} with answer ${JSON.stringify(goodAns)}`);
  assert.equal(evBad.correct, false, `Negative check failed for ${q.id}`);
  assert.ok(formatAnswerSummary(q).length > 0, `Empty summary for ${q.id}`);
  if (q.passageId) assert.ok(PASSAGES[q.passageId], `Missing passage for ${q.id}`);
  if (q.caseId) assert.ok(SCIENCE_CASES[q.caseId], `Missing case for ${q.id}`);
}

// Edge-case numeric & Vietnamese fraction/decimal checks
assert.equal(isNumericCorrect('96/11', 96 / 11, 1e-3), true);
assert.equal(isNumericCorrect('12,875', 103 / 8, 1e-4), true);
assert.equal(isNumericCorrect('−1925', -1925, 1e-6), true);
assert.equal(isTextAnswerCorrect('Đổi chỗ đối chứng.', ['đổi chỗ đối chứng']), true);

console.log(`JS_VERIFY_OK: exams=${MOCK_EXAMS.length}, total=${ALL_QUESTIONS.length}, drills=${BONUS_DRILLS.length}`);
