// Trang Đăng nhập / Đăng ký lưu trực tiếp trên Supabase (Postgres + RLS, bỏ Google Drive)
import { getCurrentUser, getSupabaseConfig, loadState } from '../storage.js';
import { getCloudStatus, hasSupabaseSession } from '../supabaseSync.js';
import { icon } from '../icons.js';
import { escapeHtml } from '../mathFormat.js';

export function renderAuthView(mode = 'login') {
  const user = getCurrentUser();
  const sb = getSupabaseConfig();
  const sbReady = Boolean(sb.url && sb.key);

  if (user) {
    const s = loadState();
    const lessonsDone = Object.keys(s.readLessons).length;
    const examsDone = s.examHistory.length;
    const essaysDone = s.essayHistory.length;
    const avatar = user.picture
      ? `<img src="${escapeHtml(user.picture)}" alt="${escapeHtml(user.name)}">`
      : escapeHtml(user.name.charAt(0).toUpperCase());
    const status = getCloudStatus();
    const sessionOk = hasSupabaseSession();

    return `
      <div class="auth-wrap" style="max-width:540px;">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <div class="avatar-circle av-${user.avatarColor || 0}" style="width:56px;height:56px;font-size:22px;">${avatar}</div>
          <div>
            <h1 style="text-align:left;margin:0;font-size:20px;">${escapeHtml(user.name)}</h1>
            <div style="font-size:14px;color:var(--text-muted);">
              ${user.provider === 'supabase' ? `${icon('checkCircle')} Supabase: ${escapeHtml(user.email)}` : user.provider === 'guest' ? 'Tài khoản khách (lưu cục bộ trên máy)' : 'Tài khoản cục bộ trên máy'}
            </div>
          </div>
        </div>

        <div class="stats-grid" style="grid-template-columns:repeat(3,1fr);margin:14px 0;">
          <div class="stat-card" style="padding:10px;justify-content:center;text-align:center;"><div><div class="stat-val">${lessonsDone}</div><div class="stat-lbl">Bài đã học</div></div></div>
          <div class="stat-card" style="padding:10px;justify-content:center;text-align:center;"><div><div class="stat-val">${examsDone}</div><div class="stat-lbl">Lượt thi</div></div></div>
          <div class="stat-card" style="padding:10px;justify-content:center;text-align:center;"><div><div class="stat-val">${essaysDone}</div><div class="stat-lbl">Bài tự luận</div></div></div>
        </div>

        ${user.provider === 'supabase' ? `
          <div class="alert ${status.state === 'error' ? 'alert-error' : sessionOk ? 'alert-ok' : 'alert-warn'}" style="font-size:13px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>Supabase Postgres Sync:</strong> <span id="cloud-status-label">${escapeHtml(status.message)}</span><br>
                <small style="opacity:.85;">Bảng: <code>public.user_progress</code> (bảo vệ RLS riêng theo tài khoản, không lưu API key AI).</small>
              </div>
              ${sessionOk
                ? `<button type="button" class="btn btn-green btn-sm" id="btn-cloud-sync-now">${icon('refresh')} Đồng bộ ngay</button>`
                : `<button type="button" class="btn btn-primary btn-sm" id="btn-logout">Đăng nhập lại</button>`}
            </div>
          </div>
        ` : `
          <div class="alert alert-info" style="font-size:14px;">
            Mọi tiến độ hiện lưu cục bộ cho <strong>${escapeHtml(user.name)}</strong>. Đăng xuất rồi tạo tài khoản Email / Google trên <strong>Supabase</strong> để đồng bộ giữa mọi thiết bị!
          </div>
        `}

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
          <a class="btn btn-primary" href="#/">Tiếp tục học</a>
          <a class="btn btn-outline" href="#/cai-dat">Cài đặt AI &amp; Supabase</a>
          <button type="button" class="btn btn-danger" id="btn-logout" style="margin-left:auto;">Đăng xuất</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="auth-wrap">
      <div style="text-align:center;margin-bottom:10px;">
        <span class="brand-word" style="font-size:26px;">ÔnTSA<span class="dot">.vn</span></span>
      </div>
      <h1>${mode === 'register' ? 'Tạo tài khoản Supabase' : 'Đăng nhập'}</h1>
      <p class="auth-sub">Lưu tiến độ học, điểm thi, lộ trình &amp; sổ lỗi sai trực tiếp vào <strong>Supabase Postgres</strong>.</p>

      ${sbReady ? `
        <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px;padding:11px 14px;font-weight:700;" id="btn-supabase-google">
          ${icon('google')} Đăng nhập Google (qua Supabase)
        </button>
        <div id="sb-google-hint" class="alert alert-warn" style="font-size:12.5px;" hidden></div>
        <div class="divider-text">hoặc bằng Email &amp; mật khẩu (Supabase)</div>
      ` : `<div class="alert alert-warn" style="font-size:13px;">Chưa cấu hình Supabase URL/Key trong <a href="#/cai-dat">Cài đặt</a>.</div>`}

      <form id="auth-form" data-mode="${mode}">
        ${mode === 'register' ? `
          <div class="form-field">
            <label for="auth-display-name">Tên hiển thị</label>
            <input id="auth-display-name" type="text" maxlength="40" placeholder="VD: Minh Đức 2k9">
          </div>
        ` : ''}
        <div class="form-field">
          <label for="auth-email">${sbReady ? 'Email' : 'Tên hiển thị / biệt danh'}</label>
          <input id="auth-email" type="${sbReady ? 'email' : 'text'}" required placeholder="${sbReady ? 'ten@gmail.com' : 'VD: Minh Đức 2k9'}">
        </div>
        <div class="form-field">
          <label for="auth-pass">Mật khẩu (tối thiểu 6 ký tự)</label>
          <input id="auth-pass" type="password" required minlength="${sbReady ? '6' : '4'}" placeholder="••••••••">
        </div>
        <div id="auth-error" class="alert alert-error" hidden></div>
        <div id="auth-ok" class="alert alert-ok" hidden></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:4px;" id="btn-auth-submit">
          ${mode === 'register' ? 'Đăng ký & lưu lên Supabase' : 'Đăng nhập & đồng bộ Supabase'}
        </button>
      </form>

      <button type="button" class="btn btn-outline" id="btn-guest-login" style="width:100%;margin-top:10px;">
        Học thử không cần tài khoản (lưu trên máy)
      </button>

      <div style="text-align:center;margin-top:16px;font-size:14px;color:var(--text-muted);">
        ${mode === 'register'
          ? 'Đã có tài khoản? <a href="#/dang-nhap">Đăng nhập ngay</a>'
          : 'Chưa có tài khoản? <a href="#/dang-ky"><strong>Đăng ký ngay</strong></a>'}
      </div>
    </div>
  `;
}
