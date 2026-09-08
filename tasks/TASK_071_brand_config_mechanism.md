# TASK_071 — Mechanizm BRAND_CONFIG (filtrowanie sterowników i urządzeń)

> **Wymaga TASK_070** (struktura brands/).

## Cel

Dodać obsługę `window.BRAND_CONFIG` w `shared/js/app.js` tak, żeby:
- LUVAQ widział tylko: SMART CONTROL 2.1 i SCVM (direkt)
- LUVAQ widział tylko: LH Style, Elypse, LH Electra, LH Design
- Flowair: bez zmian (wszystkie sterowniki i urządzenia)

Zmiany w logice są minimalne — filtrowanie na wyjściu istniejących funkcji.

---

## Krok 1 — `brands/flowair/js/brand.js` (nowy plik)

```js
// brand.js — konfiguracja marki Flowair
// Ładowany przed app.js; definiuje window.BRAND_CONFIG.
window.BRAND_CONFIG = {
  brandName: 'Flowair BMS',

  // Wszystkie sterowniki dostępne — null = brak filtrowania
  controllers: null,

  // Niestandardowe etykiety sterowników (nadpisują tekst <option>)
  // null = używaj domyślnych z index.html / translations.js
  controllerLabels: null,

  // Whitelist urządzeń po kluczu name z DEVICES_DATA
  // null = pokaż wszystkie
  devices: null,

  // Aliasy nazw urządzeń: { 'oryginalna nazwa': 'wyświetlana nazwa' }
  deviceAliases: {},

  // Dostępne języki i domyślny
  languages: ['pl', 'en'],
  defaultLang: 'pl',
};
```

---

## Krok 2 — `brands/luvaq/js/brand.js` (nowy plik)

```js
// brand.js — konfiguracja marki LUVAQ GLT
// Ładowany przed app.js; definiuje window.BRAND_CONFIG.
window.BRAND_CONFIG = {
  brandName: 'LUVAQ GLT',

  // Tylko te dwa sterowniki są dostępne w LUVAQ
  controllers: ['tbox_zone', 'drv'],

  // Niestandardowe etykiety sterowników
  controllerLabels: {
    tbox_zone: 'SMART CONTROL 2.1',
    drv: {
      pl: 'SCVM (bezpośrednio)',
      en: 'SCVM (directly)',
      de: 'SCVM (direkt)',
    },
  },

  // Whitelist urządzeń — tylko te klucze z DEVICES_DATA są widoczne
  devices: [
    'LEO EC (DRV M)',
    'SLIM (DRV SLIM)',
    'LEO EL (DRV EL)',
    'LH Design (DRV LH HK)', // dodane w TASK_073
  ],

  // Aliasy — wyświetlana nazwa w UI
  deviceAliases: {
    'LEO EC (DRV M)':    'LH Style',
    'SLIM (DRV SLIM)':   'Elypse',
    'LEO EL (DRV EL)':  'LH Electra',
    'LH Design (DRV LH HK)': 'LH Design',
  },

  languages: ['de', 'en'],
  defaultLang: 'de',
};
```

---

## Krok 3 — `brands/flowair/index.html`: dodaj brand.js

Wstaw `<script src="js/brand.js"></script>` jako **pierwszy** `<script>` w `<head>`
(przed `translations.js`):

```html
<!-- Znajdź: -->
<script src="js/translations.js"></script>

<!-- Zastąp: -->
<script src="js/brand.js"></script>
<script src="js/translations.js"></script>
```

---

## Krok 4 — `brands/luvaq/index.html` (nowy plik)

Skopiuj `brands/flowair/index.html`, zmień:
1. `<title>` → `LUVAQ GLT — Kalkulator Modbus`
2. Ścieżki CSS i JS — podmień `brands/flowair/` na `brands/luvaq/` (dotyczy root index.html —
   dla brands/luvaq/index.html ścieżki pozostają relatywne jak w brands/flowair/index.html)
3. Zawartość `<select id="controllerType">` — brand.js zrobi filtrowanie,
   ale dla porządku pozostaw wszystkie opcje (app.js je ukryje dynamicznie)

Plik `brands/luvaq/index.html` jest identyczny z `brands/flowair/index.html`
poza `<title>` i wstawionym brand.js.

---

## Krok 5 — `shared/js/app.js`: dodaj obsługę BRAND_CONFIG

### 5a — Pomocnicza funkcja (dodaj na początku pliku, po linii z `let mboxRowCount = 0;`):

```js
// Zwraca aktywną konfigurację marki.
// Jeśli brand.js nie został załadowany, zwraca domyślną konfigurację Flowair.
function getBrand() {
  return window.BRAND_CONFIG || {
    brandName: 'Flowair BMS',
    controllers: null,
    controllerLabels: null,
    devices: null,
    deviceAliases: {},
    languages: ['pl', 'en'],
    defaultLang: 'pl',
  };
}

// Zwraca wyświetlaną nazwę urządzenia (alias lub oryginalną).
function deviceDisplayName(originalName) {
  const aliases = getBrand().deviceAliases || {};
  return aliases[originalName] || originalName;
}

// Sprawdza czy urządzenie jest dostępne dla aktywnej marki.
function isBrandDevice(originalName) {
  const whitelist = getBrand().devices;
  if (!whitelist) return true; // brak filtrowania
  return whitelist.includes(originalName);
}
```

### 5b — Inicjalizacja marki przy starcie (dodaj w DOMContentLoaded, przed istniejącym kodem inicjalizacji):

Znajdź w `shared/js/app.js` fragment gdzie zaczyna się `DOMContentLoaded` (szukaj `addEventListener('DOMContentLoaded'`).
Dodaj wywołanie `initBrand()` jako pierwsze w tym handlerze:

```js
// Na początku DOMContentLoaded (przed istniejącą inicjalizacją):
initBrand();
```

Oraz definicja funkcji `initBrand` (dodaj obok `getBrand()`):

```js
// Stosuje konfigurację marki: filtruje sterowniki, ustawia język domyślny.
function initBrand() {
  const brand = getBrand();

  // --- Filtrowanie i etykiety sterowników ---
  const select = document.getElementById('controllerType');
  if (select) {
    const allowedControllers = brand.controllers; // null = wszystkie
    const labels = brand.controllerLabels || {};

    Array.from(select.options).forEach(opt => {
      // Filtrowanie
      if (allowedControllers && !allowedControllers.includes(opt.value)) {
        opt.remove();
        return;
      }
      // Etykiety niestandardowe
      if (labels[opt.value]) {
        const lbl = labels[opt.value];
        // Może być string lub obiekt { pl, en, de }
        if (typeof lbl === 'string') {
          opt.textContent = lbl;
          opt.removeAttribute('data-i18n'); // wyłącz nadpisywanie przez i18n
        } else {
          // Obiekt z tłumaczeniami — zapisz jako dataset, i18n użyje go
          opt.dataset.brandLabel = JSON.stringify(lbl);
        }
      }
    });
  }

  // --- Domyślny język ---
  const savedLang = localStorage.getItem('lang');
  const allowedLangs = brand.languages || ['pl', 'en'];
  if (!savedLang || !allowedLangs.includes(savedLang)) {
    // Ustaw domyślny język marki jeśli zapisany nie jest dozwolony
    localStorage.setItem('lang', brand.defaultLang || allowedLangs[0]);
  }

  // --- Filtrowanie listy języków w UI ---
  const langSelect = document.getElementById('lang-select');
  if (langSelect) {
    Array.from(langSelect.options).forEach(opt => {
      if (!allowedLangs.includes(opt.value)) opt.remove();
    });
  }
}
```

### 5c — Filtrowanie urządzeń w listach wyboru

W `shared/js/app.js` znajdź wszystkie miejsca gdzie urządzenia są filtrowane
i dodawane do `<select>`. Szukaj wzorca `.filter(name =>` przy budowaniu list DRV.

**Miejsce 1** (lista urządzeń DRV — bezpośrednio, ~linia 505):

```js
// Znajdź:
.filter(name => !devices[name].tbox_zone_only && !name.includes('CUBE'))

// Zastąp:
.filter(name => !devices[name].tbox_zone_only && !name.includes('CUBE') && isBrandDevice(name))
```

**Miejsce 2** (lista urządzeń T-box Zone, ~linia 517):

```js
// Znajdź:
.filter(name => isTboxZone || !devices[name].tbox_zone_only)

// Zastąp:
.filter(name => (isTboxZone || !devices[name].tbox_zone_only) && isBrandDevice(name))
```

**Miejsce 3** — po znalezieniu nazwy i wstawieniu do `<option>`, użyj `deviceDisplayName()`:

Znajdź wszystkie miejsca gdzie `option.textContent = name` lub `option.text = name`
(budowanie opcji urządzenia w select) i zmień na:

```js
option.textContent = deviceDisplayName(name);
option.dataset.originalName = name; // zachowaj oryginał do lookupów
```

> ⚠️ Uwaga: po tej zmianie wszędzie gdzie pobierasz nazwę urządzenia z `<option>.value`
> lub `.textContent` do lookupów w DEVICES_DATA — musisz użyć `option.dataset.originalName`
> zamiast `option.textContent`. Sprawdź funkcje renderujące (`renderTbox`, `renderTboxZone`,
> `showDrvResults` itp.) i popraw lookups.

---

## Krok 6 — `brands/luvaq/js/devices-data.js` (tymczasowy, 3 urządzenia)

Skrypt budujący devices-data.js dla LUVAQ (uruchom z roota projektu):

```python
python3 << 'EOF'
import json, os

LUVAQ_DEVICES = ['drv_m.json', 'drv_slim.json', 'drv_el.json']  # drv_lh_hk.json doda TASK_073

devices = {}
for fname in LUVAQ_DEVICES:
    with open(f'devices/{fname}', encoding='utf-8') as f:
        d = json.load(f)
    devices[d['name']] = d

output = 'const DEVICES_DATA = ' + json.dumps(devices, ensure_ascii=False, indent=2) + ';\n'
with open('brands/luvaq/js/devices-data.js', 'w', encoding='utf-8') as f:
    f.write(output)
print('LUVAQ devices-data.js OK:', list(devices.keys()))
EOF
```

---

## Krok 7 — Zaktualizuj `sync.py`

Dodaj komentarz że `brand.js` i `devices-data.js` **nie są synchronizowane** (brand-specific):

```python
# brand.js i devices-data.js są brand-specific — NIE kopiuj ich z shared/
# Synchronizowane są tylko: app.js, calculator.js
```

---

## Weryfikacja

### Flowair (otwórz `index.html` lokalnie):
- Wszystkie sterowniki dostępne (T-box, T-box Zone, M-box, HMI WiFi, DRV, Cube)
- Wszystkie urządzenia widoczne
- Domyślny język: PL

### LUVAQ (otwórz `brands/luvaq/index.html` lokalnie):
- Tylko dwa sterowniki: `SMART CONTROL 2.1` i `SCVM (bezpośrednio)`
- Lista urządzeń: tylko `LH Style`, `Elypse`, `LH Electra`
- Domyślny język: DE (lub EN jeśli DE nie zaimplementowane jeszcze w TASK_072)
- Kalkulator działa poprawnie dla T-box Zone z LH Style

---

## Commit

```
feat: brand config mechanism — BRAND_CONFIG filters controllers and devices per brand
```
