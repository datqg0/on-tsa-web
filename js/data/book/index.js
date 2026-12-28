// Gộp giáo trình 39 bài: lý thuyết, dạng bài và vở bài tập. Bài tập được gán mã B-<bài>-<số>.
import { balance } from '../exams/dsl.js';
import t01 from './t01.js';
import t02 from './t02.js';
import t03 from './t03.js';
import t04 from './t04.js';
import t05 from './t05.js';
import t06 from './t06.js';
import dh01 from './dh01.js';
import dh02 from './dh02.js';
import kh01 from './kh01.js';
import kh02 from './kh02.js';
import kh03 from './kh03.js';
import kh04 from './kh04.js';

const RAW = { t01, t02, t03, t04, t05, t06, dh01, dh02, kh01, kh02, kh03, kh04 };
const sectionOf = (m) => (m.startsWith('t') ? 'toan' : m.startsWith('dh') ? 'doc-hieu' : 'khoa-hoc');

export const BOOK = {};
export const BOOK_PASSAGES = {};
export const BOOK_QUESTIONS = [];

for (const [m, lessons] of Object.entries(RAW)) {
  const used = [0, 0, 0, 0];
  for (const [n, L] of Object.entries(lessons)) {
    const key = `${m}/${n}`;
    const pid = L.passage ? `B-${m}.${n}` : null;
    if (pid) BOOK_PASSAGES[pid] = { id: pid, title: L.passage.title, paragraphs: L.passage.paragraphs.map((t, i) => `[${i + 1}] ${t}`) };
    // Mảnh ghép xếp theo bảng chữ cái để thứ tự không lộ đáp án
    const ex = [...L.ex].sort((a, b) => a.difficulty - b.difficulty).map((q, i) => ({ ...balance(q, used, false), ...(q.bank ? { bank: [...q.bank].sort((a, b) => a.localeCompare(b, 'vi')) } : {}), id: `B-${m}.${n}-${i + 1}`, section: sectionOf(m), lessonKey: key, ...(pid ? { passageId: pid } : {}) }));
    BOOK_QUESTIONS.push(...ex);
    BOOK[key] = { theory: L.theory, types: L.types, passageId: pid, ex };
  }
}
