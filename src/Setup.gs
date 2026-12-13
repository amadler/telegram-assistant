/** Setup.gs: funkcje uruchamiane ręcznie ▶ (jednorazowa konfiguracja). */

/** 0. Zatwierdza wszystkie uprawnienia naraz (Gmail, Kalendarz, Dokumenty, Zadania, sieć). */
function authorize() {
  GmailApp.getInboxUnreadCount();
  CalendarApp.getDefaultCalendar().getName();
  getNotesDoc().getName();
  Tasks.Tasklists.list();
  testTelegram();
}

/** Test połączenia z Telegramem (sprawdza token i CHAT_ID). */
function testTelegram() {
  send(chatId(), '✅ Połączenie z Telegramem działa.');
}

/** 1. Codzienny wyzwalacz na godzinę CFG.HOUR. */
function setupTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'runDigest')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('runDigest').timeBased().everyDays(1).atHour(CFG.HOUR).create();
  console.log('Wyzwalacz ustawiony na ok. ' + CFG.HOUR + ':00');
}

/**
 * 2. Rejestruje webhook. Adres bierze z właściwości WEBHOOK_URL
 * (adres Workera Cloudflare lub /exec), a bez niej z bieżącego wdrożenia.
 */
function setWebhook() {
  const payload = {
    url: optProp('WEBHOOK_URL') || ScriptApp.getService().getUrl(),
    drop_pending_updates: true,
    allowed_updates: ['message', 'callback_query'],
  };
  const secret = optProp('WEBHOOK_SECRET');
  if (secret) payload.secret_token = secret;
  console.log(payload.url + '\n' + tg('setWebhook', payload).getContentText());
}

/** 3. Menu komend w Telegramie, generowane z tabeli COMMANDS (uruchom po każdej zmianie komend). */
function setCommands() {
  const commands = COMMANDS.map(c => ({
    command: c.cmd,
    description: c.desc + (c.args ? ': /' + c.cmd + ' ' + c.args : ''),
  }));
  console.log(tg('setMyCommands', { commands: commands }).getContentText());
}
