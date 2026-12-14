// Cloudflare Worker: pośrednik między Telegramem a Apps Script.
// Odpowiada Telegramowi od razu "200 ok" (bez błędu 302), a treść przekazuje do Apps Script w tle.
//
// Zmienne (Settings -> Variables and Secrets):
//   GAS_URL  adres wdrożenia Apps Script (https://script.google.com/macros/s/<ID>/exec)
//   SECRET   ciąg z liter, cyfr, _ i -, identyczny jak WEBHOOK_SECRET w Apps Script
export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'POST') return new Response('ok'); // test w przeglądarce
    if (env.SECRET && request.headers.get('X-Telegram-Bot-Api-Secret-Token') !== env.SECRET) {
      return new Response('forbidden', { status: 403 });
    }
    const body = await request.text();
    ctx.waitUntil(
      fetch(env.GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body,
        redirect: 'follow',
      }).catch(() => {})
    );
    return new Response('ok');
  },
};
