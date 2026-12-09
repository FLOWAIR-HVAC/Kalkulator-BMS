# TASK_085 — Flowair: dodanie sterownika HMI 2.0 (BC108 Series)

## Opis

Dodanie nowego sterownika **HMI 2.0** (BC108 Series Modbus Protocol) do głównego
kalkulatora Flowair. Sterownik działa analogicznie do HMI Wi-Fi AC/EC — bezpośrednie
połączenie z BMS przez Modbus RTU, bez urządzeń podrzędnych.

**Poprawki względem PDF:**
- Rejestry temperaturowe setpointów: multiplier ×0.1 °C (raw = temp × 10)
- Usunięty rejestr addr 29 — „2/4 pipe selection"
- Set Max Temperature: zakres 20–35 °C (raw 200–350), nie 20–40

**Pliki do zmiany:**
1. `brands/flowair/index.html` — nowa opcja w selektorze sterownika
2. `shared/js/calculator.js` — definicja rejestrów `HMI_2`
3. `shared/js/app.js` — TUTORIAL_DATA, updateFormForControllerType, showHmi2Results, calculate
4. `python3 sync.py` — synchronizacja root index.html i brands/*/js/

---

## Krok 1 — `brands/flowair/index.html`: nowa opcja w selektorze

Plik: `brands/flowair/index.html`

Znajdź:
```html
          <option value="hmi_wifi_ec">HMI Wi-Fi EC</option>
```

Zamień na:
```html
          <option value="hmi_wifi_ec">HMI Wi-Fi EC</option>
          <option value="hmi_2">HMI 2.0</option>
```

---

## Krok 2 — `shared/js/calculator.js`: definicja rejestrów HMI_2

Plik: `shared/js/calculator.js`

Znajdź koniec definicji `HMI_WIFI_AC`:
```js
      { addr: 22, rw: 'RO',  name: 'FirmwareVersion',
        description:    'Wersja oprogramowania termostatu (format HEX/UINT).',
        description_en: 'Thermostat firmware version (HEX/UINT format).' },
    ],
  },
};
```

Zamień na:
```js
      { addr: 22, rw: 'RO',  name: 'FirmwareVersion',
        description:    'Wersja oprogramowania termostatu (format HEX/UINT).',
        description_en: 'Thermostat firmware version (HEX/UINT format).' },
    ],
  },

  // ---- HMI 2.0 — BC108 Series Fan Coil Unit Thermostat (Modbus RTU) ----

  HMI_2: {
    regs: [
      // ── R/W — Holding Registers (FC03 odczyt, FC06/FC16 zapis) ──

      { addr: 0, rw: 'R/W', name: 'FanMode',
        description:    'Tryb pracy wentylatora.',
        description_en: 'Fan operating mode.',
        values:    { '0': 'High — bieg wysoki', '1': 'Medium — bieg średni', '2': 'Low — bieg niski', '3': 'Auto — automatyczny' },
        values_en: { '0': 'High',               '1': 'Medium',               '2': 'Low',              '3': 'Auto' } },

      { addr: 1, rw: 'R/W', name: 'Mode',
        description:    'Tryb klimatyzacji.',
        description_en: 'Air conditioning mode.',
        values:    { '1': 'Cool — chłodzenie', '2': 'Heat — grzanie', '3': 'Ventilation — wentylacja' },
        values_en: { '1': 'Cooling',            '2': 'Heating',        '3': 'Ventilation' } },

      { addr: 2, rw: 'R/W', name: 'ThermostatStatus',
        description:    'Włączenie/wyłączenie termostatu. Wartość 2 (Frost Protect) tylko do odczytu.',
        description_en: 'Thermostat on/off. Value 2 (Frost Protect) is read-only.',
        values:    { '0': 'OFF — wyłączony', '1': 'ON — włączony', '2': 'Frost Protect — ochrona przeciwmrozowa (RO)' },
        values_en: { '0': 'OFF',             '1': 'ON',            '2': 'Frost Protect (read only)' } },

      { addr: 3, rw: 'R/W', name: 'SetRoomTemperature',
        description:    'Nastawa temperatury setpoint (×0,1 °C). Np. 215 = 21,5 °C.',
        description_en: 'Temperature setpoint (×0.1 °C). E.g. 215 = 21.5 °C.',
        min: 50, max: 350, unit: '×0.1 °C' },

      { addr: 15, rw: 'R/W', name: 'EnableFrostProtection',
        description:    'Włączenie funkcji ochrony przeciwmrozowej.',
        description_en: 'Enable frost protection function.',
        values:    { '0': 'OFF — wyłączona', '1': 'ON — włączona' },
        values_en: { '0': 'OFF',             '1': 'ON' } },

      { addr: 16, rw: 'R/W', name: 'Programmable',
        description:    'Tryb programowania pracy termostatu.',
        description_en: 'Thermostat scheduling mode.',
        values:    { '1': 'Manual — ręczny', '3': 'Programmable — programowalny' },
        values_en: { '1': 'Manual',           '3': 'Programmable' } },

      { addr: 17, rw: 'R/W', name: 'StatusAfterPowerRecover',
        description:    'Stan termostatu po przywróceniu zasilania.',
        description_en: 'Thermostat state after power recovery.',
        values:    { '0': 'OFF — wyłączony', '1': 'Poprzedni stan (przed awarią)', '2': 'ON — włączony' },
        values_en: { '0': 'OFF',             '1': 'Restore previous state',        '2': 'ON' } },

      { addr: 18, rw: 'R/W', name: 'KeypadLockout',
        description:    'Blokada przycisków na termostacie.',
        description_en: 'Thermostat keypad lockout.',
        values:    { '0': 'Disable — odblokowane', '1': 'Lock all — wszystkie przyciski zablokowane' },
        values_en: { '0': 'Disabled',               '1': 'Lock all buttons' } },

      { addr: 19, rw: 'R/W', name: 'TemperatureDisplay',
        description:    'Wybór wyświetlanej temperatury na ekranie.',
        description_en: 'Temperature value shown on the display.',
        values:    { '0': 'Temperatura pomieszczenia (Room)', '1': 'Nastawa setpoint (Set)' },
        values_en: { '0': 'Room temperature',                 '1': 'Set temperature' } },

      { addr: 20, rw: 'R/W', name: 'SetMinTemperature',
        description:    'Minimalna nastawa setpointu (×0,1 °C). Np. 50 = 5,0 °C.',
        description_en: 'Minimum setpoint limit (×0.1 °C). E.g. 50 = 5.0 °C.',
        min: 50, max: 180, unit: '×0.1 °C' },

      { addr: 21, rw: 'R/W', name: 'SetMaxTemperature',
        description:    'Maksymalna nastawa setpointu (×0,1 °C). Np. 350 = 35,0 °C.',
        description_en: 'Maximum setpoint limit (×0.1 °C). E.g. 350 = 35.0 °C.',
        min: 200, max: 350, unit: '×0.1 °C' },

      { addr: 22, rw: 'R/W', name: 'DifferentialTemperature',
        description:    'Histereza temperatury (°C) — zakres 1–4.',
        description_en: 'Temperature differential / hysteresis (°C) — range 1–4.',
        min: 1, max: 4, unit: '°C' },

      { addr: 23, rw: 'R/W', name: 'SensorSelection',
        description:    'Wybór czujnika temperatury.',
        description_en: 'Temperature sensor selection.',
        values:    { '1': 'Wewnętrzny (Internal)', '2': 'Zewnętrzny (External)', '3': 'Wewnętrzny + Zewnętrzny' },
        values_en: { '1': 'Internal',               '2': 'External',              '3': 'Internal & External' } },

      { addr: 24, rw: 'R/W', name: 'OccupancyDryContact',
        description:    'Logika wejścia obecności / suchego styku.',
        description_en: 'Occupancy dry contact logic.',
        values:    { '0': 'Obwód otwarty = Obecność (Open = Occupied)', '1': 'Obwód zamknięty = Obecność (Short = Occupied)' },
        values_en: { '0': 'Open-circuit = Occupied',                     '1': 'Short-circuit = Occupied' } },

      { addr: 25, rw: 'R/W', name: 'UnoccupiedStatus',
        description:    'Działanie w trybie nieobecności.',
        description_en: 'Behavior in unoccupied mode.',
        values:    { '0': 'Wyłącz wszystkie wyjścia (Cut off)', '1': 'Tryb ECO (ECO mode)' },
        values_en: { '0': 'Cut off all outputs',                 '1': 'Enter ECO mode' } },

      { addr: 26, rw: 'R/W', name: 'UnoccupiedHeatingSetpoint',
        description:    'Nastawa grzania w trybie nieobecności (×0,1 °C). Np. 160 = 16,0 °C.',
        description_en: 'Unoccupied heating setpoint (×0.1 °C). E.g. 160 = 16.0 °C.',
        min: 100, max: 210, unit: '×0.1 °C' },

      { addr: 27, rw: 'R/W', name: 'UnoccupiedCoolingSetpoint',
        description:    'Nastawa chłodzenia w trybie nieobecności (×0,1 °C). Np. 260 = 26,0 °C.',
        description_en: 'Unoccupied cooling setpoint (×0.1 °C). E.g. 260 = 26.0 °C.',
        min: 220, max: 320, unit: '×0.1 °C' },

      { addr: 28, rw: 'R/W', name: 'FanAfterSetpointReached',
        description:    'Praca wentylatora po osiągnięciu nastawy.',
        description_en: 'Fan operation after setpoint is reached.',
        values:    { '0': 'Fan OFF — wentylator wyłączony', '1': 'Fan ON — wentylator pracuje' },
        values_en: { '0': 'Fan off',                         '1': 'Fan on' } },

      { addr: 30, rw: 'R/W', name: 'HeatCoolChangeover',
        description:    'Tryb przełączania chłodzenie/grzanie.',
        description_en: 'Heat/cool changeover mode.',
        values:    { '0': 'Manual — ręczny', '1': 'Auto — automatyczny' },
        values_en: { '0': 'Manual',           '1': 'Auto' } },

      { addr: 31, rw: 'R/W', name: 'PreheatTemperature',
        description:    'Temperatura wstępnego podgrzewania (×0,1 °C). Np. 300 = 30,0 °C.',
        description_en: 'Preheat temperature setpoint (×0.1 °C). E.g. 300 = 30.0 °C.',
        min: 210, max: 500, unit: '×0.1 °C' },

      { addr: 32, rw: 'R/W', name: 'AutoCoolTemperature',
        description:    'Nastawa temperatury chłodzenia w trybie Auto (×0,1 °C). Np. 150 = 15,0 °C.',
        description_en: 'Auto cooling temperature setpoint (×0.1 °C). E.g. 150 = 15.0 °C.',
        min: 100, max: 200, unit: '×0.1 °C' },

      { addr: 33, rw: 'R/W', name: 'AutoHeatTemperature',
        description:    'Nastawa temperatury grzania w trybie Auto (×0,1 °C). Np. 220 = 22,0 °C.',
        description_en: 'Auto heating temperature setpoint (×0.1 °C). E.g. 220 = 22.0 °C.',
        min: 210, max: 400, unit: '×0.1 °C' },

      // ── RO — tylko do odczytu ──

      { addr: 8, rw: 'RO', name: 'CommunicationCheck',
        description:    'Sprawdzenie komunikacji Modbus (ping). Wartość przełącza między 0 i 1.',
        description_en: 'Modbus communication check (ping). Value toggles between 0 and 1.',
        min: 0, max: 1 },

      { addr: 9, rw: 'RO', name: 'RoomTemperature',
        description:    'Pomiar temperatury pomieszczenia (×0,1 °C). Np. 215 = 21,5 °C.',
        description_en: 'Room temperature measurement (×0.1 °C). E.g. 215 = 21.5 °C.',
        min: 0, max: 500, unit: '×0.1 °C' },

      { addr: 10, rw: 'RO', name: 'OutputBit',
        description:    'Status wyjść binarnych (mapa bitów). Bit0=zawór chłodzenia (4-rurowy), Bit1=wentylator niski, Bit2=wentylator średni, Bit3=wentylator wysoki, Bit4=zawór grzania (4-rurowy).',
        description_en: 'Binary output status (bitmap). Bit0=cooling valve (4-pipe), Bit1=fan low, Bit2=fan medium, Bit3=fan high, Bit4=heating valve (4-pipe).' },

      { addr: 11, rw: 'RO', name: 'ErrorInformation',
        description:    'Informacja o błędach (mapa bitów). Bit0=błąd czujnika wewnętrznego, Bit1=błąd czujnika zewnętrznego.',
        description_en: 'Error information (bitmap). Bit0=internal sensor error, Bit1=external sensor error.' },

      { addr: 12, rw: 'RO', name: 'ExternalSensorTemperature',
        description:    'Temperatura czujnika zewnętrznego (×0,1 °C). Np. 215 = 21,5 °C.',
        description_en: 'External sensor temperature (×0.1 °C). E.g. 215 = 21.5 °C.',
        min: 0, max: 990, unit: '×0.1 °C' },

      { addr: 34, rw: 'RO', name: 'AO1OutputPercent',
        description:    'Wyjście analogowe AO1 — pozycja procentowa (%). Np. 10 = 10%.',
        description_en: 'Analog output AO1 — percentage value (%). E.g. 10 = 10%.',
        min: 0, max: 100, unit: '%' },

      { addr: 35, rw: 'RO', name: 'AO2OutputPercent',
        description:    'Wyjście analogowe AO2 — pozycja procentowa (%). Np. 10 = 10%.',
        description_en: 'Analog output AO2 — percentage value (%). E.g. 10 = 10%.',
        min: 0, max: 100, unit: '%' },
    ],
  },
};
```

---

## Krok 3 — `shared/js/app.js`: trzy miejsca do edycji

### 3a — TUTORIAL_DATA: dodanie wpisu `hmi_2`

Znajdź:
```js
  hmi_wifi_ec: {
    pl: {
      name: 'HMI Wi-Fi EC',
```

**Przed** tym blokiem wstaw:
```js
  hmi_2: {
    pl: {
      name: 'HMI 2.0',
      desc: 'Ścienny termostat pokojowy BC108 Series do sterowania wentylokonwektorami (FCU). Podłączany bezpośrednio do BMS przez Modbus RTU (RS485). Brak urządzeń podrzędnych — węzeł końcowy magistrali.',
      params: [
        ['Standard',            'RS485'],
        ['Protokół',            'Modbus RTU'],
        ['Prędkość transmisji', '4800, 9600, 19200'],
        ['Parzystość',          'Odd'],
        ['Bity danych',         '8'],
        ['Bity stopu',          '1'],
        ['Funkcje Modbus',      '0x03 (Read HR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
    en: {
      name: 'HMI 2.0',
      desc: 'Wall-mounted room thermostat BC108 Series for fan coil unit (FCU) control. Connected directly to the BMS via Modbus RTU (RS485). No downstream devices — terminal node on the bus.',
      params: [
        ['Standard',         'RS485'],
        ['Protocol',         'Modbus RTU'],
        ['Baudrate',         '4800, 9600, 19200'],
        ['Parity',           'Odd'],
        ['Data bits',        '8'],
        ['Stop bits',        '1'],
        ['Modbus functions', '0x03 (Read HR), 0x06 (Write Single), 0x10 (Write Multiple)'],
      ],
      modes: [],
    },
  },

```

### 3b — `updateFormForControllerType()`: rozszerzenie `isHmiWifi` o `hmi_2`

Znajdź:
```js
  const isHmiWifi  = val === 'hmi_wifi_ac' || val === 'hmi_wifi_ec';
```

Zamień na:
```js
  const isHmiWifi  = val === 'hmi_wifi_ac' || val === 'hmi_wifi_ec' || val === 'hmi_2';
```

### 3c — `calculate()`: dodanie case `hmi_2`

Znajdź:
```js
  if (controllerType === 'hmi_wifi_ec') { showHmiWifiEcResults(); return; }
```

Zamień na:
```js
  if (controllerType === 'hmi_wifi_ec') { showHmiWifiEcResults(); return; }
  if (controllerType === 'hmi_2')       { showHmi2Results(); return; }
```

### 3d — dodanie funkcji `showHmi2Results()`

Znajdź:
```js
// ============================================================
// Render: DRV (bezpośrednio)
// ============================================================
```

**Przed** tym blokiem wstaw:
```js
// ============================================================
// Render: HMI 2.0 (BC108 Series)
// ============================================================
function showHmi2Results() {
  const resultsEl = document.getElementById('results-content');
  resultsEl.innerHTML = '';

  const block = document.createElement('div');
  block.className = 'result-block controller-block';

  const header = document.createElement('div');
  header.className = 'result-block-header controller-block-header';
  header.innerHTML = '<h3>HMI 2.0</h3><span class="badge">Modbus RTU — FC03 / FC06 / FC16</span>';
  block.appendChild(header);

  const roRows = Calculator.HMI_2.regs
    .filter(r => r.rw === 'RO')
    .map(r => ({ addrDec: r.addr, addrHex: Calculator.toHex(r.addr), name: r.name, reg: r }));

  const rwRows = Calculator.HMI_2.regs
    .filter(r => r.rw === 'R/W')
    .map(r => ({ addrDec: r.addr, addrHex: Calculator.toHex(r.addr), name: r.name, reg: r }));

  if (roRows.length > 0) block.appendChild(buildRegSection(t('section.ir'), roRows));
  if (rwRows.length > 0) block.appendChild(buildRegSection(t('section.hr_rw'), rwRows));

  resultsEl.appendChild(block);

  document.getElementById('results').style.display = 'block';
  document.querySelector('.form-section').style.display = 'none';
  document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}

```

---

## Krok 4 — Synchronizacja

```bash
cd "C:\Users\Latitude\Claude\Projects\Kalkulator BMS"
python3 sync.py
```

Sprawdź, że sync.py:
- skopiował `shared/js/app.js` → `brands/flowair/js/app.js` i `brands/luvaq/js/app.js`
- skopiował `shared/js/calculator.js` → `brands/flowair/js/calculator.js` i `brands/luvaq/js/calculator.js`
- zaktualizował `index.html` (root) z prefiksem `brands/flowair/`

---

## Weryfikacja

Po wdrożeniu w kalkulatorze Flowair:
- [ ] W selektorze sterownika pojawia się „HMI 2.0"
- [ ] Po wyborze HMI 2.0 chowany jest blok urządzeń i trybu, widoczny przycisk „Oblicz"
- [ ] Po kliknięciu „Oblicz" wyświetla się tabela rejestrów R/W i RO
- [ ] Rejestry temperaturowe setpointów mają jednostkę „×0.1 °C"
- [ ] Brak rejestru „2/4 pipe selection" (addr 29)
- [ ] SetMaxTemperature: min=200, max=350 (20,0–35,0 °C)
- [ ] Karta tutorial w panelu bocznym pokazuje dane protokołu HMI 2.0
