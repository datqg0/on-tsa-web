// Cloudflare Worker AI Proxy cho ÔnTSA.vn (0đ/tháng, 100.000 request/ngày miễn phí)
// MỤC ĐÍCH: Giữ API key Gemini / Groq / Kiro AN TOÀN tuyệt đối phía server (Cloudflare Secrets),
//           KHÔNG BAO GIỜ lộ key ra GitHub repo public hay trình duyệt người dùng!
//
// Deploy trong 3 lệnh:
//   cd worker
//   npx wrangler secret put GEMINI_API_KEY
//   npx wrangler deploy
//   (Tùy chọn: npx wrangler secret put GROQ_API_KEY, KIRO_API_KEY, KIRO_BASE_URL)
// Sau đó dán URL worker (https://on-tsa-ai-proxy.<subdomain>.workers.dev) vào js/config.js -> defaultProxyUrl

const ALLOWED_ORIGINS = [
  'https://datqg0.github.io',
  'http://127.0.0.1:4173',
  'http://127.0.0.1:4175',
  'http://localhost:4173',
  'http://localhost:4175',
];

function corsHeaders(origin, env) {
  const custom = (env.ALLOWED_ORIGIN || '').trim();
  const allowed = custom ? [custom, ...ALLOWED_ORIGINS] : ALLOWED_ORIGINS;
  const allowOrigin = allowed.includes(origin) ? origin : allowed[0];
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = corsHeaders(origin, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);
    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return new Response(JSON.stringify({
        ok: true,
        service: 'on-tsa-ai-proxy',
        providers: {
          gemini: Boolean(env.GEMINI_API_KEY),
          groq: Boolean(env.GROQ_API_KEY),
          kiro: Boolean(env.KIRO_BASE_URL && env.KIRO_API_KEY),
        },
      }), {
        headers: { 'Content-Type': 'application/json', ...cors },
      });
    }

    if (request.method !== 'POST' || url.pathname !== '/api/chat') {
      return new Response(JSON.stringify({ error: 'Not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json', ...cors },
      });
    }

    try {
      const { provider = 'gemini', model, systemPrompt = '', userPrompt = '', expectJson = false } = await request.json();
      if (!userPrompt || userPrompt.length > 18000) {
        return new Response(JSON.stringify({ error: 'Nội dung gửi lên không hợp lệ hoặc quá dài.' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json', ...cors },
        });
      }

      if (provider === 'gemini') {
        if (!env.GEMINI_API_KEY) throw new Error('Worker chưa cấu hình GEMINI_API_KEY.');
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
        return new Response(JSON.stringify({ text, provider: 'gemini', model: decodeURIComponent(targetModel) }), {
          headers: { 'Content-Type': 'application/json', ...cors },
        });
      }

      if (provider === 'groq') {
        if (!env.GROQ_API_KEY) throw new Error('Worker chưa cấu hình GROQ_API_KEY.');
        const targetModel = model || env.GROQ_MODEL || 'llama-3.3-70b-versatile';
        const body = {
          model: targetModel,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          temperature: expectJson ? 0.2 : 0.45,
        };
        if (expectJson) body.response_format = { type: 'json_object' };
        const upstream = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${env.GROQ_API_KEY}`,
          },
          body: JSON.stringify(body),
        });
        const data = await upstream.json().catch(() => ({}));
        if (!upstream.ok) throw new Error(data?.error?.message || `Groq HTTP ${upstream.status}`);
        const text = data?.choices?.[0]?.message?.content || '';
        return new Response(JSON.stringify({ text, provider: 'groq', model: targetModel }), {
          headers: { 'Content-Type': 'application/json', ...cors },
        });
      }

      if (provider === 'kiro') {
        if (!env.KIRO_BASE_URL || !env.KIRO_API_KEY) throw new Error('Worker chưa cấu hình KIRO_BASE_URL / KIRO_API_KEY.');
        const targetModel = model || env.KIRO_MODEL || 'auto';
        const base = env.KIRO_BASE_URL.replace(/\/+$/, '');
        const upstream = await fetch(`${base}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${env.KIRO_API_KEY}`,
          },
          body: JSON.stringify({
            model: targetModel,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt },
            ],
            temperature: expectJson ? 0.2 : 0.45,
          }),
        });
        const data = await upstream.json().catch(() => ({}));
        if (!upstream.ok) throw new Error(data?.error?.message || `Kiro HTTP ${upstream.status}`);
        const text = data?.choices?.[0]?.message?.content || '';
        return new Response(JSON.stringify({ text, provider: 'kiro', model: targetModel }), {
          headers: { 'Content-Type': 'application/json', ...cors },
        });
      }

      throw new Error(`Provider không hỗ trợ: ${provider}`);
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message || 'Proxy error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json', ...cors },
      });
    }
  },
};
