/** Telegram.gs: wysyłanie wiadomości i drobne narzędzia. */

function tg(method, payload) {
  return UrlFetchApp.fetch(`https://api.telegram.org/bot${prop('TELEGRAM_TOKEN')}/${method}`, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  });
}

function send(chat, text, markup) {
  const payload = { chat_id: chat, text: text.slice(0, 4000), parse_mode: 'HTML', disable_web_page_preview: true };
  if (markup) payload.reply_markup = markup;
  return tg('sendMessage', payload);
}

/**
 * Pokazuje widok {text, markup}: jako nowa wiadomość albo, gdy podano messageId,
 * podmienia istniejącą (używane przez listę zadań).
 */
function showView(chat, view, messageId) {
  if (!messageId) { send(chat, view.text, view.markup); return; }
  tg('editMessageText', {
    chat_id: chat, message_id: messageId, text: view.text.slice(0, 4000),
    parse_mode: 'HTML', disable_web_page_preview: true, reply_markup: view.markup,
  });
}

/** Ucieczka znaków specjalnych HTML. */
function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
