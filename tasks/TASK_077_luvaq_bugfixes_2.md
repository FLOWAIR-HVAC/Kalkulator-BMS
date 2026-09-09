# TASK_077 — LUVAQ: dropdown arrow, logo SVG, diagram/params DE, device aliases, register DE

> Zmiany w `shared/js/` → uruchom `python3 sync.py` po wykonaniu.
> Zmiany w `brands/luvaq/css/style.css` i `brands/luvaq/index.html` — tylko LUVAQ.

---

## Bug 1 — Brak strzałki w dropdown (select)

**Plik:** `brands/luvaq/css/style.css`

CSS ma `appearance: none` — usuwa natywną strzałkę. Dodaj ją ręcznie jako SVG background.

```css
/* Znajdź: */
select, input[type="number"] {
  border: 1px solid #d0d4d6;
  padding: 7px 10px;
  font-size: 13px;
  font-family: inherit;
  background: #fff;
  color: #1a1a1a;
  min-width: 160px;
  outline: none;
  appearance: none;
  -webkit-appearance: none;
  transition: border-color 0.15s;
}

/* Zastąp: */
select, input[type="number"] {
  border: 1px solid #d0d4d6;
  padding: 7px 10px;
  font-size: 13px;
  font-family: inherit;
  background: #fff;
  color: #1a1a1a;
  min-width: 160px;
  outline: none;
  appearance: none;
  -webkit-appearance: none;
  transition: border-color 0.15s;
}

select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23373A3B' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  padding-right: 30px;
}
```

---

## Bug 2 — Logo SVG zamiast PNG

Logo SVG już skopiowane do `brands/luvaq/img/luvaq_logo.svg`.

**Plik:** `brands/luvaq/index.html`

```html
<!-- Znajdź: -->
      <img src="img/luvaq_logo.png"
           alt="LUVAQ — Passion for Air"
           class="luvaq-logo"
           style="display:block;">

<!-- Zastąp: -->
      <img src="img/luvaq_logo.svg"
           alt="LUVAQ — Passion for Air"
           class="luvaq-logo"
           style="display:block;">
```

---

## Bug 3 — Diagram blokowy w tutorialu nie jest przetłumaczony (DE/EN)

**Plik:** `shared/js/app.js`

Funkcja `buildTutorialDiagram` ma hardcoded polski tekst: "BMS MASTER", "Urządz. 1",
"DRV", "połączenie bezpośrednie". Dla LUVAQ: "BMS MASTER" → "GLT MASTER",
"DRV" → "SCVM". Dla DE/EN: tłumaczenia etykiet.

```js
// Znajdź całą funkcję (od linii: function buildTutorialDiagram(type) {)
// i zastąp jej zawartość:

function buildTutorialDiagram(type) {
  const isLuvaq = !!getBrand().controllers; // Flowair ma null, LUVAQ ma tablicę

  // Etykiety lokalizowane
  const masterLabel = isLuvaq ? 'GLT MASTER' : 'BMS MASTER';
  const device1 = currentLang === 'de' ? 'Gerät 1' : currentLang === 'en' ? 'Device 1' : 'Urządz. 1';
  const device2 = currentLang === 'de' ? 'Gerät 2' : currentLang === 'en' ? 'Device 2' : 'Urządz. 2';
  const directConn = currentLang === 'de' ? 'Direktverbindung'
    : currentLang === 'en' ? 'Direct connection'
    : 'połączenie bezpośrednie';

  // Etykieta DRV — dla LUVAQ użyj nazwy z brand.js (np. "SCVM"), dla Flowair "DRV"
  const drvLbl = (() => {
    const lbl = (getBrand().controllerLabels || {})['drv'];
    if (!lbl) return 'DRV';
    return (typeof lbl === 'string') ? lbl : (lbl[currentLang] || lbl['en'] || 'DRV');
  })();

  if (type === 'tbox' || type === 'tbox_zone') {
    const zone     = type === 'tbox_zone';
    const ctrlLbl  = zone
      ? (() => {
          const lbl = (getBrand().controllerLabels || {})['tbox_zone'];
          return lbl ? (typeof lbl === 'string' ? lbl : 'T-box Zone') : 'T-box Zone';
        })()
      : 'T-box';
    const mainY    = zone ? 58 : 52;
    const mainSize = zone ? 7.5 : 9;
    const modeSpan = zone
      ? ''
      : `<tspan x="92" dy="11" font-size="6.5" fill="#1a5a6a">Single/Group</tspan>`;
    return `<svg viewBox="0 0 200 120" width="200" height="120" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="41" width="44" height="34" fill="#f7fbfc" stroke="#afd2db" stroke-width="1"/>
      <text text-anchor="middle" font-family="Saira,Poppins,sans-serif" fill="#000" font-weight="600"><tspan x="23" y="49" font-size="8">${masterLabel.split(' ')[0]}</tspan><tspan x="23" dy="11" font-size="8">${masterLabel.split(' ')[1] || ''}</tspan></text>
      <text x="23" y="71" text-anchor="middle" font-size="6.5" font-family="Saira,Poppins,sans-serif" fill="#878787">RS485</text>
      <line x1="45" y1="58" x2="65" y2="58" stroke="#afd2db" stroke-width="1.2" stroke-dasharray="4,2"/>
      <rect x="65" y="40" width="54" height="36" fill="#afd2db" stroke="#7abfcc" stroke-width="1"/>
      <text text-anchor="middle" font-family="Saira,Poppins,sans-serif" fill="#0d3d4a">
        <tspan x="92" y="${mainY}" font-size="${mainSize}" font-weight="600">${ctrlLbl}</tspan>${modeSpan}
      </text>
      <line x1="119" y1="58" x2="139" y2="58" stroke="#afd2db" stroke-width="1.2" stroke-dasharray="4,2"/>
      <text x="145" y="47" text-anchor="middle" font-size="6.5" font-family="Saira,Poppins,sans-serif" fill="#878787">RS485</text>
      <rect x="139" y="49" width="55" height="18" fill="#f2f2f2" stroke="#bbb" stroke-width="1"/>
      <text x="166" y="58" text-anchor="middle" dominant-baseline="middle" font-size="7.5" font-family="Saira,Poppins,sans-serif" fill="#333">${device1}</text>
      <line x1="166" y1="67" x2="166" y2="75" stroke="#ccc" stroke-width="1" stroke-dasharray="3,2"/>
      <rect x="139" y="75" width="55" height="18" fill="#f2f2f2" stroke="#bbb" stroke-width="1"/>
      <text x="166" y="84" text-anchor="middle" dominant-baseline="middle" font-size="7.5" font-family="Saira,Poppins,sans-serif" fill="#333">${device2}</text>
      <line x1="166" y1="93" x2="166" y2="100" stroke="#ccc" stroke-width="1.2" stroke-dasharray="2,2"/>
      <text x="166" y="111" text-anchor="middle" font-size="10" font-family="Saira,Poppins,sans-serif" fill="#aaa">···</text>
    </svg>`;
  }

  if (type === 'mbox') {
    return `<svg viewBox="0 0 200 120" width="200" height="120" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="38" width="44" height="42" fill="#f7fbfc" stroke="#afd2db" stroke-width="1"/>
      <text text-anchor="middle" font-family="Saira,Poppins,sans-serif" fill="#000" font-weight="600"><tspan x="23" y="51" font-size="8">${masterLabel.split(' ')[0]}</tspan><tspan x="23" dy="11" font-size="8">${masterLabel.split(' ')[1] || ''}</tspan></text>
      <text x="23" y="72" text-anchor="middle" font-size="6.5" font-family="Saira,Poppins,sans-serif" fill="#878787">Modbus TCP</text>
      <line x1="45" y1="59" x2="65" y2="59" stroke="#a3c1a3" stroke-width="1.2" stroke-dasharray="4,2"/>
      <rect x="65" y="40" width="50" height="36" fill="#afd2db" stroke="#7abfcc" stroke-width="1"/>
      <text x="90" y="58" text-anchor="middle" dominant-baseline="middle" font-size="9" font-family="Saira,Poppins,sans-serif" fill="#0d3d4a" font-weight="600">M-box</text>
      <line x1="115" y1="58" x2="135" y2="58" stroke="#afd2db" stroke-width="1.2" stroke-dasharray="4,2"/>
      <text x="141" y="47" text-anchor="middle" font-size="6.5" font-family="Saira,Poppins,sans-serif" fill="#878787">RS485</text>
      <rect x="135" y="49" width="55" height="18" fill="#f2f2f2" stroke="#bbb" stroke-width="1"/>
      <text x="162" y="58" text-anchor="middle" dominant-baseline="middle" font-size="7.5" font-family="Saira,Poppins,sans-serif" fill="#333">${device1}</text>
      <line x1="162" y1="67" x2="162" y2="75" stroke="#ccc" stroke-width="1" stroke-dasharray="3,2"/>
      <rect x="135" y="75" width="55" height="18" fill="#f2f2f2" stroke="#bbb" stroke-width="1"/>
      <text x="162" y="84" text-anchor="middle" dominant-baseline="middle" font-size="7.5" font-family="Saira,Poppins,sans-serif" fill="#333">${device2}</text>
      <line x1="162" y1="93" x2="162" y2="100" stroke="#ccc" stroke-width="1.2" stroke-dasharray="2,2"/>
      <text x="162" y="111" text-anchor="middle" font-size="10" font-family="Saira,Poppins,sans-serif" fill="#aaa">···</text>
    </svg>`;
  }

  if (type === 'cube_direct') {
    return `<svg viewBox="0 0 200 120" width="200" height="120" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="38" width="44" height="44" fill="#f7fbfc" stroke="#afd2db" stroke-width="1"/>
      <text text-anchor="middle" font-family="Saira,Poppins,sans-serif" fill="#000" font-weight="600"><tspan x="23" y="47" font-size="8">${masterLabel.split(' ')[0]}</tspan><tspan x="23" dy="10" font-size="8">${masterLabel.split(' ')[1] || ''}</tspan></text>
      <text x="23" y="69" text-anchor="middle" font-size="6" font-family="Saira,Poppins,sans-serif" fill="#878787">RTU/TCP/</text>
      <text x="23" y="77" text-anchor="middle" font-size="6" font-family="Saira,Poppins,sans-serif" fill="#878787">BACnet</text>
      <line x1="45" y1="60" x2="80" y2="60" stroke="#afd2db" stroke-width="1.2" stroke-dasharray="4,2"/>
      <rect x="80" y="38" width="110" height="44" fill="#afd2db" stroke="#7abfcc" stroke-width="1"/>
      <text text-anchor="middle" font-family="Saira,Poppins,sans-serif" fill="#0d3d4a">
        <tspan x="135" y="57" font-size="9" font-weight="600">Cube</tspan>
        <tspan x="135" dy="12" font-size="7">${directConn}</tspan>
      </text>
    </svg>`;
  }

  if (type === 'drv') {
    return `<svg viewBox="0 0 200 100" width="200" height="100" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="33" width="50" height="34" fill="#f7fbfc" stroke="#afd2db" stroke-width="1"/>
      <text text-anchor="middle" font-family="Saira,Poppins,sans-serif" fill="#000" font-weight="600"><tspan x="30" y="42" font-size="8">${masterLabel.split(' ')[0]}</tspan><tspan x="30" dy="11" font-size="8">${masterLabel.split(' ')[1] || ''}</tspan></text>
      <text x="30" y="63" text-anchor="middle" font-size="6.5" font-family="Saira,Poppins,sans-serif" fill="#878787">RS485</text>
      <line x1="55" y1="50" x2="80" y2="50" stroke="#afd2db" stroke-width="1.2" stroke-dasharray="4,2"/>
      <rect x="80" y="28" width="110" height="44" fill="#afd2db" stroke="#7abfcc" stroke-width="1"/>
      <text text-anchor="middle" font-family="Saira,Poppins,sans-serif" fill="#0d3d4a">
        <tspan x="135" y="46" font-size="9" font-weight="600">${drvLbl}</tspan>
        <tspan x="135" dy="12" font-size="7">${directConn}</tspan>
      </text>
    </svg>`;
  }

  /* HMI Wi-Fi — bez zmian, pomijamy */
  return '';
}
```

> ⚠️ Uwaga: masterLabel.split(' ') działa dla "BMS MASTER" (2 wyrazy) i "GLT MASTER" (2 wyrazy).
> Dla jednowyrazowych nazw drugi `<tspan>` będzie pusty — to nie powoduje błędu.

---

## Bug 4 — Parametry transmisji w tutorialu nie są przetłumaczone na DE

**Plik:** `shared/js/app.js` — dodaj blok `de` do `TUTORIAL_DATA` dla `tbox_zone` i `drv`.

### tbox_zone — dodaj blok `de` po bloku `en:`

```js
// Znajdź (koniec bloku en dla tbox_zone):
    en: {
      name: 'T-box Zone',
      desc: 'T-box Zone controller with zone-based group control of devices. Communicates with the BMS via Modbus RTU.',
      params: [
        ['Standard',  'RS485'],
        ['Baudrate',  '9600, 19200, 38400, 57600, 76800, 115200, 230400'],
        ['Data bits', '8'],
        ['Parity',    'Even; None; Odd'],
        ['Stop bits', '1; 2'],
        ['Data type', 'Unsigned Int16 (if not stated otherwise)'],
        ['Modbus functions', '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
  },

// Zastąp (dodaj blok de przed zamknięciem }):
    en: {
      name: 'T-box Zone',
      desc: 'T-box Zone controller with zone-based group control of devices. Communicates with the BMS via Modbus RTU.',
      params: [
        ['Standard',  'RS485'],
        ['Baudrate',  '9600, 19200, 38400, 57600, 76800, 115200, 230400'],
        ['Data bits', '8'],
        ['Parity',    'Even; None; Odd'],
        ['Stop bits', '1; 2'],
        ['Data type', 'Unsigned Int16 (if not stated otherwise)'],
        ['Modbus functions', '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
    de: {
      name: 'SMART CONTROL 2.1',
      desc: 'SMART CONTROL 2.1 Steuerung für zonale Steuerung von Gerätegruppen. Kommunikation mit dem GLT-System über Modbus RTU (RS485).',
      params: [
        ['Standard',            'RS485'],
        ['Übertragungsrate',    '9600, 19200, 38400, 57600, 76800, 115200, 230400'],
        ['Datenbits',           '8'],
        ['Parität',             'Even; None; Odd'],
        ['Stoppbits',           '1; 2'],
        ['Datentyp',            'Unsigned Int16 (sofern nicht anders angegeben)'],
        ['Modbus-Funktionen',   '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
  },
```

### drv — dodaj blok `de` po bloku `en:`

```js
// Znajdź (koniec bloku en dla drv):
    en: {
      name: 'DRV (direct)',
      desc: 'Direct BMS-to-DRV connection via Modbus RTU (RS485). Bypasses the intermediate controller (T-box, M-box). Each DRV unit has its own Modbus register map.',
      params: [
        ['Standard',   'RS485'],
        ['Protocol',   'Modbus RTU'],
        ['Baudrate',   '38400'],
        ['Parity',     'Even'],
        ['Data bits',  '8'],
        ['Stop bits',  '1'],
        ['Modbus functions', '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
  },

// Zastąp:
    en: {
      name: 'DRV (direct)',
      desc: 'Direct BMS-to-DRV connection via Modbus RTU (RS485). Bypasses the intermediate controller (T-box, M-box). Each DRV unit has its own Modbus register map.',
      params: [
        ['Standard',   'RS485'],
        ['Protocol',   'Modbus RTU'],
        ['Baudrate',   '38400'],
        ['Parity',     'Even'],
        ['Data bits',  '8'],
        ['Stop bits',  '1'],
        ['Modbus functions', '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
    de: {
      name: 'SCVM (direkt)',
      desc: 'Direkte Verbindung des SCVM-Reglers mit dem GLT-System über Modbus RTU (RS485). Kein Zwischensteuergerät erforderlich. Jedes SCVM-Gerät hat eine eigene Modbus-Registerkarte.',
      params: [
        ['Standard',          'RS485'],
        ['Protokoll',         'Modbus RTU'],
        ['Übertragungsrate',  '38400'],
        ['Parität',           'Even'],
        ['Datenbits',         '8'],
        ['Stoppbits',         '1'],
        ['Modbus-Funktionen', '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
  },
```

---

## Bug 5 — Opisy rejestrów w DE są po angielsku — infrastruktura `_de`

### Krok 5a — `shared/js/calculator.js`

Zmień logikę wyboru języka z binarnej (pl/en) na trójkową (pl/de/en):

```js
// Znajdź:
    const regValues = (currentLang !== 'pl' && reg.values_en) ? reg.values_en : reg.values;

// Zastąp:
    const regValues = currentLang === 'pl'  ? reg.values
      : currentLang === 'de' && reg.values_de ? reg.values_de
      : reg.values_en ?? reg.values;
```

```js
// Znajdź:
    const desc = (currentLang !== 'pl' && reg.description_en) ? reg.description_en : reg.description;

// Zastąp:
    const desc = currentLang === 'pl'  ? reg.description
      : currentLang === 'de' && reg.description_de ? reg.description_de
      : reg.description_en ?? reg.description;
```

### Krok 5b — dodaj `_de` do JSON-ów 4 urządzeń LUVAQ

Uruchom poniższy skrypt z roota projektu. Dodaje `description_de` = kopia `description_en`
jako punkt startowy — **do uzupełnienia docelowymi tłumaczeniami**:

```python
python3 << 'EOF'
import json, os

FILES = [
    'devices/drv_m.json',
    'devices/drv_slim.json',
    'devices/drv_el.json',
    'brands/luvaq/devices/drv_lh_hk.json',
]

def seed_de(reg_list):
    for reg in reg_list:
        if 'description_en' in reg and 'description_de' not in reg:
            reg['description_de'] = reg['description_en']
        if 'values_en' in reg and 'values_de' not in reg:
            reg['values_de'] = dict(reg['values_en'])

for fpath in FILES:
    with open(fpath, encoding='utf-8') as f:
        d = json.load(f)
    for key in ['input_registers', 'holding_registers_single',
                'holding_registers_group', 'holding_registers_zone']:
        seed_de(d.get(key, []))
    with open(fpath, 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, indent=2)
    print(f'Updated: {fpath}')

print('DE placeholder fields added OK — review and translate!')
EOF
```

> Po uruchomieniu skryptu walidacja JSON:
> ```
> python3 -c "import json,os; [json.load(open(f'devices/{f}')) for f in os.listdir('devices') if f.endswith('.json') and f != '_schema.json']; print('JSON OK')"
> ```
> Potem przebuduj `brands/luvaq/js/devices-data.js` skryptem z CLAUDE.md (sekcja LUVAQ — czyta też `brands/luvaq/devices/`).

---

## Bug 6 — T-box Zone / T-box: nazwa urządzenia w nagłówku wyników ignoruje alias LUVAQ

**Plik:** `shared/js/app.js` — trzy miejsca gdzie `name` trafia do `<h3>` w nagłówku bloku wynikowego.

### Miejsce 1 — renderTbox, blok IR/HR pojedynczego urządzenia (~linia 1523)

```js
// Znajdź:
    header.innerHTML = `
      <h3>${name}</h3>
      <span class="badge">${mode === 'group'
        ? t('block.addr_modbus_grp', addr, groupNum)
        : t('block.addr_modbus', addr)}</span>
    `;

// Zastąp:
    header.innerHTML = `
      <h3>${deviceDisplayName(name)}</h3>
      <span class="badge">${mode === 'group'
        ? t('block.addr_modbus_grp', addr, groupNum)
        : t('block.addr_modbus', addr)}</span>
    `;
```

### Miejsce 2 — renderTbox, blok HR grupowych (~linia 1565)

```js
// Znajdź:
      header.innerHTML = `<h3>${name}</h3><span class="badge">${t('block.group_badge', groupNum)}</span>`;

// Zastąp:
      header.innerHTML = `<h3>${deviceDisplayName(name)}</h3><span class="badge">${t('block.group_badge', groupNum)}</span>`;
```

### Miejsce 3 — renderTboxZone, blok urządzenia w strefie (~linia 1655)

```js
// Znajdź:
    header.innerHTML = `
      <h3>${name}</h3>
      <span class="badge">${t('block.addr_zone', addr, zone)}</span>
    `;

// Zastąp:
    header.innerHTML = `
      <h3>${deviceDisplayName(name)}</h3>
      <span class="badge">${t('block.addr_zone', addr, zone)}</span>
    `;
```

---

## Po wykonaniu wszystkich zmian

```bash
python3 sync.py
```

Przebuduj też `brands/luvaq/js/devices-data.js` po zmianach w JSON-ach (Bug 5b):

```python
python3 << 'EOF'
import json, os

LUVAQ_FILES = ['drv_m.json', 'drv_slim.json', 'drv_el.json']
devices = {}
for fname in LUVAQ_FILES:
    with open(f'devices/{fname}', encoding='utf-8') as f:
        d = json.load(f)
    devices[d['name']] = d
with open('brands/luvaq/devices/drv_lh_hk.json', encoding='utf-8') as f:
    d = json.load(f)
devices[d['name']] = d
devices_sorted = dict(sorted(devices.items(), key=lambda x: x[1].get('group_priority', 99)))
output = 'const DEVICES_DATA = ' + json.dumps(devices_sorted, ensure_ascii=False, indent=2) + ';\n'
with open('brands/luvaq/js/devices-data.js', 'w', encoding='utf-8') as f:
    f.write(output)
print('LUVAQ devices-data.js rebuilt OK')
EOF
```

---

## Weryfikacja

1. Dropdown sterownika i urządzenia → widoczna strzałka ▼ po prawej
2. Logo w headerze → SVG (bez pikselizacji)
3. SMART CONTROL 2.1, DE → tutorial diagram: "GLT MASTER", "Gerät 1/2"
4. SCVM (direkt), DE → tutorial diagram: "GLT MASTER", "SCVM", "Direktverbindung"
5. Tutorial params w DE → nazwy po niemiecku (Übertragungsrate, Datenbits itp.)
6. SMART CONTROL 2.1, LH Style → nagłówek bloku wynikowego: "LH Style" (nie "LEO EC (DRV M)")
7. SCVM (direkt), Elypse → nagłówek: "Elypse" (nie "SLIM (DRV SLIM)")

---

## Commit

```
feat: LUVAQ dropdown arrow, SVG logo, diagram/params DE, device aliases in results, register _de support
```
