/** Setup.gs: funkcje uruchamiane ręcznie ▶ (konfiguracja i diagnostyka). */

/** Zatwierdza wszystkie uprawnienia naraz (Gmail, Kalendarz, Dokumenty, Zadania, sieć). */
function authorize() {
  GmailApp.getInboxUnreadCount();
  CalendarApp.getDefaultCalendar().getName();
  getNotesDoc().getName();
  Tasks.Tasklists.list();
  testTelegram();
}

/** Test połączenia z Telegramem (sprawdza TELEGRAM_TOKEN i CHAT_ID). */
function testTelegram() {
  send(chatId(), '✅ Połączenie z Telegramem działa.');
}

/** Codzienny wyzwalacz na godzinę CFG.HOUR. */
function setupTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'runDigest')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('runDigest').timeBased().everyDays(1).atHour(CFG.HOUR).create();
  console.log('Wyzwalacz ustawiony na ok. ' + CFG.HOUR + ':00');
}

/**
 * Rejestruje webhook w Telegramie.
 * WEBHOOK_URL = adres Workera Cloudflare (zalecane) albo adres wdrożenia /exec.
 * WEBHOOK_SECRET (opcjonalnie, zalecane) = ten sam ciąg co SECRET w Workerze.
 */
function setWebhook() {
  const url = prop('WEBHOOK_URL');
  if (/\/dev\/?$/.test(url)) {
    throw new Error('WEBHOOK_URL kończy się na /dev (adres testowy). Podaj adres Workera lub adres /exec.');
  }
  const payload = {
    url: url,
    drop_pending_updates: true,
    allowed_updates: ['message', 'callback_query'],
  };
  const secret = optProp('WEBHOOK_SECRET');
  if (secret) payload.secret_token = secret;
  console.log(url + '\n' + tg('setWebhook', payload).getContentText());
}

/** Menu komend w Telegramie, generowane z tabeli COMMANDS (uruchom po każdej zmianie komend). */
function setCommands() {
  const commands = COMMANDS.map(c => ({
    command: c.cmd,
    description: c.desc + (c.args ? ': /' + c.cmd + ' ' + c.args : ''),
  }));
  console.log(tg('setMyCommands', { commands: commands }).getContentText());
}

/** Diagnostyka: sprawdza właściwości i stan webhooka. Uruchom, gdy bot nie odpowiada. */
function checkSetup() {
  const out = [];
  ['TELEGRAM_TOKEN', 'CHAT_ID', 'GEMINI_API_KEY', 'WEBHOOK_URL'].forEach(k => {
    out.push((optProp(k) ? '✅ ' : '❌ BRAK ') + k);
  });
  out.push(optProp('WEBHOOK_SECRET') ? '✅ WEBHOOK_SECRET' : '⚠️ brak WEBHOOK_SECRET (zalecany przy Workerze)');
  if (optProp('TELEGRAM_TOKEN')) {
    const info = JSON.parse(tg('getWebhookInfo', {}).getContentText()).result || {};
    out.push('Webhook w Telegramie: ' + (info.url || '(brak)'));
    if (optProp('WEBHOOK_URL') && info.url !== optProp('WEBHOOK_URL')) {
      out.push('⚠️ Webhook różni się od WEBHOOK_URL. Uruchom setWebhook.');
    }
    if (/\/dev\/?$/.test(info.url || '')) out.push('❌ Webhook wskazuje na /dev (401). Ustaw WEBHOOK_URL i uruchom setWebhook.');
    if (info.last_error_message) out.push('❌ Ostatni błąd: ' + info.last_error_message);
    out.push('Oczekujące wiadomości: ' + (info.pending_update_count || 0));
  }
  console.log(out.join('\n'));
}
