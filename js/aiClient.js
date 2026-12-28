// Kết nối AI đa nhà cung cấp: Google Gemini API, Groq API, Kiro API (OpenAI-compatible)
// Kèm bộ chấm sơ bộ cục bộ khi người dùng chưa nhập API Key.
import { formatAnswerSummary } from './mathFormat.js';
import { AI_PROVIDERS } from './config.js';
import { getActiveAiConfig } from './storage.js';

function joinUrl(base, path) {
  return `${String(base || '').replace(/\/+$/, '')}${path}`;
}

async function callGemini({ apiKey, model, baseUrl }, systemPrompt, userPrompt, expectJson = false) {
  const root = baseUrl || AI_PROVIDERS.gemini.defaultBaseUrl;
  const endpoint = joinUrl(root, `/models/${encodeURIComponent(model || 'gemini-3.5-flash-lite')}:generateContent`);
  const body = {
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
    generationConfig: {
      temperature: expectJson ? 0.2 : 0.45,
      ...(expectJson ? { responseMimeType: 'application/json' } : {}),
    },
  };
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || `Lỗi Gemini HTTP ${res.status}`;
    throw new Error(msg);
  }
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
  if (!text) throw new Error('Gemini trả về phản hồi rỗng.');
  return text;
}

async function callOpenAiCompatible({ provider, apiKey, model, baseUrl }, systemPrompt, userPrompt, expectJson = false) {
  const defaultBase = AI_PROVIDERS[provider]?.defaultBaseUrl || 'https://api.groq.com/openai/v1';
  const endpoint = joinUrl(baseUrl || defaultBase, '/chat/completions');
  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const body = {
    model: model || AI_PROVIDERS[provider]?.defaultModel || 'auto',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature: expectJson ? 0.2 : 0.45,
  };
  if (expectJson && provider === 'groq') {
    body.response_format = { type: 'json_object' };
  }

  let res;
  try {
    res = await fetch(endpoint, { method: 'POST', headers, body: JSON.stringify(body) });
  } catch (err) {
    if (provider === 'kiro') {
      throw new Error(`Không kết nối được tới Kiro gateway (${endpoint}). Kiểm tra gateway đang chạy và đã bật CORS cho domain web này. (${err.message})`);
    }
    throw new Error(`Lỗi mạng khi gọi ${provider.toUpperCase()}: ${err.message}`);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || `Lỗi ${provider.toUpperCase()} HTTP ${res.status}`;
    throw new Error(msg);
  }
  const text = data?.choices?.[0]?.message?.content || '';
  if (!text) throw new Error(`${provider.toUpperCase()} trả về phản hồi rỗng.`);
  return text;
}

async function callViaProxy({ proxyUrl, provider, model }, systemPrompt, userPrompt, expectJson = false) {
  const endpoint = joinUrl(proxyUrl, '/api/chat');
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ provider, model, systemPrompt, userPrompt, expectJson }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `Lỗi AI Proxy HTTP ${res.status}`);
  }
  if (data.text === undefined || data.text === null || data.text === '') {
    throw new Error('AI Proxy trả về phản hồi rỗng.');
  }
  const normalizedText = typeof data.text === 'string' ? data.text : JSON.stringify(data.text);
  return { text: normalizedText, provider: data.provider || 'cloudflare-ai', model: data.model || model };
}

export async function generateAiWithMeta({ systemPrompt, userPrompt, expectJson = false, overrideConfig = null }) {
  const cfg = overrideConfig || getActiveAiConfig();
  if (!cfg.apiKey && cfg.proxyUrl) {
    return callViaProxy(cfg, systemPrompt, userPrompt, expectJson);
  }
  if (!cfg.apiKey && cfg.provider !== 'kiro') {
    throw new Error(`Bạn chưa nhập API Key (hoặc AI Proxy URL) cho ${AI_PROVIDERS[cfg.provider]?.label || cfg.provider}. Vào mục Cài đặt để cấu hình.`);
  }
  const text = cfg.provider === 'gemini'
    ? await callGemini(cfg, systemPrompt, userPrompt, expectJson)
    : await callOpenAiCompatible(cfg, systemPrompt, userPrompt, expectJson);
  return { text, provider: cfg.provider, model: cfg.model };
}

export async function generateAiText(args) {
  return (await generateAiWithMeta(args)).text;
}

export async function testAiConnection(overrideConfig) {
  const t0 = performance.now();
  const reply = await generateAiText({
    overrideConfig,
    systemPrompt: 'Trả lời cực ngắn bằng tiếng Việt.',
    userPrompt: 'Chào bạn, hãy trả lời đúng 1 câu: "Kết nối AI thành công!"',
  });
  return { ok: true, latencyMs: Math.round(performance.now() - t0), reply: reply.trim().slice(0, 120) };
}

function extractJsonObject(rawText) {
  const trimmed = String(rawText || '').trim();
  const direct = trimmed.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
  try {
    return JSON.parse(direct);
  } catch {
    const first = direct.indexOf('{');
    const last = direct.lastIndexOf('}');
    if (first >= 0 && last > first) {
      return JSON.parse(direct.slice(first, last + 1));
    }
    throw new Error('AI không trả về định dạng JSON hợp lệ.');
  }
}

// Chấm thử cục bộ khi chưa cấu hình API Key (ghi rõ là ước lượng cục bộ)
export function localHeuristicGrade(prompt, studentText) {
  const text = String(studentText || '').trim();
  const words = text.split(/\s+/).filter(Boolean).length;
  const paragraphs = text.split(/\n+/).filter((p) => p.trim().length > 20).length;
  const hasConnectors = /(tuy nhiên|mặt khác|ngược lại|do đó|vì vậy|bằng chứng|ví dụ|giả sử|kết luận|bước 1|đối chứng|tương tác|sai số)/i.test(text);
  const hasNumbers = /\d/.test(text);

  const kwHits = (prompt.keywords || []).filter((kw) => text.toLowerCase().includes(kw.toLowerCase()));
  const kwRatio = (prompt.keywords?.length) ? kwHits.length / prompt.keywords.length : 0.5;
  const lenRatio = Math.min(1, words / Math.max(80, prompt.minWords || 120));

  const criteria = prompt.rubric.map((r, idx) => {
    let ratio = 0.4 + 0.35 * lenRatio;
    if (idx === 0) ratio = 0.3 + 0.55 * kwRatio;
    if (idx === 1) ratio = 0.35 + (hasConnectors ? 0.35 : 0.1) + (paragraphs >= 2 ? 0.15 : 0);
    if (idx === 2) ratio = 0.3 + (hasNumbers ? 0.3 : 0.1) + 0.25 * lenRatio;
    ratio = Math.max(0.1, Math.min(0.85, ratio));
    const score = Math.round(r.max * ratio * 2) / 2;
    return {
      name: r.name,
      score,
      max: r.max,
      comment: idx === 0
        ? `Khớp ${kwHits.length}/${prompt.keywords?.length || 0} ý từ khóa gợi ý${kwHits.length ? `: ${kwHits.join(', ')}` : ''}.`
        : 'Đánh giá sơ bộ theo độ dài và cấu trúc đoạn. Nhập API Key Gemini/Groq/Kiro để chấm logic & lập luận chuyên sâu.',
    };
  });

  const totalScore = Math.round(criteria.reduce((a, c) => a + c.score, 0) * 10) / 10;
  return {
    isLocalFallback: true,
    totalScore,
    maxScore: 10,
    level: totalScore >= 8 ? 'Khá – Tốt (ước lượng cục bộ)' : totalScore >= 5.5 ? 'Đạt yêu cầu (ước lượng cục bộ)' : 'Cần bổ sung ý (ước lượng cục bộ)',
    criteria,
    strengths: [
      `Bài viết dài ${words} từ, chia thành ${Math.max(1, paragraphs)} đoạn nội dung.`,
      ...(hasConnectors ? ['Có sử dụng từ nối lập luận / phản biện rõ ràng.'] : []),
      ...(kwHits.length ? [`Đề cập đúng ý trọng tâm: ${kwHits.slice(0, 4).join(', ')}.`] : []),
    ],
    improvements: [
      ...(words < (prompt.minWords || 120) ? [`Nên phát triển thêm ý (đề xuất tối thiểu ${prompt.minWords || 120} từ, hiện mới ${words} từ).`] : []),
      ...(paragraphs < 3 ? ['Nên tách bài thành Mở ý – Phân tích/Bằng chứng – Phản biện/Kết luận.'] : []),
      'Đây là bản chấm sơ bộ ngoại tuyến (không dùng AI). Hãy nhập API Key Gemini (miễn phí), Groq hoặc Kiro ở trang Cài đặt để nhận phản hồi chi tiết từng câu văn & bài viết sửa mẫu!',
    ],
    revisedSample: '',
    summary: 'Đã chạy kiểm tra nhanh cục bộ theo độ dài, cấu trúc đoạn và từ khóa cốt lõi.',
  };
}

export async function gradeEssayWithAi(prompt, studentText) {
  const cfg = getActiveAiConfig();
  if (!cfg.apiKey && !cfg.proxyUrl && cfg.provider !== 'kiro') {
    return localHeuristicGrade(prompt, studentText);
  }

  const rubricText = prompt.rubric.map((r, i) => `${i + 1}. ${r.name} (tối đa ${r.max} điểm): ${r.desc}`).join('\n');
  const systemPrompt = `Bạn là giám khảo luyện thi Đánh giá tư duy (TSA — ĐHBK Hà Nội) giàu kinh nghiệm, chấm bài tự luận công tâm, chặt chẽ, khích lệ học sinh tiến bộ từ gốc đến 90+.
Hãy trả về DUY NHẤT một đối tượng JSON hợp lệ (không thêm giải thích ngoài JSON) theo cấu trúc:
{
  "totalScore": <số từ 0 đến 10, làm tròn 0.5>,
  "maxScore": 10,
  "level": "<Xuất sắc | Tốt | Khá | Trung bình | Cần củng cố>",
  "summary": "<nhận xét tổng quan 2-3 câu>",
  "criteria": [
    { "name": "<tên tiêu chí>", "score": <số>, "max": <điểm tối đa>, "comment": "<nhận xét cụ thể trích dẫn ý học sinh đã viết>" }
  ],
  "strengths": ["<điểm mạnh 1>", "<điểm mạnh 2>"],
  "improvements": ["<lỗi sai / thiếu sót cụ thể 1 kèm cách sửa>", "<điểm cần cải thiện 2>"],
  "revisedSample": "<viết lại 1 đoạn nâng cấp chuẩn TSA (khoảng 100-180 từ) dựa trên ý của học sinh>"
}`;

  const userPrompt = `ĐỀ BÀI (${prompt.categoryLabel} · Mức độ: ${prompt.level}):
${prompt.title}

NGỮ CẢNH / YÊU CẦU:
${prompt.prompt}

ĐÁP ÁN / Ý TRỌNG TÂM THAM KHẢO (dùng để đối chiếu logic, không ép học sinh chép nguyên văn):
${prompt.modelAnswer}

TIÊU CHÍ CHẤM (Tổng 10 điểm):
${rubricText}

BÀI LÀM CỦA HỌC SINH:
"""
${studentText}
"""

Hãy chấm cực kỳ sát tiêu chí, chỉ rõ lỗi logic/tính toán/diễn đạt (nếu có). Trả JSON tiếng Việt.`;

  const res = await generateAiWithMeta({ systemPrompt, userPrompt, expectJson: true });
  const parsed = extractJsonObject(res.text);
  return {
    isLocalFallback: false,
    provider: res.provider,
    model: res.model,
    totalScore: Number(parsed.totalScore) || 0,
    maxScore: Number(parsed.maxScore) || 10,
    level: parsed.level || 'Đã chấm',
    summary: parsed.summary || '',
    criteria: Array.isArray(parsed.criteria) ? parsed.criteria : [],
    strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
    improvements: Array.isArray(parsed.improvements) ? parsed.improvements : [],
    revisedSample: parsed.revisedSample || '',
  };
}

export async function askAiQuestionTutor(q, userAnswerText, contextText = '') {
  const systemPrompt = 'Bạn là gia sư ôn thi TSA ĐHBK Hà Nội. Giải thích từ gốc cực kỳ dễ hiểu, từng bước rõ ràng, dùng ký hiệu LaTeX $...$ cho công thức toán, chỉ ra bẫy thường gặp và 1 mẹo giải nhanh trong phòng thi.';
  const userPrompt = `${contextText ? `NGỮ CẢNH:\n${contextText.slice(0, 7000)}\n\n` : ''}CÂU HỎI (${q.id} - ${q.section}):
${q.stem}
${q.options ? `\nPhương án:\n${q.options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join('\n')}` : ''}
${q.statements ? `\nCác mệnh đề:\n${q.statements.map((s, i) => `${String.fromCharCode(97 + i)}) ${s.text}`).join('\n')}` : ''}

Đáp án đúng đã kiểm chứng: ${formatAnswerSummary(q)}
Học sinh trả lời: ${userAnswerText || '(chưa chọn)'}
Lời giải gốc: ${q.explanation}

Hãy giải thích lại sâu hơn, dễ hiểu nhất cho học sinh mất gốc, thêm cách kiểm tra nhanh / mẹo tránh bẫy.`;
  return generateAiText({ systemPrompt, userPrompt });
}

export async function askAiLessonTutor(lessonTitle, lessonContent, studentQuestion) {
  const systemPrompt = 'Bạn là giáo viên ôn thi TSA Bách Khoa Hà Nội nhiệt tình, giảng từ bản chất cơ bản nhất bằng tiếng Việt, dùng $...$ cho công thức toán.';
  const userPrompt = `Bài học: ${lessonTitle}\nTóm tắt kiến thức: ${lessonContent.slice(0, 1500)}\n\nCâu hỏi của học sinh: ${studentQuestion}\n\nHãy trả lời súc tích, kèm 1 ví dụ minh họa nhỏ nếu cần.`;
  return generateAiText({ systemPrompt, userPrompt });
}

export async function askAiStudyPlan({ currentScore, targetScore, hoursPerDay, weakArea, monthsLeft }) {
  const systemPrompt = 'Bạn là cố vấn chiến lược ôn thi TSA ĐHBKHN. Lập kế hoạch học tập thực tế, cụ thể theo từng tuần/tháng, bám sát cấu trúc 40đ Toán (60p) - 20đ Đọc hiểu (30p) - 40đ Khoa học (60p).';
  const userPrompt = `Thông tin sĩ tử:
- Điểm hiện tại (ước lượng): ${currentScore}/100
- Mục tiêu: ${targetScore}/100
- Thời gian còn lại: ${monthsLeft} tháng
- Giờ học mỗi ngày: ${hoursPerDay} giờ
- Phần yếu nhất: ${weakArea}

Hãy lập lịch học chi tiết (khung tuần mẫu Thứ 2–Chủ nhật + 3 mốc kiểm tra chính + lời khuyên phân bổ thời gian trong phòng thi 3 phần khóa giờ). Trả bằng Markdown gọn đẹp tiếng Việt.`;
  return generateAiText({ systemPrompt, userPrompt });
}
