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
];

const DEMO_PEERS = [
  { name: 'Minh Khôi (2k9)', email: '', avatarColor: 0, bestFull: 84, math: 35, reading: 16, science: 33, lessons: 48, isDemo: true },
  { name: 'Khánh Linh', email: '', avatarColor: 1, bestFull: 79, math: 32, reading: 17, science: 30, lessons: 42, isDemo: true },
  { name: 'Đức Anh HUST', email: '', avatarColor: 2, bestFull: 74, math: 31, reading: 14, science: 29, lessons: 36, isDemo: true },
  { name: 'Bảo Ngọc', email: '', avatarColor: 3, bestFull: 68, math: 27, reading: 15, science: 26, lessons: 29, isDemo: true },
  { name: 'Gia Huy', email: '', avatarColor: 4, bestFull: 61, math: 25, reading: 13, science: 23, lessons: 22, isDemo: true },
];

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
    startDate: new Date().toISOString().slice(0, 10),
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
  return { ...raw, ...prog, ownerKey: key };
}

function saveState(state) {
  const { ownerKey: key, ...rest } = state;
  const mine = {};
  for (const k of PROGRESS_KEYS) {
    mine[k] = rest[k];
    delete rest[k];
  }
  rest.progress = { ...rest.progress, [key]: mine };
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(rest));
  } catch {
    // localStorage đầy hoặc bị khoá
  }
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
    googleClientId: APP_CONFIG.defaultGoogleClientId || '',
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
  };
}

export function getGoogleClientId() {
  const s = loadSettings();
  return (s.googleClientId || APP_CONFIG.defaultGoogleClientId || '').trim();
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

export function loginWithGoogleCredential(credential) {
  const payload = decodeGoogleJwt(credential);
  if (!payload.sub || !payload.email) {
    throw new Error('Không đọc được thông tin tài khoản Google.');
  }
  const raw = readRawState();
  const user = {
    id: payload.sub,
    name: payload.name || payload.email.split('@')[0],
    email: payload.email,
    picture: payload.picture || '',
    provider: 'google',
    avatarColor: colorForName(payload.email),
    signedInAt: Date.now(),
  };
  const newKey = ownerKey(user);
  adoptAnonymousIfEmpty(raw, newKey);
  raw.user = user;
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(raw));
  } catch {
    // ignore
  }
  return user;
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

export function recordWrongQuestions(wrongList = [], correctIds = []) {
  const s = loadState();
  for (const id of correctIds) {
    if (s.wrongBook[id]) delete s.wrongBook[id];
  }
  for (const item of wrongList) {
    const prev = s.wrongBook[item.id];
    s.wrongBook[item.id] = {
      id: item.id,
      section: item.section,
      moduleId: item.moduleId,
      count: (prev?.count || 0) + 1,
      lastWrongAt: Date.now(),
    };
  }
  saveState(s);
}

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

export function getLeaderboardRows() {
  const s = loadState();
  const rows = DEMO_PEERS.map((p) => ({ ...p, isMe: false }));
  if (s.user) {
    const fullEntries = Object.values(s.examResults).filter((r) => r.isFull);
    let bestFull = 0;
    let math = 0;
    let reading = 0;
    let science = 0;
    for (const r of fullEntries) {
      if (r.bestScore >= bestFull) {
        bestFull = r.bestScore;
        math = r.sections?.math?.correct || 0;
        reading = r.sections?.reading?.correct || 0;
        science = r.sections?.science?.correct || 0;
      }
    }
    rows.push({
      name: s.user.name,
      email: s.user.email,
      picture: s.user.picture,
      avatarColor: s.user.avatarColor,
      bestFull,
      math,
      reading,
      science,
      lessons: Object.keys(s.readLessons).length,
      isMe: true,
      isDemo: false,
    });
  }
  return rows.sort((a, b) => (b.bestFull - a.bestFull) || (b.lessons - a.lessons));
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
