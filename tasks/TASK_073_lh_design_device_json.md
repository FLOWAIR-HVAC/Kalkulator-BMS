# TASK_073 — Nowe urządzenie: LH Design (DRV-LH-HK) dla LUVAQ

> **Wymaga TASK_071** (struktura brands/luvaq/).

## Źródło danych

Dokumentacja: `DRV-LH_HK_c0e838b8.pdf`
SoftwareType: `DRV_LH_HK = 8449`

## Konwencja offsetów (taka sama jak inne urządzenia)

- `input_registers`: JSON offset = PDF offset (bez zmiany, zaczyna od 0x04)
- `holding_registers_single`: JSON offset = PDF offset (bez zmiany, PDF zaczyna od 0x04)
- `holding_registers_group`: JSON offset = PDF natywny offset + 4 (PDF 0x00 → JSON 4)
- `holding_registers_zone`: JSON offset = PDF natywny offset + 4 (identycznie jak group)

---

## Krok 1 — Utwórz `brands/luvaq/devices/drv_lh_hk.json`

Nowy plik — możesz go zapisać w całości (nie jest edycją istniejącego pliku):

```python
python3 << 'EOF'
import json, os

os.makedirs('brands/luvaq/devices', exist_ok=True)

d = {
  "name": "LH Design (DRV LH HK)",
  "description": "Nagrzewnica kanałowa EC z pompą kondensatu. Sterownik DRV-LH-HK. Obsługuje tryby grzania, chłodzenia i wentylacji.",
  "description_en": "EC duct heater/cooler with condensate pump. DRV-LH-HK driver. Supports heating, cooling and ventilation modes.",
  "group_priority": 20,

  "input_registers": [
    {
      "offset": 4, "name": "T3",
      "description": "Temperatura powietrza za wymiennikiem (czujnik T3) [°C×0,1].",
      "description_en": "Supply air temperature after heat exchanger (T3 sensor) [°C×0.1].",
      "min": -1500, "max": 2000, "unit": "x0.1 °C",
      "values": {"28672": "SHORT_CIRCUIT — zwarcie czujnika", "32767": "PT1000_NC — czujnik niepodłączony"},
      "values_en": {"28672": "SHORT_CIRCUIT", "32767": "PT1000_NC — not connected"}
    },
    {
      "offset": 5, "name": "T4",
      "description": "Temperatura w pomieszczeniu (czujnik T4) [°C×0,1].",
      "description_en": "Room temperature (T4 sensor) [°C×0.1].",
      "min": -1500, "max": 2000, "unit": "x0.1 °C",
      "values": {"28672": "SHORT_CIRCUIT — zwarcie czujnika", "32767": "PT1000_NC — czujnik niepodłączony"},
      "values_en": {"28672": "SHORT_CIRCUIT", "32767": "PT1000_NC — not connected"}
    },
    {
      "offset": 6, "name": "FanEff",
      "description": "Aktualna wydajność wentylatora EC [rpm].",
      "description_en": "Current EC fan efficiency [rpm].",
      "min": 0, "max": 65535, "unit": "RPM"
    },
    {
      "offset": 7, "name": "AntifreezeWarehouseState",
      "description": "Stan ochrony przeciwzamrożeniowej.",
      "description_en": "Antifreeze warehouse status.",
      "values": {"0": "NOT_SET — nie ustawiono", "1": "OFF_1 — wyłączona", "2": "ON_2 — włączona"},
      "values_en": {"0": "NOT_SET", "1": "OFF_1 — disabled", "2": "ON_2 — enabled"}
    },
    {
      "offset": 8, "name": "DestStatus",
      "description": "Stan destratyfikacji.",
      "description_en": "Destratification status.",
      "values": {"0": "NOT_SET — nie ustawiono", "1": "OFF_1 — wyłączona", "2": "ON_2 — włączona"},
      "values_en": {"0": "NOT_SET", "1": "OFF_1 — disabled", "2": "ON_2 — enabled"}
    },
    {
      "offset": 9, "name": "FanEcConnect",
      "description": "Status połączenia wentylatora EC.",
      "description_en": "EC fan connection status.",
      "values": {"1": "NOT_CONNECTED_1 — niepodłączony", "2": "CONNECTED_2 — podłączony"},
      "values_en": {"1": "NOT_CONNECTED_1 — not connected", "2": "CONNECTED_2 — connected"}
    },
    {
      "offset": 10, "name": "FuseStateEC",
      "description": "Stan bezpiecznika wentylatora EC (bity 4–7 = stan bezpiecznika).",
      "description_en": "Fuse state for EC fan (bits 4–7 = fuse condition).",
      "values": {"0": "NOT_SET", "1": "FUSE_OK — bezpiecznik sprawny", "2": "FUSE_BLOWN — bezpiecznik przepalony"},
      "values_en": {"0": "NOT_SET", "1": "FUSE_OK — fuse OK", "2": "FUSE_BLOWN — fuse blown"}
    },
    {
      "offset": 11, "name": "ValveState",
      "description": "Stan zaworu.",
      "description_en": "Valve state.",
      "values": {"0": "IDLE — stan spoczynku", "1": "ON_1 — otwarty", "2": "OFF_2 — zamknięty"},
      "values_en": {"0": "IDLE", "1": "ON_1 — open", "2": "OFF_2 — closed"}
    },
    {
      "offset": 12, "name": "PumpcAlarmState",
      "description": "Stan alarmu pompy kondensatu.",
      "description_en": "Drain pump alarm state.",
      "values": {"0": "IDLE — spoczynek", "1": "OFF_1 — wyłączona", "2": "WARNING — ostrzeżenie", "3": "DANGER — alarm"},
      "values_en": {"0": "IDLE", "1": "OFF_1 — disabled", "2": "WARNING", "3": "DANGER"}
    },
    {
      "offset": 13, "name": "PumpcDetect",
      "description": "Detekcja pompy kondensatu.",
      "description_en": "Drain pump detect.",
      "values": {"0": "OFF_0 — niewykryta", "1": "ON_1 — wykryta"},
      "values_en": {"0": "OFF_0 — not detected", "1": "ON_1 — detected"}
    },
    {
      "offset": 14, "name": "PumpcAlarmDuration",
      "description": "Czas trwania alarmu pompy kondensatu [s]. 65535 = nieskończony.",
      "description_en": "Pump drain alarm duration [s]. 65535 = infinite.",
      "min": 0, "max": 65534, "unit": "s",
      "values": {"65535": "DELAY_INFINITE — nieskończony"},
      "values_en": {"65535": "DELAY_INFINITE — infinite"}
    },
    {
      "offset": 15, "name": "PumpcInputState",
      "description": "Stan wejścia VNTLCD_NO pompy kondensatu.",
      "description_en": "Drain pump VNTLCD_NO input state.",
      "values": {"0": "NOT_SET", "1": "CLOSE_1 — zamknięty", "2": "OPEN_2 — otwarty"},
      "values_en": {"0": "NOT_SET", "1": "CLOSE_1 — closed", "2": "OPEN_2 — open"}
    },
    {
      "offset": 16, "name": "PumpcAI_value",
      "description": "Napięcie wejścia analogowego pompy kondensatu [V×0,1].",
      "description_en": "Drain pump VNTLCD_AI voltage [V×0.1]. Range 0–10V.",
      "min": 0, "max": 100, "unit": "x0.1 V"
    }
  ],

  "holding_registers_group": [
    {
      "offset": 4, "name": "WorkMode",
      "description": "Tryb pracy urządzenia — sterowany przez BMS.",
      "description_en": "Device work mode — controlled by BMS.",
      "default": 2,
      "values": {
        "0": "NOT_SET — nie ustawiono",
        "1": "WM_OFF — urządzenie wyłączone",
        "2": "WM_HEAT_AUTO — grzanie automatyczne",
        "3": "WM_HEAT_MANUAL — grzanie ręczne",
        "4": "WM_COOL_AUTO — chłodzenie automatyczne",
        "5": "WM_COOL_MANUAL — chłodzenie ręczne",
        "6": "WM_VENTILATION — wentylacja"
      },
      "values_en": {
        "0": "NOT_SET",
        "1": "WM_OFF — device off",
        "2": "WM_HEAT_AUTO — automatic heating",
        "3": "WM_HEAT_MANUAL — manual heating",
        "4": "WM_COOL_AUTO — automatic cooling",
        "5": "WM_COOL_MANUAL — manual cooling",
        "6": "WM_VENTILATION — ventilation"
      }
    },
    {
      "offset": 5, "name": "FanEffRef",
      "description": "Nastawa wydajności wentylatora EC [%].",
      "description_en": "Fan efficiency setpoint [%].",
      "min": 0, "max": 100, "unit": "%"
    },
    {
      "offset": 6, "name": "DestEnable",
      "description": "Wymuszenie trybu destratyfikacji.",
      "description_en": "Forcing destratification mode.",
      "default": 1,
      "values": {"0": "NOT_SET — nie ustawiono", "1": "OFF_1 — wyłączone", "2": "ON_2 — włączone"},
      "values_en": {"0": "NOT_SET", "1": "OFF_1 — disabled", "2": "ON_2 — enabled"}
    },
    {
      "offset": 7, "name": "DestTempRef",
      "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1].",
      "description_en": "Target value for destratification mode [K×0.1].",
      "min": 0, "max": 100, "default": 50, "unit": "K×0.1"
    },
    {
      "offset": 9, "name": "ModeAutoFanEffRefMin",
      "description": "Minimalna wydajność wentylatora po osiągnięciu temp. zadanej w trybie AUTO [%].",
      "description_en": "Minimal fan efficiency in AUTO mode [%].",
      "min": 0, "max": 100, "default": 30, "unit": "%"
    },
    {
      "offset": 10, "name": "ModeAutoFanEffRefMax",
      "description": "Maksymalna wydajność wentylatora w trybie AUTO [%].",
      "description_en": "Maximal fan efficiency in AUTO mode [%].",
      "min": 0, "max": 100, "default": 100, "unit": "%"
    },
    {
      "offset": 11, "name": "ModeManualFanEffRef",
      "description": "Wydajność wentylatora po osiągnięciu temp. zadanej w trybie MANUAL [%].",
      "description_en": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
      "min": 0, "max": 100, "unit": "%"
    },
    {
      "offset": 12, "name": "PumpcFanEffRef",
      "description": "Wydajność wentylatora po alarmie pompy kondensatu [%].",
      "description_en": "Fan efficiency after pump condensate alarm [%].",
      "min": 5, "max": 100, "default": 20, "unit": "%"
    },
    {
      "offset": 13, "name": "PumpcAlarmTimeX",
      "description": "Czas X alarmu pompy kondensatu [s]. Krok 5.",
      "description_en": "Condensate pump alarm time X [s]. Step 5.",
      "min": 15, "max": 300, "default": 15, "unit": "s"
    },
    {
      "offset": 14, "name": "PumpcAlarmTimeY",
      "description": "Czas Y alarmu pompy kondensatu [s]. Krok 15.",
      "description_en": "Condensate pump alarm time Y [s]. Step 15.",
      "min": 15, "max": 2100, "default": 480, "unit": "s"
    }
  ],

  "holding_registers_single": [
    {
      "offset": 4, "name": "WorkMode",
      "description": "Tryb pracy urządzenia — sterowany przez BMS.",
      "description_en": "Device work mode — controlled by BMS.",
      "default": 1,
      "values": {
        "0": "NOT_SET — nie ustawiono",
        "1": "WM_OFF — urządzenie wyłączone",
        "2": "WM_HEAT_AUTO — grzanie automatyczne",
        "3": "WM_HEAT_MANUAL — grzanie ręczne",
        "4": "WM_COOL_AUTO — chłodzenie automatyczne",
        "5": "WM_COOL_MANUAL — chłodzenie ręczne",
        "6": "WM_VENTILATION — wentylacja"
      },
      "values_en": {
        "0": "NOT_SET",
        "1": "WM_OFF — device off",
        "2": "WM_HEAT_AUTO — automatic heating",
        "3": "WM_HEAT_MANUAL — manual heating",
        "4": "WM_COOL_AUTO — automatic cooling",
        "5": "WM_COOL_MANUAL — manual cooling",
        "6": "WM_VENTILATION — ventilation"
      }
    },
    {
      "offset": 5, "name": "AntifreezeWarehouseON",
      "description": "Włączenie/wyłączenie ochrony przeciwzamrożeniowej.",
      "description_en": "Antifreeze work mode enable/disable.",
      "default": 2,
      "values": {"0": "NOT_SET — nie ustawiono", "1": "ON_1 — włączona", "2": "OFF_2 — wyłączona"},
      "values_en": {"0": "NOT_SET", "1": "ON_1 — enabled", "2": "OFF_2 — disabled"}
    },
    {
      "offset": 6, "name": "AntifreezeWarehouseTempRef",
      "description": "Temperatura progowa aktywacji ochrony przeciwzamrożeniowej [°C×0,1].",
      "description_en": "Target temperature to enable antifreeze [°C×0.1].",
      "min": 50, "max": 150, "default": 100, "unit": "°C×0.1"
    },
    {
      "offset": 7, "name": "FanEffRef",
      "description": "Nastawa wydajności wentylatora EC [%].",
      "description_en": "Fan efficiency setpoint [%].",
      "min": 0, "max": 100, "unit": "%"
    },
    {
      "offset": 8, "name": "TRef",
      "description": "Temperatura zadana [°C×0,1].",
      "description_en": "Target temperature [°C×0.1].",
      "min": 50, "max": 450, "default": 250, "unit": "°C×0.1"
    },
    {
      "offset": 9, "name": "TLeadVal",
      "description": "Wartość wiodącego czujnika temperatury przesyłana przez Modbus [°C×0,1].",
      "description_en": "Lead temperature sensor value transmitted via Modbus [°C×0.1].",
      "min": -600, "max": 600, "default": 251, "unit": "°C×0.1"
    },
    {
      "offset": 10, "name": "TLeadSensorSelect",
      "description": "Wybór wiodącego czujnika temperatury.",
      "description_en": "Lead sensor selection.",
      "default": 3,
      "values": {
        "0": "NOT_SET — nie ustawiono",
        "1": "TLST_LEAD — wartość z Modbus (TLeadVal)",
        "2": "TLST_T3 — tylko odczyt",
        "3": "TLST_T4 — czujnik T4 (temperatura pomieszczenia)"
      },
      "values_en": {
        "0": "NOT_SET",
        "1": "TLST_LEAD — value via Modbus (TLeadVal)",
        "2": "TLST_T3 — read only",
        "3": "TLST_T4 — T4 sensor (room temperature)"
      }
    },
    {
      "offset": 11, "name": "DestModeForce",
      "description": "Wymuszenie trybu destratyfikacji.",
      "description_en": "Forcing destratification mode.",
      "default": 1,
      "values": {"0": "NOT_SET — nie ustawiono", "1": "OFF_1 — wymuś wyłączenie", "2": "ON_2 — wymuś włączenie"},
      "values_en": {"0": "NOT_SET", "1": "OFF_1 — force off", "2": "ON_2 — force on"}
    },
    {
      "offset": 12, "name": "DestMode",
      "description": "Tryb pracy destratyfikacji.",
      "description_en": "Destratification work mode.",
      "default": 1,
      "values": {
        "0": "NOT_SET — nie ustawiono",
        "1": "OFF_1 — wyłączona",
        "2": "DEST_MD_AUTO_DEPEND — tryb AUTO zależny",
        "3": "DEST_MD_AUTO_INDEPEND — tryb AUTO niezależny",
        "4": "DEST_MD_THERMO — tryb termostatyczny"
      },
      "values_en": {
        "0": "NOT_SET",
        "1": "OFF_1 — disabled",
        "2": "DEST_MD_AUTO_DEPEND — AUTO dependent mode",
        "3": "DEST_MD_AUTO_INDEPEND — AUTO independent mode",
        "4": "DEST_MD_THERMO — thermostatic mode"
      }
    },
    {
      "offset": 13, "name": "DestTempRef",
      "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1].",
      "description_en": "Target value for destratification mode [K×0.1].",
      "min": 0, "max": 100, "default": 50, "unit": "K×0.1"
    },
    {
      "offset": 15, "name": "ModeAutoFanEffRefMin",
      "description": "Minimalna wydajność wentylatora w trybie AUTO [%].",
      "description_en": "Minimal fan efficiency in AUTO mode [%].",
      "min": 0, "max": 100, "unit": "%"
    },
    {
      "offset": 16, "name": "ModeAutoFanEffRefMax",
      "description": "Maksymalna wydajność wentylatora w trybie AUTO [%].",
      "description_en": "Maximal fan efficiency in AUTO mode [%].",
      "min": 0, "max": 100, "default": 100, "unit": "%"
    },
    {
      "offset": 17, "name": "ModeManualFanEffRef",
      "description": "Wydajność wentylatora po osiągnięciu temp. zadanej w trybie MANUAL [%].",
      "description_en": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
      "min": 0, "max": 100, "unit": "%"
    },
    {
      "offset": 18, "name": "PumpcFanEffRef",
      "description": "Wydajność wentylatora po alarmie pompy kondensatu [%].",
      "description_en": "Fan efficiency after pump condensate alarm [%].",
      "min": 5, "max": 100, "default": 20, "unit": "%"
    },
    {
      "offset": 19, "name": "PumpcAlarmTimeX",
      "description": "Czas X alarmu pompy kondensatu [s]. Krok 5.",
      "description_en": "Condensate pump alarm time X [s]. Step 5.",
      "min": 15, "max": 300, "default": 15, "unit": "s"
    },
    {
      "offset": 20, "name": "PumpcAlarmTimeY",
      "description": "Czas Y alarmu pompy kondensatu [s]. Krok 15.",
      "description_en": "Condensate pump alarm time Y [s]. Step 15.",
      "min": 15, "max": 2100, "default": 480, "unit": "s"
    },
    {
      "offset": 21, "name": "PumpcAlarmRst",
      "description": "Reset alarmu pompy kondensatu.",
      "description_en": "Condensate pump alarm reset.",
      "values": {"0": "OFF_0 — wyłączony", "1": "ON_1 — reset aktywny"},
      "values_en": {"0": "OFF_0 — disabled", "1": "ON_1 — reset active"}
    }
  ],

  "holding_registers_zone": [
    {
      "offset": 4, "name": "WorkMode",
      "description": "Tryb pracy urządzenia w trybie Zone.",
      "description_en": "Device work mode in Zone mode.",
      "default": 2,
      "values": {
        "0": "NOT_SET — nie ustawiono",
        "1": "WM_OFF — urządzenie wyłączone",
        "2": "WM_HEAT_AUTO — grzanie automatyczne",
        "3": "WM_HEAT_MANUAL — grzanie ręczne",
        "4": "WM_COOL_AUTO — chłodzenie automatyczne",
        "5": "WM_COOL_MANUAL — chłodzenie ręczne",
        "6": "WM_VENTILATION — wentylacja"
      },
      "values_en": {
        "0": "NOT_SET",
        "1": "WM_OFF — device off",
        "2": "WM_HEAT_AUTO — automatic heating",
        "3": "WM_HEAT_MANUAL — manual heating",
        "4": "WM_COOL_AUTO — automatic cooling",
        "5": "WM_COOL_MANUAL — manual cooling",
        "6": "WM_VENTILATION — ventilation"
      }
    },
    {
      "offset": 5, "name": "FanEffRef",
      "description": "Nastawa wydajności wentylatora EC [%].",
      "description_en": "Fan efficiency setpoint [%].",
      "min": 0, "max": 100, "unit": "%"
    },
    {
      "offset": 6, "name": "DestEnable",
      "description": "Wymuszenie trybu destratyfikacji.",
      "description_en": "Forcing destratification mode.",
      "default": 1,
      "values": {"0": "NOT_SET — nie ustawiono", "1": "OFF_1 — wyłączone", "2": "ON_2 — włączone"},
      "values_en": {"0": "NOT_SET", "1": "OFF_1 — disabled", "2": "ON_2 — enabled"}
    },
    {
      "offset": 7, "name": "DestTempRef",
      "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1].",
      "description_en": "Target value for destratification mode [K×0.1].",
      "min": 0, "max": 100, "default": 50, "unit": "K×0.1"
    },
    {
      "offset": 9, "name": "ModeAutoFanEffRefMin",
      "description": "Minimalna wydajność wentylatora w trybie AUTO [%].",
      "description_en": "Minimal fan efficiency in AUTO mode [%].",
      "min": 0, "max": 100, "default": 30, "unit": "%"
    },
    {
      "offset": 10, "name": "ModeAutoFanEffRefMax",
      "description": "Maksymalna wydajność wentylatora w trybie AUTO [%].",
      "description_en": "Maximal fan efficiency in AUTO mode [%].",
      "min": 0, "max": 100, "default": 100, "unit": "%"
    },
    {
      "offset": 11, "name": "ModeManualFanEffRef",
      "description": "Wydajność wentylatora po osiągnięciu temp. zadanej w trybie MANUAL [%].",
      "description_en": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
      "min": 0, "max": 100, "unit": "%"
    },
    {
      "offset": 12, "name": "PumpcFanEffRef",
      "description": "Wydajność wentylatora po alarmie pompy kondensatu [%].",
      "description_en": "Fan efficiency after pump condensate alarm [%].",
      "min": 5, "max": 100, "default": 20, "unit": "%"
    },
    {
      "offset": 13, "name": "PumpcAlarmTimeX",
      "description": "Czas X alarmu pompy kondensatu [s]. Krok 5.",
      "description_en": "Condensate pump alarm time X [s]. Step 5.",
      "min": 15, "max": 300, "default": 15, "unit": "s"
    },
    {
      "offset": 14, "name": "PumpcAlarmTimeY",
      "description": "Czas Y alarmu pompy kondensatu [s]. Krok 15.",
      "description_en": "Condensate pump alarm time Y [s]. Step 15.",
      "min": 15, "max": 2100, "default": 480, "unit": "s"
    }
  ]
}

with open('brands/luvaq/devices/drv_lh_hk.json', 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_lh_hk.json OK')
EOF
```

---

## Krok 2 — Przebuduj `brands/luvaq/js/devices-data.js`

```python
python3 << 'EOF'
import json, os

# Urządzenia LUVAQ: 3 wspólne z Flowair + 1 wyłącznie LUVAQ
SHARED = ['drv_m.json', 'drv_slim.json', 'drv_el.json']
LUVAQ_ONLY = ['brands/luvaq/devices/drv_lh_hk.json']

devices = {}
for fname in SHARED:
    with open(f'devices/{fname}', encoding='utf-8') as f:
        d = json.load(f)
    devices[d['name']] = d

for fpath in LUVAQ_ONLY:
    if os.path.exists(fpath):
        with open(fpath, encoding='utf-8') as f:
            d = json.load(f)
        devices[d['name']] = d

output = 'const DEVICES_DATA = ' + json.dumps(devices, ensure_ascii=False, indent=2) + ';\n'
with open('brands/luvaq/js/devices-data.js', 'w', encoding='utf-8') as f:
    f.write(output)
print('LUVAQ devices-data.js OK:', list(devices.keys()))
EOF
```

---

## Krok 3 — Walidacja JSON

```bash
python3 -c "import json; json.load(open('brands/luvaq/devices/drv_lh_hk.json', encoding='utf-8')); print('JSON OK')"
```

---

## Weryfikacja w przeglądarce

1. Otwórz `brands/luvaq/index.html`
2. Wybierz sterownik **SMART CONTROL 2.1** (T-box Zone)
3. Dodaj urządzenie — powinno pojawić się **LH Design** na liście
4. Sprawdź że wyświetlają się rejestry HR (WorkMode, FanEffRef, DestEnable itd.) z adresami zaczynającymi się od 0x2322
5. Wybierz sterownik **SCVM (direkt)** i sprawdź że LH Design pojawia się z własnymi rejestrami Single i Group

---

## Commit

```
feat: add LH Design (DRV-LH-HK) device for LUVAQ brand
```
