# TASK_084 — LUVAQ: LH Electra→Electro, nowe urządzenia LH Premium Style i Factory

> Zmiany tylko w `brands/luvaq/` — nie dotykamy plików Flowair.

---

## Krok 1 — brand.js: zmiana nazwy + nowe urządzenia

**Plik:** `brands/luvaq/js/brand.js`

```js
// Znajdź:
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

// Zastąp:
  devices: [
    'LEO EC (DRV M)',
    'LH Premium Style',
    'SLIM (DRV SLIM)',
    'Factory',
    'LEO EL (DRV EL)',
    'LH Design (DRV LH HK)',
  ],

  // Aliasy — wyświetlana nazwa w UI
  deviceAliases: {
    'LEO EC (DRV M)':        'LH Style',
    'LH Premium Style':      'LH Premium Style',
    'SLIM (DRV SLIM)':       'Elypse',
    'Factory':               'Factory',
    'LEO EL (DRV EL)':       'LH Electro',
    'LH Design (DRV LH HK)':'LH Design',
  },
```

---

## Krok 2 — utwórz nowe pliki JSON urządzeń (Python)

Uruchom z katalogu głównego projektu. Skrypt kopiuje źródłowe JSONy (już z tłumaczeniami DE z TASK_078) i ustawia nową nazwę / priorytet.

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""TASK_084 — tworzy JSON dla LH Premium Style i Factory."""
import json, copy

# ── LH Premium Style (klon LH Style = drv_m.json) ────────────────────────────
with open('devices/drv_m.json', encoding='utf-8') as f:
    drv_m = json.load(f)

premium = copy.deepcopy(drv_m)
premium['name'] = 'LH Premium Style'
premium['group_priority'] = 7   # pomocniczy, LUVAQ używa własnej kolejności

with open('brands/luvaq/devices/drv_m_premium.json', 'w', encoding='utf-8') as f:
    json.dump(premium, f, ensure_ascii=False, indent=2)
print('Created: brands/luvaq/devices/drv_m_premium.json')

# ── Factory (klon Elypse = drv_slim.json) ────────────────────────────────────
with open('devices/drv_slim.json', encoding='utf-8') as f:
    drv_slim = json.load(f)

factory = copy.deepcopy(drv_slim)
factory['name'] = 'Factory'
factory['group_priority'] = 16  # pomocniczy, LUVAQ używa własnej kolejności

with open('brands/luvaq/devices/drv_slim_factory.json', 'w', encoding='utf-8') as f:
    json.dump(factory, f, ensure_ascii=False, indent=2)
print('Created: brands/luvaq/devices/drv_slim_factory.json')
```

---

## Krok 3 — przebuduj LUVAQ devices-data.js

Skrypt używa własnej mapy kolejności (LUVAQ_ORDER) zamiast `group_priority` z pliku,
bo LEO EL ma priority=9 (< SLIM=15), a w LUVAQ ma być PO Elypse i Factory.

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""TASK_084 — rebuild LUVAQ devices-data.js z własną kolejnością."""
import json, os

# Żądana kolejność urządzeń w LUVAQ
LUVAQ_ORDER = {
    'LEO EC (DRV M)':        1,
    'LH Premium Style':      2,
    'SLIM (DRV SLIM)':       3,
    'Factory':               4,
    'LEO EL (DRV EL)':       5,
    'LH Design (DRV LH HK)':6,
}

# Whitelist — tylko urządzenia widoczne w LUVAQ
LUVAQ_DEVICES = set(LUVAQ_ORDER.keys())

devices = {}

# Shared devices/ (tylko te z whitelist)
for fname in sorted(os.listdir('devices')):
    if not fname.endswith('.json') or fname == '_schema.json':
        continue
    with open(f'devices/{fname}', encoding='utf-8') as f:
        d = json.load(f)
    if d['name'] in LUVAQ_DEVICES:
        devices[d['name']] = d

# LUVAQ-specific devices
luvaq_dir = 'brands/luvaq/devices'
if os.path.isdir(luvaq_dir):
    for fname in sorted(os.listdir(luvaq_dir)):
        if not fname.endswith('.json'):
            continue
        with open(f'{luvaq_dir}/{fname}', encoding='utf-8') as f:
            d = json.load(f)
        devices[d['name']] = d

# Sortuj wg LUVAQ_ORDER (fallback: group_priority z pliku)
devices_sorted = dict(sorted(
    devices.items(),
    key=lambda x: LUVAQ_ORDER.get(x[0], x[1].get('group_priority', 99))
))

output = 'const DEVICES_DATA = ' + json.dumps(devices_sorted, ensure_ascii=False, indent=2) + ';\n'
with open('brands/luvaq/js/devices-data.js', 'w', encoding='utf-8') as f:
    f.write(output)
print('LUVAQ devices-data.js rebuilt OK')
print('Devices order:', list(devices_sorted.keys()))
```

---

## Weryfikacja

1. LUVAQ → SCVM (direkt) → dropdown urządzeń:
   - LH Style / **LH Premium Style** / Elypse / **Factory** / **LH Electro** / LH Design
2. LUVAQ → SMART CONTROL 2.1 → Berechnen dla LH Premium Style → rejestry identyczne jak LH Style
3. LUVAQ → Berechnen dla Factory → rejestry identyczne jak Elypse
4. "LH Electra" nie pojawia się nigdzie → zastąpione przez "LH Electro"

---

## Commit

```
feat: LUVAQ add LH Premium Style + Factory, rename LH Electra→Electro
```
