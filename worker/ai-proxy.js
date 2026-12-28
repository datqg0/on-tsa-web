// Cloudflare Worker AI Proxy cho ÔnTSA.vn
// - Chạy NGAY LẬP TỨC miễn phí bằng Cloudflare Workers AI (env.AI — KHÔNG cần API key ngoài!)
// - Tự động ưu tiên Gemini / Groq / Kiro nếu bạn thêm secret tương ứng trong Cloudflare Dashboard:
//     GEMINI_API_KEY | GROQ_API_KEY | KIRO_BASE_URL + KIRO_API_KEY
// - API key (nếu có) chỉ nằm trong Cloudflare Secrets phía server, KHÔNG BAO GIỜ lộ ra GitHub Pages.

const ALLOWED_ORIGINS = [
  'https://datqg0.github.io',
  'http://127.0.0.1:4173',
  'http://127.0.0.1:4175',
  'http://localhost:4173',
  'http://localhost:4175',
];

const DEFAULT_CF_MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
const CF_MODEL_ALIASES = {
  auto: DEFAULT_CF_MODEL,
  'llama-3.3-70b-versatile': '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
  'sea-lion': '@cf/aisingapore/gemma-sea-lion-v4-27b-it',
  'gemma-4': '@cf/google/gemma-4-26b-a4b-it',
  'qwen3': '@cf/qwen/qwen3.8-27b',
};

function corsHeaders(origin, env) {
  const custom = (env.ALLOWED_ORIGIN || '').trim();
  const allowed = custom ? [custom, ...ALLOWED_ORIGINS] : ALLOWED_ORIGINS;
  const allowOrigin = allowed.includes(origin) ? origin : allowed[0];
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

function logEvent(event) {
  console.log(JSON.stringify({ service: 'on-tsa-ai-proxy', ts: new Date().toISOString(), ...event }));
}

function jsonResponse(payload, status, cors) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors },
  });
}

async function runWorkersAi(env, { systemPrompt, userPrompt, expectJson, modelHint }) {
  if (!env.AI) {
    throw new Error('Worker chưa có binding Workers AI (env.AI).');
  }
  const resolved = (modelHint && modelHint.startsWith('@cf/'))
    ? modelHint
    : (CF_MODEL_ALIASES[modelHint] || env.CF_AI_MODEL || DEFAULT_CF_MODEL);

  const messages = [];
  if (systemPrompt) messages.push({ role: 'system', content: systemPrompt });
  messages.push({ role: 'user', content: userPrompt });

  const params = {
    messages,
    temperature: expectJson ? 0.2 : 0.45,
    max_tokens: expectJson ? 1400 : 1200,
  };
  if (expectJson) {
    params.response_format = { type: 'json_object' };
  }

  let out;
  try {
    out = await env.AI.run(resolved, params);
  } catch (err) {
    // Fallback an toàn nếu model không hỗ trợ response_format hoặc quá tải
    if (expectJson) {
      delete params.response_format;
      out = await env.AI.run(resolved, params);
    } else {
      throw err;
    }
  }

  const rawVal = out?.response !== undefined
    ? out.response
    : (out?.choices?.[0]?.message?.content ?? out);
  const text = typeof rawVal === 'string' ? rawVal : (rawVal ? JSON.stringify(rawVal) : '');
  if (!text) throw new Error('Cloudflare Workers AI trả về phản hồi rỗng.');
  return { text, provider: 'cloudflare-ai', model: resolved };
}

async function runGemini(env, { model, systemPrompt, userPrompt, expectJson }) {
  const targetModel = encodeURIComponent(model || env.GEMINI_MODEL || 'gemini-3.5-flash-lite');
  const upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: expectJson ? 0.2 : 0.45,
        ...(expectJson ? { responseMimeType: 'application/json' } : {}),
      },
    }),
  });
  const data = await upstream.json().catch(() => ({}));
  if (!upstream.ok) throw new Error(data?.error?.message || `Gemini HTTP ${upstream.status}`);
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
  if (!text) throw new Error('Gemini trả về phản hồi rỗng.');
  return { text, provider: 'gemini', model: decodeURIComponent(targetModel) };
}

async function runOpenAiCompat(providerName, baseUrl, apiKey, targetModel, { systemPrompt, userPrompt, expectJson }) {
  const base = String(baseUrl).replace(/\/+$/, '');
  const body = {
    model: targetModel,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature: expectJson ? 0.2 : 0.45,
  };
  if (expectJson && providerName === 'groq') {
    body.response_format = { type: 'json_object' };
  }
  const upstream = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });
  const data = await upstream.json().catch(() => ({}));
  if (!upstream.ok) throw new Error(data?.error?.message || `${providerName.toUpperCase()} HTTP ${upstream.status}`);
  const text = data?.choices?.[0]?.message?.content || '';
  if (!text) throw new Error(`${providerName.toUpperCase()} trả về phản hồi rỗng.`);
  return { text, provider: providerName, model: targetModel };
}

export default {
  async fetch(request, env) {
    const t0 = Date.now();
    const origin = request.headers.get('Origin') || '';
    const cors = corsHeaders(origin, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);
    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return jsonResponse({
        ok: true,
        service: 'on-tsa-ai-proxy',
        providers: {
          cloudflareAi: Boolean(env.AI),
          gemini: Boolean(env.GEMINI_API_KEY),
          groq: Boolean(env.GROQ_API_KEY),
          kiro: Boolean(env.KIRO_BASE_URL && env.KIRO_API_KEY),
        },
        defaultModel: env.CF_AI_MODEL || DEFAULT_CF_MODEL,
      }, 200, cors);
    }

    if (request.method !== 'POST' || url.pathname !== '/api/chat') {
      return jsonResponse({ error: 'Not found' }, 404, cors);
    }

    try {
      const payload = await request.json().catch(() => null);
      if (!payload || typeof payload.userPrompt !== 'string' || !payload.userPrompt.trim() || payload.userPrompt.length > 18000) {
        return jsonResponse({ error: 'Nội dung gửi lên không hợp lệ hoặc quá dài.' }, 400, cors);
      }

      const { provider = 'auto', model, systemPrompt = '', userPrompt, expectJson = false } = payload;
      let result;

      // Ưu tiên đúng provider nếu đã có secret tương ứng, ngược lại tự chạy Cloudflare Workers AI miễn phí!
      if (provider === 'gemini' && env.GEMINI_API_KEY) {
        result = await runGemini(env, { model, systemPrompt, userPrompt, expectJson });
      } else if (provider === 'groq' && env.GROQ_API_KEY) {
        result = await runOpenAiCompat('groq', 'https://api.groq.com/openai/v1', env.GROQ_API_KEY, model || env.GROQ_MODEL || 'llama-3.3-70b-versatile', { systemPrompt, userPrompt, expectJson });
      } else if (provider === 'kiro' && env.KIRO_BASE_URL && env.KIRO_API_KEY) {
        result = await runOpenAiCompat('kiro', env.KIRO_BASE_URL, env.KIRO_API_KEY, model || env.KIRO_MODEL || 'auto', { systemPrompt, userPrompt, expectJson });
      } else if (env.GEMINI_API_KEY) {
        result = await runGemini(env, { model: '', systemPrompt, userPrompt, expectJson });
      } else if (env.GROQ_API_KEY) {
        result = await runOpenAiCompat('groq', 'https://api.groq.com/openai/v1', env.GROQ_API_KEY, env.GROQ_MODEL || 'llama-3.3-70b-versatile', { systemPrompt, userPrompt, expectJson });
      } else {
        result = await runWorkersAi(env, { systemPrompt, userPrompt, expectJson, modelHint: model });
      }

      logEvent({ status: 200, requestedProvider: provider, usedProvider: result.provider, model: result.model, latencyMs: Date.now() - t0, expectJson });
      return jsonResponse(result, 200, cors);
    } catch (err) {
      logEvent({ status: 500, error: String(err.message || err), latencyMs: Date.now() - t0 });
      return jsonResponse({ error: err.message || 'Proxy error' }, 500, cors);
    }
  },
};
