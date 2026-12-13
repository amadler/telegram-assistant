/**
 * Bot.gs: router. TU DODAJESZ NOWE KOMENDY I PRZYCISKI.
 *
 * Nowa komenda = jeden wpis w COMMANDS. Z tej tabeli powstają automatycznie:
 * obsługa wiadomości, tekst /help i menu komend w Telegramie (setCommands).
 *
 * Pola wpisu:
 *   cmd      nazwa komendy (małe litery bez polskich znaków)
 *   aliases  (opcjonalnie) inne nazwy
 *   args     (opcjonalnie) nazwa argumentu do wyświetlenia w /help
 *   desc     opis w /help i w menu Telegrama
 *   awaits   (opcjonalnie) {mode, prompt}: po komendzie bez argumentu bot prosi o treść
 *            i następną wiadomość traktuje jako argument
 *   run      funkcja (chat, arg)
 */
const COMMANDS = [
  {
    cmd: "digest",
    desc: "Podsumowanie maili teraz",
    run: (chat) => {
      send(chat, "⏳ Przygotowuję digest…");
      runDigest();
    },
  },

  {
    cmd: "dodaj",
    aliases: ["kal"],
    args: "opis",
    desc: "Dodaj wydarzenie do kalendarza",
    awaits: {
      mode: "event",
      prompt:
        "✍️ Wyślij opis wydarzenia (może być tekst wklejony z biletu lub zaproszenia).",
    },
    run: (chat, arg) => addEventFromText(chat, arg),
  },
  { cmd: "dzis", desc: "Wydarzenia na dziś", run: (chat) => agenda(chat, 0) },
  { cmd: "jutro", desc: "Wydarzenia na jutro", run: (chat) => agenda(chat, 1) },

  {
    cmd: "notatka",
    args: "treść",
    desc: "Zapisz notatkę",
    awaits: { mode: "note", prompt: "✍️ Wyślij treść notatki." },
    run: (chat, arg) => addNote(chat, arg),
  },
  {
    cmd: "notatki",
    desc: "Ostatnie 5 notatek",
    run: (chat) => showNotes(chat),
  },

  {
    cmd: "zadanie",
    aliases: ["task"],
    args: "treść",
    desc: "Dodaj zadanie",
    awaits: { mode: "task", prompt: "✍️ Wyślij treść zadania." },
    run: (chat, arg) => addTask(chat, arg),
  },
  {
    cmd: "zadania",
    aliases: ["taski"],
    desc: "Lista zadań (zamykanie przyciskiem)",
    run: (chat) => showView(chat, tasksView()),
  },
  {
    cmd: "zrobione",
    desc: "Ostatnio zamknięte (można otworzyć ponownie)",
    run: (chat) => showView(chat, doneView()),
  },

  {
    cmd: "anuluj",
    desc: "Przerwij oczekiwanie na opis",
    run: (chat) => send(chat, "❌ Anulowano."),
  },
  {
    cmd: "help",
    aliases: ["start"],
    desc: "Lista komend",
    run: (chat) => send(chat, helpText()),
  },
];

/**
 * Przyciski pod wiadomościami. callback_data ma postać "prefiks:część:część".
 * Funkcja dostaje (chat, części po prefiksie, callback_query).
 */
const CALLBACKS = {
  draft: (chat, parts) => handleDraftCallback(chat, parts),
  cal: (chat, parts) => handleCalendarCallback(chat, parts),
  tk: (chat, parts, cq) => handleTaskCallback(chat, parts, cq),
  delete: (chat, parts) => handleDeleteCallback(chat, parts),
};

/* ----------------------------- wejście z Telegrama ----------------------------- */

function doPost(e) {
  try {
    if (!e || !e.postData) return ok(); // uruchomienie ręczne z edytora
    const update = JSON.parse(e.postData.contents);
    if (alreadyHandled(update.update_id)) return ok();

    const chat = chatId();
    if (update.message) {
      if (String(update.message.chat.id) !== chat) return ok(); // tylko Ty
      handleMessage(chat, (update.message.text || "").trim());
    } else if (update.callback_query) {
      const cq = update.callback_query;
      if (String(cq.message.chat.id) !== chat) return ok();
      handleCallback(chat, cq);
    }
  } catch (err) {
    console.error(err);
    try {
      send(chatId(), "⚠️ Błąd: " + esc(String(err.message).slice(0, 300)));
    } catch (_) {}
  }
  return ok();
}

function doGet() {
  return ContentService.createTextOutput("Bot działa.");
}

function ok() {
  return ContentService.createTextOutput("ok");
}

/* ----------------------------- routing ----------------------------- */

function handleMessage(chat, txt) {
  const m = txt.match(/^\/(\w+)(?:@\w+)?\s*([\s\S]*)$/);

  if (m) {
    // komenda
    clearAwait(chat); // każda nowa komenda przerywa oczekiwanie na opis
    const c = findCommand(m[1].toLowerCase());
    if (!c) {
      send(chat, "Nieznana komenda. Wpisz /help.");
      return;
    }
    const arg = m[2].trim();
    if (!arg && c.awaits) {
      setAwait(chat, c.awaits.mode);
      send(chat, c.awaits.prompt + " Anulowanie: /anuluj");
      return;
    }
    c.run(chat, arg);
    return;
  }

  // zwykły tekst: odpowiedź na wcześniejsze pytanie bota
  const mode = getAwait(chat);
  clearAwait(chat);
  const c = mode && COMMANDS.find((x) => x.awaits && x.awaits.mode === mode);
  if (c) c.run(chat, txt);
  else
    send(
      chat,
      "Nie wiem, co zrobić z tym tekstem. Wpisz /help, aby zobaczyć komendy.",
    );
}

function handleCallback(chat, cq) {
  tg("answerCallbackQuery", { callback_query_id: cq.id, text: "Chwila…" });
  const parts = String(cq.data).split(":");
  const handler = CALLBACKS[parts[0]];
  if (handler) handler(chat, parts.slice(1), cq);
}

function findCommand(name) {
  return COMMANDS.find(
    (c) => c.cmd === name || (c.aliases || []).indexOf(name) !== -1,
  );
}

function helpText() {
  return (
    "<b>Komendy</b>\n" +
    COMMANDS.filter((c) => c.cmd !== "help")
      .map(
        (c) =>
          "/" +
          c.cmd +
          (c.args ? " <i>" + c.args + "</i>" : "") +
          " - " +
          c.desc,
      )
      .join("\n")
  );
}

/* ----------------------------- stan "czekam na opis" ----------------------------- */

function setAwait(chat, mode) {
  CacheService.getScriptCache().put("await" + chat, mode, 600);
}
function getAwait(chat) {
  return CacheService.getScriptCache().get("await" + chat);
}
function clearAwait(chat) {
  CacheService.getScriptCache().remove("await" + chat);
}

/* ----------------------------- ochrona przed duplikatami ----------------------------- */

/** Telegram ponawia wysyłkę przy odpowiedzi 302 z Apps Script; pamiętamy ostatnie 200 update'ów. */
function alreadyHandled(id) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties();
    const list = JSON.parse(props.getProperty("SEEN") || "[]");
    if (list.indexOf(id) !== -1) return true;
    list.push(id);
    props.setProperty("SEEN", JSON.stringify(list.slice(-200)));
    return false;
  } finally {
    lock.releaseLock();
  }
}
