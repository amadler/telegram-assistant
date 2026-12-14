# Twój asystent w Telegramie
 
Asystent, który:
- każdego ranka czyta Twoją pocztę w Gmailu i pokazuje tylko to, co ważne (resztę zbiera w jedną wiadomość),
- pozwala jednym kliknięciem przygotować szkic odpowiedzi,
- dodaje wydarzenia do kalendarza i prowadzi listę zadań oraz notatki.
 
Wszystko robisz w Telegramie, w rozmowie z własnym botem. Ta instrukcja prowadzi Cię przez całą instalację
krok po kroku, od zera. Zajmie ok. 60-90 minut. Nie musisz umieć programować: wystarczy, że przepiszesz polecenia
i klikniesz tam, gdzie napisano.
 
**Jak czytać instrukcję**
- Tekst w szarej ramce to polecenie do wpisania (lub skopiowania) dokładnie tak, jak jest napisane, i potwierdzenia klawiszem Enter.
- ✔ oznacza, co powinieneś zobaczyć, żeby wiedzieć, że krok się udał.
- Jeśli zobaczysz coś innego, zajrzyj na koniec do części „Coś nie działa".
 
---
 
## Zanim zaczniesz: co zbierzesz po drodze
 
W trakcie instalacji dostaniesz kilka tajnych kodów. **Zapisuj je w Notatniku na swoim komputerze.**
Nie wysyłaj ich nikomu, nie wklejaj na czaty ani nie rób ich zrzutów ekranu.
 
Otwórz Notatnik i skopiuj tę tabelę:
 
```
TELEGRAM_TOKEN   = 
CHAT_ID          = 
GEMINI_API_KEY   = 
WEBHOOK_SECRET   = 
ID_WDROZENIA     = 
ADRES_WORKERA    = 
```
 
Każdy krok powie Ci, kiedy uzupełnić którą linię.
 
---
 
# CZĘŚĆ 1. Przygotowanie komputera
 
## Krok 1.1. Zainstaluj Node.js
Node.js to program, który uruchamia narzędzia potrzebne do wgrania asystenta.
 
1. Wejdź na https://nodejs.org
2. Pobierz wersję oznaczoną **LTS** (zielony przycisk).
3. Uruchom pobrany plik i klikaj **Next** (Dalej) z domyślnymi ustawieniami aż do **Finish** (Zakończ).
4. **Zamknij wszystkie otwarte okna i otwórz je od nowa** (to ważne, inaczej komputer nie zobaczy nowego programu).
 
## Krok 1.2. Pobierz kod asystenta
1. Wejdź na https://github.com/amadler/telegram-assistant (albo użyj linku, który dostałeś od wykonawcy).
2. Kliknij zielony przycisk **Code** → **Download ZIP**.
3. Otwórz pobrany plik ZIP i wybierz **Wyodrębnij wszystko**. Jako miejsce wpisz `C:\`.
4. W `C:\` pojawi się folder `telegram-assistant-master`. Zmień jego nazwę na **`telegram-assistant`**.
 
✔ Masz folder `C:\telegram-assistant`, a w nim m.in. `README.md`, `package.json` i folder `src`.
 
## Krok 1.3. Otwórz okno poleceń w tym folderze
1. Otwórz folder `C:\telegram-assistant` w Eksploratorze plików.
2. Kliknij w pasek adresu na górze (tam, gdzie jest napisane `C:\telegram-assistant`), usuń cały tekst, wpisz `cmd` i naciśnij **Enter**.
3. Otworzy się czarne okno. To jest **okno poleceń**. Wszystkie polecenia poniżej wpisujesz w nim i potwierdzasz **Enterem**.
 
✔ W oknie widać `C:\telegram-assistant>`.
 
**Ważne:** to okno zostaw otwarte, będziesz do niego wracać. Jeśli je zamkniesz, powtórz kroki 1-3 powyżej.
 
## Krok 1.4. Sprawdź, czy Node działa
Wpisz:
```
node -v
```
✔ Zobaczysz numer wersji, np. `v22.11.0`. Ma być 18 lub więcej.
Jeśli zobaczysz „nie jest rozpoznawane": zamknij okno, otwórz je ponownie (krok 1.3) i spróbuj jeszcze raz.
 
## Krok 1.5. Zainstaluj narzędzia (w tym clasp)
**clasp** to narzędzie Google, które wgrywa kod do Twojego konta. Zainstaluje się samo razem z resztą:
```
npm install
```
Poczekaj 1-3 minuty. Mogą pojawić się żółte ostrzeżenia „warn deprecated", **możesz je zignorować**.
 
Sprawdź, czy clasp jest:
```
npx clasp --version
```
✔ Zobaczysz numer wersji zaczynający się od `2.` (np. `2.5.0`).
Jeśli pyta „Ok to proceed? (y)", wpisz `y` i Enter.
 
---
 
# CZĘŚĆ 2. Konta i kody
 
## Krok 2.1. Konto Google
Potrzebujesz konta Google (Gmail), na którym jest poczta, kalendarz i zadania, którymi ma zajmować się asystent.
Ważne: **używaj we wszystkich krokach tego samego konta** i zostań na nim zalogowany w przeglądarce.
 
## Krok 2.2. Telegram
1. Jeśli nie masz Telegrama, zainstaluj go (telefon: sklep z aplikacjami, komputer: https://telegram.org) i załóż konto.
2. Na komputerze, na którym instalujesz, wygodnie jest mieć też Telegram Desktop, żeby kopiować kody.
 
## Krok 2.3. Utwórz swojego bota i zdobądź token
1. W Telegramie wyszukaj **@BotFather** (z niebieskim znaczkiem weryfikacji) i otwórz rozmowę.
2. Wyślij: `/newbot`
3. BotFather zapyta o nazwę (dowolna, np. „Mój Asystent"), potem o login. Login musi być unikalny i **kończyć się na `bot`**, np. `anna_asystent_bot`.
4. Dostaniesz wiadomość z **tokenem** (wygląda jak `123456789:AAH...` i jest długi).
5. Skopiuj token do Notatnika w linię `TELEGRAM_TOKEN`.
 
✔ Masz token zapisany.
 
## Krok 2.4. Znajdź swój numer czatu (CHAT_ID)
1. W Telegramie wyszukaj swojego nowego bota (po loginie z kroku 2.3), otwórz go, kliknij **Start** i wyślij mu dowolne słowo, np. „cześć". Bot nie odpowie, to normalne.
2. W przeglądarce wejdź na adres (podstaw swój token w miejsce `TWÓJ_TOKEN`, **bez nawiasów i spacji**):
   ```
   https://api.telegram.org/botTWÓJ_TOKEN/getUpdates
   ```
   Uwaga: między `bot` a tokenem nie ma żadnego znaku, wygląda to np. `.../bot123456789:AAH.../getUpdates`.
3. Na stronie znajdź fragment `"chat":{"id":` i liczbę po nim, np. `987654321`.
4. Wpisz ją w Notatniku do linii `CHAT_ID`.
 
✔ Masz numer (kilka lub kilkanaście cyfr).
Jeśli strona pokazuje `"result":[]`, wyślij botowi jeszcze jedną wiadomość i odśwież stronę.
 
## Krok 2.5. Klucz do sztucznej inteligencji (Gemini)
1. Wejdź na https://aistudio.google.com i zaloguj się tym samym kontem Google.
2. Kliknij **Get API key** → **Create API key**.
3. Skopiuj klucz do Notatnika w linię `GEMINI_API_KEY`.
 
## Krok 2.6. Konto Cloudflare
Cloudflare to darmowy „pośrednik", dzięki któremu bot odpowiada szybko.
1. Wejdź na https://dash.cloudflare.com i załóż darmowe konto (e-mail i hasło).
2. Potwierdź adres e-mail w wiadomości, którą dostaniesz.
 
## Krok 2.7. Wymyśl własne hasło dla bota
Wymyśl krótkie hasło z **samych liter, cyfr, znaku `_` lub `-`** (bez spacji i polskich liter), np. `kx93Lm_Qp27zT`.
Wpisz je w Notatniku do linii `WEBHOOK_SECRET`. Użyjemy go w dwóch miejscach, musi być **identyczne**.
 
---
 
# CZĘŚĆ 3. Wgranie asystenta na Twoje konto Google
 
Wracamy do czarnego okna poleceń (krok 1.3).
 
## Krok 3.1. Włącz Apps Script API
1. Wejdź na https://script.google.com/home/usersettings (to samo konto Google).
2. Przełącznik **Google Apps Script API** ustaw na **Włączone**.
3. Odczekaj 3-5 minut (Google potrzebuje chwili).
 
## Krok 3.2. Zaloguj narzędzie do konta Google
```
npx clasp login
```
1. Otworzy się przeglądarka. Wybierz **to samo konto Google** i kliknij **Zezwól** (Allow).
2. Gdy zobaczysz „Logged in! You may close this page", wróć do okna poleceń.
 
✔ W oknie poleceń widać „Authorization successful".
Jeśli przeglądarka się nie otworzy, użyj: `npx clasp login --no-localhost` i postępuj zgodnie z tym, co pokaże ekran.
Zalogować się trzeba tylko raz na danym komputerze.
 
## Krok 3.3. Utwórz projekt na swoim koncie
```
npx clasp create --type standalone --title "Telegram Assistant" --rootDir src
```
✔ Zobaczysz „Created new standalone script" i adres. Powstanie plik `.clasp.json`.
Jeśli pojawi się „Project file already exists", wpisz `del .clasp.json` i powtórz polecenie.
 
## Krok 3.4. Wgraj kod
```
npm run push
```
✔ Zobaczysz „Pushed 10 files." (jeśli zapyta o nadpisanie, odpowiedz `y`).
 
## Krok 3.5. Otwórz projekt w przeglądarce
```
npm run open
```
Otworzy się edytor Google Apps Script z Twoim asystentem. W lewym panelu widać pliki (`Ai`, `Bot`, `Calendar` itd.).
**Tę kartę zostaw otwartą.**
 
---
 
# CZĘŚĆ 4. Wpisanie kodów i zgody
 
## Krok 4.1. Wpisz swoje kody
W otwartym edytorze:
1. Kliknij ikonę **koła zębatego** (⚙️ Ustawienia projektu) w lewym panelu.
2. Przewiń do **Właściwości skryptu** i kliknij **Edytuj właściwości skryptu** → **Dodaj właściwość skryptu**.
3. Dodaj cztery właściwości. Nazwę wpisujesz w pole „Właściwość", a wartość z Notatnika w pole „Wartość":
 
| Właściwość       | Wartość           |
| ---------------- | ----------------- |
| `TELEGRAM_TOKEN` | token z kroku 2.3 |
| `CHAT_ID`        | numer z kroku 2.4 |
| `GEMINI_API_KEY` | klucz z kroku 2.5 |
| `WEBHOOK_SECRET` | hasło z kroku 2.7 |
 
4. Kliknij **Zapisz właściwości skryptu**.
 
Uwaga: nie wpisuj cudzysłowów ani spacji przed lub po wartościach. Nazwy muszą być pisane dokładnie jak w tabeli (wielkie litery).
 
## Krok 4.2. Zezwól asystentowi na dostęp
1. W edytorze u góry jest lista wyboru funkcji (obok przycisków „Debuguj" i „Uruchom"). Wybierz z niej **`authorize`**.
2. Kliknij **Uruchom**.
3. Pojawi się okno **„Wymagana autoryzacja"** → **Sprawdź uprawnienia** → wybierz swoje konto.
4. Google pokaże ostrzeżenie **„Google nie zweryfikowało tej aplikacji"**. To normalne, bo to Twój własny skrypt.
   Kliknij **Zaawansowane** → **Przejdź do Telegram Assistant (niebezpieczne)** → **Zezwól**.
 
✔ W Telegramie przyjdzie wiadomość od bota: „✅ Połączenie z Telegramem działa."
 
Jeśli w dzienniku pojawi się błąd o **Tasks API** („Tasks API has not been used in project"), kliknij link z komunikatu i wybierz **Włącz**, albo w lewym panelu edytora kliknij **+** obok „Usługi", wybierz **Google Tasks API** i **Dodaj**. Potem uruchom `authorize` jeszcze raz.
 
---
 
# CZĘŚĆ 5. Opublikowanie asystenta
 
## Krok 5.1. Utwórz wdrożenie
W oknie poleceń:
```
npx clasp deploy --description "v1"
```
✔ Zobaczysz linię `- AKfycb... @1.` To jest wdrożenie.
 
## Krok 5.2. Skopiuj numer wdrożenia
```
npx clasp deployments
```
Zobaczysz dwie linie, np.:
```
- AKfycbAAAA...  @HEAD
- AKfycbBBBB...  @1  v1
```
**Skopiuj numer z linii z `@1`** (NIE z `@HEAD`!) i wpisz go w Notatniku do linii `ID_WDROZENIA`.
 
## Krok 5.3. Zbuduj adres asystenta
W Notatniku dopisz (podstaw swój numer):
```
https://script.google.com/macros/s/TWÓJ_ID_WDROZENIA/exec
```
Nazwijmy go **adresem asystenta**.
 
## Krok 5.4. Sprawdź, czy adres działa
Otwórz **okno prywatne (incognito)** w przeglądarce (Ctrl+Shift+N w Chrome) i wklej adres asystenta.
✔ Zobaczysz napis **Bot działa.**
Jeśli widzisz ekran logowania do Google: w edytorze kliknij **Wdróż** → **Zarządzaj wdrożeniami** → ikona ołówka → „Kto ma dostęp" ustaw na **Wszyscy** → **Wdróż**, a potem powtórz test.
 
---
 
# CZĘŚĆ 6. Pośrednik w Cloudflare
 
## Krok 6.1. Utwórz pośrednika
1. Zaloguj się na https://dash.cloudflare.com.
2. W menu po lewej wybierz **Workers & Pages** → **Create** → **Create Worker**.
3. Nazwij go `tg-digest` i kliknij **Deploy**.
4. Kliknij **Edit code**.
 
## Krok 6.2. Wklej kod pośrednika
1. W folderze `C:\telegram-assistant\worker` otwórz plik **`worker.js`** (prawy przycisk → Otwórz za pomocą → Notatnik).
2. Zaznacz wszystko (Ctrl+A) i skopiuj (Ctrl+C).
3. W edytorze Cloudflare zaznacz cały istniejący tekst (Ctrl+A) i wklej swój (Ctrl+V).
4. Kliknij **Deploy** (Wdróż).
 
## Krok 6.3. Dodaj dwie zmienne
1. Wróć do strony pośrednika, wybierz **Settings** → **Variables and Secrets** → **Add**.
2. Dodaj pierwszą:
   - Typ: **Text**, nazwa: `GAS_URL`, wartość: **adres asystenta** z kroku 5.3.
3. Dodaj drugą:
   - Typ: **Secret**, nazwa: `SECRET`, wartość: hasło z kroku 2.7 (`WEBHOOK_SECRET`), **identyczne co w kroku 4.1**.
4. Zapisz i ponownie kliknij **Deploy**, jeśli panel o to poprosi.
 
## Krok 6.4. Skopiuj adres pośrednika i go sprawdź
1. Na stronie pośrednika znajdź jego adres, wygląda jak `https://tg-digest.twoja-nazwa.workers.dev`.
2. Wpisz go w Notatniku do linii `ADRES_WORKERA`.
3. Otwórz ten adres w przeglądarce.
 
✔ Zobaczysz samo słowo **ok**.
 
(Nazwy przycisków w panelu Cloudflare mogą się lekko różnić, bo firma czasem zmienia wygląd. Szukaj podobnych.)
 
---
 
# CZĘŚĆ 7. Uruchomienie
 
## Krok 7.1. Powiedz asystentowi, gdzie jest pośrednik
Wróć do edytora Apps Script (zębatka ⚙️ → Właściwości skryptu → Edytuj → Dodaj) i dodaj piątą właściwość:
 
| Właściwość    | Wartość                                            |
| ------------- | -------------------------------------------------- |
| `WEBHOOK_URL` | **adres pośrednika** z kroku 6.4 (`ADRES_WORKERA`) |
 
Zapisz.
 
## Krok 7.2. Uruchom trzy funkcje
Wybieraj je po kolei z listy funkcji u góry edytora i klikaj **Uruchom**:
 
1. **`setWebhook`**. ✔ W dzienniku na dole zobaczysz „Webhook was set".
2. **`setCommands`**. ✔ W dzienniku zobaczysz `"ok":true`.
3. **`setupTrigger`**. ✔ W dzienniku zobaczysz „Wyzwalacz ustawiony na ok. 7:00" (to godzina codziennego podsumowania poczty).
 
## Krok 7.3. Sprawdź, czy wszystko jest dobrze
Uruchom funkcję **`checkSetup`**. ✔ W dzienniku każda pozycja ma ✅, a przy „Webhook w Telegramie" widnieje adres pośrednika (nie kończący się na `/dev`).
 
## Krok 7.4. Pierwszy test
W Telegramie napisz do swojego bota:
1. `/help`. ✔ Dostaniesz listę komend.
2. `/digest`. ✔ Po kilkunastu sekundach dostaniesz podsumowanie poczty.
 
**Gotowe. Od teraz podsumowanie będzie przychodzić codziennie rano.**
 
---
 
# Jak korzystać
 
| Napisz                        | Efekt                                                            |
| ----------------------------- | ---------------------------------------------------------------- |
| `/digest`                     | podsumowanie poczty na żądanie                                   |
| `/dodaj jutro 10:00 dentysta` | proponuje wydarzenie, po kliknięciu „Dodaj" trafia do kalendarza |
| `/dzis`, `/jutro`             | wydarzenia na dziś i jutro                                       |
| `/zadanie kupić mleko`        | dodaje zadanie                                                   |
| `/zadania`                    | lista zadań (kliknij zadanie, aby je zamknąć)                    |
| `/zrobione`                   | ostatnio zamknięte zadania (można otworzyć ponownie)             |
| `/notatka treść`              | zapisuje notatkę w dokumencie Google „Notatki z Telegrama"       |
| `/notatki`                    | pokazuje ostatnie notatki                                        |
 
Pod ważnymi mailami w podsumowaniu są przyciski: otwarcie maila, **szkic odpowiedzi** (powstaje w Gmailu, nic nie wychodzi,
dopóki sam go nie wyślesz) oraz **dodanie terminu do kalendarza**.
 
---
 
# Prywatność i bezpieczeństwo
 
- Asystent działa na **Twoim** koncie Google. Nikt inny nie ma dostępu do Twojej poczty.
- Treść maili jest przesyłana do usługi Gemini (Google), żeby je streścić. Jeśli w skrzynce masz bardzo poufne sprawy,
  sprawdź aktualne zasady przetwarzania danych dla Gemini API.
- Bot odpowiada **tylko Tobie** (dzięki numerowi czatu).
- Asystent nigdy sam nie wysyła maili: tworzy wyłącznie szkice.
- Jeśli token bota kiedykolwiek się wyda (np. wyślesz go komuś), napisz do @BotFather: `/revoke`, wybierz bota i
  wpisz nowy token we właściwości `TELEGRAM_TOKEN`, a potem uruchom `setWebhook`.
- Jak wyłączyć asystenta: w edytorze kliknij ikonę zegara (**Wyzwalacze**) i usuń wyzwalacz.
 
---
 
# Coś nie działa
 
Najpierw uruchom w edytorze funkcję **`checkSetup`**. Pokaże, czego brakuje.
 
| Co widzisz                                                         | Co zrobić                                                                                                                                                               |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| „node nie jest rozpoznawane" lub „npm nie jest rozpoznawane"       | Zamknij okno poleceń i otwórz nowe (krok 1.3). Jeśli nadal nie działa, zainstaluj Node.js jeszcze raz (krok 1.1).                                                       |
| Komunikat o „wykonywaniu skryptów jest wyłączone" (PowerShell)     | Użyj czarnego okna `cmd` z kroku 1.3, nie PowerShella.                                                                                                                  |
| „User has not enabled the Apps Script API"                         | Krok 3.1: włącz przełącznik na tym samym koncie Google i odczekaj kilka minut.                                                                                          |
| „Could not find script" lub „Request contains an invalid argument" | Najczęściej zalogowano inne konto Google. Wpisz `npx clasp logout`, potem `npx clasp login` i wybierz to samo konto co w przeglądarce. Potem powtórz krok 3.3.          |
| „Project file already exists"                                      | Wpisz `del .clasp.json` i powtórz krok 3.3.                                                                                                                             |
| Bot nie odpowiada                                                  | Uruchom `checkSetup`. Najczęstsze przyczyny: hasło w Cloudflare (`SECRET`) różni się od `WEBHOOK_SECRET`, albo brakuje `WEBHOOK_URL`. Po poprawce uruchom `setWebhook`. |
| `checkSetup` pokazuje adres kończący się na `/dev`                 | Brak właściwości `WEBHOOK_URL` (krok 7.1). Dodaj ją i uruchom `setWebhook`.                                                                                             |
| Test w kroku 5.4 pokazuje logowanie do Google                      | Ustaw dostęp „Wszyscy" (opisano w kroku 5.4). Na koncie firmowym administrator może to blokować, użyj prywatnego konta Gmail.                                           |
| Bot przestał odpowiadać po zmianie wdrożenia                       | Zmienił się adres asystenta. Zaktualizuj `GAS_URL` w Cloudflare (krok 6.3).                                                                                             |
| Przy `/digest` komunikat o błędzie Gemini 404                      | Model AI został wycofany. Napisz do wykonawcy, to zmiana jednej linijki.                                                                                                |
| Podsumowanie przychodzi dwa razy dziennie                          | Zostały dwa wyzwalacze. Zegar (**Wyzwalacze**) → usuń zdublowany.                                                                                                       |
| Inna sprawa                                                        | Uruchom `checkSetup`, zapisz co pokazuje (bez kodów!) i wyślij do wykonawcy.                                                                                            |
 