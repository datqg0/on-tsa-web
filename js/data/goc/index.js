// Phần Lấy gốc: mỗi bài bốn bước nhỏ (đọc một ý, xem một ví dụ, làm năm câu) rồi sáu câu ôn lại.
import { balance } from '../exams/dsl.js';
import g01 from './g01.js';
import g02 from './g02.js';
import g03 from './g03.js';
import { GOC_GEN } from './gen.js';

export const GOC = {};
export const GOC_QUESTIONS = [];
export const isGoc = (id = '') => /^g\d/.test(id);

for (const [m, lessons] of Object.entries({ g01, g02, g03 })) {
  const used = [0, 0, 0, 0];
  for (const [n, L] of Object.entries(lessons)) {
    const key = `${m}/${n}`;
    const tag = (list, step, difficulty) => list.map((q, i) => ({ ...balance(q, used, false), id: `G-${m}.${n}-${step}.${i + 1}`, moduleId: m, section: 'toan', lessonKey: key, difficulty }));
    const steps = L.steps.map(([title, text, problem, solution, qs, figure], i) => ({ title, text, problem, solution, figure, qs: tag(qs, i + 1, 1) }));
    const review = tag(L.review, L.steps.length + 1, 2);
    const all = [...steps.flatMap((s) => s.qs), ...review];
    GOC[key] = { summary: L.summary, remember: L.remember, steps, review, all };
    GOC_QUESTIONS.push(...all);
  }
}

let serial = 0;
// Câu tự sinh luyện đúng ý của một bước
export function generateStep(key, i) {
  const list = GOC_GEN[key];
  serial += 1;
  return { ...list[Math.min(i, list.length - 1)](), id: `LG-${key.replace('/', '.')}-${serial}`, moduleId: key.split('/')[0], section: 'toan', lessonKey: key, difficulty: 1 };
}
export { GOC_GEN };
