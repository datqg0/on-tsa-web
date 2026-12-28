// Lưu trữ tài khoản (Google OAuth / nội bộ / khách), tiến độ học, kết quả thi, sổ lỗi sai, bài tự luận & cài đặt AI API
import { APP_CONFIG, AI_PROVIDERS } from './config.js';

const STATE_KEY = 'on_tsa_state_v1';
const SETTINGS_KEY = 'on_tsa_settings_v1';

const PROGRESS_KEYS = [
  'readLessons',      // { "t01/1": true }
  'moduleDrills',     // { "t01": { bestPct, attempts, lastAt } }
  'examResults',      // { "tsa-01": { bestScore, bestTimeSec, attempts, sections: { math, reading, science }, lastAt } }
  'examHistory',      // [ { examId, title, score, rawCorrect, total, sections, timeSec, date } ]
  'wrongBook',        // { "questionId": { id, section, moduleId, count, lastWrongAt } }
  'roadmapDone',      // { "m1-w1": true }
  'essayHistory',     // [ { id, promptId, title, text, provider, model, result, date } ]
  'targetExamDate',   // "2027-06-20"
  'startDate',        // "2026-12-28"
  'roundId',          // đợt thi đã chọn: 'r1' | 'r2' | 'r3' | 'custom'
  'skill',            // { "t01": "110100111" } kết quả gần nhất theo chuyên đề, mới nhất ở cuối
  'mastery',          // { "t01/1": 3 } chuỗi đúng liên tiếp dài nhất khi luyện theo bài
  'book',             // { "B-t01.1-3": 1 } bài tập trong giáo trình: 1 đúng, 0 sai ở lần làm gần nhất
  'skipGoc',          // true: đã vững gốc, bỏ phần Lấy gốc khỏi lịch
  'pace',             // nhịp học: 'cham' tối đa 4 bài một tuần, 'vua' tối đa 7
  'dayLog',           // { "2026-12-28": { q: 25, review: 4, lesson: 1, exam: 0 } }
  'updatedAt',        // epoch ms để hợp nhất Google Drive thông minh
];

let onProgressSavedCb = null;
export function setOnProgressSaved(fn) {
  onProgressSavedCb = fn;
}

// Ngày theo giờ máy người học (toISOString lệch múi giờ, sáng sớm ở Việt Nam sẽ ra ngày hôm trước)
export function localDay(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function emptyProgress() {
  return {
    readLessons: {},
    moduleDrills: {},
    examResults: {},
    examHistory: [],
    wrongBook: {},
    roadmapDone: {},
    essayHistory: [],
    targetExamDate: APP_CONFIG.defaultTargetExamDate,
    startDate: localDay(),
    roundId: '',
    skill: {},
    mastery: {},
    book: {},
    skipGoc: false,
    pace: 'cham',
    dayLog: {},
    updatedAt: 0,
  };
}

function emptyState() {
  return {
    user: null, // { id, name, email, picture, provider: 'google'|'local'|'guest', avatarColor }
    localUsers: {}, // lowerName -> { name, passwordHash, avatarColor, createdAt }
    progress: {}, // ownerKey -> progress
  };
}

function ownerKey(user) {
  if (!user) return '';
  if (user.provider === 'supabase' && user.id) return `sb:${user.id}`;
  if (user.provider === 'google' && user.id) return `g:${user.id}`;
  return `u:${String(user.name || '').toLowerCase()}`;
}

function simpleHash(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i += 1) h = ((h << 5) + h) ^ str.charCodeAt(i);
  return (h >>> 0).toString(16);
}

export function colorForName(name = '') {
  let sum = 0;
  for (let i = 0; i < name.length; i += 1) sum += name.charCodeAt(i);
  return sum % 6;
}

function readRawState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STATE_KEY) || '{}');
    return { ...emptyState(), ...parsed };
  } catch {
    return emptyState();
  }
}

export function loadState() {
  const raw = readRawState();
  const key = ownerKey(raw.user);
  const prog = { ...emptyProgress(), ...(raw.progress[key] || {}) };
  // Bản cũ đặt sẵn ngày 20/06/2027, không trùng đợt thi nào
  if (prog.targetExamDate === '2027-06-20') prog.targetExamDate = APP_CONFIG.defaultTargetExamDate;
  return { ...raw, ...prog, ownerKey: key };
}

function saveState(state, { silent = false } = {}) {
  const { ownerKey: key, ...rest } = state;
  const mine = {};
  for (const k of PROGRESS_KEYS) {
    mine[k] = rest[k];
    delete rest[k];
  }
  if (!silent) mine.updatedAt = Date.now();
  rest.progress = { ...rest.progress, [key]: mine };
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(rest));
  } catch {
    // localStorage đầy hoặc bị khoá
  }
  if (!silent && rest.user?.provider === 'supabase' && typeof onProgressSavedCb === 'function') {
    onProgressSavedCb();
  }
}

export function getCurrentProgressSlice() {
  const s = loadState();
  const out = {};
  for (const k of PROGRESS_KEYS) out[k] = s[k];
  return out;
}

export function applyMergedProgressSlice(merged) {
  const s = loadState();
  for (const k of PROGRESS_KEYS) {
    if (k in merged) s[k] = merged[k];
  }
  saveState(s, { silent: true });
}

function adoptAnonymousIfEmpty(state, newKey) {
  if (!state.progress['']) return;
  if (!state.progress[newKey]) {
    state.progress[newKey] = state.progress[''];
  }
  delete state.progress[''];
}

// ---------- Settings (AI API keys + Google Client ID) ----------
export function loadSettings() {
  const defaults = {
    provider: 'gemini',
    supabaseUrl: APP_CONFIG.defaultSupabaseUrl || '',
    supabaseKey: APP_CONFIG.defaultSupabaseKey || '',
    proxyUrl: APP_CONFIG.defaultProxyUrl || '',
    providers: {
      gemini: { apiKey: '', model: AI_PROVIDERS.gemini.defaultModel, baseUrl: AI_PROVIDERS.gemini.defaultBaseUrl },
      groq: { apiKey: '', model: AI_PROVIDERS.groq.defaultModel, baseUrl: AI_PROVIDERS.groq.defaultBaseUrl },
      kiro: { apiKey: '', model: AI_PROVIDERS.kiro.defaultModel, baseUrl: AI_PROVIDERS.kiro.defaultBaseUrl },
    },
  };
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    return {
      ...defaults,
      ...saved,
      providers: {
        gemini: { ...defaults.providers.gemini, ...(saved.providers?.gemini || {}) },
        groq: { ...defaults.providers.groq, ...(saved.providers?.groq || {}) },
        kiro: { ...defaults.providers.kiro, ...(saved.providers?.kiro || {}) },
      },
    };
  } catch {
    return defaults;
  }
}

export function saveSettings(partial) {
  const cur = loadSettings();
  const next = {
    ...cur,
    ...partial,
    providers: {
      gemini: { ...cur.providers.gemini, ...(partial.providers?.gemini || {}) },
      groq: { ...cur.providers.groq, ...(partial.providers?.groq || {}) },
      kiro: { ...cur.providers.kiro, ...(partial.providers?.kiro || {}) },
    },
  };
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function getActiveAiConfig() {
  const s = loadSettings();
  const p = s.providers[s.provider] || s.providers.gemini;
  return {
    provider: s.provider,
    apiKey: (p.apiKey || '').trim(),
    model: (p.model || AI_PROVIDERS[s.provider]?.defaultModel || '').trim(),
    baseUrl: (p.baseUrl || AI_PROVIDERS[s.provider]?.defaultBaseUrl || '').trim(),
    proxyUrl: (s.proxyUrl || APP_CONFIG.defaultProxyUrl || '').trim(),
  };
}

export function getSupabaseConfig() {
  const s = loadSettings();
  return {
    url: (s.supabaseUrl || APP_CONFIG.defaultSupabaseUrl || '').trim(),
    key: (s.supabaseKey || APP_CONFIG.defaultSupabaseKey || '').trim(),
  };
}

export function loginWithSupabaseUser(profile) {
  if (!profile?.id) throw new Error('Thiếu mã tài khoản Supabase.');
  const raw = readRawState();
  const user = {
    id: profile.id,
    name: profile.name || (profile.email ? profile.email.split('@')[0] : 'Học viên'),
    email: profile.email || '',
    picture: profile.picture || '',
    provider: 'supabase',
    avatarColor: colorForName(profile.email || profile.name || profile.id),
    signedInAt: Date.now(),
  };
  const newKey = ownerKey(user);
  adoptAnonymousIfEmpty(raw, newKey);
  raw.user = user;
  try { localStorage.setItem(STATE_KEY, JSON.stringify(raw)); } catch { /* ignore */ }
  return user;
}

// ---------- Auth ----------
export function getCurrentUser() {
  return readRawState().user;
}

// Giải mã UTF-8 an toàn từ JWT credential của Google Identity Services
export function decodeGoogleJwt(credential) {
  const parts = String(credential || '').split('.');
  if (parts.length < 2) throw new Error('Token Google không hợp lệ.');
  const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const bytes = Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
  const jsonText = new TextDecoder('utf-8').decode(bytes);
  return JSON.parse(jsonText);
}

export function loginWithGoogleProfile(profile) {
  if (!profile?.sub || !profile?.email) {
    throw new Error('Không đọc được thông tin tài khoản Google.');
  }
  const raw = readRawState();
  const user = {
    id: profile.sub,
    name: profile.name || profile.email.split('@')[0],
    email: profile.email,
    picture: profile.picture || '',
    provider: 'google',
    avatarColor: colorForName(profile.email),
    signedInAt: Date.now(),
  };
  const newKey = ownerKey(user);
  adoptAnonymousIfEmpty(raw, newKey);
  raw.user = user;
  try { localStorage.setItem(STATE_KEY, JSON.stringify(raw)); } catch { /* ignore */ }
  return user;
}

export function loginWithGoogleCredential(credential) {
  const payload = decodeGoogleJwt(credential);
  return loginWithGoogleProfile(payload);
}

export function registerLocalAccount(name, password) {
  const clean = String(name || '').trim();
  if (clean.length < 2 || clean.length > 28) return { ok: false, error: 'Tên hiển thị cần từ 2 đến 28 ký tự.' };
  if (String(password || '').length < 4) return { ok: false, error: 'Mật khẩu cần ít nhất 4 ký tự.' };
  const raw = readRawState();
  const k = clean.toLowerCase();
  if (raw.localUsers[k]) return { ok: false, error: 'Tên này đã tồn tại trên trình duyệt. Hãy chọn Đăng nhập.' };
  const avatarColor = colorForName(clean);
  raw.localUsers[k] = { name: clean, passwordHash: simpleHash(password), avatarColor, createdAt: Date.now() };
  const user = { id: k, name: clean, email: '', picture: '', provider: 'local', avatarColor };
  adoptAnonymousIfEmpty(raw, ownerKey(user));
  raw.user = user;
  localStorage.setItem(STATE_KEY, JSON.stringify(raw));
  return { ok: true, user };
}

export function loginLocalAccount(name, password) {
  const clean = String(name || '').trim();
  const raw = readRawState();
  const acc = raw.localUsers[clean.toLowerCase()];
  if (!acc || acc.passwordHash !== simpleHash(password || '')) {
    return { ok: false, error: 'Sai tên đăng nhập hoặc mật khẩu.' };
  }
  const user = { id: clean.toLowerCase(), name: acc.name, email: '', picture: '', provider: 'local', avatarColor: acc.avatarColor };
  adoptAnonymousIfEmpty(raw, ownerKey(user));
  raw.user = user;
  localStorage.setItem(STATE_KEY, JSON.stringify(raw));
  return { ok: true, user };
}

export function loginAsGuest() {
  const raw = readRawState();
  const user = { id: 'khach_tsa', name: 'Sĩ tử Khách', email: '', picture: '', provider: 'guest', avatarColor: 0 };
  adoptAnonymousIfEmpty(raw, ownerKey(user));
  raw.user = user;
  localStorage.setItem(STATE_KEY, JSON.stringify(raw));
  return user;
}

export function logoutAccount() {
  const raw = readRawState();
  raw.user = null;
  localStorage.setItem(STATE_KEY, JSON.stringify(raw));
  if (window.google?.accounts?.id) {
    try { window.google.accounts.id.disableAutoSelect(); } catch { /* ignore */ }
  }
}

// ---------- Progress mutations ----------
export function toggleLessonDone(modId, lessonNum, forceTrue = false) {
  const s = loadState();
  const k = `${modId}/${lessonNum}`;
  if (forceTrue) s.readLessons[k] = true;
  else if (s.readLessons[k]) delete s.readLessons[k];
  else s.readLessons[k] = true;
  if (s.readLessons[k]) bumpDay(s, 'lesson');
  saveState(s);
  return !!s.readLessons[k];
}

export function recordDrillResult(modId, pct) {
  const s = loadState();
  const prev = s.moduleDrills[modId] || { bestPct: 0, attempts: 0 };
  s.moduleDrills[modId] = {
    bestPct: Math.max(prev.bestPct, Math.round(pct)),
    attempts: prev.attempts + 1,
    lastAt: Date.now(),
  };
  saveState(s);
  return s.moduleDrills[modId];
}

// ---------- Sổ lỗi ôn cách quãng ----------
// Sai -> ôn lại hôm sau. Mỗi lần đúng thì giãn ra 3, 7, 16 ngày; đúng cả bốn lần thì ra khỏi sổ.
export const REVIEW_GAPS = [1, 3, 7, 16];

function dayStart(offset) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return d.getTime();
}

export function isDue(entry, now = Date.now()) {
  return !entry.due || entry.due <= now;
}

export function getDueIds(s = loadState()) {
  return Object.values(s.wrongBook).filter((w) => isDue(w)).sort((a, b) => (a.due || 0) - (b.due || 0)).map((w) => w.id);
}

function bumpDay(s, field, n = 1) {
  const k = localDay();
  const day = { q: 0, review: 0, lesson: 0, exam: 0, ...(s.dayLog[k] || {}) };
  day[field] += n;
  s.dayLog = { ...s.dayLog, [k]: day };
}

// results: [{ q, correct }]. Cập nhật cùng lúc bản đồ năng lực, sổ lỗi và nhật ký ngày.
export function recordAnswers(results, { reviewing = false } = {}) {
  const s = loadState();
  for (const { q, correct } of results) {
    s.skill[q.moduleId] = `${s.skill[q.moduleId] || ''}${correct ? 1 : 0}`.slice(-30);
    if (q.generated) continue; // câu tự sinh không lưu vào sổ lỗi vì mỗi lần một số khác
    const prev = s.wrongBook[q.id];
    if (!correct) {
      s.wrongBook[q.id] = { id: q.id, section: q.section, moduleId: q.moduleId, reason: prev?.reason || '', count: (prev?.count || 0) + 1, box: 0, due: dayStart(REVIEW_GAPS[0]), lastWrongAt: Date.now() };
    } else if (prev && isDue(prev)) {
      const box = (prev.box || 0) + 1;
      if (box >= REVIEW_GAPS.length) delete s.wrongBook[q.id];
      else s.wrongBook[q.id] = { ...prev, box, due: dayStart(REVIEW_GAPS[box]) };
    }
  }
  bumpDay(s, 'q', results.length);
  if (reviewing) bumpDay(s, 'review', results.length);
  saveState(s);
}

export function setWrongReason(qId, reason) {
  const s = loadState();
  if (!s.wrongBook[qId]) return;
  s.wrongBook[qId].reason = reason;
  saveState(s);
}

export function recordMastery(lessonKey, streak) {
  const s = loadState();
  if (streak <= (s.mastery[lessonKey] || 0)) return;
  s.mastery[lessonKey] = streak;
  if (streak >= 3 && !s.readLessons[lessonKey]) { s.readLessons[lessonKey] = true; bumpDay(s, 'lesson'); }
  saveState(s);
}

export function setPref(key, value) {
  const s = loadState();
  s[key] = value;
  saveState(s);
}

export function recordBook(id, correct) {
  const s = loadState();
  s.book = { ...s.book, [id]: correct ? 1 : 0 };
  saveState(s);
}

// Tiến độ vở bài tập của một bài học, ids là danh sách mã bài tập
export function bookProgress(s, ids) {
  const done = ids.filter((id) => id in s.book).length;
  return { total: ids.length, done, right: ids.filter((id) => s.book[id] === 1).length };
}

// Tỉ lệ đúng gần đây của một chuyên đề. Dưới 2 câu thì chưa nói được gì; dưới 5 câu chỉ là ước lượng sơ bộ.
export function skillOf(s, moduleId) {
  const h = s.skill[moduleId] || '';
  const n = h.length;
  if (n < 2) return { n, pct: null, label: 'Chưa đo', tone: 'none', rough: true };
  const pct = Math.round((h.split('').filter((c) => c === '1').length / n) * 100);
  const [label, tone] = pct >= 80 ? ['Vững', 'good'] : pct >= 55 ? ['Đang lên', 'mid'] : ['Cần ôn', 'low'];
  return { n, pct, label: n < 5 ? `${label} (sơ bộ)` : label, tone, rough: n < 5 };
}

export function setRound(roundId, dateStr) {
  const s = loadState();
  s.roundId = roundId;
  if (dateStr) s.targetExamDate = dateStr;
  saveState(s);
}

// ---------- Bài thi đang làm dở ----------
const DRAFT_KEY = 'on_tsa_exam_draft_v1';
export function saveDraft(draft) {
  try { localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...draft, owner: ownerKey(readRawState().user), savedAt: Date.now() })); } catch { /* bộ nhớ trình duyệt đầy */ }
}
export function loadDraft() {
  try {
    const d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
    return d && d.owner === ownerKey(readRawState().user) ? d : null;
  } catch { return null; }
}
export function clearDraft() { try { localStorage.removeItem(DRAFT_KEY); } catch { /* bỏ qua */ } }

export function removeWrongQuestion(qId) {
  const s = loadState();
  delete s.wrongBook[qId];
  saveState(s);
}

export function recordExamResult({ examId, title, score100, rawCorrect, total, sections, timeSec, isFull }) {
  const s = loadState();
  const prev = s.examResults[examId];
  if (!prev || score100 > prev.bestScore || (score100 === prev.bestScore && timeSec < prev.bestTimeSec)) {
    s.examResults[examId] = {
      bestScore: score100,
      bestTimeSec: timeSec,
      rawCorrect,
      total,
      sections,
      attempts: (prev?.attempts || 0) + 1,
      lastAt: Date.now(),
      isFull: !!isFull,
    };
  } else {
    s.examResults[examId] = { ...prev, attempts: prev.attempts + 1, lastAt: Date.now() };
  }
  s.examHistory.unshift({
    examId,
    title,
    score: score100,
    rawCorrect,
    total,
    sections,
    timeSec,
    isFull: !!isFull,
    date: new Date().toISOString(),
  });
  s.examHistory = s.examHistory.slice(0, 40);
  bumpDay(s, 'exam');
  saveState(s);
  return s.examResults[examId];
}

export function toggleRoadmapTask(taskId) {
  const s = loadState();
  if (s.roadmapDone[taskId]) delete s.roadmapDone[taskId];
  else s.roadmapDone[taskId] = true;
  saveState(s);
  return !!s.roadmapDone[taskId];
}

export function updateRoadmapDates(startDate, targetExamDate) {
  const s = loadState();
  if (startDate) s.startDate = startDate;
  if (targetExamDate) s.targetExamDate = targetExamDate;
  saveState(s);
}

export function saveEssaySubmission(entry) {
  const s = loadState();
  s.essayHistory.unshift({ ...entry, date: new Date().toISOString() });
  s.essayHistory = s.essayHistory.slice(0, 30);
  saveState(s);
}

export function exportAllDataJson() {
  return JSON.stringify(readRawState(), null, 2);
}

export function importAllDataJson(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== 'object' || !('progress' in parsed)) {
    throw new Error('File sao lưu không đúng định dạng ÔnTSA.vn.');
  }
  localStorage.setItem(STATE_KEY, JSON.stringify({ ...emptyState(), ...parsed }));
}

export function clearProgressData() {
  localStorage.removeItem(STATE_KEY);
}
