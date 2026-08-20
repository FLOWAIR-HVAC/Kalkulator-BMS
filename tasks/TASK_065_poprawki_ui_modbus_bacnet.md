# TASK_065 — Poprawki: tłumaczenia dropdown, kody funkcji Modbus, ROBUR rename, BACnet, OXEN EL, LEO AC Zone

## Cel

Wdrożenie 6 poprawek zgłoszonych po miesięcznym wdrożeniu kalkulatora:
1. Przetłumaczenie „bezpośrednio" → „direct" w dropdown (DRV, Cube)
2. Dodanie kodów funkcji Modbus do samouczka wszystkich sterowników
3. Zmiana nazw ROBUR R NEXT → ROBUR NEXT-R oraz ROBUR R KM NEXT → ROBUR NEXT-R KM
4. Cube BACnet: usunięcie kolumny Instance, dodanie brakujących obiektów z dokumentacji
5. Dodanie urządzenia OXEN EL (DRV OXEN EL)
6. LEO AC T-box Zone: uzupełnienie holding_registers_zone + renderowanie dynamiczne

> Wykonuj zmiany w podanej kolejności. Po każdej sekcji JSON uruchom walidację.

---

## Zmiana 1 — `frontend/js/translations.js`: dodaj klucze dla nazw dropdown

### Sekcja PL (po linii z `'reg.deviceid'`)

Znajdź:
```js
    'reg.deviceid':     'Identyfikator typu urządzenia (software type, lista w rozdz. 2.1 dokumentacji)',

    /* Komunikaty błędów */
```

Zastąp:
```js
    'reg.deviceid':     'Identyfikator typu urządzenia (software type, lista w rozdz. 2.1 dokumentacji)',

    /* Nazwy sterowników w dropdown */
    'ctrl.drv_direct':  'DRV (bezpośrednio)',
    'ctrl.cube_direct': 'Cube (bezpośrednio)',

    /* Komunikaty błędów */
```

### Sekcja EN (po linii z `'reg.deviceid'` w sekcji angielskiej)

Znajdź:
```js
    'reg.deviceid':     'Device type identifier (software type, see chapter 2.1 of documentation)',
```
(ta linia jest w sekcji EN — otoczona angielskimi kluczami)

Zastąp:
```js
    'reg.deviceid':     'Device type identifier (software type, see chapter 2.1 of documentation)',

    /* Controller dropdown names */
    'ctrl.drv_direct':  'DRV (direct)',
    'ctrl.cube_direct': 'Cube (direct)',
```

---

## Zmiana 2 — `frontend/index.html`: dodaj `data-i18n` do opcji dropdown

Znajdź:
```html
<option value="drv">DRV (bezpośrednio)</option>
```

Zastąp:
```html
<option value="drv" data-i18n="ctrl.drv_direct">DRV (bezpośrednio)</option>
```

Znajdź:
```html
<option value="cube_direct">Cube (bezpośrednio)</option>
```

Zastąp:
```html
<option value="cube_direct" data-i18n="ctrl.cube_direct">Cube (bezpośrednio)</option>
```

---

## Zmiana 3 — `frontend/js/app.js`: kody funkcji Modbus w TUTORIAL_DATA

Dla każdego sterownika dodaj jeden wiersz do tablicy `params` — w obu wersjach językowych (PL i EN).

### 3a. T-box — sekcja PL

Znajdź:
```js
        ['Typ danych',          'Unsigned Int16 (o ile nie zaznaczono inaczej)'],
      ],
      modes: [
        ['Single mode', 'Indywidualne sterowanie każdym urządzeniem. Ustawienia T-boxa są zablokowane
```

Zastąp:
```js
        ['Typ danych',          'Unsigned Int16 (o ile nie zaznaczono inaczej)'],
        ['Funkcje Modbus',      '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [
        ['Single mode', 'Indywidualne sterowanie każdym urządzeniem. Ustawienia T-boxa są zablokowane
```

### 3b. T-box — sekcja EN

Znajdź:
```js
        ['Data type',  'Unsigned Int16 (if not stated otherwise)'],
      ],
      modes: [
        ['Single mode', 'Individual control of each device. T-box settings are locked
```

Zastąp:
```js
        ['Data type',  'Unsigned Int16 (if not stated otherwise)'],
        ['Modbus functions', '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [
        ['Single mode', 'Individual control of each device. T-box settings are locked
```

### 3c. T-box Zone — sekcja PL

Znajdź:
```js
        ['Bity stopu',          '1; 2'],
        ['Typ danych',          'Unsigned Int16 (o ile nie zaznaczono inaczej)'],
      ],
      modes: [],
    },
    en: {
      name: 'T-box Zone',
```

Zastąp:
```js
        ['Bity stopu',          '1; 2'],
        ['Typ danych',          'Unsigned Int16 (o ile nie zaznaczono inaczej)'],
        ['Funkcje Modbus',      '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
    en: {
      name: 'T-box Zone',
```

### 3d. T-box Zone — sekcja EN

Znajdź:
```js
        ['Stop bits', '1; 2'],
        ['Data type', 'Unsigned Int16 (if not stated otherwise)'],
      ],
      modes: [],
    },
  },

  mbox: {
```

Zastąp:
```js
        ['Stop bits', '1; 2'],
        ['Data type', 'Unsigned Int16 (if not stated otherwise)'],
        ['Modbus functions', '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
  },

  mbox: {
```

### 3e. M-box — sekcja PL

Znajdź:
```js
        ['Protokół do BMS',      'Modbus TCP (Ethernet)'],
        ['Protokół do urządzeń', 'Modbus RTU (RS485)'],
      ],
      modes: [],
    },
    en: {
      name: 'M-box',
```

Zastąp:
```js
        ['Protokół do BMS',      'Modbus TCP (Ethernet)'],
        ['Protokół do urządzeń', 'Modbus RTU (RS485)'],
        ['Funkcje Modbus',       '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
    en: {
      name: 'M-box',
```

### 3f. M-box — sekcja EN

Znajdź:
```js
        ['Protocol to BMS',     'Modbus TCP (Ethernet)'],
        ['Protocol to devices', 'Modbus RTU (RS485)'],
      ],
      modes: [],
    },
  },

  hmi_wifi_ac: {
```

Zastąp:
```js
        ['Protocol to BMS',     'Modbus TCP (Ethernet)'],
        ['Protocol to devices', 'Modbus RTU (RS485)'],
        ['Modbus functions',    '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
  },

  hmi_wifi_ac: {
```

### 3g. HMI Wi-Fi AC — sekcja PL

Znajdź:
```js
        ['Bity stopu',          '1'],
      ],
      modes: [],
    },
    en: {
      name: 'HMI Wi-Fi AC',
```

Zastąp:
```js
        ['Bity stopu',          '1'],
        ['Funkcje Modbus',      '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
    en: {
      name: 'HMI Wi-Fi AC',
```

### 3h. HMI Wi-Fi AC — sekcja EN

Znajdź:
```js
        ['Stop bits',       '1'],
      ],
      modes: [],
    },
  },

  cube_direct: {
```

Zastąp:
```js
        ['Stop bits',       '1'],
        ['Modbus functions', '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
  },

  cube_direct: {
```

### 3i. Cube (direct) — sekcja PL

Znajdź:
```js
        ['Bity stopu',          '1, 2 (domyślnie: 2)'],
        ['Modbus TCP',          'Ethernet'],
```

Zastąp:
```js
        ['Bity stopu',          '1, 2 (domyślnie: 2)'],
        ['Funkcje Modbus',      '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
        ['Modbus TCP',          'Ethernet'],
```

### 3j. Cube (direct) — sekcja EN

Znajdź:
```js
        ['Stop bits',    '1, 2 (default: 2)'],
        ['Modbus TCP',   'Ethernet'],
```

Zastąp:
```js
        ['Stop bits',    '1, 2 (default: 2)'],
        ['Modbus functions', '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
        ['Modbus TCP',   'Ethernet'],
```

### 3k. DRV — sekcja PL

Znajdź:
```js
        ['Bity stopu',          '1'],
      ],
      modes: [],
    },
    en: {
      name: 'DRV (direct)',
```

Zastąp:
```js
        ['Bity stopu',          '1'],
        ['Funkcje Modbus',      '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
    en: {
      name: 'DRV (direct)',
```

### 3l. DRV — sekcja EN

Znajdź:
```js
        ['Stop bits',  '1'],
      ],
      modes: [],
    },
  },

  hmi_wifi_ec: {
```

Zastąp:
```js
        ['Stop bits',  '1'],
        ['Modbus functions', '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
  },

  hmi_wifi_ec: {
```

### 3m. HMI Wi-Fi EC — sekcja PL

Znajdź (w bloku `hmi_wifi_ec`):
```js
        ['Bity stopu',          '1'],
      ],
      modes: [],
    },
    en: {
      name: 'HMI Wi-Fi EC',
```

Zastąp:
```js
        ['Bity stopu',          '1'],
        ['Funkcje Modbus',      '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
    en: {
      name: 'HMI Wi-Fi EC',
```

### 3n. HMI Wi-Fi EC — sekcja EN

Znajdź (w bloku `hmi_wifi_ec`, po ostatnim `'1'`):
```js
        ['Stop bits',       '1'],
      ],
      modes: [],
    },
  },

};
```

Zastąp:
```js
        ['Stop bits',       '1'],
        ['Modbus functions', '0x03 (Read HR), 0x04 (Read IR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
  },

};
```

---

## Zmiana 4 — `devices/drv_robur_next.json`: zmiana nazwy

Znajdź:
```json
"name": "ROBUR R NEXT (DRV R NEXT)",
```

Zastąp:
```json
"name": "ROBUR NEXT-R (DRV ROBUR)",
```

---

## Zmiana 5 — `devices/drv_robur_next_km.json`: zmiana nazwy

Znajdź:
```json
"name": "ROBUR R KM NEXT (DRV R KM NEXT)",
```

Zastąp:
```json
"name": "ROBUR NEXT-R KM (DRV ROBUR KM)",
```

---

## Zmiana 6 — `README.md`: aktualizacja nazw w tabeli urządzeń

Znajdź:
```
| ROBUR R NEXT | Radiant heater |
| ROBUR R KM NEXT | Radiant heater with heat meter |
```

Zastąp:
```
| ROBUR NEXT-R | Radiant heater |
| ROBUR NEXT-R KM | Radiant heater with heat meter |
```

---

## Zmiana 7 — Terminal: walidacja JSON i przebudowa `devices-data.js`

```python
# Walidacja
python3 -c "import json,os; [json.load(open(f'devices/{f}')) for f in os.listdir('devices') if f.endswith('.json') and f != '_schema.json']; print('JSON OK')"

# Przebudowa
python3 -c "
import json, os
devices = {}
for fname in sorted(os.listdir('devices')):
    if not fname.endswith('.json') or fname == '_schema.json': continue
    with open(f'devices/{fname}', encoding='utf-8') as f:
        d = json.load(f)
    devices[d['name']] = d
devices_sorted = dict(sorted(devices.items(), key=lambda x: x[1].get('group_priority', 99)))
output = 'const DEVICES_DATA = ' + json.dumps(devices_sorted, ensure_ascii=False, indent=2) + ';\n'
with open('frontend/js/devices-data.js', 'w', encoding='utf-8') as f:
    f.write(output)
print('devices-data.js rebuilt OK')
"
```

---

## Zmiana 8 — `frontend/js/app.js`: usunięcie kolumny Instance z tabeli BACnet

Znajdź (w funkcji `buildBacnetSection`):
```js
  table.innerHTML = `
    <thead>
      <tr>
        <th>${currentLang === 'en' ? 'No.' : 'Nr'}</th>
        <th>Instance</th>
        <th>Object Name</th>
        <th>${currentLang === 'en' ? 'Description' : 'Opis'}</th>
        <th>${currentLang === 'en' ? 'States / Unit' : 'Stany / Jednostka'}</th>
      </tr>
    </thead>`;
```

Zastąp:
```js
  table.innerHTML = `
    <thead>
      <tr>
        <th>${currentLang === 'en' ? 'No.' : 'Nr'}</th>
        <th>Object Name</th>
        <th>${currentLang === 'en' ? 'Description' : 'Opis'}</th>
        <th>${currentLang === 'en' ? 'States / Unit' : 'Stany / Jednostka'}</th>
      </tr>
    </thead>`;
```

Znajdź (w pętli `objects.forEach` w tej samej funkcji):
```js
    tr.innerHTML = `
      <td style="color:#aaa">${obj.no}</td>
      <td><span class="addr-dec">${obj.instance}</span></td>
      <td><span class="reg-name">${obj.name}</span></td>
      <td>${desc}</td>
      <td>${extra}</td>`;
```

Zastąp:
```js
    tr.innerHTML = `
      <td style="color:#aaa">${obj.no}</td>
      <td><span class="reg-name">${obj.name}</span></td>
      <td>${desc}</td>
      <td>${extra}</td>`;
```

---

## Zmiana 9 — `frontend/js/app.js`: nowe obiekty BACnet w tablicy `bacnet`

Znajdź koniec tablicy `bacnet` (ostatni wpis):
```js
      { no: 30, name: 'DehumHumCmfrt',   instance:   5178, en: 'Drying Comf. humidity',
```

Wyszukaj cały wiersz (może być dłuższy) i po nim wstaw nowe wpisy przed zamknięciem `]`.

Znajdź dokładnie:
```js
      { no: 30, name: 'DehumHumCmfrt',
```

...i w pliku odnajdź linię zamykającą tablicę `bacnet` — jest to `]` po tym wpisie.
Wstaw nowe wpisy **przed** tym `]`. Poniżej gotowy blok do wklejenia:

```js
      { no: 31,  name: 'CntrlSource',       instance: 0, en: 'Control source',            pl: 'Źródło sterowania' },
      { no: 32,  name: 'FanRtn1Flow',        instance: 0, en: 'Return fan 1 flow',         pl: 'Przepływ went. wyciągowy 1', unit: 'm³/h' },
      { no: 33,  name: 'FanSplyFlow',        instance: 0, en: 'Supply fan flow',            pl: 'Przepływ went. nawiewny', unit: 'm³/h' },
      { no: 34,  name: 'SplyFanPrs',         instance: 0, en: 'Supply fan pressure',        pl: 'Ciśnienie went. nawiewny', unit: 'Pa' },
      { no: 35,  name: 'SplyFlow',           instance: 0, en: 'Air flow',                  pl: 'Przepływ powietrza', unit: 'm³/h' },
      { no: 36,  name: 'TmpDX',             instance: 0, en: 'DX inlet temp.',             pl: 'Temp. przed ukł. chłodz. (DX)', unit: '°C×0.1' },
      { no: 37,  name: 'TmpMix',            instance: 0, en: 'Mix temperature',            pl: 'Temp. mieszania', unit: '°C×0.1' },
      { no: 38,  name: 'TmpRoom',           instance: 0, en: 'Room temperature',           pl: 'Temperatura pomieszczenia', unit: '°C×0.1' },
      { no: 39,  name: 'FanSply1Alarm',     instance: 0, en: 'Supply fan 1 alarm',         pl: 'Stan went. nawiewny 1' },
      { no: 40,  name: 'FanRtn1ValCmd',     instance: 0, en: 'Return fan 1 signal',        pl: 'Went. wyciągowy 1 — wyjście', unit: '%' },
      { no: 41,  name: 'FanSply1ValCmd',    instance: 0, en: 'Supply fan 1 signal',        pl: 'Went. nawiewny 1 — wyjście', unit: '%' },
      { no: 42,  name: 'GasHtg1ValCmd',     instance: 0, en: 'Gas heating 1 signal',       pl: 'Nagrzewnica gazowa 1 — wyjście', unit: '%' },
      { no: 43,  name: 'GasHtg2ValCmd',     instance: 0, en: 'Gas heating 2 signal',       pl: 'Nagrzewnica gazowa 2 — wyjście', unit: '%' },
      { no: 44,  name: 'RotaryValCmd',      instance: 0, en: 'Rotary heat exch. signal',   pl: 'Wymiennik obrotowy — wyjście', unit: '%' },
      { no: 45,  name: 'Htg1PosCmd',        instance: 0, en: 'Heating 1 signal',           pl: 'Nagrzewnica 1 — wyjście', unit: '%' },
      { no: 46,  name: 'Htg2PosCmd',        instance: 0, en: 'Heating 2 signal',           pl: 'Nagrzewnica 2 — wyjście', unit: '%' },
      { no: 47,  name: 'WtrCoilPosCmd',     instance: 0, en: 'Water coil signal',          pl: 'Wymiennik wodny — wyjście', unit: '%' },
      { no: 48,  name: 'WtrClgPosCmd',      instance: 0, en: 'Cooling coil signal',        pl: 'Chłodnica — wyjście', unit: '%' },
      { no: 49,  name: 'DehumDB',           instance: 0, en: 'Drying DB',                  pl: 'Osuszanie — strefa martwa' },
      { no: 50,  name: 'DehumHumEco',       instance: 0, en: 'Drying Eco humidity',        pl: 'Osuszanie — wilgotność eko', unit: '%rH' },
      { no: 51,  name: 'DehumTmpCmfrt',     instance: 0, en: 'Drying Comfort temp.',       pl: 'Osuszanie — temp. komfort', unit: '°C×0.1' },
      { no: 52,  name: 'DehumTmpEco',       instance: 0, en: 'Drying Eco temp.',           pl: 'Osuszanie — temp. eko', unit: '°C×0.1' },
      { no: 53,  name: 'StpFlowRem1Fctr',  instance: 0, en: 'Sply-Rtn flow factor 1',     pl: 'Mnożnik 1 wydajności naw.-wyw.' },
      { no: 54,  name: 'StpFlowRem2Fctr',  instance: 0, en: 'Sply-Rtn flow factor 2',     pl: 'Mnożnik 2 wydajności naw.-wyw.' },
      { no: 55,  name: 'StpFlowRem3Fctr',  instance: 0, en: 'Sply-Rtn flow factor 3',     pl: 'Mnożnik 3 wydajności naw.-wyw.' },
      { no: 56,  name: 'StpTmpCmfrtDB',    instance: 0, en: 'Comfort DB setpoint',         pl: 'Komfort — nastawa strefy martwej' },
      { no: 57,  name: 'StpTmpEcoDB',      instance: 0, en: 'Eco DB setpoint',             pl: 'Eko — nastawa strefy martwej' },
      { no: 58,  name: 'CscdTmpCtrlHigh',  instance: 0, en: 'Max supply temp.',            pl: 'Maksymalna temp. nawiewu', unit: '°C×0.1' },
      { no: 59,  name: 'CscdTmpCtrlLow',   instance: 0, en: 'Min supply temp.',            pl: 'Minimalna temp. nawiewu', unit: '°C×0.1' },
      { no: 60,  name: 'DXAlmResetCount',  instance: 0, en: 'DX alarm counter reset',      pl: 'Kasowanie licznika alarmów DX' },
      { no: 61,  name: 'SplyFlowFdbk',     instance: 0, en: 'Fan feedback status',          pl: 'Potwierdzenie pracy wentylatora' },
      { no: 62,  name: 'StpRecMode',       instance: 0, en: 'Recirculation mode setpoint', pl: 'Nastawa trybu recyrkulacji' },
      { no: 63,  name: 'DehumCtrl',        instance: 0, en: 'Drying PID',                  pl: 'Osuszanie — regulator PID' },
      { no: 64,  name: 'DXAlmAlmCount',   instance: 0, en: 'DX alarm count',              pl: 'Liczba alarmów DX w okresie' },
      { no: 65,  name: 'BMSWatchdog',      instance: 7128, en: 'BMS watchdog',             pl: 'Stan komunikacji BMS' },
      { no: 66,  name: 'EmStop',           instance: 0, en: 'Emergency stop status',        pl: 'Awaryjne zatrzymanie — stan' },
      { no: 67,  name: 'EmOff',            instance: 0, en: 'Emergency turn off status',    pl: 'Awaryjne wyłączenie — stan' },
      { no: 68,  name: 'ClgWtr',           instance: 0, en: 'Cold water status',            pl: 'Stan zimnej wody' },
      { no: 69,  name: 'BI1',              instance: 0, en: 'Control input 1',              pl: 'Wejście sterujące 1' },
      { no: 70,  name: 'BI2',              instance: 0, en: 'Control input 2',              pl: 'Wejście sterujące 2' },
      { no: 71,  name: 'ClgAlm',          instance: 0, en: 'Cooling alarm status',          pl: 'Stan alarmu chłodzenia' },
      { no: 72,  name: 'HotWtr',          instance: 0, en: 'Hot water status',              pl: 'Stan wody grzewczej' },
      { no: 73,  name: 'DXAlmVal',        instance: 0, en: 'DX alarm status',               pl: 'Status alarmu DX' },
      { no: 74,  name: 'Defrost',         instance: 0, en: 'Defrost status',                pl: 'Stan rozmrażania' },
      { no: 75,  name: 'DXStat',         instance: 0, en: 'DX state',                      pl: 'Stan DX' },
      { no: 76,  name: 'Htg1St1',        instance: 0, en: 'Heating 1 stage 1',             pl: 'Grzanie 1 — bieg 1' },
      { no: 77,  name: 'Htg1St2',        instance: 0, en: 'Heating 1 stage 2',             pl: 'Grzanie 1 — bieg 2' },
      { no: 78,  name: 'Htg1St1Rdy',     instance: 0, en: 'Heating 1 stage 1 triac',       pl: 'Grzanie 1 — bieg 1 triak' },
      { no: 79,  name: 'Htg1St2Rdy',     instance: 0, en: 'Heating 1 stage 2 triac',       pl: 'Grzanie 1 — bieg 2 triak' },
      { no: 80,  name: 'Htg2St1',        instance: 0, en: 'Heating 2 stage 1',             pl: 'Grzanie 2 — bieg 1' },
      { no: 81,  name: 'Htg2St2',        instance: 0, en: 'Heating 2 stage 2',             pl: 'Grzanie 2 — bieg 2' },
      { no: 82,  name: 'Htg2St1Rdy',     instance: 0, en: 'Heating 2 stage 1 triac',       pl: 'Grzanie 2 — bieg 1 triak' },
      { no: 83,  name: 'Htg2St2Rdy',     instance: 0, en: 'Heating 2 stage 2 triac',       pl: 'Grzanie 2 — bieg 2 triak' },
      { no: 84,  name: 'ClgCmd',         instance: 0, en: 'Cooling start/stop signal',     pl: 'Stan załączenia chłodzenia' },
      { no: 85,  name: 'AlmRst',         instance: 0, en: 'Gas heater alarm reset',        pl: 'Kasowanie alarmu nagrzewnicy gazowej' },
      { no: 86,  name: 'DXHtg',          instance: 0, en: 'DX heating signal',             pl: 'Stan wyjścia DX — grzanie' },
      { no: 87,  name: 'DXOn',           instance: 0, en: 'DX ON signal',                  pl: 'Stan wyjścia DX — zał.' },
      { no: 88,  name: 'ClgXCmd',        instance: 0, en: 'Cooling signal',                pl: 'Stan wyjścia — chłodzenie' },
      { no: 89,  name: 'HtgXCmd',        instance: 0, en: 'Heating signal',                pl: 'Stan wyjścia — grzanie' },
```

> **Uwaga:** Pole `instance: 0` jest placeholderem — kolumna Instance jest usunięta z widoku (Zmiana 8).
> Docelowe wartości Object Instance można uzupełnić z pliku EDE eksportowanego z Cube.

---

## Zmiana 10 — utwórz plik `devices/drv_oxen_el.json`

Utwórz nowy plik `devices/drv_oxen_el.json` z poniższą zawartością (kopia OXEN z nową nazwą i priorytetem 8):

```json
{
  "name": "OXEN EL (DRV OXEN EL)",
  "group_priority": 8,
  "input_registers": [
    { "offset": 0,  "name": "SoftwareType",       "description": "Typ oprogramowania (identyfikator modelu urządzenia).", "description_en": "Software type (device model identifier)." },
    { "offset": 2,  "name": "WorkMode",            "description": "Aktualny tryb pracy urządzenia.", "description_en": "Current device operating mode.", "values": { "0": "WM_DEF", "1": "WM_OFF", "2": "WM_HT_AUTO", "3": "WM_HT_MANUAL", "6": "WM_VENT" }, "values_en": { "0": "WM_DEF", "1": "WM_OFF", "2": "WM_HT_AUTO", "3": "WM_HT_MANUAL", "6": "WM_VENT" } },
    { "offset": 3,  "name": "Alarm",               "description": "Stan alarmu urządzenia (0 = brak alarmu).", "description_en": "Device alarm status (0 = no alarm)." },
    { "offset": 4,  "name": "FanEffFbk",           "description": "Aktualna wydajność wentylatora [%].", "description_en": "Current fan efficiency [%].", "unit": "%" },
    { "offset": 5,  "name": "TempFbk",             "description": "Aktualna temperatura mierzona przez czujnik urządzenia [°C×0,1].", "description_en": "Current temperature measured by device sensor [°C×0.1].", "unit": "°C×0.1" },
    { "offset": 6,  "name": "TrefFbk",             "description": "Aktualna temperatura zadana [°C×0,1].", "description_en": "Current temperature setpoint [°C×0.1].", "unit": "°C×0.1" },
    { "offset": 7,  "name": "HeaterState",         "description": "Stan grzałki elektrycznej.", "description_en": "Electric heater state." },
    { "offset": 8,  "name": "FanEffRef",           "description": "Zadana wydajność wentylatora [%].", "description_en": "Fan efficiency setpoint [%].", "unit": "%" },
    { "offset": 9,  "name": "Tref",                "description": "Temperatura zadana [°C×0,1].", "description_en": "Temperature setpoint [°C×0.1].", "unit": "°C×0.1" },
    { "offset": 10, "name": "TLeadVal",            "description": "Temperatura wiodąca z Modbus [°C×0,1].", "description_en": "Lead temperature from Modbus [°C×0.1].", "unit": "°C×0.1" },
    { "offset": 11, "name": "TleadSensorSelect",   "description": "Wybór źródła temperatury wiodącej.", "description_en": "Lead temperature source selection." },
    { "offset": 12, "name": "AntifreezeOn",        "description": "Stan ochrony przeciwzamrożeniowej.", "description_en": "Antifreeze protection state." },
    { "offset": 13, "name": "AntifreezeTempRef",   "description": "Temperatura progowa ochrony przeciwzamrożeniowej [°C×0,1].", "description_en": "Antifreeze temperature threshold [°C×0.1].", "unit": "°C×0.1" }
  ],
  "holding_registers_single": [
    { "offset": 0,  "name": "WorkMode",            "description": "Tryb pracy urządzenia.", "description_en": "Device operating mode.", "values": { "1": "WM_OFF", "2": "WM_HT_AUTO", "3": "WM_HT_MANUAL", "6": "WM_VENT" }, "values_en": { "1": "WM_OFF", "2": "WM_HT_AUTO", "3": "WM_HT_MANUAL", "6": "WM_VENT" } },
    { "offset": 1,  "name": "AntifreezeOn",        "description": "Włączenie/wyłączenie ochrony przeciwzamrożeniowej.", "description_en": "Enable/disable antifreeze protection.", "values": { "1": "Włączona", "2": "Wyłączona" }, "values_en": { "1": "Enabled", "2": "Disabled" } },
    { "offset": 2,  "name": "AntifreezeTempRef",   "description": "Temperatura progowa ochrony przeciwzamrożeniowej [°C×0,1].", "description_en": "Antifreeze temperature threshold [°C×0.1].", "unit": "°C×0.1", "min": 50, "max": 150 },
    { "offset": 3,  "name": "FanEffRef",           "description": "Wydajność wentylatora [%].", "description_en": "Fan efficiency [%].", "unit": "%", "min": 0, "max": 100 },
    { "offset": 4,  "name": "Tref",                "description": "Temperatura zadana [°C×0,1].", "description_en": "Temperature setpoint [°C×0.1].", "unit": "°C×0.1", "min": 50, "max": 450 },
    { "offset": 6,  "name": "TLeadVal",            "description": "Wartość temperatury wiodącej podawana przez BMS [°C×0,1].", "description_en": "Lead temperature value provided by BMS [°C×0.1].", "unit": "°C×0.1", "min": -600, "max": 600 },
    { "offset": 7,  "name": "TleadSensorSelect",   "description": "Wybór źródła temperatury wiodącej.", "description_en": "Lead temperature source selection.", "values": { "0": "TSL_TNS", "1": "TSL_TLEAD", "3": "TSL_T4" }, "values_en": { "0": "TSL_TNS", "1": "TSL_TLEAD", "3": "TSL_T4" } },
    { "offset": 8,  "name": "DestModeForce",       "description": "Wymuszenie trybu destratyfikacji.", "description_en": "Destratification mode force.", "values": { "1": "DEST_MDF_OFF", "2": "DEST_MDF_ON" }, "values_en": { "1": "DEST_MDF_OFF", "2": "DEST_MDF_ON" } },
    { "offset": 9,  "name": "DestMode",            "description": "Tryb destratyfikacji.", "description_en": "Destratification mode.", "values": { "1": "Wyłączony", "2": "AUTO zależny", "3": "AUTO niezależny" }, "values_en": { "1": "Disabled", "2": "AUTO dependent", "3": "AUTO independent" } },
    { "offset": 10, "name": "DestTempRef",         "description": "Różnica temperatur aktywująca destratyfikację [K×0,1].", "description_en": "Temperature difference activating destratification [K×0.1].", "unit": "K×0.1", "min": 0, "max": 100 },
    { "offset": 11, "name": "DestStratTimeDelay",  "description": "Opóźnienie uruchomienia destratyfikacji [min].", "description_en": "Destratification start delay [min]." },
    { "offset": 12, "name": "ModeAuto_FanEffRefMin", "description": "Minimalna wydajność wentylatora w trybie AUTO [%].", "description_en": "Minimum fan efficiency in AUTO mode [%].", "unit": "%", "min": 0, "max": 100 },
    { "offset": 14, "name": "ModeAuto_FanEffRefMax", "description": "Maksymalna wydajność wentylatora w trybie AUTO [%].", "description_en": "Maximum fan efficiency in AUTO mode [%].", "unit": "%", "min": 0, "max": 100 }
  ],
  "holding_registers_group": [
    { "offset": 2,  "name": "AntifreezeTempRef",   "description": "Grupowa temperatura przeciwzamrożeniowa [°C×0,1].", "description_en": "Group antifreeze temperature [°C×0.1].", "unit": "°C×0.1" },
    { "offset": 3,  "name": "FanEffRef",           "description": "Grupowa wydajność wentylatora [%].", "description_en": "Group fan efficiency [%].", "unit": "%" },
    { "offset": 5,  "name": "TLeadVal",            "description": "Grupowa temperatura wiodąca z BMS [°C×0,1].", "description_en": "Group lead temperature from BMS [°C×0.1].", "unit": "°C×0.1" },
    { "offset": 6,  "name": "TleadSensorSelect",   "description": "Grupowy wybór źródła temperatury wiodącej.", "description_en": "Group lead temperature source selection." },
    { "offset": 11, "name": "DestStratTimeDelay",  "description": "Grupowe opóźnienie destratyfikacji [min].", "description_en": "Group destratification delay [min]." }
  ],
  "holding_registers_zone": []
}
```

> **Uwaga:** Plik jest wzorowany na `devices/drv_oxen.json`. Jeśli po wdrożeniu coś nie zgadza się z dokumentacją OXEN EL — dostosuj offsets i wartości do aktualnej specyfikacji urządzenia.

---

## Zmiana 11 — Terminal: walidacja i przebudowa po dodaniu OXEN EL

```python
# Walidacja
python3 -c "import json,os; [json.load(open(f'devices/{f}')) for f in os.listdir('devices') if f.endswith('.json') and f != '_schema.json']; print('JSON OK')"

# Przebudowa
python3 -c "
import json, os
devices = {}
for fname in sorted(os.listdir('devices')):
    if not fname.endswith('.json') or fname == '_schema.json': continue
    with open(f'devices/{fname}', encoding='utf-8') as f:
        d = json.load(f)
    devices[d['name']] = d
devices_sorted = dict(sorted(devices.items(), key=lambda x: x[1].get('group_priority', 99)))
output = 'const DEVICES_DATA = ' + json.dumps(devices_sorted, ensure_ascii=False, indent=2) + ';\n'
with open('frontend/js/devices-data.js', 'w', encoding='utf-8') as f:
    f.write(output)
print('devices-data.js rebuilt OK')
"
```

---

## Zmiana 12 — `devices/drv_v.json`: uzupełnienie `holding_registers_zone`

Znajdź:
```json
"holding_registers_zone": []
```

Zastąp:
```json
"holding_registers_zone": [
    { "offset": 4,  "name": "WorkMode",              "description": "Tryb pracy urządzenia — sterowany przez BMS.", "description_en": "Device operating mode — controlled by BMS.", "values": { "0": "WM_DEF — domyślny po resecie", "1": "WM_OFF — urządzenie wyłączone", "2": "WM_HT_AUTO — grzanie automatyczne", "3": "WM_HT_MANUAL — grzanie ręczne", "4": "WM_COOL_AUTO — chłodzenie automatyczne", "5": "WM_COOL_MANUAL — chłodzenie ręczne", "6": "WM_VENT — wentylacja" }, "values_en": { "0": "WM_DEF — default after reset", "1": "WM_OFF — device off", "2": "WM_HT_AUTO — automatic heating", "3": "WM_HT_MANUAL — manual heating", "4": "WM_COOL_AUTO — automatic cooling", "5": "WM_COOL_MANUAL — manual cooling", "6": "WM_VENT — ventilation" } },
    { "offset": 7,  "name": "FanEffRef",              "description": "Wydajność wentylatora: 0=wył., 1–33=bieg 1, 34–66=bieg 2, 67–100=bieg 3.", "description_en": "Fan efficiency: 0=off, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3.", "unit": "%" },
    { "offset": 8,  "name": "Tref",                   "description": "Temperatura zadana [°C×0,1].", "description_en": "Temperature setpoint [°C×0.1].", "unit": "°C×0.1", "min": 50, "max": 450 },
    { "offset": 9,  "name": "TLeadVal",               "description": "Wartość temperatury wiodącej podawana przez BMS [°C×0,1].", "description_en": "Lead temperature value provided by BMS [°C×0.1].", "unit": "°C×0.1", "min": -600, "max": 600 },
    { "offset": 10, "name": "TleadSensorSelect",      "description": "Wybór źródła temperatury wiodącej.", "description_en": "Lead temperature source selection.", "values": { "0": "TSL_TNS", "1": "TSL_TLEAD", "3": "TSL_T4" }, "values_en": { "0": "TSL_TNS", "1": "TSL_TLEAD", "3": "TSL_T4" } },
    { "offset": 11, "name": "DestModeForce",          "description": "Wymuszenie trybu destratyfikacji.", "description_en": "Destratification mode force.", "values": { "1": "DEST_MDF_OFF — wymuś wyłączenie", "2": "DEST_MDF_ON — wymuś włączenie" }, "values_en": { "1": "DEST_MDF_OFF — force off", "2": "DEST_MDF_ON — force on" } },
    { "offset": 12, "name": "DestMode",               "description": "Tryb pracy destratyfikacji.", "description_en": "Destratification operating mode.", "values": { "1": "DEST_MD_OFF", "2": "DEST_MD_AUTO_DEPEND", "3": "DEST_MD_AUTO_INDEPEND" }, "values_en": { "1": "DEST_MD_OFF", "2": "DEST_MD_AUTO_DEPEND", "3": "DEST_MD_AUTO_INDEPEND" } },
    { "offset": 13, "name": "DestTempRef",            "description": "Różnica temperatur aktywująca destratyfikację [K×0,1].", "description_en": "Temperature difference activating destratification [K×0.1].", "unit": "K×0.1", "min": 0, "max": 100 },
    { "offset": 14, "name": "DestStratTimeDelay",     "description": "Opóźnienie uruchomienia destratyfikacji [min].", "description_en": "Destratification start delay [min]." },
    { "offset": 15, "name": "ModeAuto_FanEffRefMin",  "description": "Minimalna wydajność wentylatora w trybie AUTO [%].", "description_en": "Minimum fan efficiency in AUTO mode [%].", "unit": "%" },
    { "offset": 16, "name": "ModeAuto_FanEffRefMax",  "description": "Maksymalna wydajność wentylatora w trybie AUTO [%].", "description_en": "Maximum fan efficiency in AUTO mode [%].", "unit": "%" },
    { "offset": 17, "name": "ModeManual_FanEffRef",   "description": "Wydajność wentylatora w trybie MANUAL [%].", "description_en": "Fan efficiency in MANUAL mode [%].", "unit": "%" }
  ]
```

Następnie uruchom walidację JSON:
```bash
python3 -c "import json,os; [json.load(open(f'devices/{f}')) for f in os.listdir('devices') if f.endswith('.json') and f != '_schema.json']; print('JSON OK')"
```

---

## Zmiana 13 — `frontend/js/app.js`: dynamiczne HR w `renderTboxZone()`

W funkcji `renderTboxZone()` znajdź blok:

```js
    const ir       = (device.input_registers          || []).map(mapIR);
    const hrSingle = (device.holding_registers_single || []).map(mapHR);
```

Zastąp:

```js
    const ir       = (device.input_registers          || []).map(mapIR);
    const hrSingle = (device.holding_registers_single || []).map(mapHR);

    // Rejestry HR dostępne przez metodę dynamiczną (ZoneID 0x2300 + DeviceID 0x2301 + offset 0x2302+)
    // Źródło: T-BOX Zone Modbus RTU V4.8, rozdz. 1.4 — How to Control DRV's in MODBUS
    const hrZone = (device.holding_registers_zone || []).map(reg => ({
      offset:  reg.offset,
      addrDec: 8962 + reg.offset,
      addrHex: Calculator.toHex(8962 + reg.offset),
      name:    reg.name,
      reg:     reg,
    }));
    const hrZoneDynHeader = [
      {
        offset:  null,
        addrDec: 8960,
        addrHex: Calculator.toHex(8960),
        name:    'ZoneID',
        reg:     { description: t('reg.zoneid') },
      },
      {
        offset:  null,
        addrDec: 8961,
        addrHex: Calculator.toHex(8961),
        name:    'DeviceID',
        reg:     { description: t('reg.deviceid') },
      },
    ];
```

Następnie znajdź w tej samej funkcji blok renderowania:

```js
    if (hrSingle.length > 0) {
      block.appendChild(buildRegSection(t('section.hr'), [...hrHeader, ...hrSingle]));
    }
    if (ir.length === 0 && hrSingle.length === 0) {
```

Zastąp:

```js
    if (hrSingle.length > 0) {
      block.appendChild(buildRegSection(t('section.hr'), [...hrHeader, ...hrSingle]));
    }
    if (hrZone.length > 0) {
      const hrZoneLabel = currentLang === 'en'
        ? 'HR Dynamic (ZoneID + DeviceID)'
        : 'HR Dynamiczne (ZoneID + DeviceID)';
      block.appendChild(buildRegSection(hrZoneLabel, [...hrZoneDynHeader, ...hrZone]));
    }
    if (ir.length === 0 && hrSingle.length === 0 && hrZone.length === 0) {
```

---

## Zmiana 14 — Terminal: synchronizacja root `index.html`

```python
python3 -c "
with open('frontend/index.html', encoding='utf-8') as f:
    content = f.read()
content = content.replace('href=\"css/style.css\"',     'href=\"frontend/css/style.css\"')
content = content.replace('src=\"js/translations.js\"', 'src=\"frontend/js/translations.js\"')
content = content.replace('src=\"js/devices-data.js\"', 'src=\"frontend/js/devices-data.js\"')
content = content.replace('src=\"js/calculator.js\"',   'src=\"frontend/js/calculator.js\"')
content = content.replace('src=\"js/app.js\"',          'src=\"frontend/js/app.js\"')
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)
print('root index.html synced OK')
"
```

---

## Weryfikacja

1. **Dropdown** — przełącz język na EN; w dropdownie sterownika powinno być widoczne `DRV (direct)` i `Cube (direct)`.
2. **Samouczek** — otwórz kartę dowolnego sterownika; powinna pojawić się nowa sekcja `Funkcje Modbus / Modbus functions` z kodami `0x03, 0x04, 0x06, 0x10`.
3. **ROBUR** — w dropdown urządzeń (T-box) powinny być widoczne `ROBUR NEXT-R (DRV ROBUR)` i `ROBUR NEXT-R KM (DRV ROBUR KM)`.
4. **BACnet** — wybierz Cube (direct) → BACnet IP; tabela nie powinna mieć kolumny Instance; powinno być widocznych 89 obiektów.
5. **OXEN EL** — w dropdown urządzeń przy DRV (direct) powinno być widoczne `OXEN EL (DRV OXEN EL)`.
6. **LEO AC Zone** — wybierz T-box Zone + LEO AC + dodaj urządzenie; w wynikach poza tabelą HR (statyczna) powinna być dodatkowa tabela `HR Dynamiczne` z ZoneID (0x2300), DeviceID (0x2301) i rejestrami od 0x2306.

---

## Commit

```
fix: translate dropdown labels, add Modbus FC to tutorials, rename ROBUR, expand BACnet, add OXEN EL, add LEO AC zone HR
```
