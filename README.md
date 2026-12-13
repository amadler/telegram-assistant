# Asystent Telegram (Gmail, Kalendarz, Zadania, Notatki)

Kod w repozytorium jest jedynym źródłem prawdy. Nie edytuj kodu w przeglądarce.
Zmiany: edytujesz lokalnie, `git commit`, `npm run deploy`.

## Struktura
- `src/Bot.gs`: tabela `COMMANDS` i `CALLBACKS` (tu dodajesz komendy)
- `src/Digest.gs`, `Calendar.gs`, `Notes.gs`, `Tasks.gs`: funkcje
- `src/Config.gs`, `Telegram.gs`, `Ai.gs`: wspólne narzędzia
- `src/Setup.gs`: funkcje uruchamiane ręcznie (konfiguracja)
- `src/appsscript.json`: manifest (strefa czasowa, usługa Tasks, ustawienia web appa)

## Pierwsza instalacja
1. `npm install`
2. Włącz Apps Script API: https://script.google.com/home/usersettings
3. `npx clasp login`
4. Utwórz projekt: `npx clasp create --type standalone --title "Telegram Assistant" --rootDir src`
   (zapisze `.clasp.json`; albo skopiuj `.clasp.json.example` i wpisz scriptId istniejącego projektu)
5. `npm run push`
6. W edytorze (`npm run open`): Ustawienia projektu -> Właściwości skryptu, wpisz klucze
   z `.env.example` (TELEGRAM_TOKEN, CHAT_ID, GEMINI_API_KEY, opcjonalnie WEBHOOK_URL, WEBHOOK_SECRET).
7. Uruchom ▶ `authorize` i zatwierdź uprawnienia.
8. Pierwsze wdrożenie: `npx clasp deploy -d "v1"`. Skopiuj ID wdrożenia do pliku `.deployment-id`
   (z listy: `npx clasp deployments`). Adres `/exec` jest stały przy kolejnych wdrożeniach.
9. Uruchom ▶ `setWebhook`, `setCommands`, `setupTrigger`.

## Codzienna praca
`npm run deploy`: wysyła kod i aktualizuje to samo wdrożenie (ten sam adres `/exec`, webhook zostaje).
Po zmianie `COMMANDS` uruchom jeszcze ▶ `setCommands`.

## Zasady
- Sekrety tylko we Właściwościach skryptu. Nigdy w kodzie ani w repozytorium.
- Gdyby ktoś zmienił coś w edytorze: `npx clasp pull` i zapisz zmianę w gicie.
- Dla każdej osoby osobna kopia: każdy ma swój scriptId, bota i klucze.
