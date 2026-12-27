// Публичный CORS-прокси для AI API (Cloudflare Worker).
// Base URL: https://ИМЯ.workers.dev/<хост API>/<путь>, например /api.openai.com/v1
// Ключи не хранятся и не логируются этим кодом: заголовки просто передаются дальше.

const ALLOWED = new Set([   // провайдеры с проблемами CORS
  'integrate.api.nvidia.com',
  'api.deepseek.com',
  'api.x.ai',
  'api.z.ai',
]);

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Expose-Headers': '*',
  'Access-Control-Max-Age': '86400',
};

const reply = (status, message) =>
  Response.json({ error: { message } }, { status, headers: CORS });

export default {
  async fetch(req) {
    if (req.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          ...CORS,
          'Access-Control-Allow-Headers':
            req.headers.get('Access-Control-Request-Headers') || 'Authorization, Content-Type',
        },
      });
    }
    if (req.method !== 'GET' && req.method !== 'POST') return reply(405, 'Method not allowed');

    const url = new URL(req.url);
    const [, host, ...path] = url.pathname.split('/');
    if (!host) return new Response('Proxy is running', { headers: CORS });
    if (!ALLOWED.has(host)) return reply(403, 'Host not allowed: ' + host);

    // не передаём провайдеру куки, адрес сайта и IP пользователя из заголовков
    const headers = new Headers(req.headers);
    for (const name of [...headers.keys()]) {
      if (/^(host|origin|referer|cookie|x-real-ip|x-forwarded-.*|cf-.*)$/.test(name)) headers.delete(name);
    }

    let res;
    try {
      res = await fetch(`https://${host}/${path.join('/')}${url.search}`, {
        method: req.method,
        headers,
        body: req.body,
        redirect: 'manual',
      });
    } catch (e) {
      return reply(502, 'Proxy could not reach ' + host);
    }

    const out = new Headers(res.headers);
    out.delete('set-cookie');
    for (const [k, v] of Object.entries(CORS)) out.set(k, v);
    return new Response(res.body, { status: res.status, headers: out }); // стриминг идёт как есть
  },
};
