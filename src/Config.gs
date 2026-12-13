/**
 * Config.gs: ustawienia i dostęp do właściwości skryptu.
 *
 * Właściwości skryptu (Ustawienia projektu -> Właściwości skryptu):
 *   TELEGRAM_TOKEN  (wymagane)  token z @BotFather
 *   CHAT_ID         (wymagane)  Twoje ID czatu z botem
 *   GEMINI_API_KEY  (wymagane)  klucz z Google AI Studio
 *   WEBHOOK_URL     (opcjonalne) adres Workera Cloudflare albo adres /exec
 *   WEBHOOK_SECRET  (opcjonalne) sekret z Workera (X-Telegram-Bot-Api-Secret-Token)
 */

const CFG = {
  HOUR: 7,                   // godzina codziennego digestu
  LOOKBACK: 'newer_than:1d', // jak daleko wstecz szukać maili
  MAX_THREADS: 60,           // limit wątków na jedno uruchomienie
  BATCH: 15,                 // ile maili na jedno zapytanie do AI
  MODEL: 'gemini-3.5-flash-lite',
  TZ: 'Europe/Warsaw',
};

/** Wymagana właściwość skryptu (rzuca błąd, jeśli jej brak). */
function prop(key) {
  const v = PropertiesService.getScriptProperties().getProperty(key);
  if (!v) throw new Error('Brak właściwości skryptu: ' + key);
  return v;
}

/** Opcjonalna właściwość skryptu (null, jeśli brak). */
function optProp(key) {
  return PropertiesService.getScriptProperties().getProperty(key);
}

function chatId() {
  return prop('CHAT_ID');
}
