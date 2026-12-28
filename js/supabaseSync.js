// Đồng bộ tiến độ học tập ÔnTSA.vn lên Supabase (Auth REST + Postgres PostgREST v1, zero dependency)
// - Bảo mật: CHỈ dùng public URL + publishable key; RLS chặn mọi truy cập chéo user và chặn hoàn toàn role `anon`.
// - KHÔNG BAO GIỜ tải API key AI cá nhân (`on_tsa_settings_v1`) lên Supabase.
import { getSupabaseConfig } from './storage.js';

const SESSION_KEY = 'on_tsa_supabase_session_v1';

const listeners = new Set();
let autoSyncTimer = null;
let inFlight = false;
let pendingAgain = false;
let syncStatus = {
  state: 'idle', // idle | syncing | synced | error | disconnected
  message: 'Chưa kết nối Supabase',
  lastSyncAt: null,
};

function setStatus(patch) {
  syncStatus = { ...syncStatus, ...patch };
  listeners.forEach((fn) => {
    try { fn(syncStatus); } catch { /* ignore */ }
  });
}

export function onCloudStatusChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getCloudStatus() {
  return { ...syncStatus };
}

function baseUrl() {
  return (getSupabaseConfig().url || '').replace(/\/+$/, '');
}

function publishableKey() {
  return (getSupabaseConfig().key || '').trim();
}

export function isSupabaseConfigured() {
  return Boolean(baseUrl() && publishableKey());
}

function loadSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

function saveSession(session) {
  if (!session?.access_token) return null;
  const normalized = {
    access_token: session.access_token,
    refresh_token: session.refresh_token || '',
    expires_at: session.expires_at
      ? Number(session.expires_at) * (session.expires_at < 1e12 ? 1000 : 1)
      : Date.now() + Math.max(60, Number(session.expires_in || 3600) - 60) * 1000,
    user: session.user || null,
  };
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(normalized));
  } catch { /* ignore */ }
  return normalized;
}

export function clearSupabaseSession() {
  if (autoSyncTimer) { clearTimeout(autoSyncTimer); autoSyncTimer = null; }
  const sess = loadSession();
  if (sess?.access_token && isSupabaseConfigured()) {
    fetch(`${baseUrl()}/auth/v1/logout`, {
      method: 'POST',
      headers: { apikey: publishableKey(), Authorization: `Bearer ${sess.access_token}` },
    }).catch(() => {});
  }
  try { localStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
  setStatus({ state: 'disconnected', message: 'Chưa đăng nhập Supabase', lastSyncAt: null });
}

export function hasSupabaseSession() {
  const s = loadSession();
  return Boolean(s?.access_token && (s.refresh_token || Date.now() < (s.expires_at || 0)));
}

async function getValidAccessToken() {
  const s = loadSession();
  if (!s?.access_token) return null;
  if (Date.now() < (s.expires_at || 0) - 60_000) return s.access_token;
  if (!s.refresh_token) return null;

  const res = await fetch(`${baseUrl()}/auth/v1/token?grant_type=refresh_token`, {
    method: 'POST',
    headers: { apikey: publishableKey(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token: s.refresh_token }),
  });
  if (!res.ok) {
    try { localStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
    return null;
  }
  const refreshed = await res.json();
  const saved = saveSession(refreshed);
  return saved?.access_token || null;
}

export async function fetchSupabaseAuthSettings() {
  if (!isSupabaseConfigured()) return null;
  const res = await fetch(`${baseUrl()}/auth/v1/settings`, {
    headers: { apikey: publishableKey() },
  });
  if (!res.ok) return null;
  return res.json();
}

export function normalizeSupabaseUser(u) {
  const meta = u?.user_metadata || {};
  const email = u?.email || '';
  return {
    id: u.id,
    name: meta.full_name || meta.name || meta.display_name || (email ? email.split('@')[0] : 'Học viên'),
    email,
    picture: meta.avatar_url || meta.picture || '',
    provider: 'supabase',
  };
}

// Xử lý khi Supabase OAuth (Google) redirect quay lại web với #access_token=... (hoặc ?error=...)
export async function captureSupabaseRedirectSession() {
  const hash = location.hash || '';
  const search = location.search || '';
  const hashParams = new URLSearchParams(hash.replace(/^#/, ''));
  const queryParams = new URLSearchParams(search.replace(/^\?/, ''));

  const oauthError = hashParams.get('error_description') || queryParams.get('error_description')
    || hashParams.get('error') || queryParams.get('error');
  if (oauthError) {
    history.replaceState(null, '', `${location.pathname}#/dang-nhap`);
    throw new Error(oauthError.replaceAll('+', ' '));
  }

  if (!hash.includes('access_token=')) return null;
  const accessToken = hashParams.get('access_token');
  if (!accessToken) return null;
  const refreshToken = hashParams.get('refresh_token') || '';
  const expiresIn = Number(hashParams.get('expires_in') || 3600);

  // Dọn URL ngay để không lộ token trên thanh địa chỉ / lịch sử
  history.replaceState(null, '', `${location.pathname}${location.search}#/dang-nhap`);

  const res = await fetch(`${baseUrl()}/auth/v1/user`, {
    headers: { apikey: publishableKey(), Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error('Không đọc được thông tin phiên đăng nhập Supabase.');
  const user = await res.json();
  saveSession({ access_token: accessToken, refresh_token: refreshToken, expires_in: expiresIn, user });
  return normalizeSupabaseUser(user);
}

export function getGoogleOAuthRedirectUrl() {
  const cleanOriginPath = `${location.origin}${location.pathname}`.replace(/\/?$/, '/');
  return `${baseUrl()}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(cleanOriginPath)}`;
}

export async function signUpWithSupabaseEmail(email, password, displayName = '') {
  if (!isSupabaseConfigured()) throw new Error('Chưa cấu hình Supabase URL / Publishable Key.');
  const res = await fetch(`${baseUrl()}/auth/v1/signup`, {
    method: 'POST',
    headers: { apikey: publishableKey(), 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: String(email || '').trim(),
      password: String(password || ''),
      data: { display_name: String(displayName || '').trim() || undefined },
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.msg || data.error_description || data.error || `Lỗi đăng ký HTTP ${res.status}`);
  }
  if (!data.access_token) {
    return { needsEmailConfirm: true, user: data.user ? normalizeSupabaseUser(data.user) : null };
  }
  saveSession(data);
  return { needsEmailConfirm: false, user: normalizeSupabaseUser(data.user) };
}

export async function signInWithSupabaseEmail(email, password) {
  if (!isSupabaseConfigured()) throw new Error('Chưa cấu hình Supabase URL / Publishable Key.');
  const res = await fetch(`${baseUrl()}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { apikey: publishableKey(), 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: String(email || '').trim(),
      password: String(password || ''),
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error_description || data.msg || data.error || `Sai email hoặc mật khẩu (HTTP ${res.status})`);
  }
  saveSession(data);
  return normalizeSupabaseUser(data.user);
}

// Hợp nhất thông minh tiến độ Local + Supabase Postgres (không làm mất bài đã học / kỷ lục thi)
export function mergeProgressObjects(localP = {}, remoteP = {}) {
  const merged = {
    readLessons: { ...(remoteP.readLessons || {}), ...(localP.readLessons || {}) },
    roadmapDone: { ...(remoteP.roadmapDone || {}), ...(localP.roadmapDone || {}) },
    moduleDrills: { ...(remoteP.moduleDrills || {}) },
    examResults: { ...(remoteP.examResults || {}) },
    wrongBook: { ...(remoteP.wrongBook || {}) },
    skill: { ...(remoteP.skill || {}), ...(localP.skill || {}) },
    mastery: { ...(remoteP.mastery || {}) },
    book: { ...(remoteP.book || {}), ...(localP.book || {}) },
    dayLog: { ...(remoteP.dayLog || {}) },
    skipGoc: localP.skipGoc ?? remoteP.skipGoc ?? false,
    pace: localP.pace || remoteP.pace || 'cham',
    roundId: localP.roundId || remoteP.roundId || '',
    examHistory: [],
    essayHistory: [],
    startDate: localP.startDate || remoteP.startDate || new Date().toISOString().slice(0, 10),
    targetExamDate: localP.targetExamDate || remoteP.targetExamDate || '2027-05-22',
    updatedAt: Math.max(Number(localP.updatedAt || 0), Number(remoteP.updatedAt || 0), Date.now()),
  };

  for (const [k, v] of Object.entries(localP.mastery || {})) {
    merged.mastery[k] = Math.max(merged.mastery[k] || 0, Number(v) || 0);
  }
  for (const [k, v] of Object.entries(localP.book || {})) {
    if (merged.book[k] === 1 || v === 1) merged.book[k] = 1;
  }
  for (const [day, dVal] of Object.entries(localP.dayLog || {})) {
    const prev = merged.dayLog[day] || { q: 0, review: 0, lesson: 0, exam: 0 };
    merged.dayLog[day] = {
      q: Math.max(prev.q || 0, dVal.q || 0),
      review: Math.max(prev.review || 0, dVal.review || 0),
      lesson: Math.max(prev.lesson || 0, dVal.lesson || 0),
      exam: Math.max(prev.exam || 0, dVal.exam || 0),
    };
  }
  for (const [k, v] of Object.entries(localP.moduleDrills || {})) {
    const prev = merged.moduleDrills[k];
    if (!prev) merged.moduleDrills[k] = v;
    else {
      merged.moduleDrills[k] = {
        bestPct: Math.max(prev.bestPct || 0, v.bestPct || 0),
        attempts: Math.max(prev.attempts || 0, v.attempts || 0),
        lastAt: Math.max(prev.lastAt || 0, v.lastAt || 0),
      };
    }
  }
  for (const [k, v] of Object.entries(localP.examResults || {})) {
    const prev = merged.examResults[k];
    if (!prev) merged.examResults[k] = v;
    else {
      const pickLocal = (v.bestScore > prev.bestScore)
        || (v.bestScore === prev.bestScore && (v.bestTimeSec || 99999) < (prev.bestTimeSec || 99999));
      merged.examResults[k] = pickLocal
        ? { ...v, attempts: Math.max(prev.attempts || 0, v.attempts || 0) }
        : { ...prev, attempts: Math.max(prev.attempts || 0, v.attempts || 0) };
    }
  }
  for (const [k, v] of Object.entries(localP.wrongBook || {})) {
    const prev = merged.wrongBook[k];
    if (!prev || (v.lastWrongAt || 0) >= (prev.lastWrongAt || 0)) {
      merged.wrongBook[k] = v;
    }
  }
  const seenExams = new Set();
  for (const item of [...(localP.examHistory || []), ...(remoteP.examHistory || [])]
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))) {
    const key = `${item.examId}|${item.date}`;
    if (!seenExams.has(key)) { seenExams.add(key); merged.examHistory.push(item); }
  }
  merged.examHistory = merged.examHistory.slice(0, 40);

  const seenEssays = new Set();
  for (const item of [...(localP.essayHistory || []), ...(remoteP.essayHistory || [])]
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))) {
    const key = item.id || `${item.promptId}|${item.date}`;
    if (!seenEssays.has(key)) { seenEssays.add(key); merged.essayHistory.push(item); }
  }
  merged.essayHistory = merged.essayHistory.slice(0, 30);

  if ((remoteP.updatedAt || 0) > (localP.updatedAt || 0)) {
    if (typeof remoteP.skipGoc === 'boolean') merged.skipGoc = remoteP.skipGoc;
    if (remoteP.pace) merged.pace = remoteP.pace;
    if (remoteP.roundId) merged.roundId = remoteP.roundId;
    if (remoteP.startDate) merged.startDate = remoteP.startDate;
    if (remoteP.targetExamDate) merged.targetExamDate = remoteP.targetExamDate;
  }
  return merged;
}

export async function syncNowWithSupabase({ getLocalProgress, applyMergedProgress, userMeta = null }) {
  if (!isSupabaseConfigured()) throw new Error('Chưa cấu hình Supabase.');
  const token = await getValidAccessToken();
  const sess = loadSession();
  const userId = userMeta?.id || sess?.user?.id;
  if (!token || !userId) {
    setStatus({ state: 'disconnected', message: 'Phiên Supabase đã hết hạn — hãy đăng nhập lại' });
    throw new Error('Phiên Supabase chưa đăng nhập hoặc đã hết hạn.');
  }

  if (inFlight) { pendingAgain = true; return { queued: true }; }
  inFlight = true;
  setStatus({ state: 'syncing', message: 'Đang đồng bộ Supabase...' });

  try {
    const headers = {
      apikey: publishableKey(),
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };

    const getRes = await fetch(
      `${baseUrl()}/rest/v1/user_progress?user_id=eq.${encodeURIComponent(userId)}&select=user_id,progress,updated_at`,
      { headers },
    );
    if (!getRes.ok) {
      const err = await getRes.json().catch(() => ({}));
      throw new Error(err.message || `Lỗi đọc Supabase HTTP ${getRes.status}`);
    }
    const rows = await getRes.json();
    const remoteProg = rows?.[0]?.progress || null;
    const localProg = getLocalProgress();
    const merged = remoteProg ? mergeProgressObjects(localProg, remoteProg) : localProg;
    if (remoteProg) applyMergedProgress(merged);

    const upRes = await fetch(`${baseUrl()}/rest/v1/user_progress?on_conflict=user_id`, {
      method: 'POST',
      headers: { ...headers, Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify({
        user_id: userId,
        email: userMeta?.email || sess?.user?.email || null,
        display_name: userMeta?.name || sess?.user?.user_metadata?.display_name || null,
        progress: merged,
      }),
    });
    if (!upRes.ok) {
      const err = await upRes.json().catch(() => ({}));
      throw new Error(err.message || `Lỗi ghi Supabase HTTP ${upRes.status}`);
    }

    const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    setStatus({ state: 'synced', message: `Đã lưu Supabase · ${nowTime}`, lastSyncAt: new Date().toISOString() });
    return { merged, created: !remoteProg };
  } catch (err) {
    setStatus({ state: 'error', message: `Lỗi Supabase: ${err.message}` });
    throw err;
  } finally {
    inFlight = false;
    if (pendingAgain) {
      pendingAgain = false;
      scheduleAutoSupabaseSync({ getLocalProgress, applyMergedProgress, userMeta });
    }
  }
}

export function scheduleAutoSupabaseSync(syncCallbacks) {
  if (!hasSupabaseSession()) return;
  if (autoSyncTimer) clearTimeout(autoSyncTimer);
  autoSyncTimer = setTimeout(() => {
    syncNowWithSupabase(syncCallbacks).catch(() => {});
  }, 1800);
}
