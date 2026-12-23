# TASK_087 — Flowair: poprawki rejestrów ELIS AX (DRV AX) + ukrycie HMI 2.0

## Opis

Część A: poprawki rejestrów ELIS AX (DRV AX) zgłoszone przez klienta. Podstawa: testy na
T-box Zone v24.22 + DRV AX (soft_ver 0x0111) oraz dokumentacja V4.8.

Część B: tymczasowe ukrycie sterownika HMI 2.0 na liście wyboru (produkt jeszcze nie jest
w sprzedaży). Cała mechanika (TUTORIAL_DATA, `showHmi2Results()`, `Calculator.HMI_2`) zostaje.

**Zasady:**
- Offsety i adresy ELIS AX są poprawne — NIE zmieniać `offset`.
- Nie zmieniać innych urządzeń w `devices/`.
- Kalkulator Flowair obsługuje PL i EN → teksty w polach bez sufiksu i z sufiksem `_en`.
- `drv_ax.json` jest zapisany jako `json.dumps(indent=2, ensure_ascii=False)` bez końcowego
  znaku nowej linii — skrypt zachowuje ten format, żeby diff obejmował tylko zmienione pola.

**Pliki do zmiany:**
1. `devices/drv_ax.json` (skrypt Python, krok A1)
2. `brands/flowair/js/devices-data.js` (przebudowa, krok A2)
3. `shared/js/calculator.js` — `renderValueInfo()`: obsługa pola `bits` (krok A3)
4. `shared/js/app.js` — `buildRegSection()` i `exportToExcel()` (kroki A4, A5)
5. `brands/flowair/css/style.css` — style listy bitów (krok A6)
6. `brands/flowair/index.html` + `index.html` (root) — ukrycie HMI 2.0 (krok B1)
7. `python3 sync.py` (krok C)

---

## Część A — ELIS AX

### Krok A1 — skrypt poprawiający `devices/drv_ax.json`

Zapisz jako `tmp_task087.py` w katalogu głównym repo, uruchom `python3 tmp_task087.py`,
po sukcesie usuń plik.

```python
# -*- coding: utf-8 -*-
# TASK_087 — poprawki rejestrów ELIS AX (DRV AX). Zmienia wyłącznie wskazane pola,
# rejestry identyfikowane po (sekcja, offset, name). Offsety bez zmian.
import json

PATH = 'devices/drv_ax.json'
with open(PATH, encoding='utf-8') as f:
    d = json.load(f)

def reg(section, offset, name):
    for r in d[section]:
        if r['offset'] == offset:
            assert r['name'] == name, f'{section}/{offset}: oczekiwano {name}, jest {r["name"]}'
            return r
    raise KeyError(f'{section}/{offset} {name} nie znaleziony')

IR = 'input_registers'
HR = 'holding_registers_single'

# ── 1. Błędne wartości (krytyczne) ──────────────────────────────────────────
r = reg(HR, 4, 'WorkMode')
r['values']    = {'1': 'OFF — urządzenie wyłączone', '2': 'HEAT — tryb grzania',
                  '3': 'VENT — wentylacja',          '4': 'SMART — tryb automatyczny'}
r['values_en'] = {'1': 'OFF — device off',           '2': 'HEAT — heating mode',
                  '3': 'VENT — ventilation',         '4': 'SMART — automatic mode'}
r['description']    = ('Tryb pracy urządzenia — sterowany przez BMS. Zmiana trybu jest widoczna '
                       'w CurtainState1 po kilku sekundach. Wartość 0 jest odrzucana przez urządzenie '
                       '(wyjątek Modbus 03).')
r['description_en'] = ('Device operating mode — controlled by BMS. The mode change is visible '
                       'in CurtainState1 after a few seconds. Value 0 is rejected by the device '
                       '(Modbus exception 03).')

r = reg(HR, 5, 'FanWorkMode')
r['values']    = {'1': 'MANUAL — ręczny', '2': 'AUTO — automatyczny'}
r['values_en'] = {'1': 'MANUAL',          '2': 'AUTO'}
r['description']    = ('Tryb pracy wentylatora. Domyślnie MANUAL. Wartość 0 jest odrzucana przez '
                       'urządzenie (wyjątek Modbus 03).')
r['description_en'] = ('Fan operating mode. Default: MANUAL. Value 0 is rejected by the device '
                       '(Modbus exception 03).')

# ── 2. Opisy bitów (IR) — znaczenie dla bitu = 1 ────────────────────────────
r = reg(IR, 8, 'CurtainState1')
r['bits'] = {
    '0':  'WM_OFF — tryb OFF',
    '1':  'WM_VENT — tryb VENT',
    '2':  'WM_HEAT — tryb HEAT',
    '3':  'WM_SMART — tryb SMART',
    '4':  'PROGRAM_K1 — realizowany program K1',
    '5':  'PROGRAM_K2 — realizowany program K2',
    '6':  'PROGRAM_K3 — realizowany program K3',
    '7':  'ADD_HEAT — spełniony warunek dogrzewania',
    '8':  'STANDBY — spełniony warunek czuwania',
    '9':  'PREHEAT — spełniony warunek podgrzewania wstępnego',
    '10': 'AF_WAREHOUSE — ochrona przeciwzamrożeniowa hali',
    '11': 'AF_WATER_EXCHANGER — ochrona przeciwzamrożeniowa wymiennika wodnego',
    '12': 'DOOR_OPEN_FREQ — spełniony warunek detekcji częstotliwości otwierania drzwi',
    '13': 'CurtainState2 > 0',
    '14': 'CurtainState3 > 0',
    '15': 'nieużywany',
}
r['bits_en'] = {
    '0':  'WM_OFF — OFF mode',
    '1':  'WM_VENT — VENT mode',
    '2':  'WM_HEAT — HEAT mode',
    '3':  'WM_SMART — SMART mode',
    '4':  'PROGRAM_K1 — program K1 running',
    '5':  'PROGRAM_K2 — program K2 running',
    '6':  'PROGRAM_K3 — program K3 running',
    '7':  'ADD_HEAT — additional heating condition met',
    '8':  'STANDBY — standby condition met',
    '9':  'PREHEAT — preheat condition met',
    '10': 'AF_WAREHOUSE — warehouse antifreeze protection',
    '11': 'AF_WATER_EXCHANGER — water heat exchanger antifreeze protection',
    '12': 'DOOR_OPEN_FREQ — door opening frequency detection condition met',
    '13': 'CurtainState2 > 0',
    '14': 'CurtainState3 > 0',
    '15': 'unused',
}

r = reg(IR, 9, 'CurtainState2')
r['description']    = ('Rozszerzenie rejestru statusu sterownika — alarmy wentylatorów, czujników '
                       'i stany wejść. Uwaga: tabela bitów CurtainState2 w dokumentacji PDF V4.8 '
                       'jest błędna (powtarza opis CurtainState1). Obowiązuje opis w kalkulatorze.')
r['description_en'] = ('Controller status register extension — fan and sensor alarms, input states. '
                       'Note: the CurtainState2 bit table in the PDF documentation V4.8 is incorrect '
                       '(it repeats the CurtainState1 description). The description in this '
                       'calculator applies.')
r['bits'] = {
    '0':  'FAN1_NOK — brak potwierdzenia obrotów wentylatora 1 (ALARM)',
    '1':  'FAN2_NOK — brak potwierdzenia obrotów wentylatora 2 (ALARM)',
    '2':  'FAN3_NOK — brak potwierdzenia obrotów wentylatora 3 (ALARM)',
    '3':  'FAN4_NOK — brak potwierdzenia obrotów wentylatora 4 (ALARM)',
    '4':  'FAN5_NOK — brak potwierdzenia obrotów wentylatora 5 (ALARM)',
    '5':  'FAN6_NOK — brak potwierdzenia obrotów wentylatora 6 (ALARM)',
    '6':  'FAN7_NOK — brak potwierdzenia obrotów wentylatora 7 (ALARM)',
    '7':  'T1_NOK — błąd podłączenia czujnika PT1000 T1',
    '8':  'T3_NOK — błąd podłączenia czujnika PT1000 T3',
    '9':  'T4_NOK — błąd podłączenia czujnika PT1000 T4',
    '10': 'T5_NOK — błąd podłączenia czujnika PT1000 T5',
    '11': 'INPUT1_WORK_START — brak sygnału na INPUT1 (wejście rozwarte)',
    '12': 'INPUT2_EMERGENCY — brak sygnału na INPUT2 (wejście rozwarte)',
    '13': 'INPUT3_TK — brak sygnału na INPUT3 (wejście rozwarte)',
    '14': 'INPUT_DC — 1 = drzwi zamknięte (wejście rozwarte), 0 = drzwi otwarte (wejście zwarte)',
    '15': 'nieużywany',
}
r['bits_en'] = {
    '0':  'FAN1_NOK — no speed confirmation from fan 1 (ALARM)',
    '1':  'FAN2_NOK — no speed confirmation from fan 2 (ALARM)',
    '2':  'FAN3_NOK — no speed confirmation from fan 3 (ALARM)',
    '3':  'FAN4_NOK — no speed confirmation from fan 4 (ALARM)',
    '4':  'FAN5_NOK — no speed confirmation from fan 5 (ALARM)',
    '5':  'FAN6_NOK — no speed confirmation from fan 6 (ALARM)',
    '6':  'FAN7_NOK — no speed confirmation from fan 7 (ALARM)',
    '7':  'T1_NOK — PT1000 sensor T1 connection error',
    '8':  'T3_NOK — PT1000 sensor T3 connection error',
    '9':  'T4_NOK — PT1000 sensor T4 connection error',
    '10': 'T5_NOK — PT1000 sensor T5 connection error',
    '11': 'INPUT1_WORK_START — no signal on INPUT1 (input open)',
    '12': 'INPUT2_EMERGENCY — no signal on INPUT2 (input open)',
    '13': 'INPUT3_TK — no signal on INPUT3 (input open)',
    '14': 'INPUT_DC — 1 = door closed (input open), 0 = door open (input shorted)',
    '15': 'unused',
}

r = reg(IR, 10, 'CurtainState3')
r['description']    = 'Rozszerzenie rejestru statusu sterownika — bezpieczniki i stany wyjść.'
r['description_en'] = 'Controller status register extension — fuses and output states.'
r['bits'] = {
    '0':    'FUSE_FAN1 — przepalony bezpiecznik FAN1 (ALARM)',
    '1':    'FUSE_FAN2 — przepalony bezpiecznik FAN2 (ALARM)',
    '2':    'FUSE_RELAY — przepalony bezpiecznik RELAY (ALARM)',
    '3':    'OUT1_WORK — stan wyjścia WORK (wyjście rozwarte)',
    '4':    'OUT2_EMERGENCY — stan wyjścia EMERGENCY (wyjście rozwarte)',
    '5':    'PREHEAT_T5_REF_FORCE — PreheatT5Ref wymuszone przez EWM_HeatT5Max',
    '6–15': 'nieużywane',
}
r['bits_en'] = {
    '0':    'FUSE_FAN1 — FAN1 fuse blown (ALARM)',
    '1':    'FUSE_FAN2 — FAN2 fuse blown (ALARM)',
    '2':    'FUSE_RELAY — RELAY fuse blown (ALARM)',
    '3':    'OUT1_WORK — WORK output state (output open)',
    '4':    'OUT2_EMERGENCY — EMERGENCY output state (output open)',
    '5':    'PREHEAT_T5_REF_FORCE — PreheatT5Ref forced by EWM_HeatT5Max',
    '6–15': 'unused',
}

# ── 3. Program — lista wartości ─────────────────────────────────────────────
r = reg(HR, 6, 'Program')
r['values'] = {
    '1': 'K1 — spadek temperatury lub styk drzwiowy włącza urządzenie',
    '2': 'K2 — styk drzwiowy włącza urządzenie, potem spadek temperatury włącza grzanie',
    '3': 'K3 — spadek temperatury włącza urządzenie, bez reakcji na styk drzwiowy',
}
r['values_en'] = {
    '1': 'K1 — temperature drop or door contact switches the unit on',
    '2': 'K2 — door contact switches the unit on, then temperature drop switches heating on',
    '3': 'K3 — temperature drop switches the unit on, no reaction to the door contact',
}
r['description']    = 'Program pracy kurtyny. Domyślnie K1. Inne wartości są odrzucane przez urządzenie.'
r['description_en'] = 'Curtain operating program. Default: K1. Other values are rejected by the device.'

# ── 4. Zakresy (HR) ─────────────────────────────────────────────────────────
# (offset, name, min, max, unit)  — unit=None → nie zmieniaj / nie dodawaj pola unit
RANGES = [
    (11, 'EWM_HeatT3Ref',              250,   450, '×0.1°C'),
    (12, 'EWM_HeatT5Max',              200,   500, '×0.1°C'),
    (14, 'PreheatT5Ref',               200,   600, '×0.1°C'),
    (15, 'StandbyFanIdleDelay',          0, 65535, 's'),
    (16, 'StandbyValveIdleDelay',        0, 65535, 's'),
    (18, 'AntifreezeWareTempOn',        50,   150, '×0.1°C'),
    (20, 'AntifreezeWaterExchangeT3',   50,   100, '×0.1°C'),
    (21, 'AntifreezeWaterExchangeT5',   50,   200, '×0.1°C'),
    (24, 'DoorOpenFreqAlphaThreshold',  20,    99, '×0.01'),
    (25, 'DoorOpenFreqTimePeriod',     120,   900, 's'),
    (28, 'EWMSmartT124h',              150,   240, '×0.1°C'),
    (29, 'EWMSmartT13h',               160,   250, '×0.1°C'),
    (30, 'HeatT3_PI_KP',                 0,   100, None),
    (31, 'HeatT3_PI_TI',                 0,   600, 's'),
    (32, 'HeatT5_PI_KP',                 0,   100, None),
    (33, 'HeatT5_PI_TI',                 0,   600, 's'),
]
for off, name, mn, mx, unit in RANGES:
    r = reg(HR, off, name)
    r['min'] = mn
    r['max'] = mx
    if unit is not None:
        r['unit'] = unit

for off, name in [(15, 'StandbyFanIdleDelay'), (16, 'StandbyValveIdleDelay')]:
    r = reg(HR, off, name)
    r['description']    += ' 0 = funkcja standby wyłączona, 65535 = praca ciągła.'
    r['description_en'] += ' 0 = standby function disabled, 65535 = continuous operation.'

# ── 5. Opisy do doprecyzowania ──────────────────────────────────────────────
r = reg(HR, 7, 'FWM_ManualHeatVentRef')
r['description']    = ('Wydajność wentylatora w trybie MANUAL. Działa przy FanWorkMode = 1 (MANUAL) '
                       'i WorkMode = 2 (HEAT) lub 3 (VENT). Domyślnie 50%.')
r['description_en'] = ('Fan capacity in MANUAL mode. Active when FanWorkMode = 1 (MANUAL) '
                       'and WorkMode = 2 (HEAT) or 3 (VENT). Default: 50%.')

r = reg(IR, 19, 'ValveRelaysState')
r['description']    = 'Aktualny status zaworu na stykach VALVE_RELAYS (L1, L2).'
r['description_en'] = 'Current valve status on VALVE_RELAYS contacts (L1, L2).'

for off, name in [(4, 'T1'), (5, 'T3'), (6, 'T4'), (7, 'T5')]:
    r = reg(IR, off, name)
    r['description']    += ' Wartości specjalne: 0x7000 (28672) = zwarcie czujnika, 0x7FFF (32767) = czujnik niepodłączony.'
    r['description_en'] += ' Special values: 0x7000 (28672) = sensor short circuit, 0x7FFF (32767) = sensor not connected.'

# ── Zapis w oryginalnym formacie (indent=2, bez końcowego \n) ───────────────
with open(PATH, 'w', encoding='utf-8') as f:
    f.write(json.dumps(d, ensure_ascii=False, indent=2))
print('drv_ax.json OK')
```

Walidacja (z CLAUDE.md):
```bash
python3 -c "import json,os; [json.load(open(f'devices/{f}')) for f in os.listdir('devices') if f.endswith('.json') and f != '_schema.json']; print('JSON OK')"
```

Kontrola, że zmienił się tylko `drv_ax.json` i żaden `offset`:
```bash
git status --short devices/
git diff devices/drv_ax.json | grep '"offset"' && echo "BŁĄD: zmieniono offset" || echo "offsety OK"
```

### Krok A2 — przebudowa `brands/flowair/js/devices-data.js`

Uruchom skrypt przebudowy z sekcji „Skrypt przebudowy devices-data.js” w `CLAUDE.md`
(bez zmian). Nie przebudowuj `brands/luvaq/js/devices-data.js` — ELIS AX nie należy do LUVAQ.

### Krok A3 — `shared/js/calculator.js`: `renderValueInfo()` — obsługa `bits`

Znajdź:
```js
    const desc = currentLang === 'pl'  ? reg.description
      : currentLang === 'de' && reg.description_de ? reg.description_de
      : reg.description_en ?? reg.description;
    if (desc) {
      parts.push(`<div class="val-desc">${desc}</div>`);
    }
    return parts.join('') || '<span style="color:#ccc">—</span>';
  },
```

Zamień na:
```js
    const desc = currentLang === 'pl'  ? reg.description
      : currentLang === 'de' && reg.description_de ? reg.description_de
      : reg.description_en ?? reg.description;
    if (desc) {
      parts.push(`<div class="val-desc">${desc}</div>`);
    }

    // Opis bitów rejestru statusowego (pole "bits": klucz = numer bitu lub zakres, wartość = znaczenie bitu = 1)
    const regBits = currentLang === 'pl'  ? reg.bits
      : currentLang === 'de' && reg.bits_de ? reg.bits_de
      : reg.bits_en ?? reg.bits;
    if (regBits && Object.keys(regBits).length > 0) {
      const bitsTitle = currentLang === 'pl' ? 'Bity (znaczenie dla bitu = 1):'
        : currentLang === 'de' ? 'Bits (Bedeutung bei Bit = 1):'
        : 'Bits (meaning when bit = 1):';
      const items = Object.entries(regBits)
        .map(([k, v]) => `<span class="bit-item"><b>Bit ${k}</b> ${v}</span>`)
        .join('');
      parts.push(`<div class="bits-list"><div class="bits-title">${bitsTitle}</div>${items}</div>`);
    }

    return parts.join('') || '<span style="color:#ccc">—</span>';
  },
```

Uwaga: kolejność kluczy w `bits` jest zachowana (JS zachowuje kolejność dla kluczy
nieliczbowych, a dla liczbowych sortuje rosnąco — w obu przypadkach wynik jest poprawny;
klucz `'6–15'` trafia na koniec).

### Krok A4 — `shared/js/app.js`: `buildRegSection()` — rozwijanie także dla `bits`

Znajdź:
```js
    const hasValues = row.reg && (
      (row.reg.values && Object.keys(row.reg.values).length > 0) ||
      row.reg.min !== undefined ||
      row.reg.max !== undefined ||
      row.reg.description
    );
```

Zamień na:
```js
    const hasValues = row.reg && (
      (row.reg.values && Object.keys(row.reg.values).length > 0) ||
      (row.reg.bits && Object.keys(row.reg.bits).length > 0) ||
      row.reg.min !== undefined ||
      row.reg.max !== undefined ||
      row.reg.description
    );
```

### Krok A5 — `shared/js/app.js`: `exportToExcel()` — pełny opis w eksporcie

Obecnie, gdy rejestr ma `.val-desc`, eksport bierze tylko opis i pomija wartości, zakres i bity.

Znajdź:
```js
          if (cell) {
            // Preferuj .val-desc, potem .values-list, potem cały tekst
            const descEl  = cell.querySelector('.val-desc');
            const valList = cell.querySelector('.values-list');
            if (descEl) {
              description = descEl.textContent.trim();
            } else if (valList) {
              description = Array.from(valList.querySelectorAll('.val-item'))
                .map(el => el.textContent.trim())
                .join('; ');
            } else {
              description = cell.textContent.trim().replace(/\s+/g, ' ');
            }
          }
```

Zamień na:
```js
          if (cell) {
            // Składamy pełny opis: opis | wartości | zakres | bity (części oddzielone " | ")
            const clean   = s => s.replace(/\s+/g, ' ').trim();
            const descEl  = cell.querySelector('.val-desc');
            const valList = cell.querySelector('.values-list');
            const rangeEl = cell.querySelector('.range-info');
            const bitList = cell.querySelector('.bits-list');
            const partsX  = [];
            if (descEl)  partsX.push(clean(descEl.textContent));
            if (valList) partsX.push(Array.from(valList.querySelectorAll('.val-item'))
                           .map(el => clean(el.textContent)).join('; '));
            if (rangeEl) partsX.push(clean(rangeEl.textContent));
            if (bitList) {
              const bt = bitList.querySelector('.bits-title');
              partsX.push((bt ? clean(bt.textContent) + ' ' : '') +
                Array.from(bitList.querySelectorAll('.bit-item'))
                  .map(el => clean(el.textContent)).join('; '));
            }
            description = partsX.length > 0
              ? partsX.join(' | ')
              : clean(cell.textContent);
          }
```

Uwaga: zakres w HTML zawiera `&nbsp;|&nbsp;` — po `clean()` daje np. `min: 250 | max: 450 | ×0.1°C`,
co jest czytelne w Excelu.

Zmiana dotyczy eksportu wszystkich urządzeń (to poprawka błędu, nie zmiana danych).

### Krok A6 — `brands/flowair/css/style.css`: style listy bitów

Znajdź:
```css
.val-desc { color: #888; font-style: italic; font-size: 11px; margin-top: 2px; }
```

Zamień na:
```css
.val-desc { color: #888; font-style: italic; font-size: 11px; margin-top: 2px; }
.bits-list { display: flex; flex-direction: column; gap: 1px; margin-top: 6px; }
.bits-title { color: #556; font-size: 11px; font-weight: 600; margin-bottom: 2px; }
.bit-item { color: #445; }
.bit-item b { color: #000; margin-right: 3px; }
```

---

## Część B — ukrycie HMI 2.0

### Krok B1 — zakomentowanie opcji w obu plikach index.html

W **`brands/flowair/index.html`** oraz w **`index.html` (root)** — edytuj tylko tę jedną linię
narzędziem Edit (nie przepisuj root index.html, ma inne ścieżki i końce linii CRLF).

Znajdź:
```html
          <option value="hmi_2">HMI 2.0</option>
```

Zamień na:
```html
          <!-- HMI 2.0 tymczasowo ukryty — produkt jeszcze nie w sprzedaży. Aby odblokować: odkomentuj poniższą linię. -->
          <!-- <option value="hmi_2">HMI 2.0</option> -->
```

Nie zmieniaj niczego w `app.js` ani `calculator.js` dotyczącego HMI 2.0.

---

## Krok C — synchronizacja

```bash
python3 sync.py
```

Sprawdź `git status`: zmienione powinny być wyłącznie
`devices/drv_ax.json`, `brands/flowair/js/devices-data.js`, `shared/js/app.js`,
`shared/js/calculator.js`, `brands/*/js/app.js`, `brands/*/js/calculator.js`,
`brands/flowair/css/style.css`, `brands/flowair/index.html`, `index.html`.

---

## Weryfikacja (kryteria odbioru)

T-box Zone + ELIS AX, w PL i EN:
- [ ] WorkMode: 1=OFF, 2=HEAT, 3=VENT, 4=SMART (brak 0) — na stronie i w eksporcie Excel
- [ ] FanWorkMode: 1=MANUAL, 2=AUTO (brak 0) — na stronie i w eksporcie
- [ ] Program: lista K1/K2/K3
- [ ] CurtainState1/2/3: po rozwinięciu lista bitów; bit 14 CurtainState2 (INPUT_DC) opisany na stronie i w eksporcie
- [ ] CurtainState2: uwaga o błędzie w PDF V4.8
- [ ] Zakresy HR zgodne z tabelą (np. EWM_HeatT3Ref min 250 / max 450)
- [ ] ValveRelaysState: brak „0=otwarty, 1=zamknięty”, lista IDLE/OPEN/CLOSE bez zmian
- [ ] T1/T3/T4/T5: opis wartości 0x7000 i 0x7FFF
- [ ] Eksport Excel: kolumna Opis zawiera opis + wartości/zakres + bity
- [ ] Adresy ELIS AX bez zmian (porównaj z wersją sprzed zmian dla tego samego adresu/strefy)
- [ ] Inne urządzenia: dane bez zmian (`git diff devices/` pokazuje tylko drv_ax.json)

HMI 2.0:
- [ ] Brak „HMI 2.0” na liście sterowników (root i brands/flowair)
- [ ] Pozostałe sterowniki działają jak wcześniej
