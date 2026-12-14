# DEV: dla programisty
 
Instrukcja instalacji dla klienta jest w `README.md`. Tu jest to, czego klient nie potrzebuje.
 
## Struktura
- `src/Bot.gs`: tabele `COMMANDS` i `CALLBACKS` (tu dodajesz komendy), `doPost`, routing
- `src/Digest.gs`, `Calendar.gs`, `Notes.gs`, `Tasks.gs`: funkcje
- `src/Config.gs`, `Telegram.gs`, `Ai.gs`: wspólne narzędzia (`CFG` w `Config.gs`: godzina, model, strefa)
- `src/Setup.gs`: `authorize`, `setWebhook`, `setCommands`, `setupTrigger`, `checkSetup`
- `src/appsscript.json`: manifest (strefa czasowa, usługa Tasks, web app: wykonuj jako deployer, dostęp ANYONE_ANONYMOUS)
- `worker/worker.js`: Worker Cloudflare (proxy Telegram → Apps Script, odpowiada 200 od razu)
- `scripts/deploy.js`: push + aktualizacja istniejącego wdrożenia (działa na Windows)
 
## Aktualizacja kodu (po zmianach)
Jednorazowo zapisz ID wdrożenia z `@N` (nie `@HEAD`), w cmd bez spacji przed `>`:
```
echo AKfycb...ID>.deployment-id
```
Potem:
```
npm run deploy
```
Aktualizuje to samo wdrożenie (stały adres `/exec`, webhook zostaje). Po zmianie `COMMANDS` uruchom ▶ `setCommands`.
 
## Nowa komenda
Jeden wpis w `COMMANDS` w `src/Bot.gs`: `/help` i menu Telegrama generują się z tabeli.
 
## Podpięcie do istniejącego projektu Apps Script
1. Skopiuj `.clasp.json.example` do `.clasp.json`, wpisz scriptId (Ustawienia projektu → Identyfikator skryptu).
2. `npm run open` (otworzy projekt, jeśli ID i konto się zgadzają). `clasp status` nie sprawdza ID na serwerze.
3. `npm run push` (zastąpi zawartość projektu).
 
## Uwagi
- Sekrety tylko we Właściwościach skryptu i zmiennych Cloudflare, nigdy w repo.
- Zmiany robione w edytorze przeglądarkowym: `npx clasp pull` i zapisz w gicie.
- Worker nie zweryfikowany pod kątem limitu ok. 30 s na przekazanie żądania (długi `/digest`).
- Tasks jako usługa zaawansowana dodana przez manifest może wymagać włączenia API w Google Cloud (opisane w README).
- Usuń webhook w Telegramie (przydatne przy zmianie wdrożenia):curl "https://api.telegram.org/bot<TWOJ_TOKEN>eleteWebhook"