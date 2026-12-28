// Trang học từng bài chi tiết kèm KaTeX, ví dụ mẫu, cảnh báo bẫy & hỏi gia sư AI
import { getModuleById, getSectionInfo } from '../data/curriculum.js';
import { LESSON_CONTENT } from '../data/lessons.js';
import { ALL_QUESTIONS } from '../data/questionBank.js';
import { loadState, getActiveAiConfig } from '../storage.js';
import { icon } from '../icons.js';
import { escapeHtml, renderRichText } from '../mathFormat.js';

export function renderLessonView(modId, lessonNum) {
  const mod = getModuleById(modId);
  const n = Number(lessonNum);
  const meta = mod?.lessons.find((l) => l.n === n);
  const body = LESSON_CONTENT[`${modId}/${n}`];
  if (!mod || !meta || !body) {
    return `<div class="card"><h2>Không tìm thấy bài học</h2><p><a href="#/">← Về trang chủ</a></p></div>`;
  }
  const sec = getSectionInfo(mod.section);
  const s = loadState();
  const isDone = !!s.readLessons[`${mod.id}/${n}`];
  const prev = mod.lessons.find((l) => l.n === n - 1);
  const next = mod.lessons.find((l) => l.n === n + 1);
  const qCount = ALL_QUESTIONS.filter((q) => q.moduleId === mod.id).length;
  const ai = getActiveAiConfig();

  return `
    <div class="crumb">
      <a href="#/">Trang chủ</a> › <a href="#/chuyen-de/${sec.id}/${mod.id}">${mod.code} · ${escapeHtml(mod.title)}</a> › <span>Bài ${n}</span>
    </div>

    <div class="detail-grid">
      <article class="card lesson-article">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <span class="chip chip-blue">${mod.code} · Bài ${n}/${mod.lessons.length}</span>
          <span class="chip chip-gray">${icon('clock')} ${escapeHtml(meta.time)}</span>
        </div>
        <h1>${escapeHtml(meta.title)}</h1>
        <p style="color:var(--text-2);font-size:14.5px;margin:0 0 8px;">${renderRichText(body.summary)}</p>

        <section class="lesson-section">
          <h2>1. Kiến thức cốt lõi &amp; Công thức ghi nhớ</h2>
          ${body.formulas.map((f) => `<div class="formula-box">${renderRichText(f)}</div>`).join('')}
        </section>

        <section class="lesson-section">
          <h2>2. Ví dụ mẫu giải từng bước</h2>
          <div class="example-box">
            <strong>Đề bài:</strong> ${renderRichText(body.example.problem)}
            <div style="margin-top:8px;"><strong>Lời giải chuẩn:</strong> ${renderRichText(body.example.steps)}</div>
          </div>
        </section>

        <section class="lesson-section">
          <h2>3. Bẫy hay gặp trong phòng thi TSA</h2>
          <div class="trap-box">
            <strong>${icon('alert')} Cẩn thận:</strong> ${renderRichText(body.trap)}
          </div>
        </section>

        <section class="lesson-section">
          <h2>4. Hỏi gia sư AI về bài học này</h2>
          <p style="margin:0 0 8px;color:var(--text-muted);font-size:13px;">
            Chưa hiểu bước nào? Đặt câu hỏi trực tiếp cho AI (${escapeHtml(ai.provider.toUpperCase())}${ai.apiKey || ai.provider === 'kiro' ? ` · ${escapeHtml(ai.model)}` : ' · cần nhập API Key ở Cài đặt'}).
          </p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <input type="text" id="lesson-ai-input" class="input-answer" style="max-width:none;flex:1;" placeholder="VD: Giải thích lại giúp em công thức trên bằng ví dụ đơn giản hơn...">
            <button type="button" class="btn btn-primary" id="btn-lesson-ai" data-mod="${mod.id}" data-num="${n}">${icon('sparkle')} Hỏi AI</button>
          </div>
          <div id="lesson-ai-reply"></div>
        </section>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:24px;padding-top:16px;border-top:1px solid var(--border);">
          <div style="display:flex;gap:8px;">
            ${prev ? `<a class="btn btn-outline btn-sm" href="#/bai-hoc/${mod.id}/${prev.n}">${icon('arrowLeft')} Bài ${prev.n}</a>` : ''}
          </div>
          <button type="button" class="btn ${isDone ? 'btn-green' : 'btn-primary'}" data-toggle-lesson="${mod.id}/${n}">
            ${icon('checkCircle')} ${isDone ? 'Đã hoàn thành (bấm để bỏ)' : 'Đánh dấu đã hiểu bài'}
          </button>
          <div style="display:flex;gap:8px;">
            ${next
              ? `<a class="btn btn-orange btn-sm" href="#/bai-hoc/${mod.id}/${next.n}">Bài tiếp: ${next.n} ${icon('arrowRight')}</a>`
              : `<a class="btn btn-orange btn-sm" href="#/luyen-tap?module=${mod.id}">Luyện tập ${mod.code} (${qCount} câu) ${icon('arrowRight')}</a>`}
          </div>
        </div>
      </article>

      <aside class="card" style="position:sticky;top:76px;">
        <h3 style="margin:0 0 10px;font-size:15px;">Mục lục ${mod.code}</h3>
        <div class="lesson-list">
          ${mod.lessons.map((l) => {
            const done = !!s.readLessons[`${mod.id}/${l.n}`];
            const active = l.n === n;
            return `
              <a class="lesson-row ${done ? 'done' : ''}" href="#/bai-hoc/${mod.id}/${l.n}" style="${active ? 'border-color:var(--blue);background:var(--blue-soft);' : ''}">
                <span class="lesson-num" style="width:28px;height:28px;font-size:12px;">${done ? '✓' : l.n}</span>
                <div class="lesson-meta"><strong style="font-size:13px;">${escapeHtml(l.title)}</strong></div>
              </a>
            `;
          }).join('')}
        </div>
        <a class="btn btn-orange" style="width:100%;margin-top:12px;" href="#/luyen-tap?module=${mod.id}">${icon('target')} Luyện ngay ${qCount} câu ${mod.code}</a>
      </aside>
    </div>
  `;
}
