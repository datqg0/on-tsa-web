// Đồng bộ tiến độ học tập ÔnTSA.vn lên Google Drive appDataFolder (OAuth 2.0 Token Client + Drive API v3)
// Chỉ dùng scope tối thiểu: openid email profile https://www.googleapis.com/auth/drive.appdata
// (lưu file JSON ẩn `on-tsa-progress.json` riêng của app — giống it-cam-gpu — KHÔNG đụng file khác trên Drive,
//  và KHÔNG BAO GIỜ tải API Key cá nhân lên Drive).

const DRIVE_SCOPE = 'openid email profile https://www.googleapis.com/auth/drive.appdata';
const FILE_NAME = 'on-tsa-progress.json';
const SESSION_TOKEN_KEY = 'on_tsa_drive_token_session_v1';

let syncListeners = new Set();
let autoSyncTimer = null;
let syncStatus = {
  state: 'idle', // idle | syncing | synced | error | disconnected
  message: 'Chưa kết nối Drive',
  lastSyncAt: null,
  fileId: null,
};

function setStatus(next) {
  syncStatus = { ...syncStatus, ...next };
  syncListeners.forEach((fn) => {
    try { fn(syncStatus); } catch { /* ignore */ }
  });
}

export function onDriveStatusChange(fn) {
  syncListeners.add(fn);
  return () => syncListeners.delete(fn);
}

export function getDriveStatus() {
  return { ...syncStatus };
}

function saveSessionToken(accessToken, expiresInSec = 3500) {
  const rec = {
    token: accessToken,
    expiresAt: Date.now() + Math.max(60, Number(expiresInSec) - 60) * 1000,
  };
  try { sessionStorage.setItem(SESSION_TOKEN_KEY, JSON.stringify(rec)); } catch { /* ignore */ }
}

export function getValidDriveToken() {
  try {
    const raw = sessionStorage.getItem(SESSION_TOKEN_KEY);
    if (!raw) return null;
    const rec = JSON.parse(raw);
    if (!rec?.token || Date.now() >= (rec.expiresAt || 0)) {
      sessionStorage.removeItem(SESSION_TOKEN_KEY);
      return null;
    }
    return rec.token;
  } catch {
    return null;
  }
}

export function clearDriveSession() {
  try { sessionStorage.removeItem(SESSION_TOKEN_KEY); } catch { /* ignore */ }
  if (autoSyncTimer) { clearTimeout(autoSyncTimer); autoSyncTimer = null; }
  setStatus({ state: 'disconnected', message: 'Chưa kết nối Drive', fileId: null });
}

export function hasDriveConnected() {
  return Boolean(getValidDriveToken());
}

// Hợp nhất thông minh tiến độ Local + Google Drive (không làm mất bài đã học hoặc kỷ lục thi)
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
  if ((remoteP.updatedAt || 0) > (localP.updatedAt || 0)) {
    if (typeof remoteP.skipGoc === 'boolean') merged.skipGoc = remoteP.skipGoc;
    if (remoteP.pace) merged.pace = remoteP.pace;
    if (remoteP.roundId) merged.roundId = remoteP.roundId;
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
    if (!seenExams.has(key)) {
      seenExams.add(key);
      merged.examHistory.push(item);
    }
  }
  merged.examHistory = merged.examHistory.slice(0, 40);

  const seenEssays = new Set();
  for (const item of [...(localP.essayHistory || []), ...(remoteP.essayHistory || [])]
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))) {
    const key = item.id || `${item.promptId}|${item.date}`;
    if (!seenEssays.has(key)) {
      seenEssays.add(key);
      merged.essayHistory.push(item);
    }
  }
  merged.essayHistory = merged.essayHistory.slice(0, 30);

  if ((remoteP.updatedAt || 0) > (localP.updatedAt || 0)) {
    if (remoteP.startDate) merged.startDate = remoteP.startDate;
    if (remoteP.targetExamDate) merged.targetExamDate = remoteP.targetExamDate;
  }

  return merged;
}

async function fetchUserInfo(token) {
  const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Không lấy được thông tin Google (HTTP ${res.status}).`);
  return res.json();
}

async function findProgressFile(token) {
  const q = encodeURIComponent(`name = '${FILE_NAME}' and trashed = false`);
  const url = `https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=${q}&fields=files(id,name,modifiedTime)&pageSize=5`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Lỗi tìm file trên Drive (HTTP ${res.status}). Kiểm tra đã bật Google Drive API trong Cloud Console chưa.`);
  }
  const data = await res.json();
  return data.files?.[0] || null;
}

async function downloadProgressFile(token, fileId) {
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Không đọc được file tiến độ trên Drive (HTTP ${res.status}).`);
  return res.json();
}

async function uploadProgressFile(token, payload, existingFileId = null) {
  const boundary = '-------on_tsa_boundary_' + Date.now();
  const metadata = {
    name: FILE_NAME,
    mimeType: 'application/json',
    description: 'Tiến độ học tập ÔnTSA.vn (tự động đồng bộ)',
    ...(existingFileId ? {} : { parents: ['appDataFolder'] }),
  };
  const body =
    `--${boundary}\r\n` +
    'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
    `${JSON.stringify(metadata)}\r\n` +
    `--${boundary}\r\n` +
    'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
    `${JSON.stringify(payload, null, 2)}\r\n` +
    `--${boundary}--`;

  const url = existingFileId
    ? `https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(existingFileId)}?uploadType=multipart&fields=id,modifiedTime`
    : 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,modifiedTime';

  const res = await fetch(url, {
    method: existingFileId ? 'PATCH' : 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': `multipart/related; boundary=${boundary}`,
    },
    body,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Lỗi lưu file lên Drive (HTTP ${res.status}).`);
  }
  return res.json();
}

// Mở popup Google OAuth 2.0 để đăng nhập + cấp quyền lưu tiến độ lên Drive
export function requestGoogleDriveSignIn(clientId, promptMode = 'select_account') {
  return new Promise((resolve, reject) => {
    if (!clientId) {
      reject(new Error('Chưa cấu hình Google OAuth Web Client ID.'));
      return;
    }
    if (!window.google?.accounts?.oauth2?.initTokenClient) {
      reject(new Error('Google Identity Services chưa tải xong. Hãy thử lại sau vài giây hoặc kiểm tra mạng.'));
      return;
    }
    try {
      const tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: DRIVE_SCOPE,
        callback: async (resp) => {
          if (resp.error) {
            const msg = resp.error === 'popup_closed_by_user'
              ? 'Bạn đã đóng cửa sổ đăng nhập Google.'
              : (resp.error_description || resp.error);
            reject(new Error(msg));
            return;
          }
          try {
            saveSessionToken(resp.access_token, resp.expires_in);
            const profile = await fetchUserInfo(resp.access_token);
            resolve({ accessToken: resp.access_token, profile });
          } catch (e) {
            reject(e);
          }
        },
        error_callback: (err) => {
          reject(new Error(err?.message || 'Người dùng đã đóng cửa sổ đăng nhập Google.'));
        },
      });
      tokenClient.requestAccessToken({ prompt: promptMode });
    } catch (err) {
      reject(err);
    }
  });
}

// Kéo tiến độ từ Drive về, hợp nhất thông minh với máy hiện tại, rồi đẩy bản hợp nhất lên Drive
export async function syncNowWithDrive({ getLocalProgress, applyMergedProgress, userMeta = null }) {
  const token = getValidDriveToken();
  if (!token) {
    setStatus({ state: 'disconnected', message: 'Phiên Drive đã hết hạn — bấm Kết nối Drive' });
    throw new Error('Phiên Google Drive chưa kết nối hoặc đã hết hạn.');
  }

  setStatus({ state: 'syncing', message: 'Đang đồng bộ Google Drive...' });
  try {
    const existing = await findProgressFile(token);
    const localProg = getLocalProgress();
    let merged = localProg;

    if (existing?.id) {
      const remoteDoc = await downloadProgressFile(token, existing.id).catch(() => null);
      if (remoteDoc?.progress) {
        merged = mergeProgressObjects(localProg, remoteDoc.progress);
        applyMergedProgress(merged);
      }
    }

    const payload = {
      app: 'ÔnTSA.vn',
      schemaVersion: 1,
      syncedAt: new Date().toISOString(),
      account: userMeta ? { name: userMeta.name, email: userMeta.email } : null,
      progress: merged,
    };

    const uploaded = await uploadProgressFile(token, payload, existing?.id || null);
    const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    setStatus({
      state: 'synced',
      message: `Đã lưu Google Drive · ${nowTime}`,
      lastSyncAt: new Date().toISOString(),
      fileId: uploaded.id || existing?.id || null,
    });
    return { merged, fileId: uploaded.id || existing?.id || null, created: !existing };
  } catch (err) {
    setStatus({ state: 'error', message: `Lỗi Drive: ${err.message}` });
    throw err;
  }
}

export function scheduleAutoDriveSync(syncCallbacks) {
  if (!getValidDriveToken()) return;
  if (autoSyncTimer) clearTimeout(autoSyncTimer);
  autoSyncTimer = setTimeout(() => {
    syncNowWithDrive(syncCallbacks).catch(() => {
      // Trạng thái lỗi đã được cập nhật trong syncStatus
    });
  }, 2200);
}
