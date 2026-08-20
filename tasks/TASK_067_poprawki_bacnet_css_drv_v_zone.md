# TASK_067 — Poprawki: BACnet table-layout, LEO AC zone HR (poprawne rejestry z dokumentacji)

> **Wymaga wykonanych TASK_065 i TASK_066** przed zastosowaniem tych zmian.

## Cel

Dwie poprawki:
1. Cube BACnet IP — kolumna Opis nie rozszerza się, bo `.reg-table` ma `table-layout: fixed`. Wyłączyć dla tabeli BACnet.
2. LEO AC (DRV V) T-box Zone — `holding_registers_zone` zawiera błędne offsety (4–17 z trybu single). Właściwe rejestry wg dokumentacji T-BOX Zone V4.8 rozdz. 2.5.2 to offsety 0–6.

---

## Zmiana 1 — `frontend/js/app.js`: BACnet — wyłącz fixed table-layout

W funkcji `buildBacnetSection()` znajdź:

```js
  const table = document.createElement('table');
  table.className = 'reg-table';
  table.innerHTML = `
```

Zastąp:

```js
  const table = document.createElement('table');
  table.className = 'reg-table';
  table.style.tableLayout = 'auto';   // nadpisuje fixed z CSS — pozwala kolumnie Opis dopasować szerokość do treści
  table.innerHTML = `
```

---

## Zmiana 2 — `devices/drv_v.json`: zastąp `holding_registers_zone` poprawnymi rejestrami

Uruchom poniższy skrypt Python w terminalu (bezpieczna podmiana tylko pola `holding_registers_zone`):

```python
python3 << 'EOF'
import json

path = 'devices/drv_v.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['holding_registers_zone'] = [
    {
        "offset": 0,
        "name": "WorkMode",
        "description": "Tryb pracy urządzenia sterowany przez BMS.",
        "description_en": "Device operating mode controlled by BMS.",
        "values": {
            "0": "WM_DEF — domyślny po resecie",
            "1": "WM_OFF — urządzenie wyłączone",
            "2": "WM_HT_AUTO — grzanie automatyczne",
            "3": "WM_HT_MANUAL — grzanie ręczne",
            "4": "WM_COOL_AUTO — chłodzenie automatyczne",
            "5": "WM_COOL_MANUAL — chłodzenie ręczne",
            "6": "WM_VENT — wentylacja"
        },
        "values_en": {
            "0": "WM_DEF — default after reset",
            "1": "WM_OFF — device off",
            "2": "WM_HT_AUTO — automatic heating",
            "3": "WM_HT_MANUAL — manual heating",
            "4": "WM_COOL_AUTO — automatic cooling",
            "5": "WM_COOL_MANUAL — manual cooling",
            "6": "WM_VENT — ventilation"
        }
    },
    {
        "offset": 1,
        "name": "FanEffRef",
        "description": "Wydajność wentylatora AC 3-biegowego: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3).",
        "description_en": "3-speed AC fan efficiency: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3).",
        "min": 0,
        "max": 100,
        "unit": "%"
    },
    {
        "offset": 2,
        "name": "DestEnable",
        "description": "Wymuszenie trybu destratyfikacji.",
        "description_en": "Forcing destratification mode.",
        "values": {
            "1": "Disabled — destratyfikacja wyłączona",
            "2": "Enabled — destratyfikacja włączona"
        },
        "values_en": {
            "1": "Disabled",
            "2": "Enabled"
        }
    },
    {
        "offset": 3,
        "name": "DestTempRef",
        "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1]. Warunek: DestTempRef > Td − Tm (Td=czujnik T3 pod sufitem, Tm=temperatura pomieszczenia wg TleadSensorSelect).",
        "description_en": "Temperature difference threshold activating destratification [K×0.1]. Condition: DestTempRef > Td − Tm (Td=T3 ceiling sensor, Tm=room temperature per TleadSensorSelect).",
        "min": 0,
        "max": 100,
        "default": 50,
        "unit": "K×0.1"
    },
    {
        "offset": 5,
        "name": "ModeAuto_FanEffRefMin",
        "description": "Minimalna wydajność wentylatora AC po osiągnięciu temperatury zadanej w trybie AUTO: 0=FAN_SPEED0, 1–33=FAN_SPEED1, 34–66=FAN_SPEED2, 67–100=FAN_SPEED3.",
        "description_en": "Minimum AC fan efficiency after reaching target temperature in AUTO mode: 0=FAN_SPEED0, 1–33=FAN_SPEED1, 34–66=FAN_SPEED2, 67–100=FAN_SPEED3.",
        "min": 0,
        "max": 100,
        "unit": "%"
    },
    {
        "offset": 6,
        "name": "ModeManual_FanEffRef",
        "description": "Wydajność wentylatora AC po osiągnięciu temperatury zadanej w trybie MANUAL: 0=FAN_SPEED0, 1–33=FAN_SPEED1, 34–66=FAN_SPEED2, 67–100=FAN_SPEED3.",
        "description_en": "AC fan efficiency after reaching target temperature in MANUAL mode: 0=FAN_SPEED0, 1–33=FAN_SPEED1, 34–66=FAN_SPEED2, 67–100=FAN_SPEED3.",
        "min": 0,
        "max": 100,
        "unit": "%"
    }
]

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_v.json updated OK')
EOF
```

Następnie walidacja:
```bash
python3 -c "import json,os; [json.load(open(f'devices/{f}')) for f in os.listdir('devices') if f.endswith('.json') and f != '_schema.json']; print('JSON OK')"
```

Rebuild devices-data.js:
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
```

Sync root index.html:
```bash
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

1. **BACnet** — Cube (direct) → BACnet IP: kolumna Opis powinna być tak szeroka, żeby cały tekst zmieścił się w jednej linii (tabela rozszerzy się poziomo).

2. **LEO AC T-box Zone** — wybierz T-box Zone + LEO AC + dodaj urządzenie. W sekcji Holding Registers powinny być widoczne **6 rejestrów**:
   - ZoneID (adres 0x2300)
   - DeviceID (adres 0x2301)
   - WorkMode (adres 0x2302)
   - FanEffRef (adres 0x2303)
   - DestEnable (adres 0x2304)
   - DestTempRef (adres 0x2305)
   - ModeAuto_FanEffRefMin (adres 0x2307 — offset 5 → 8962+5=8967)
   - ModeManual_FanEffRef (adres 0x2308 — offset 6 → 8962+6=8968)

   **Nie powinny** być widoczne rejestry z trybu single (FanEffRef2, OxenState itp.) ani rejestry z offsetów 4–17.

---

## Commit

```
fix: BACnet auto table layout, correct DRV V zone HR registers per T-BOX Zone V4.8 doc
```
