# Portfolio Agatki Blandzi — Jak wrzucić na GitHub Pages i łatwo edytować

Ta strona działa w pełni statycznie (bez skomplikowanego budowania). Cała treść — projekty, bio, umiejętności, linki i zdjęcia — jest zapisana w jednym pliku `data/portfolio.json`, a konfiguracja `.pages.yml` przygotowuje projekt pod darmowy, bardzo prosty panel edycji **Pages CMS**.

---

## 1. Wrzucenie strony na GitHub Pages (za darmo)

1. Załóż nowe repozytorium na GitHubie (np. `agata-blandzi-portfolio`, ustaw jako **Public**).
2. Wgraj wszystkie pliki z tego folderu do repozytorium.
3. Na GitHubie wejdź w **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Kliknij **Save**.
4. Po ok. 30 sekundach strona będzie dostępna pod adresem `https://twoj-nick.github.io/agata-blandzi-portfolio/` (albo pod własną domeną, np. `agatablandzi.pl`, jeśli ją podepniesz w tym samym miejscu).

---

## 2. Jak siostra może sama dodawać projekty i zdjęcia (bez programowania)

1. Wejdź na **[app.pagescms.org](https://app.pagescms.org/)** i zaloguj się kontem GitHub, które ma dostęp do repozytorium (możesz zaprosić konto siostry jako *Collaborator* w repozytorium lub założyć jej osobne konto GitHub i zalogować ją raz).
2. Wybierz repozytorium portfolio.
3. Pages CMS automatycznie odczyta plik `.pages.yml` i pokaże czytelny formularz:
   - **Nagłówek i strona główna (Hero)** — wgranie głównego zdjęcia i edycja hasła.
   - **Projekty / Wybrane prace** — przycisk **Add item** pozwala dodać nowy koncert/teledysk, wybrać kategorię, wgrać zdjęcie prosto z telefonu/komputera i wkleić link do YouTube.
   - **O mnie i Dane Castingowe** — edycja opisu i portretu.
   - **Kontakt** — zmiana maila czy linków.
4. Po kliknięciu **Save** panel sam zapisze zmiany na GitHubie, a strona odświeży się automatycznie w kilkanaście sekund.

---

## 3. Jak dodać formularz kontaktowy bez otwierania poczty (opcjonalnie)

Domyślnie formularz otwiera program pocztowy odwiedzającego (`mailto:`). Jeśli chcesz, żeby wiadomości przychodziły bezpośrednio na maila bez otwierania aplikacji pocztowej:
1. Załóż darmowe konto na **formspree.io** i utwórz formularz podłączony pod e-mail Agatki.
2. Skopiuj link endpointu (np. `https://formspree.io/f/xxxxxx`) i wklej go w polu **Formspree Endpoint** w sekcji *Kontakt* (w Pages CMS lub w `data/portfolio.json`).
