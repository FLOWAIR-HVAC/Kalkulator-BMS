# TASK_066 — Poprawki do TASK_065: BACnet CSS, OXEN EL rejestry, M-box, LEO AC Zone HR

> **Wymaga wykonanego TASK_065** przed zastosowaniem tych zmian.

## Cel

Trzy poprawki do TASK_065:
1. Cube BACnet IP — rozszerzenie kolumny Opis, by opis mieścił się w jednej linii
2. OXEN EL — poprawne rejestry (kopia OXEN, nie LEO AC) + dodanie urządzenia do M-boxa
3. LEO AC T-box Zone — HR dynamiczne ma zastępować, nie uzupełniać HR statyczne

---

## Zmiana 1 — `frontend/js/app.js`: BACnet — opis w jednej linii

W funkcji `buildBacnetSection()` znajdź wiersz renderowania komórek:

```js
    tr.innerHTML = `
      <td style="color:#aaa">${obj.no}</td>
      <td><span class="reg-name">${obj.name}</span></td>
      <td>${desc}</td>
      <td>${extra}</td>`;
```

Zastąp:

```js
    tr.innerHTML = `
      <td style="color:#aaa">${obj.no}</td>
      <td><span class="reg-name">${obj.name}</span></td>
      <td style="white-space:nowrap">${desc}</td>
      <td style="white-space:nowrap">${extra}</td>`;
```

---

## Zmiana 2 — `devices/drv_oxen_el.json`: zastąp całą zawartość poprawnymi rejestrami

Zastąp całą zawartość pliku `devices/drv_oxen_el.json` poniższą treścią (rejestry identyczne z OXEN):

```json
{
  "name": "OXEN EL (DRV OXEN EL)",
  "group_priority": 8,
  "input_registers": [
    {
      "offset": 0,
      "name": "Status1",
      "description": "Rejestr statusu nr 1 (bitowy).",
      "description_en": "Status register 1 (bitfield)."
    },
    {
      "offset": 2,
      "name": "T1",
      "description": "Temperatura powietrza nawiewanego (czujnik T1).",
      "description_en": "Supply air temperature (T1 sensor).",
      "min": -500,
      "max": 1000,
      "unit": "x0.1 °C"
    },
    {
      "offset": 3,
      "name": "T2",
      "description": "Temperatura powietrza przy wentylatorze wyciągowym (czujnik T2).",
      "description_en": "Air temperature at exhaust fan (T2 sensor).",
      "min": -500,
      "max": 1000,
      "unit": "x0.1 °C"
    },
    {
      "offset": 4,
      "name": "T3",
      "description": "Temperatura powietrza za wymiennikiem wodnym (czujnik T3).",
      "description_en": "Air temperature after water heat exchanger (T3 sensor).",
      "min": -500,
      "max": 1000,
      "unit": "x0.1 °C"
    },
    {
      "offset": 5,
      "name": "T4",
      "description": "Temperatura powietrza powrotnego / pomieszczenia (czujnik T4).",
      "description_en": "Return air / room temperature (T4 sensor).",
      "min": -500,
      "max": 1000,
      "unit": "x0.1 °C"
    },
    {
      "offset": 6,
      "name": "T5",
      "description": "Temperatura wymiennika wodnego (czujnik T5).",
      "description_en": "Heat exchanger water temperature (T5 sensor).",
      "min": -500,
      "max": 1000,
      "unit": "x0.1 °C"
    },
    {
      "offset": 7,
      "name": "Outputs",
      "description": "Stan wyjść sterownika.",
      "description_en": "Controller output states."
    },
    {
      "offset": 8,
      "name": "Inputs",
      "description": "Stan wejść sterownika (wejścia beznap. i przełączniki).",
      "description_en": "Controller input states (volt-free inputs and switches)."
    },
    {
      "offset": 9,
      "name": "FilterWorkTime",
      "description": "Czas pracy filtra.",
      "description_en": "Filter operating time.",
      "min": 0,
      "max": 65534,
      "unit": "x5 min"
    },
    {
      "offset": 10,
      "name": "FansEff_1",
      "description": "Wydajność wentylatorów grupy I — nawiew [%].",
      "description_en": "Supply fan group I capacity [%].",
      "min": 0,
      "max": 100,
      "unit": "%"
    },
    {
      "offset": 11,
      "name": "FansEff_2",
      "description": "Wydajność wentylatorów grupy II — wyciąg [%].",
      "description_en": "Exhaust fan group II capacity [%].",
      "min": 0,
      "max": 100,
      "unit": "%"
    },
    {
      "offset": 12,
      "name": "OxenElectricHeaterPTCPOwer",
      "values": {
        "1": "OFF",
        "2": "EH_PTC_PWR_01",
        "3": "EH_PTC_PWR_02",
        "4": "EH_PTC_PWR_03"
      },
      "values_en": {
        "1": "OFF",
        "2": "EH_PTC_PWR_01",
        "3": "EH_PTC_PWR_02",
        "4": "EH_PTC_PWR_03"
      },
      "description": "Status mocy nagrzewnicy elektrycznej (odczyt aktualnego stopnia PTC).",
      "description_en": "Electric heater power status (current PTC stage read)."
    },
    {
      "offset": 13,
      "name": "OxenThermalContactState",
      "values": {
        "1": "OFF",
        "2": "ON"
      },
      "values_en": {
        "1": "OFF",
        "2": "ON"
      },
      "description": "Stan zabezpieczenia termicznego.",
      "description_en": "Thermal protection contact state."
    }
  ],
  "holding_registers_single": [
    {
      "offset": 0,
      "name": "FanEffRef1",
      "description": "Wydajność wentylatora grupy I — nawiew (0–100%).",
      "description_en": "Supply fan group I efficiency (0–100%).",
      "min": 0,
      "max": 100,
      "unit": "%"
    },
    {
      "offset": 1,
      "name": "FanEffRef2",
      "description": "Wydajność wentylatora grupy II — wyciąg (0–100%).",
      "description_en": "Exhaust fan group II efficiency (0–100%).",
      "min": 0,
      "max": 100,
      "unit": "%"
    },
    {
      "offset": 2,
      "name": "OxenState",
      "description": "Stan pracy centrali wentylacyjnej OXEN.",
      "description_en": "OXEN air handling unit operating state."
    },
    {
      "offset": 3,
      "name": "OxenMode",
      "description": "Tryb pracy centrali OXEN.",
      "description_en": "OXEN operating mode.",
      "values": {
        "0": "OFF",
        "1": "AUTO",
        "2": "WINTER",
        "3": "SUMMER"
      },
      "values_en": {
        "0": "OFF",
        "1": "AUTO",
        "2": "WINTER",
        "3": "SUMMER"
      }
    },
    {
      "offset": 4,
      "name": "FilterMaxWorkTime",
      "description": "Maksymalny czas pracy filtrów.",
      "description_en": "Maximum filter operating time.",
      "unit": "x5 min"
    },
    {
      "offset": 6,
      "name": "T3LeadSensorOffset",
      "description": "Offset czujnika wiodącego (skalowanie x0.1: zakres –10.0°C do 10.0°C).",
      "description_en": "Lead sensor offset (scaling x0.1: range –10.0°C to 10.0°C).",
      "min": -100,
      "max": 100,
      "unit": "x0.1 °C"
    },
    {
      "offset": 7,
      "name": "WorkMode",
      "description": "Tryb grzania.",
      "description_en": "Heating mode.",
      "values": {
        "0": "OFF",
        "1": "ON"
      },
      "values_en": {
        "0": "OFF",
        "1": "ON"
      }
    },
    {
      "offset": 8,
      "name": "OxenElectricHeaterPTCPOwer",
      "description": "Moc nagrzewnicy elektrycznej.",
      "description_en": "Electric heater power.",
      "values": {
        "1": "OFF",
        "2": "EH_PTC_PWR_01",
        "3": "EH_PTC_PWR_02",
        "4": "EH_PTC_PWR_03"
      },
      "values_en": {
        "1": "OFF",
        "2": "EH_PTC_PWR_01",
        "3": "EH_PTC_PWR_02",
        "4": "EH_PTC_PWR_03"
      }
    },
    {
      "offset": 9,
      "name": "ExternalInputTH1FanRef1",
      "description": "Wydajność wentylatora grupy I dla wejścia EXT TH1.",
      "description_en": "Supply fan group I efficiency for EXT TH1 input.",
      "min": 0,
      "max": 100,
      "unit": "%"
    },
    {
      "offset": 10,
      "name": "ExternalInputTH2FanRef1",
      "description": "Wydajność wentylatora grupy I dla wejścia EXT TH2.",
      "description_en": "Supply fan group I efficiency for EXT TH2 input.",
      "min": 0,
      "max": 100,
      "unit": "%"
    },
    {
      "offset": 11,
      "name": "ExternalInputTH1FanRef2",
      "description": "Wydajność wentylatora grupy II dla wejścia EXT TH1.",
      "description_en": "Exhaust fan group II efficiency for EXT TH1 input.",
      "min": 0,
      "max": 100,
      "unit": "%"
    },
    {
      "offset": 12,
      "name": "ExternalInputTH2FanRef2",
      "description": "Wydajność wentylatora grupy II dla wejścia EXT TH2.",
      "description_en": "Exhaust fan group II efficiency for EXT TH2 input.",
      "min": 0,
      "max": 100,
      "unit": "%"
    },
    {
      "offset": 14,
      "name": "OxenElectricHeaterPTCPOwer_ref",
      "description": "Moc nagrzewnicy elektrycznej (zapis setpoint).",
      "description_en": "Electric heater power setpoint.",
      "values": {
        "1": "OFF",
        "2": "EH_PTC_PWR_01",
        "3": "EH_PTC_PWR_02",
        "4": "EH_PTC_PWR_03"
      },
      "values_en": {
        "1": "OFF",
        "2": "EH_PTC_PWR_01",
        "3": "EH_PTC_PWR_02",
        "4": "EH_PTC_PWR_03"
      }
    }
  ],
  "holding_registers_group": [
    {
      "offset": 2,
      "name": "FanEffRef_1",
      "description": "Wentylator EC — wentylatory nawiewne (grupa I), płynna regulacja 0–100%.",
      "description_en": "EC fan — supply fans (group I), continuous control 0–100%.",
      "min": 0,
      "max": 100,
      "unit": "%"
    },
    {
      "offset": 3,
      "name": "FanEffRef_2",
      "description": "Wentylator EC — wentylatory wywiewne (grupa II), płynna regulacja 0–100%.",
      "description_en": "EC fan — exhaust fans (group II), continuous control 0–100%.",
      "min": 0,
      "max": 100,
      "unit": "%"
    },
    {
      "offset": 5,
      "name": "OxenMode",
      "description": "Tryb pracy centrali OXEN: AUTO (automatyczna regulacja bypass), WINTER (bypass wyłączony) lub SUMMER (bypass włączony).",
      "description_en": "OXEN operating mode: AUTO (automatic bypass control), WINTER (bypass off) or SUMMER (bypass on).",
      "values": {
        "0": "OFF",
        "1": "AUTO",
        "2": "WINTER",
        "3": "SUMMER"
      },
      "values_en": {
        "0": "OFF",
        "1": "AUTO",
        "2": "WINTER",
        "3": "SUMMER"
      }
    },
    {
      "offset": 6,
      "name": "TempRef",
      "description": "Temperatura zadana centrali OXEN (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybie automatycznym.",
      "description_en": "OXEN target temperature (x0.1 degC). The controller maintains this temperature in automatic mode.",
      "min": 50,
      "max": 450,
      "unit": "x0.1 °C"
    },
    {
      "offset": 11,
      "name": "OxenElectricHeaterPTCPOwer",
      "description": "Moc nagrzewnicy elektrycznej (sterowanie grupą).",
      "description_en": "Electric heater power (group control).",
      "values": {
        "1": "OFF",
        "2": "EH_PTC_PWR_01",
        "3": "EH_PTC_PWR_02",
        "4": "EH_PTC_PWR_03"
      },
      "values_en": {
        "1": "OFF",
        "2": "EH_PTC_PWR_01",
        "3": "EH_PTC_PWR_02",
        "4": "EH_PTC_PWR_03"
      }
    }
  ],
  "holding_registers_zone": []
}
```

Po zapisaniu uruchom walidację:
```bash
python3 -c "import json,os; [json.load(open(f'devices/{f}')) for f in os.listdir('devices') if f.endswith('.json') and f != '_schema.json']; print('JSON OK')"
```

---

## Zmiana 3 — `frontend/js/calculator.js`: dodaj OXEN EL do M-box

Znajdź koniec sekcji `devices` w `MBOX` — ostatni wpis `'OXEN (DRV OXEN)'`:

```js
      'OXEN (DRV OXEN)': {
        ir: [
```

(pełny blok kończy się na:)
```js
          { n:9,  name:'ElectricWorkMode',  description:'Zadany tryb pracy nagrzewnicy', description_en:'Electric heater operating mode setpoint' },
        ],
      },

    }, // koniec devices
```

Zastąp **tylko** zamknięcie bloku urządzeń (ostatnią linię przed `}, // koniec devices`):

```js
          { n:9,  name:'ElectricWorkMode',  description:'Zadany tryb pracy nagrzewnicy', description_en:'Electric heater operating mode setpoint' },
        ],
      },

      'OXEN EL (DRV OXEN EL)': {
        ir: [
          { n:1,  name:'Type',                  description:'Typ urządzenia (wartość: 666)', description_en:'Device type (value: 666)' },
          { n:2,  name:'Zone',                  description:'Przypisana strefa (1–6)', description_en:'Assigned zone (1–6)' },
          { n:3,  name:'T1',                    description:'Temperatura — czujnik T1 (x0.1 °C)', description_en:'Temperature — T1 sensor (x0.1 °C)' },
          { n:4,  name:'T2',                    description:'Temperatura — czujnik T2 (x0.1 °C)', description_en:'Temperature — T2 sensor (x0.1 °C)' },
          { n:5,  name:'T3',                    description:'Temperatura — czujnik T3 (x0.1 °C)', description_en:'Temperature — T3 sensor (x0.1 °C)' },
          { n:6,  name:'T4',                    description:'Temperatura pomieszczenia — czujnik T4 (x0.1 °C)', description_en:'Room temperature — T4 sensor (x0.1 °C)' },
          { n:7,  name:'T5',                    description:'Temperatura — czujnik T5 (x0.1 °C)', description_en:'Temperature — T5 sensor (x0.1 °C)' },
          { n:8,  name:'FansEff1',              description:'Prędkość wentylatorów nawiewu (x0.1, 0–100)', description_en:'Supply fan speed (x0.1, 0–100)' },
          { n:9,  name:'FansEff2',              description:'Prędkość wentylatorów wyciągu (0–100)', description_en:'Exhaust fan speed (0–100)' },
          { n:10, name:'ValveStatus',           description:'Stan zaworu (0=stand-by, 1=otwarty, 2=zamknięty)', description_en:'Valve state (0=standby, 1=open, 2=closed)' },
          { n:11, name:'AFStateWaterExch',      description:'Ochrona przed zamrożeniem wymiennika (0=normalna, 1=aktywna)', description_en:'Heat exchanger antifreeze protection (0=normal, 1=active)' },
          { n:12, name:'ExternalGasDetectTH1',  description:'Detektor gazu — próg 1', description_en:'Gas detector — threshold 1' },
          { n:13, name:'ExternalGasDetectTH2',  description:'Detektor gazu — próg 2', description_en:'Gas detector — threshold 2' },
          { n:14, name:'FilterWorkTime',        description:'Czas pracy filtrów (x5 min)', description_en:'Filter operating time (x5 min)' },
          { n:15, name:'OxenWorkMode',          description:'Tryb pracy (0=OFF, 1=auto, 2=zima, 3=lato)', description_en:'Operating mode (0=OFF, 1=auto, 2=winter, 3=summer)' },
          { n:16, name:'OxenType',              description:'Typ OXEN (1=zimny, 2=elektryczny, 3=wodny)', description_en:'OXEN type (1=cold, 2=electric, 3=water)' },
          { n:17, name:'AFCrossEx',             description:'Ochrona przed zamrożeniem — wymiennik krzyżowy (0=normalna, 1=aktywna)', description_en:'Cross exchanger antifreeze protection (0=normal, 1=active)' },
          { n:18, name:'OxenDamper',            description:'Status przepustnicy (0=zamknięta, 1=otwarta)', description_en:'Damper status (0=closed, 1=open)' },
          { n:19, name:'Bypass',                description:'Status przepustnicy By-pass (0=zamknięta, 1=otwarta)', description_en:'Bypass damper status (0=closed, 1=open)' },
          { n:20, name:'PTCHeaterPowerState',   description:'Status nagrzewnicy PTC (0=wył, 1=stopień1, 2=stopień2, 3=stopień3)', description_en:'PTC heater power state (0=off, 1=stage1, 2=stage2, 3=stage3)' },
          { n:21, name:'ThermalContactState',   description:'Status TK (0=normalna praca, 1=aktywne zabezpieczenie)', description_en:'Thermal contact state (0=normal, 1=protection active)' },
        ],
        hr: [
          { n:1,  name:'WorkMode',          description:'Tryb pracy (0=OFF, 1=auto, 2=zima, 3=lato)', description_en:'Operating mode (0=OFF, 1=auto, 2=winter, 3=summer)' },
          { n:2,  name:'Tref FanEffRef',    description:'Zadana prędkość wentylatora (0–100)', description_en:'Fan speed setpoint (0–100)' },
          { n:3,  name:'TLeadVal',          description:'Wartość temperatury wiodącej (x0.1 °C)', description_en:'Lead temperature value (x0.1 °C)' },
          { n:4,  name:'TLeadSensorSelect', description:'Wybór czujnika wiodącego (1=strefa, 2=nawiew, 3=pomieszczenie)', description_en:'Lead sensor selection (1=zone, 2=supply, 3=room)' },
          { n:5,  name:'FilterTimeCntRst',  description:'Reset licznika filtra (0=brak, 1=reset)', description_en:'Filter counter reset (0=none, 1=reset)' },
          { n:6,  name:'FanEffRef_1',       description:'Zadana prędkość wentylatorów nawiewu (0–100)', description_en:'Supply fan speed setpoint (0–100)' },
          { n:7,  name:'FanEffRef_2',       description:'Zadana prędkość wentylatorów wyciągu (x0.1, 0–100)', description_en:'Exhaust fan speed setpoint (x0.1, 0–100)' },
          { n:8,  name:'WorkState',         description:'Status pracy (0=OFF, 1/2/3=ON)', description_en:'Work state (0=OFF, 1/2/3=ON)' },
          { n:9,  name:'ElectricWorkMode',  description:'Zadany tryb pracy nagrzewnicy', description_en:'Electric heater operating mode setpoint' },
        ],
      },

    }, // koniec devices
```

---

## Zmiana 4 — `frontend/js/app.js`: LEO AC Zone HR dynamiczne zastępuje HR statyczne

> Dotyczy kodu dodanego przez TASK_065 Zmiana 13 w funkcji `renderTboxZone()`.

### 4a. Zmiana deklaracji hrSingle

Znajdź (blok dodany przez TASK_065):

```js
    const ir       = (device.input_registers          || []).map(mapIR);
    const hrSingle = (device.holding_registers_single || []).map(mapHR);

    // Rejestry HR dostępne przez metodę dynamiczną (ZoneID 0x2300 + DeviceID 0x2301 + offset 0x2302+)
    // Źródło: T-BOX Zone Modbus RTU V4.8, rozdz. 1.4 — How to Control DRV's in MODBUS
    const hrZone = (device.holding_registers_zone || []).map(reg => ({
```

Zastąp:

```js
    const ir = (device.input_registers || []).map(mapIR);
    // Gdy urządzenie ma holding_registers_zone — używaj dynamicznego adresowania ZAMIAST statycznego
    const hasZoneRegs = (device.holding_registers_zone || []).length > 0;
    const hrSingle = hasZoneRegs ? [] : (device.holding_registers_single || []).map(mapHR);

    // Rejestry HR dostępne przez metodę dynamiczną (ZoneID 0x2300 + DeviceID 0x2301 + offset 0x2302+)
    // Źródło: T-BOX Zone Modbus RTU V4.8, rozdz. 1.4 — How to Control DRV's in MODBUS
    const hrZone = (device.holding_registers_zone || []).map(reg => ({
```

### 4b. Zmiana renderowania sekcji HR

Znajdź (blok dodany przez TASK_065):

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

Zastąp:

```js
    if (hasZoneRegs) {
      // HR dynamiczne (ZoneID+DeviceID) zastępuje HR statyczne — nie są wyświetlane obok siebie
      block.appendChild(buildRegSection(t('section.hr'), [...hrZoneDynHeader, ...hrZone]));
    } else if (hrSingle.length > 0) {
      block.appendChild(buildRegSection(t('section.hr'), [...hrHeader, ...hrSingle]));
    }
    if (ir.length === 0 && hrSingle.length === 0 && hrZone.length === 0) {
```

---

## Zmiana 5 — Terminal: przebudowa `devices-data.js` i sync root `index.html`

```bash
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

1. **BACnet** — Cube (direct) → BACnet IP: kolumna Opis powinna wyświetlać się w jednej linii bez zawijania.
2. **OXEN EL T-box** — wybierz T-box + OXEN EL; tabela IR powinna zawierać Status1, T1–T5, Outputs, Inputs, FilterWorkTime, FansEff_1, FansEff_2, PTC, ThermalContact. **Nie powinno być** WorkMode (offset 4), FanEffRef (offset 7) itp. z LEO AC.
3. **OXEN EL M-box** — w dropdownie urządzeń M-box powinno być widoczne `OXEN EL (DRV OXEN EL)`.
4. **LEO AC T-box Zone** — wybierz T-box Zone + LEO AC; w sekcji HR powinna być **jedna** tabela z nagłówkiem `Holding Registers` zawierająca ZoneID (0x2300), DeviceID (0x2301), a następnie WorkMode (0x2306), FanEffRef (0x2309) itd. **Nie powinno być** dwóch osobnych tabel HR.

---

## Commit

```
fix: correct OXEN EL registers, add to M-box, replace zone HR (not append), fix BACnet desc wrapping
```
