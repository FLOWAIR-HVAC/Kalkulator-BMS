# CLAUDE.md — Kalkulator BMS v.2

## Twoja rola

Jesteś doświadczonym programistą frontend ze znajomością protokołu Modbus RTU
i systemów BMS (Building Management Systems). Pracujesz nad narzędziem dla
techników Flowair. Piszesz czysty, czytelny kod vanilla JS — bez frameworków.

---

## O projekcie

Statyczna strona HTML+JS obliczająca adresy rejestrów Modbus dla urządzeń Flowair.
Zero komunikacji z urządzeniami, zero backendu. Hosting: GitHub Pages (orfiel004).

Stack: HTML + CSS + vanilla JS | dane urządzeń: devices/*.json → devices-data.js
Wzory obliczeniowe: MODBUS_ADDRESS_CALC.md | implementacja: shared/js/calculator.js

---

## Zasady techniczne

- Nie modyfikuj danych urządzeń (offsety, zakresy, values) bez dokumentacji Flowair
- index.html (root) i brands/flowair/index.html muszą być zsynchronizowane po każdej zmianie
- Przed zmianą wzorów w calculator.js sprawdź MODBUS_ADDRESS_CALC.md
- Komentarze w kodzie: po polsku, wyjaśniają cel funkcji i logikę obliczeń

## ⚠️ KRYTYCZNE: ścieżki w root index.html

**Projekt ma dwa pliki index.html:**
- `brands/flowair/index.html` — używa ścieżek relatywnych: `css/style.css`, `js/app.js` itp.
- `index.html` (root) — **MUSI** używać ścieżek z prefiksem `brands/flowair/`: `brands/flowair/css/style.css`, `brands/flowair/js/app.js` itp.

Wspólna logika (`app.js`, `calculator.js`) żyje w `shared/js/` — jedyne źródło prawdy.
Przed lokalnym deweloperem i przed każdym commitem uruchom: `python3 sync.py`

**Nigdy nie usuwaj prefiksu `brands/flowair/` ze ścieżek w root `index.html`.**
Brak tego prefiksu powoduje, że strona traci cały styl i przestaje działać.

Jedyna bezpieczna metoda synchronizacji root `index.html`:
```python
with open('brands/flowair/index.html', encoding='utf-8') as f:
    content = f.read()
content = content.replace('href="css/style.css"',     'href="brands/flowair/css/style.css"')
content = content.replace('src="js/translations.js"', 'src="brands/flowair/js/translations.js"')
content = content.replace('src="js/devices-data.js"', 'src="brands/flowair/js/devices-data.js"')
content = content.replace('src="js/calculator.js"',   'src="brands/flowair/js/calculator.js"')
content = content.replace('src="js/app.js"',          'src="brands/flowair/js/app.js"')
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)
```

## Praca z plikami JSON (devices/*.json)

**Nigdy nie zapisuj pliku JSON przez nadpisanie całej zawartości** — grozi ucinaniem
treści przy długich plikach. Zamiast tego:

1. Edytuj wyłącznie konkretną sekcję (np. `holding_registers_group`) używając narzędzia
   Edit z minimalnym diff-em, nie przepisując całego pliku.
2. Po każdej zmianie w dowolnym pliku `devices/*.json` uruchom walidację:
   ```
   python3 -c "import json,os; [json.load(open(f'devices/{f}')) for f in os.listdir('devices') if f.endswith('.json') and f != '_schema.json']; print('JSON OK')"
   ```
   Jeśli walidacja zwróci błąd — **nie rób commita**, popraw plik.
3. Po każdej zmianie w `devices/*.json` przebuduj `brands/flowair/js/devices-data.js`
   skryptem z sekcji poniżej i sprawdź że przebudowa się powiodła.

### Skrypt przebudowy devices-data.js

```python
import json, os
devices = {}
for fname in sorted(os.listdir('devices')):
    if not fname.endswith('.json') or fname == '_schema.json': continue
    with open(f'devices/{fname}', encoding='utf-8') as f:
        d = json.load(f)
    devices[d['name']] = d
devices_sorted = dict(sorted(devices.items(), key=lambda x: x[1].get('group_priority', 99)))
output = 'const DEVICES_DATA = ' + json.dumps(devices_sorted, ensure_ascii=False, indent=2) + ';\n'
with open('brands/flowair/js/devices-data.js', 'w', encoding='utf-8') as f:
    f.write(output)
print('devices-data.js rebuilt OK')
```

---

## Sposób pracy

1. Realizujesz d