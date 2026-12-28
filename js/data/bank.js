// Cổng chung cho mọi trang: gộp ngân hàng nền tảng (sinh bằng Python) với các đề sát thi soạn tay.
import * as core from './questionBank.js';
import { TSA04 } from './exams/tsa04.js';
import { TSA05 } from './exams/tsa05.js';
import { GOC_QUESTIONS } from './goc/index.js';
import { BOOK_PASSAGES, BOOK_QUESTIONS } from './book/index.js';

const NEW = [TSA04, TSA05];

export const PASSAGES = Object.assign({}, core.PASSAGES, BOOK_PASSAGES, ...NEW.map((n) => n.passages));
export const SCIENCE_CASES = Object.assign({}, core.SCIENCE_CASES, ...NEW.map((n) => n.cases));
export const MOCK_EXAMS = [...NEW.map((n) => n.exam), ...core.MOCK_EXAMS.map((e) => ({ ...e, tier: 'nen-tang' }))];
export const BONUS_DRILLS = core.BONUS_DRILLS;
// EXAM_POOL để dựng đề trộn và bài đo; ALL_QUESTIONS thêm bài tập trong giáo trình để luyện tập và ôn sổ lỗi
export const EXAM_POOL = [...MOCK_EXAMS.flatMap((e) => e.questions), ...BONUS_DRILLS];
export const ALL_QUESTIONS = [...EXAM_POOL, ...BOOK_QUESTIONS, ...GOC_QUESTIONS];

const byId = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
export const getQuestionById = (id) => byId.get(id) || null;
export const getExamById = (id) => MOCK_EXAMS.find((e) => e.id === id) || null;
export const groupKeyOf = (q) => q.passageId || q.caseId || null;
