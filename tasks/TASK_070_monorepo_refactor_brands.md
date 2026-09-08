# TASK_070 — Refaktoryzacja: monorepo z brands/

## Cel

Wydzielenie wspólnej logiki (`app.js`, `calculator.js`) do `shared/js/`
i przemianowanie `frontend/` → `brands/flowair/`.
Po tej zmianie oba brandy (Flowair i LUVAQ) są równorzędne strukturalnie.

Nie ma żadnych zmian w logice kalkulatora — to czysto strukturalne.

---

## Docelowa struktura

```
/shared/
  js/
    app.js           ← przeniesiony z frontend/js/app.js
    calculator.js    ← przeniesiony z frontend/js/calculator.js

/brands/
  flowair/
    index.html       ← przeniesiony z frontend/index.html (ścieżki bez zmian)
    css/
      style.css      ← przeniesiony z frontend/css/style.css
    js/
      translations.js  ← przeniesiony z frontend/js/translations.js
      devices-data.js  ← przeniesiony z frontend/js/devices-data.js
      app.js           ← kopia z shared/ (sync.py)
      calculator.js    ← kopia z shared/ (sync.py)
  luvaq/             ← pusty folder, wypełniany w TASK_071+

/devices/            ← bez zmian (Flowair JSONy)
/sync.py             ← NOWY: kopiuje shared/js/ do każdego brands/*/js/
/index.html          ← zaktualizowane ścieżki (root, dla dewelopmentu lokalnego)
/.github/workflows/
  deploy.yml         ← zaktualizowany: uruchamia sync.py, deploy z brands/flowair/
```

---

## Krok 1 — Utwórz strukturę katalogów

```bash
mkdir -p shared/js
mkdir -p brands/flowair/css
mkdir -p brands/flowair/js
mkdir -p brands/luvaq/js
```

---

## Krok 2 — Przenieś pliki

```bash
# Logika wspólna → shared/js/
cp frontend/js/app.js        shared/js/app.js
cp frontend/js/calculator.js shared/js/calculator.js

# Flowair-specyficzne → brands/flowair/
cp frontend/index.html         brands/flowair/index.html
cp frontend/css/style.css      brands/flowair/css/style.css
cp frontend/js/translations.js brands/flowair/js/translations.js
cp frontend/js/devices-data.js brands/flowair/js/devices-data.js
```

Oryginalne pliki w `frontend/` pozostają chwilowo — usuniemy je po weryfikacji.

---

## Krok 3 — Utwórz `sync.py`

Plik `/sync.py` (root):

```python
#!/usr/bin/env python3
"""
sync.py — kopiuje shared/js/ do każdego brands/*/js/
Uruchom przed lokalnym deweloperem lub w CI przed deployem.
"""
import shutil, os

BRANDS = ['flowair', 'luvaq']
SHARED = ['app.js', 'calculator.js']

for brand in BRANDS:
    brand_js = f'brands/{brand}/js'
    os.makedirs(brand_js, exist_ok=True)
    for fname in SHARED:
        src = f'shared/js/{fname}'
        dst = f'{brand_js}/{fname}'
        if os.path.exists(src):
            shutil.copy2(src, dst)
            print(f'  {src} → {dst}')

print('sync OK')
```

---

## Krok 4 — `brands/flowair/index.html`

Plik skopiowany w kroku 2. Ścieżki w nim **nie wymagają zmian** — wciąż referuje:
- `css/style.css`
- `js/translations.js`
- `js/devices-data.js`
- `js/calculator.js`
- `js/app.js`

Po uruchomieniu `sync.py` pliki `app.js` i `calculator.js` będą w `brands/flowair/js/` — wszystko działa.

---

## Krok 5 — Zaktualizuj root `index.html`

Root `index.html` służy do lokalnego podglądu. Zaktualizuj ścieżki:

```python
python3 << 'EOF'
with open('brands/flowair/index.html', encoding='utf-8') as f:
    content = f.read()
content = content.replace('href="css/style.css"',     'href="brands/flowair/css/style.css"')
content = content.replace('src="js/translations.js"', 'src="brands/flowair/js/translations.js"')
content = content.replace('src="js/devices-data.js"', 'src="brands/flowair/js/devices-data.js"')
content = content.replace('src="js/calculator.js"',   'src="brands/flowair/js/calculator.js"')
content = content.replace('src="js/app.js"',          'src="brands/flowair/js/app.js"')
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)
print('root index.html updated OK')
EOF
```

---

## Krok 6 — Zaktualizuj `.github/workflows/deploy.yml`

Zmień cały plik:

```yaml
name: Deploy Flowair to FTP

on:
  workflow_dispatch:

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repo
        uses: actions/checkout@v4

      - name: Sync shared JS to brands
        run: python3 sync.py

      - name: Deploy brands/flowair/ to FTP
        uses: SamKirkland/FTP-Deploy-Action@v4.3.5
        with:
          server: flowair.home.pl
          username: kalkulatorbms@flowair.pl
          password: ${{ secrets.FTP_PASSWORD }}
          local-dir: ./brands/flowair/
          server-dir: /
```

---

## Krok 7 — Usuń stary `frontend/`

Po weryfikacji że strona Flowair działa poprawnie:

```bash
rm -rf frontend/
```

---

## Krok 8 — Zaktualizuj `CLAUDE.md`

Zmień sekcję "⚠️ KRYTYCZNE: ścieżki w root index.html":

**Znajdź:**
```
- `frontend/index.html` — używa ścieżek relatywnych: `css/style.css`, `js/app.js` itp.
- `index.html` (root) — **MUSI** używać ścieżek z prefiksem `frontend/`
```

**Zastąp:**
```
- `brands/flowair/index.html` — używa ścieżek relatywnych: `css/style.css`, `js/app.js` itp.
- `index.html` (root) — **MUSI** używać ścieżek z prefiksem `brands/flowair/`

Wspólna logika (`app.js`, `calculator.js`) żyje w `shared/js/` — jedyne źródło prawdy.
Przed lokalnym deweloperem i przed każdym commitem uruchom: `python3 sync.py`
```

Zaktualizuj też skrypt synchronizacji root index.html (podmień wszystkie `frontend/` → `brands/flowair/`).

Zaktualizuj skrypt przebudowy `devices-data.js`:
```python
# Zmień ostatnią linię ze:
with open('frontend/js/devices-data.js', 'w', encoding='utf-8') as f:
# Na:
with open('brands/flowair/js/devices-data.js', 'w', encoding='utf-8') as f:
```

---

## Weryfikacja

```bash
# 1. Uruchom sync
python3 sync.py

# 2. Sprawdź że pliki istnieją
ls brands/flowair/js/
# Oczekiwane: app.js calculator.js translations.js devices-data.js

ls shared/js/
# Oczekiwane: app.js calculator.js

# 3. Sprawdź root index.html — musi mieć brands/flowair/ prefix
grep 'brands/flowair' index.html

# 4. Otwórz index.html lokalnie w przeglądarce i sprawdź że kalkulator działa
```

---

## Commit

```
refactor: monorepo structure — shared/js/ + brands/flowair/
```
