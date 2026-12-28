// Trang chủ & Khám phá khóa học TSA (bố cục & phối màu lấy cảm hứng từ Moon.vn)
import { MODULES, SECTIONS, LEVELS, getTotalLessonsCount } from '../data/curriculum.js';
import { MOCK_EXAMS, ALL_QUESTIONS } from '../data/questionBank.js';
import { getAllRoadmapWeeks } from '../data/roadmap.js';
import { loadState } from '../storage.js';
import { icon } from '../icons.js';
import { escapeHtml } from '../mathFormat.js';

export function renderHomeView(state = {}) {
  const s = loadState();
  const activeSection = state.section || 'all';
  const activeLevel = state.level || 'all';

  const doneLessons = Object.keys(s.readLessons).length;
  const totalLessons = getTotalLessonsCount();
  const doneWeeks = Object.keys(s.roadmapDone).length;
  const totalWeeks = getAllRoadmapWeeks().length;
  const wrongCount = Object.keys(s.wrongBook).length;
  const bestFull = Object.values(s.examResults).filter((r) => r.isFull).reduce((mx, r) => Math.max(mx, r.bestScore), 0);

  const filtered = MODULES.filter((m) => {
    if (activeSection !== 'all' && m.section !== activeSection) return false;
    if (activeLevel !== 'all' && m.level !== activeLevel) return false;
    return true;
  });

  const sectionBadge = (sec) => {
    if (sec === 'toan') return '<span class="chip chip-blue">Toán học · 40đ</span>';
    if (sec === 'doc-hieu') return '<span class="chip chip-green">Đọc hiểu · 20đ</span>';
    return '<span class="chip chip-orange-soft">Khoa học · 40đ</span>';
  };

  return `
    <!-- Hero Banner phong cách Moon.vn -->
    <section class="hero-banner" aria-label="Giới thiệu ÔnTSA.vn">
      <div>
        <div class="hero-eyebrow">${icon('sparkle')} Lộ trình 1 năm · Từ mất gốc đến 90+ TSA ĐHBKHN</div>
        <h1 class="hero-title">Chinh phục <span class="hl">Đánh giá tư duy TSA</span> bài bản từ gốc đến nâng cao</h1>
        <p class="hero-desc">
          Hệ thống 12 chuyên đề (${totalLessons} bài giảng), <strong>${ALL_QUESTIONS.length} câu hỏi kiểm chứng tự động bằng Python &amp; SymPy</strong>,
          ${MOCK_EXAMS.length} đề thi thật 100 câu khóa giờ 3 phần và <strong>AI Gemini / Groq / Kiro</strong> chấm tự luận chi tiết từng tiêu chí.
        </p>
        <div class="hero-cta-row">
          <a class="btn btn-orange btn-lg" href="#/lo-trinh">${icon('play')} Bắt đầu lộ trình 1 năm</a>
          <a class="btn btn-outline btn-lg" href="#/phong-thi" style="background:#fff;border-color:#fff;color:#0f2c59;">${icon('clock')} Vào phòng thi thật 100 câu</a>
        </div>
      </div>

      <div class="hero-panel">
        <div class="hero-panel-title">Cấu trúc thi thật ĐHBK Hà Nội (150 phút)</div>
        <div class="hero-exam-bars">
          <div class="hero-part">
            <div><strong>1. Tư duy Toán học</strong><small>40 câu · 60 phút · Khóa giờ riêng</small></div>
            <span class="pts">40 điểm</span>
          </div>
          <div class="hero-part">
            <div><strong>2. Tư duy Đọc hiểu</strong><small>20 câu · 30 phút · 2 văn bản dài</small></div>
            <span class="pts" style="background:#16a34a;">20 điểm</span>
          </div>
          <div class="hero-part">
            <div><strong>3. Tư duy Khoa học / GQVĐ</strong><small>40 câu · 60 phút · 5 hồ sơ thí nghiệm</small></div>
            <span class="pts" style="background:#dc2626;">40 điểm</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Dải thống kê tiến độ nhanh -->
    <section class="stats-grid" aria-label="Thống kê cá nhân">
      <div class="stat-card">
        <div class="stat-icon" style="background:#e8f1ff;color:#1565e8;">${icon('book')}</div>
        <div>
          <div class="stat-val">${doneLessons}/${totalLessons}</div>
          <div class="stat-lbl">Bài học đã hoàn thành</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:#e6f7ee;color:#16a34a;">${icon('award')}</div>
        <div>
          <div class="stat-val">${doneWeeks}/${totalWeeks}</div>
          <div class="stat-lbl">Tuần lộ trình 1 năm</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:#fff7ed;color:#f97316;">${icon('trophy')}</div>
        <div>
          <div class="stat-val">${bestFull ? `${bestFull}/100` : 'Chưa thi'}</div>
          <div class="stat-lbl">Điểm Full TSA cao nhất</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:#fee2e2;color:#dc2626;">${icon('alert')}</div>
        <div>
          <div class="stat-val">${wrongCount} câu</div>
          <div class="stat-lbl"><a href="#/luyen-tap?mode=wrong">Mở Sổ tay câu sai →</a></div>
        </div>
      </div>
    </section>

    <!-- Dải pill lọc danh mục (Moon.vn style) -->
    <section aria-label="Bộ lọc khóa học">
      <div class="filter-pills" id="home-section-pills">
        <button type="button" class="pill-btn ${activeSection === 'all' ? 'active' : ''}" data-filter-section="all">Tất cả (12)</button>
        ${SECTIONS.map((sec) => `
          <button type="button" class="pill-btn ${activeSection === sec.id ? 'active' : ''}" data-filter-section="${sec.id}">${escapeHtml(sec.label)} (${MODULES.filter((m) => m.section === sec.id).length})</button>
        `).join('')}
        <a class="pill-btn" href="#/tu-luan">Tự luận AI (12 đề)</a>
        <a class="pill-btn" href="#/phong-thi">Đề thi thật (3 full đề)</a>
      </div>

      <div class="sub-filters" id="home-level-pills">
        ${LEVELS.map((lv) => `
          <button type="button" class="sub-filter-btn ${activeLevel === lv.id ? 'active' : ''}" data-filter-level="${lv.id}">${escapeHtml(lv.label)}</button>
        `).join('')}
      </div>
    </section>

    <!-- Lưới thẻ khóa học (Moon.vn clean card style) -->
    <div class="section-head" style="margin-top:8px;">
      <div>
        <h2>Khóa học &amp; Chuyên đề TSA (${filtered.length})</h2>
        <p>Học lần lượt từ nhãn <strong>TỪ GỐC</strong> → <strong>CƠ BẢN</strong> → <strong>NÂNG CAO</strong> → <strong>90+</strong>.</p>
      </div>
      <a class="btn btn-outline btn-sm" href="#/luyen-tap">${icon('target')} Luyện tập tổng hợp</a>
    </div>

    <div class="course-grid">
      ${filtered.length ? filtered.map((m) => {
        const done = m.lessons.filter((l) => s.readLessons[`${m.id}/${l.n}`]).length;
        const pct = Math.round((done / m.lessons.length) * 100);
        const qCount = ALL_QUESTIONS.filter((q) => q.moduleId === m.id).length;
        return `
          <a class="course-card" href="#/chuyen-de/${m.section}/${m.id}">
            <div class="course-poster ${m.poster}">
              <div class="poster-top">
                <span class="poster-code">${m.code}</span>
                <span class="poster-ribbon">${escapeHtml(m.levelLabel)}</span>
              </div>
              <div class="poster-title-row">
                <h3>${escapeHtml(m.title)}</h3>
                <div class="poster-ic">${icon(m.icon)}</div>
              </div>
            </div>
            <div class="course-body">
              <div class="course-chips">
                <span class="chip chip-orange">${icon('play')} ${m.lessons.length} bài</span>
                <span class="chip chip-green">${icon('check')} ${qCount} câu xác thực</span>
                ${sectionBadge(m.section)}
              </div>
              <p class="course-desc">${escapeHtml(m.desc)}</p>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--text-muted);margin-bottom:4px;">
                  <span>Tiến độ chuyên đề</span><strong>${done}/${m.lessons.length} (${pct}%)</strong>
                </div>
                <div class="progress-track"><div class="progress-fill ${pct === 100 ? 'green' : ''}" style="width:${pct}%"></div></div>
              </div>
              <div class="course-foot">
                <span>${icon('clock')} ${escapeHtml(m.hours)}</span>
                <span class="free-tag">Miễn phí · Vào học →</span>
              </div>
            </div>
          </a>
        `;
      }).join('') : '<div class="card" style="grid-column:1/-1;text-align:center;">Không có chuyên đề khớp bộ lọc hiện tại.</div>'}
    </div>

    <!-- Khối trải nghiệm nền tảng (giống Moon.vn "Trải nghiệm nền tảng học tập toàn diện") -->
    <div class="section-head">
      <div>
        <h2>Trải nghiệm nền tảng luyện thi toàn diện</h2>
        <p>Đầy đủ công cụ giúp bạn tự học từ con số 0 đến khi bước vào phòng thi ĐHBK Hà Nội.</p>
      </div>
    </div>
    <section class="feature-row">
      <div class="feature-card">
        <div class="feature-banner">
          <div class="f-ic">${icon('clock')}</div>
          <div><strong style="font-size:16px;">Thi Online chuẩn 99%</strong><br><small style="color:var(--text-2);">Khóa giờ độc lập 3 phần</small></div>
        </div>
        <div class="feature-card-body">
          <ul>
            <li>3 đề full 100 câu (60' Toán / 30' Đọc hiểu / 60' Khoa học).</li>
            <li>Đủ 5 dạng câu: Chọn 1, Đúng/Sai phức hợp, Điền số, Trích dẫn, Kéo–thả.</li>
            <li>Đáp án kiểm chứng tự động bằng Python &amp; SymPy.</li>
          </ul>
          <a class="btn btn-primary btn-sm" style="margin-top:10px;" href="#/phong-thi">Mở Phòng thi thật →</a>
        </div>
      </div>

      <div class="feature-card">
        <div class="feature-banner" style="background:linear-gradient(135deg,#fff7ed,#ffedd5);">
          <div class="f-ic" style="background:var(--orange);">${icon('pen')}</div>
          <div><strong style="font-size:16px;">AI chấm tự luận đa API</strong><br><small style="color:var(--text-2);">Gemini · Groq · Kiro</small></div>
        </div>
        <div class="feature-card-body">
          <ul>
            <li>12 đề nghị luận đọc hiểu, phản biện khoa học &amp; giải trình Toán.</li>
            <li>Chấm điểm theo Rubric 10đ, chỉ rõ lỗi logic &amp; viết lại đoạn nâng cấp.</li>
            <li>Tích hợp nút <strong>Hỏi AI giải thích sâu</strong> ngay dưới mỗi câu trắc nghiệm.</li>
          </ul>
          <a class="btn btn-orange btn-sm" style="margin-top:10px;" href="#/tu-luan">Vào Phòng Tự luận AI →</a>
        </div>
      </div>

      <div class="feature-card">
        <div class="feature-banner" style="background:linear-gradient(135deg,#e6f7ee,#dcfce7);">
          <div class="f-ic" style="background:var(--green);">${icon('award')}</div>
          <div><strong style="font-size:16px;">Lộ trình 1 năm rõ ràng</strong><br><small style="color:var(--text-2);">12 tháng · 52 tuần chi tiết</small></div>
        </div>
        <div class="feature-card-body">
          <ul>
            <li>Chia 4 giai đoạn: Xây gốc → Nền tảng → Tăng tốc → Thực chiến 90+.</li>
            <li>Tự lưu tiến độ theo tài khoản <strong>Google Login</strong> của bạn.</li>
            <li>AI tự lập lịch học cá nhân theo số giờ rảnh &amp; điểm yếu thực tế.</li>
          </ul>
          <a class="btn btn-green btn-sm" style="margin-top:10px;" href="#/lo-trinh">Xem Lộ trình 1 năm →</a>
        </div>
      </div>
    </section>
  `;
}
