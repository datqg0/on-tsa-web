// Cấu hình mặc định cho ÔnTSA.vn
// Lưu ý bảo mật: KHÔNG commit API key (Gemini / Groq / Kiro) lên GitHub!
// Người dùng tự nhập API key trên trang Cài đặt (#/cai-dat) -> lưu riêng trong localStorage của trình duyệt.

export const APP_CONFIG = {
  appName: 'ÔnTSA.vn',
  version: '2.0.0',
  // OAuth 2.0 Web Client ID công khai (dùng chung dự án Google Cloud với it-cam-gpu, đã authorize https://datqg0.github.io)
  // Mỗi web lưu file JSON riêng trong Drive appDataFolder (on-tsa-progress.json vs it-cam-gpu-progress.json)
  defaultGoogleClientId: '637857727906-5g6c53q3h0fbcs1u38hqp92c2tb5rm2l.apps.googleusercontent.com',
  // URL Cloudflare Worker AI Proxy đã deploy (chạy miễn phí bằng Workers AI; tự nâng cấp khi thêm GEMINI/GROQ/KIRO secret)
  defaultProxyUrl: 'https://on-tsa-ai-proxy.datqg0.workers.dev',
  // Ngày thi mục tiêu mặc định: đợt 3 năm 2027
  defaultTargetExamDate: '2027-05-22',
};

// Lịch TSA 2027 do Đại học Bách khoa Hà Nội công bố ngày 08/10/2026.
// Khi có lịch năm sau, chỉ cần sửa danh sách này.
export const EXAM_ROUNDS = [
  { id: 'r1', label: 'Đợt 1', date: '2027-01-16', days: '16–17/1/2027', regFrom: '2026-12-05', regTo: '2026-12-15', reg: '5–15/12/2026' },
  { id: 'r2', label: 'Đợt 2', date: '2027-03-20', days: '20–21/3/2027', regFrom: '2027-02-05', regTo: '2027-02-15', reg: '5–15/2/2027' },
  { id: 'r3', label: 'Đợt 3', date: '2027-05-22', days: '22–23/5/2027', regFrom: '2027-04-05', regTo: '2027-04-15', reg: '5–15/4/2027' },
];

export const AI_PROVIDERS = {
  gemini: {
    id: 'gemini',
    label: 'Google Gemini API',
    badge: 'Khuyên dùng · Miễn phí',
    docsUrl: 'https://aistudio.google.com/app/apikey',
    defaultBaseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    defaultModel: 'gemini-3.5-flash-lite',
    models: [
      { id: 'gemini-3.5-flash-lite', label: 'gemini-3.5-flash-lite (Nhanh, miễn phí)' },
      { id: 'gemini-3.8-flash', label: 'gemini-3.8-flash (Cân bằng, thông minh)' },
      { id: 'gemini-4-hydrogen', label: 'gemini-4-hydrogen (Suy luận tốt)' },
      { id: 'gemini-2.5-flash', label: 'gemini-2.5-flash (Tương thích cũ)' },
      { id: 'gemini-2.5-pro', label: 'gemini-2.5-pro (Chấm sâu)' },
    ],
    keyPlaceholder: 'AIzaSy...',
    note: 'Lấy key miễn phí tại Google AI Studio (aistudio.google.com). Hỗ trợ CORS gọi trực tiếp từ trình duyệt.',
  },
  groq: {
    id: 'groq',
    label: 'Groq API (LPU siêu nhanh)',
    badge: 'Tốc độ cực nhanh',
    docsUrl: 'https://console.groq.com/keys',
    defaultBaseUrl: 'https://api.groq.com/openai/v1',
    defaultModel: 'llama-3.3-70b-versatile',
    models: [
      { id: 'llama-3.3-70b-versatile', label: 'llama-3.3-70b-versatile (Khuyên dùng tiếng Việt)' },
      { id: 'qwen/qwen3-32b', label: 'qwen/qwen3-32b (Mạnh Toán & suy luận)' },
      { id: 'openai/gpt-oss-120b', label: 'openai/gpt-oss-120b (Chuyên sâu)' },
      { id: 'llama-3.1-8b-instant', label: 'llama-3.1-8b-instant (Siêu nhẹ)' },
    ],
    keyPlaceholder: 'gsk_...',
    note: 'Lấy key miễn phí tại console.groq.com. Dùng chuẩn OpenAI-compatible (/chat/completions).',
  },
  kiro: {
    id: 'kiro',
    label: 'Kiro API (OpenAI-compatible)',
    badge: 'Tự host / Gateway',
    docsUrl: 'https://kiro.dev/',
    defaultBaseUrl: 'http://localhost:5476/v1',
    defaultModel: 'auto',
    models: [
      { id: 'auto', label: 'auto (Mặc định Kiro gateway)' },
      { id: 'claude-sonnet-4', label: 'claude-sonnet-4' },
      { id: 'claude-3-7-sonnet', label: 'claude-3-7-sonnet' },
      { id: 'gpt-4o', label: 'gpt-4o' },
    ],
    keyPlaceholder: 'Bearer token từ kirocrew token --bearer',
    note: 'Dùng Kiro Crew local gateway (http://localhost:5476/v1) hoặc proxy OpenAI-compatible tùy chỉnh. Lưu ý bật CORS trên gateway nếu web chạy trên domain HTTPS.',
  },
};
