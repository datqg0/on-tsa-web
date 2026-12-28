// Trang Đăng nhập thẻ trắng giữa màn hình + Đăng nhập Google thật (Google Identity Services)
import { getCurrentUser, getGoogleClientId, loadState } from '../storage.js';
import { getDriveStatus, hasDriveConnected } from '../driveSync.js';
import { icon } from '../icons.js';
import { escapeHtml } from '../mathFormat.js';

export function renderAuthView(mode = 'login') {
  const user = getCurrentUser();
  const clientId = getGoogleClientId();

  if (user) {
    const s = loadState();
    const lessonsDone = Object.keys(s.readLessons).length;
    const examsDone = s.examHistory.length;
    const essaysDone = s.essayHistory.length;
    const avatar = user.picture
      ? `<img src="${escapeHtml(user.picture)}" alt="${escapeHtml(user.name)}">`
      : escapeHtml(user.name.charAt(0).toUpperCase());

    const driveStatus = getDriveStatus();
    const driveReady = hasDriveConnected();

    return `
      <div class="auth-wrap" style="max-width:540px;">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <div class="avatar-circle av-${user.avatarColor || 0}" style="width:56px;height:56px;font-size:22px;">${avatar}</div>
          <div>
            <h1 style="text-align:left;margin:0;font-size:20px;">${escapeHtml(user.name)}</h1>
            <div style="font-size:14px;color:var(--text-muted);">
              ${user.provider === 'google' ? `${icon('checkCircle')} Google: ${escapeHtml(user.email)}` : user.provider === 'guest' ? 'Tài khoản khách (lưu cục bộ)' : 'Tài khoản nội bộ (lưu cục bộ)'}
            </div>
          </div>
        </div>

        <div class="stats-grid" style="grid-template-columns:repeat(3,1fr);margin:14px 0;">
          <div class="stat-card" style="padding:10px;justify-content:center;text-align:center;"><div><div class="stat-val">${lessonsDone}</div><div class="stat-lbl">Bài đã học</div></div></div>
          <div class="stat-card" style="padding:10px;justify-content:center;text-align:center;"><div><div class="stat-val">${examsDone}</div><div class="stat-lbl">Lượt thi</div></div></div>
          <div class="stat-card" style="padding:10px;justify-content:center;text-align:center;"><div><div class="stat-val">${essaysDone}</div><div class="stat-lbl">Bài tự luận</div></div></div>
        </div>

        ${user.provider === 'google' ? `
          <div class="alert ${driveStatus.state === 'error' ? 'alert-error' : driveReady ? 'alert-ok' : 'alert-warn'}" style="font-size:13px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>Google Drive Sync:</strong> <span id="drive-status-label">${escapeHtml(driveStatus.message)}</span><br>
                <small style="opacity:.85;">File lưu riêng: <code>on-tsa-progress.json</code> (không bao giờ đồng bộ API key).</small>
              </div>
              ${driveReady
                ? `<button type="button" class="btn btn-green btn-sm" id="btn-drive-sync-now">${icon('refresh')} Đồng bộ ngay</button>`
                : `<button type="button" class="btn btn-primary btn-sm" id="btn-google-drive-login">${icon('google')} Kết nối lại Drive</button>`}
            </div>
          </div>
        ` : `
          <div class="alert alert-info" style="font-size:14px;">
            Mọi tiến độ học, kết quả thi, lộ trình và sổ lỗi sai được tách riêng cho tài khoản <strong>${escapeHtml(user.email || user.name)}</strong> trong trình duyệt. Bạn có thể xuất/nhập JSON sao lưu ở mục Cài đặt.
          </div>
        `}

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
          <a class="btn btn-primary" href="#/">Tiếp tục học</a>
          <a class="btn btn-outline" href="#/cai-dat">Cài đặt AI &amp; Backup</a>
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
      <h1>${mode === 'register' ? 'Tạo tài khoản ôn thi' : 'Đăng nhập'}</h1>
      <p class="auth-sub">Lưu tiến độ lộ trình, sổ lỗi sai và lịch sử bài tự luận AI theo từng tài khoản.</p>

      <!-- Nút Đăng nhập Google + Lưu tiến trình lên Google Drive -->
      ${clientId ? `
        <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px;padding:11px 14px;font-weight:700;" id="btn-google-drive-login">
          ${icon('google')} Đăng nhập Google &amp; Lưu lên Drive
        </button>
        <div id="google-btn-slot" style="display:flex;justify-content:center;min-height:10px;margin-bottom:6px;"></div>
        <div style="text-align:center;font-size:12.5px;color:var(--green-dark);margin-bottom:8px;">✓ Google OAuth &amp; Drive Sync sẵn sàng (tự lưu file <code>on-tsa-progress.json</code>)</div>
      ` : `
        <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px;" id="btn-google-setup-toggle">
          ${icon('google')} Đăng nhập Google &amp; Lưu Drive (cần Client ID)
        </button>
        <div id="google-inline-setup" class="alert alert-warn" style="font-size:13px;" hidden>
          Để kích hoạt <strong>Đăng nhập Google + tự lưu tiến trình lên Drive</strong>, bật <em>Google Drive API</em> trên Google Cloud Console rồi dán OAuth 2.0 Web Client ID vào ô bên dưới (hoặc trong <code>js/config.js</code>):
          <div style="display:flex;gap:6px;margin-top:8px;">
            <input type="text" id="inline-google-cid" placeholder="123456789-xxx.apps.googleusercontent.com" style="flex:1;padding:6px 8px;border:1px solid #d1d5db;border-radius:6px;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-save-inline-cid">Lưu</button>
          </div>
          <div style="margin-top:6px;"><a href="#/huong-dan">Xem hướng dẫn bật Drive API &amp; Client ID</a></div>
        </div>
      `}

      <div class="divider-text">hoặc đăng nhập nhanh cục bộ</div>

      <form id="auth-form" data-mode="${mode}">
        <div class="form-field">
          <label for="auth-name">Tên hiển thị / biệt danh</label>
          <input id="auth-name" type="text" required minlength="2" maxlength="28" placeholder="VD: Minh Đức 2k9">
        </div>
        <div class="form-field">
          <label for="auth-pass">Mật khẩu (tối thiểu 4 ký tự)</label>
          <input id="auth-pass" type="password" required minlength="4" placeholder="••••••••">
        </div>
        <div id="auth-error" class="alert alert-error" hidden></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:4px;">
          ${mode === 'register' ? 'Đăng ký tài khoản' : 'Đăng nhập'}
        </button>
      </form>

      <button type="button" class="btn btn-outline" id="btn-guest-login" style="width:100%;margin-top:10px;">
        Vào học thử ngay (Tài khoản khách)
      </button>

      <div style="text-align:center;margin-top:16px;font-size:14px;color:var(--text-muted);">
        ${mode === 'register'
          ? 'Đã có tài khoản? <a href="#/dang-nhap">Đăng nhập ngay</a>'
          : 'Chưa có tài khoản? <a href="#/dang-ky"><strong>Đăng ký ngay</strong></a>'}
      </div>
    </div>
  `;
}
