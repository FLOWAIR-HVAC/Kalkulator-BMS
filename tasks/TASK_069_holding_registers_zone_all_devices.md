# TASK_069 — Poprawne `holding_registers_zone` dla wszystkich urządzeń T-box Zone

> **Wymaga wykonanych TASK_065–068** przed zastosowaniem tych zmian.

## Kontekst i przyczyna błędu

Każdy sterownik ma osobne pule rejestrów:
- T-box zwykły: `input_registers`, `holding_registers_single`, `holding_registers_group`
- T-box Zone: własna lista HR z dokumentacji **T-BOX Zone Modbus RTU V4.8, rozdz. 2**

Błąd: `renderTboxZone()` używa `holding_registers_single` jako fallback, gdy
`holding_registers_zone` jest puste. Te rejestry pochodzą z trybu T-box Single
(mają dodatkowe parametry: Antifreeze, Tref, TLeadVal, itp.), które NIE istnieją
w przestrzeni HR sterownika T-box Zone.

Zasada adresowania (PDF str. 19):
- `0x2320` = ZoneID, `0x2321` = DeviceID, `0x2322` = DRV HR `0x00`
- Formuła: `calcZoneDeviceHRGroupAddress(offset, groupId) = offset + 8990`
- Wynika z tego: **JSON offset = PDF natywny offset DRV HR + 4**

## Zakres zmian

- Dodać `holding_registers_zone` do: ELIS, SLIM, LEO D, LEO EC, LEO AC (fix offsetów),
  LEO COOL, LEO EL, ROBUR NEXT-R, ROBUR NEXT-R KM, LEO KM, OXEN, OXEN EL, CUBE
- ELIS AX i LUNA: bez zmian (`holding_registers_single` jest już poprawny dla Zone)

---

## Zmiana 1 — `devices/drv_v.json` (LEO AC): popraw offsety w `holding_registers_zone`

Obecne offsety: 0,1,2,3,5,6 → **powinny być: 4,5,6,7,9,10**

```python
python3 << 'EOF'
import json

path = 'devices/drv_v.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

# Popraw offsety: dodaj +4 do każdego (PDF native → JSON offset)
offset_map = {0: 4, 1: 5, 2: 6, 3: 7, 5: 9, 6: 10}
for reg in d.get('holding_registers_zone', []):
    reg['offset'] = offset_map[reg['offset']]

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_v.json OK')
EOF
```

---

## Zmiana 2 — `devices/drv_elis.json` (ELIS): dodaj `holding_registers_zone`

```python
python3 << 'EOF'
import json

path = 'devices/drv_elis.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['holding_registers_zone'] = [
  {
    "offset": 4, "name": "WorkMode",
    "description": "Tryb pracy kurtyny powietrznej.",
    "description_en": "Work mode.",
    "values": {"0": "WM_TS — lokalny regulator TS", "1": "WM_OFF — wyłączone", "2": "WM_HEAT — ogrzewanie", "3": "WM_VENT — wentylacja"},
    "values_en": {"0": "WM_TS — local TS regulator", "1": "WM_OFF — device off", "2": "WM_HEAT — heat mode", "3": "WM_VENT — ventilation mode"}
  },
  {
    "offset": 5, "name": "CurtainFanSpeedRef",
    "description": "Wymuszenie prędkości wentylatora kurtyny (3 biegi AC).",
    "description_en": "Forcing fan speed (S1, S2, S3). AC Fan - 3 steps.",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 8, "name": "CurtainProgram",
    "description": "Program pracy kurtyny.",
    "description_en": "Curtain program setting.",
    "values": {"0": "CURT_PRG_NS — brak wymuszenia", "1": "CURT_PRG_K1 — SW3=K1 (temp. lub drzwi)", "2": "CURT_PRG_K2 — SW3=K2 (drzwi, potem temp.)"},
    "values_en": {"0": "CURT_PRG_NS — no forcing", "1": "CURT_PRG_K1 — force SW3 to K1", "2": "CURT_PRG_K2 — force SW3 to K2"}
  },
  {
    "offset": 9, "name": "CurtainFanIdleRef",
    "description": "Prędkość wentylatora kurtyny w trybie czuwania.",
    "description_en": "Stand-by fan operation speed.",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 10, "name": "FanIdleDelay",
    "description": "Opóźnienie włączenia wentylatora w trybie czuwania [s]. 65535 = bez końca.",
    "description_en": "Time delay of stand-by fan operation [s]. 65535 = infinite.",
    "min": 0, "max": 65535, "unit": "s"
  },
  {
    "offset": 11, "name": "ValveIdleDelay",
    "description": "Opóźnienie zamknięcia zaworu w trybie czuwania [s]. Warunek: ValveIdleDelay < FanIdleDelay.",
    "description_en": "Time delay of valve in stand-by fan operation [s]. Condition: ValveIdleDelay < FanIdleDelay.",
    "min": 0, "max": 65535, "unit": "s"
  },
  {
    "offset": 12, "name": "AntifreezeWaterExchanger",
    "description": "Ochrona przeciwzamrożeniowa wymiennika wody.",
    "description_en": "Water exchanger antifreeze state.",
    "values": {"0": "NOT_SET — nie ustawiono", "1": "ON_1 — włączone", "2": "OFF_2 — wyłączone"},
    "values_en": {"0": "NOT_SET", "1": "ON_1 — enabled", "2": "OFF_2 — disabled"}
  },
  {
    "offset": 13, "name": "AntifreezeWaterExchangerTempRef",
    "description": "Temperatura docelowa aktywacji ochrony przeciwzamrożeniowej wymiennika [°C×0,1].",
    "description_en": "Target temperature to enable water exchanger antifreeze [°C×0.1].",
    "min": 50, "max": 150, "unit": "°C×0.1"
  }
]

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_elis.json OK')
EOF
```

---

## Zmiana 3 — `devices/drv_slim.json` (SLIM): dodaj `holding_registers_zone`

SLIM ma identyczne HR jak ELIS (ten sam rozdz. 2.2.2 w dokumentacji).

```python
python3 << 'EOF'
import json

# Skopiuj holding_registers_zone z ELIS do SLIM
with open('devices/drv_elis.json', encoding='utf-8') as f:
    elis = json.load(f)

path = 'devices/drv_slim.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['holding_registers_zone'] = elis['holding_registers_zone']

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_slim.json OK')
EOF
```

---

## Zmiana 4 — `devices/drv_d.json` (LEO D): dodaj `holding_registers_zone`

PDF rozdz. 2.3.2 — 4 rejestry.

```python
python3 << 'EOF'
import json

path = 'devices/drv_d.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['holding_registers_zone'] = [
  {
    "offset": 4, "name": "WorkMode",
    "description": "Tryb pracy destratyfikatora.",
    "description_en": "Work mode.",
    "values": {"1": "WM_OFF — destratyfikacja wyłączona", "3": "WM_AUTO — tryb AUTO", "4": "WM_MANUAL — tryb MANUAL"},
    "values_en": {"1": "WM_OFF — off", "3": "WM_AUTO — automatic mode", "4": "WM_MANUAL — manual mode"}
  },
  {
    "offset": 5, "name": "FanEffRef",
    "description": "Wydajność wentylatora (3 biegi AC).",
    "description_en": "Fan efficiency setting. AC Fan - 3 steps.",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 6, "name": "DestTempRef",
    "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1]. Warunek: DestTempRef > T3 − Tm.",
    "description_en": "Target value for launching destratification [K×0.1]. Condition: DestTempRef > Td − Tm.",
    "min": 0, "max": 100, "default": 50, "unit": "K×0.1"
  },
  {
    "offset": 7, "name": "WorkModeTempRef",
    "description": "Temperatura zadana destratyfikacji w trybie MANUAL [°C×0,1].",
    "description_en": "Target temperature for destratification in MANUAL mode [°C×0.1].",
    "min": 50, "max": 450, "unit": "°C×0.1"
  }
]

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_d.json OK')
EOF
```

---

## Zmiana 5 — `devices/drv_m.json` (LEO EC): dodaj `holding_registers_zone`

PDF rozdz. 2.4.2 — 8 rejestrów (offset 4 pominięty = NULL_4).

```python
python3 << 'EOF'
import json

path = 'devices/drv_m.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['holding_registers_zone'] = [
  {
    "offset": 4, "name": "WorkMode",
    "description": "Tryb pracy nagrzewnicy EC.",
    "description_en": "Work mode.",
    "values": {"0": "WM_DEF — domyślny po resecie", "1": "WM_OFF — wyłączone", "2": "WM_HT_AUTO — grzanie auto", "3": "WM_HT_MANUAL — grzanie ręczne", "4": "WM_COOL_AUTO — chłodzenie auto", "5": "WM_COOL_MANUAL — chłodzenie ręczne", "6": "WM_VENT — wentylacja"},
    "values_en": {"0": "WM_DEF — default after reset", "1": "WM_OFF — off", "2": "WM_HT_AUTO — automatic heating", "3": "WM_HT_MANUAL — manual heating", "4": "WM_COOL_AUTO — automatic cooling", "5": "WM_COOL_MANUAL — manual cooling", "6": "WM_VENT — ventilation"}
  },
  {
    "offset": 5, "name": "FanEffRef",
    "description": "Wydajność wentylatora EC [%].",
    "description_en": "Fan efficiency setting [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 6, "name": "DestEnable",
    "description": "Wymuszenie trybu destratyfikacji.",
    "description_en": "Forcing destratification mode.",
    "values": {"1": "Disabled — wyłączone", "2": "Enabled — włączone"},
    "values_en": {"1": "Disabled", "2": "Enabled"}
  },
  {
    "offset": 7, "name": "DestTempRef",
    "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1].",
    "description_en": "Target value for launching destratification [K×0.1].",
    "min": 0, "max": 100, "default": 50, "unit": "K×0.1"
  },
  {
    "offset": 9, "name": "ModeAuto_FanEffRefMin",
    "description": "Minimalna wydajność wentylatora w trybie AUTO [%].",
    "description_en": "Minimal fan efficiency in AUTO mode [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 10, "name": "ModeAuto_FanEffRefMax",
    "description": "Maksymalna wydajność wentylatora w trybie AUTO [%].",
    "description_en": "Maximal fan efficiency in AUTO mode [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 11, "name": "ModeManual_FanEffRef",
    "description": "Wydajność wentylatora po osiągnięciu temp. zadanej w trybie MANUAL [%].",
    "description_en": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
    "min": 0, "max": 100, "unit": "%"
  }
]

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_m.json OK')
EOF
```

---

## Zmiana 6 — `devices/drv_cool.json` (LEO COOL): dodaj `holding_registers_zone`

PDF rozdz. 2.6.2 — WorkMode, FanEffRef, NULL×3, ModeAutoMin, ModeManual.

```python
python3 << 'EOF'
import json

path = 'devices/drv_cool.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['holding_registers_zone'] = [
  {
    "offset": 4, "name": "WorkMode",
    "description": "Tryb pracy chłodnicy.",
    "description_en": "Work mode.",
    "values": {"0": "WM_DEF — domyślny po resecie", "1": "WM_OFF — wyłączone", "2": "WM_HT_AUTO — grzanie auto", "3": "WM_HT_MANUAL — grzanie ręczne", "4": "WM_COOL_AUTO — chłodzenie auto", "5": "WM_COOL_MANUAL — chłodzenie ręczne", "6": "WM_VENT — wentylacja"},
    "values_en": {"0": "WM_DEF — default after reset", "1": "WM_OFF — off", "2": "WM_HT_AUTO — automatic heating", "3": "WM_HT_MANUAL — manual heating", "4": "WM_COOL_AUTO — automatic cooling", "5": "WM_COOL_MANUAL — manual cooling", "6": "WM_VENT — ventilation"}
  },
  {
    "offset": 5, "name": "FanEffRef",
    "description": "Wydajność wentylatora AC 3-biegowego.",
    "description_en": "Fan efficiency setting. AC Fan - 3 steps.",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 9, "name": "ModeAuto_FanEffRefMin",
    "description": "Minimalna wydajność wentylatora w trybie AUTO [%].",
    "description_en": "Minimal fan efficiency after attaining target temperature in AUTO mode. AC Fan - 3 steps.",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 10, "name": "ModeManual_FanEffRef",
    "description": "Wydajność wentylatora w trybie MANUAL [%].",
    "description_en": "Fan efficiency after attaining target temperature in MANUAL mode. AC Fan - 3 steps.",
    "min": 0, "max": 100, "unit": "%"
  }
]

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_cool.json OK')
EOF
```

---

## Zmiana 7 — `devices/drv_el.json` (LEO EL): dodaj `holding_registers_zone`

PDF rozdz. 2.7.2 — 8 rejestrów (offsety 7,8 = NULL).

```python
python3 << 'EOF'
import json

path = 'devices/drv_el.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['holding_registers_zone'] = [
  {
    "offset": 4, "name": "WorkMode",
    "description": "Tryb pracy nagrzewnicy elektrycznej.",
    "description_en": "Work mode.",
    "values": {"0": "WM_TS — lokalny regulator TS", "1": "WM_OFF — wyłączone", "2": "WM_AUTO — tryb automatyczny", "3": "WM_HEAT — grzanie ręczne", "4": "WM_VENT — wentylacja"},
    "values_en": {"0": "WM_TS — local TS regulator", "1": "WM_OFF — off", "2": "WM_AUTO — automatic mode", "3": "WM_HEAT — manual heating", "4": "WM_VENT — ventilation"}
  },
  {
    "offset": 5, "name": "FanSpeedRef",
    "description": "Wydajność wentylatora AC 3-biegowego.",
    "description_en": "Fan efficiency setting. AC Fan - 3 steps.",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 6, "name": "DestTempRef",
    "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1].",
    "description_en": "Target value for launching destratification [K×0.1].",
    "min": 0, "max": 100, "default": 50, "unit": "K×0.1"
  },
  {
    "offset": 9, "name": "ElectricHeaterPTCPowerL",
    "description": "Moc grzałki elektrycznej LEO EL L w trybie grzania ręcznego (SW3.5=K1).",
    "description_en": "Electric heater power for LEO EL L in manual heating mode (SW3.5=K1).",
    "values": {"1": "OFF/OFF — wyłączone", "2": "OFF/ON — 1 stopień grzania", "3": "ON/OFF — 2 stopień grzania", "4": "ON/ON — 3 stopień grzania"},
    "values_en": {"1": "OFF/OFF — off", "2": "OFF/ON — 1 heat setting", "3": "ON/OFF — 2 heat setting", "4": "ON/ON — 3 heat setting"}
  },
  {
    "offset": 10, "name": "ElectricHeaterPTCPowerS",
    "description": "Moc grzałki elektrycznej LEO EL S w trybie grzania ręcznego (SW3.5=K2).",
    "description_en": "Electric heater power for LEO EL S in manual heating mode (SW3.5=K2).",
    "values": {"1": "OFF/OFF — wyłączone", "2": "OFF/ON — 1 stopień grzania", "3": "ON/ON — 2 stopień grzania", "4": "ON/ON — 2 stopień grzania"},
    "values_en": {"1": "OFF/OFF — off", "2": "OFF/ON — 1 heat setting", "3": "ON/ON — 2 heat setting", "4": "ON/ON — 2 heat setting"}
  },
  {
    "offset": 11, "name": "ModeAuto_FanEffRefMin",
    "description": "Minimalna wydajność wentylatora po osiągnięciu temp. zadanej w trybie AUTO [%].",
    "description_en": "Minimal fan efficiency after attaining target temperature in AUTO mode [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 12, "name": "ModeManual_FanEffRef",
    "description": "Wydajność wentylatora po osiągnięciu temp. zadanej w trybie MANUAL [%].",
    "description_en": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
    "min": 0, "max": 100, "unit": "%"
  }
]

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_el.json OK')
EOF
```

---

## Zmiana 8 — `devices/drv_robur_next.json` (ROBUR NEXT-R): dodaj `holding_registers_zone`

PDF rozdz. 2.8.2 — WorkMode + offsety 12–15 (0x08–0x0B); offsety 5–11 = NULL (pominięte).

```python
python3 << 'EOF'
import json

path = 'devices/drv_robur_next.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['holding_registers_zone'] = [
  {
    "offset": 4, "name": "WorkMode",
    "description": "Tryb pracy nagrzewnicy gazowej ROBUR.",
    "description_en": "Work mode.",
    "values": {"0": "NS — tylko odczyt", "1": "OFF — wyłączone", "2": "HEAT_AUTO — grzanie automatyczne", "3": "HEAT_MANUAL — grzanie ręczne", "4": "VENT — wentylacja"},
    "values_en": {"0": "NS — read only", "1": "OFF — off", "2": "HEAT_AUTO — automatic heating", "3": "HEAT_MANUAL — manual heating", "4": "VENT — ventilation"}
  },
  {
    "offset": 12, "name": "STBTemperatureAlarmOn",
    "description": "Temperatura aktywacji alarmu STB (T3 ≥ próg → alarm). Domyślnie 90,0°C [K×0,1].",
    "description_en": "Target temperature to invoke STB alarm state (T3 >= threshold). Default 90.0°C [K×0.1].",
    "min": 810, "max": 1200, "default": 900, "unit": "K×0.1"
  },
  {
    "offset": 13, "name": "STBTemperatureAlarmOff",
    "description": "Temperatura kasowania alarmu STB [K×0,1]. Warunek: STB_T_OFF < STB_T_REF.",
    "description_en": "Target temperature to reset STB alarm state [K×0.1]. Condition: STB_T_OFF < STB_T_REF.",
    "min": 610, "max": 800, "unit": "K×0.1"
  },
  {
    "offset": 14, "name": "ContModeFanSpeedRef",
    "description": "Prędkość wentylatora po osiągnięciu temperatury zadanej (0=wyłączony, 100=włączony).",
    "description_en": "Fan speed after attaining target temperature (0=off, 100=on).",
    "values": {"0": "Fan off — wentylator wyłączony", "100": "Fan on — wentylator włączony"}
  },
  {
    "offset": 15, "name": "GasBurnerLvlRef",
    "description": "Moc palnika gazowego w trybie grzania ręcznego.",
    "description_en": "Gas heater power in manual heating work mode.",
    "values": {"0": "Read only — tylko odczyt", "1": "Stopień 1 palnika", "2": "Stopień 2 palnika"},
    "values_en": {"0": "Read only", "1": "Gas burner first step", "2": "Gas burner second step"}
  }
]

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_robur_next.json OK')
EOF
```

---

## Zmiana 9 — `devices/drv_robur_next_km.json` (ROBUR NEXT-R KM): dodaj `holding_registers_zone`

PDF rozdz. 2.9.2 — 15 rejestrów (offsety 4–18).

```python
python3 << 'EOF'
import json

path = 'devices/drv_robur_next_km.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['holding_registers_zone'] = [
  {
    "offset": 4, "name": "WorkMode",
    "description": "Tryb pracy nagrzewnicy gazowej ROBUR KM.",
    "description_en": "Work mode.",
    "values": {"0": "NS — tylko odczyt", "1": "OFF — wyłączone", "2": "HEAT_AUTO — grzanie automatyczne", "3": "HEAT_MANUAL — grzanie ręczne", "4": "VENT — wentylacja"},
    "values_en": {"0": "NS — read only", "1": "OFF — off", "2": "HEAT_AUTO — automatic heating", "3": "HEAT_MANUAL — manual heating", "4": "VENT — ventilation"}
  },
  {
    "offset": 5, "name": "DamperForceMode",
    "description": "Tryb wymuszenia klapy mieszania.",
    "description_en": "Damper forcing mode.",
    "values": {"0": "DAMPER_FMD_NS — tylko odczyt", "1": "DAMPER_FMD_OFF — wymuszenie wyłączone", "2": "DAMPER_FMD_ON — zależnie od temperatury T1"},
    "values_en": {"0": "DAMPER_FMD_NS — read only", "1": "DAMPER_FMD_OFF — forcing off", "2": "DAMPER_FMD_ON — depends on T1 temperature"}
  },
  {
    "offset": 6, "name": "DamperForceTempRef",
    "description": "Temperatura graniczna otwierania klapy w trybie wymuszenia [K×0,1].",
    "description_en": "Target temperature to open damper in forcing mode [K×0.1].",
    "min": -100, "max": 150, "unit": "K×0.1"
  },
  {
    "offset": 7, "name": "DamperForceLevelRef",
    "description": "Pozycja klapy w trybie wymuszenia DAMPER_FMD_ON [%].",
    "description_en": "Damper position in DAMPER_FMD_ON mode [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 8, "name": "DamperLevelRef",
    "description": "Pozycja klapy mieszania [%].",
    "description_en": "Damper position [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 9, "name": "DamperContLevelRef",
    "description": "Pozycja klapy w trybie WM_WINTER_CONT [%]. Domyślnie 30%.",
    "description_en": "Damper position in WM_WINTER_CONT mode [%]. Default 30%.",
    "min": 0, "max": 100, "default": 30, "unit": "%"
  },
  {
    "offset": 10, "name": "FanRoofForceEffRef",
    "description": "Wymuszenie zwiększenia prędkości wentylatora dachowego (dodawane do FanEffRef) [%].",
    "description_en": "Forcing fan roof speed increase (added to FanEffRef) [%].",
    "min": -100, "max": 100, "default": 0, "unit": "%"
  },
  {
    "offset": 11, "name": "FanRoofMode",
    "description": "Tryb pracy wentylatora dachowego.",
    "description_en": "Fan roof work mode.",
    "values": {"0": "FR_MD_NS — tylko odczyt", "1": "FR_MD_01 — zależnie od DamperLevelRef i FanEffRef", "2": "FR_MD_02 — zależnie od DamperLevelRef"},
    "values_en": {"0": "FR_MD_NS — read only", "1": "FR_MD_01 — depends on DamperLevelRef and FanEffRef", "2": "FR_MD_02 — depends on DamperLevelRef"}
  },
  {
    "offset": 12, "name": "STBTemperatureAlarmOn",
    "description": "Temperatura aktywacji alarmu STB [K×0,1]. Domyślnie 90,0°C.",
    "description_en": "Target temperature to invoke STB alarm state [K×0.1]. Default 90.0°C.",
    "min": 810, "max": 1200, "default": 900, "unit": "K×0.1"
  },
  {
    "offset": 13, "name": "STBTemperatureAlarmOff",
    "description": "Temperatura kasowania alarmu STB [K×0,1].",
    "description_en": "Target temperature to reset STB alarm state [K×0.1].",
    "min": 610, "max": 800, "unit": "K×0.1"
  },
  {
    "offset": 14, "name": "ContModeFanSpeedRef",
    "description": "Prędkość wentylatora po osiągnięciu temperatury zadanej (0=wyłączony, 100=włączony).",
    "description_en": "Fan speed after attaining target temperature (0=off, 100=on).",
    "values": {"0": "Fan off — wentylator wyłączony", "100": "Fan on — wentylator włączony"}
  },
  {
    "offset": 15, "name": "GasBurnerLvlRef",
    "description": "Moc palnika gazowego w trybie grzania ręcznego.",
    "description_en": "Gas heater power in manual heating work mode.",
    "values": {"0": "Read only — tylko odczyt", "1": "Stopień 1 palnika", "2": "Stopień 2 palnika"},
    "values_en": {"0": "Read only", "1": "Gas burner first step", "2": "Gas burner second step"}
  },
  {
    "offset": 16, "name": "ExternalInputTH1DamperLevelRef",
    "description": "Pozycja klapy dla sygnału zewnętrznego EXT TH1 [%].",
    "description_en": "Damper position for EXT TH1 [%].",
    "min": 0, "max": 100, "default": 100, "unit": "%"
  },
  {
    "offset": 17, "name": "FilterMaxWorkTime",
    "description": "Czas pracy filtra do aktywacji alarmu filtra [h].",
    "description_en": "Time after which the filter alarm will activate [h].",
    "min": 100, "max": 4000, "default": 4000, "unit": "h"
  },
  {
    "offset": 18, "name": "ExternalInputTH2DamperLevelRef",
    "description": "Pozycja klapy dla sygnału zewnętrznego EXT TH2 [%].",
    "description_en": "Damper position for EXT TH2 [%].",
    "min": 0, "max": 100, "default": 100, "unit": "%"
  }
]

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_robur_next_km.json OK')
EOF
```

---

## Zmiana 10 — `devices/drv_km.json` (LEO KM): dodaj `holding_registers_zone`

PDF rozdz. 2.10.2 — 17 rejestrów (offsety 4–20).

```python
python3 << 'EOF'
import json

path = 'devices/drv_km.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['holding_registers_zone'] = [
  {
    "offset": 4, "name": "WorkMode",
    "description": "Tryb pracy nagrzewnicy z komorą mieszania.",
    "description_en": "Work mode.",
    "values": {"0": "WM_NS — tylko odczyt", "1": "WM_OFF — wyłączone", "2": "WM_HT — grzanie", "3": "WM_COOL — chłodzenie", "4": "WM_VENT — wentylacja"},
    "values_en": {"0": "WM_NS — read only", "1": "WM_OFF — off", "2": "WM_HT — heat", "3": "WM_COOL — cool", "4": "WM_VENT — ventilation"}
  },
  {
    "offset": 5, "name": "DamperForceMode",
    "description": "Tryb wymuszenia klapy mieszania.",
    "description_en": "Damper forcing mode.",
    "values": {"0": "DAMPER_FMD_NS — tylko odczyt", "1": "DAMPER_FMD_OFF — wyłączone", "2": "DAMPER_FMD_ON — zależnie od temp. T1"},
    "values_en": {"0": "DAMPER_FMD_NS — read only", "1": "DAMPER_FMD_OFF — off", "2": "DAMPER_FMD_ON — depends on T1"}
  },
  {
    "offset": 6, "name": "DamperForceTempRef",
    "description": "Temperatura graniczna otwierania klapy w trybie wymuszenia [°C×0,1].",
    "description_en": "Target temperature to open damper in forcing mode [°C×0.1].",
    "min": -100, "max": 150, "unit": "°C×0.1"
  },
  {
    "offset": 7, "name": "DamperForceLevelRef",
    "description": "Pozycja klapy w trybie wymuszenia [%].",
    "description_en": "Damper position in forcing mode [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 8, "name": "DamperLevelRef",
    "description": "Pozycja klapy mieszania [%].",
    "description_en": "Damper position [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 9, "name": "FanEffRef",
    "description": "Wydajność wentylatora [%].",
    "description_en": "Fan efficiency setting [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 10, "name": "FanRoofForceEffRef",
    "description": "Wymuszenie wydajności wentylatora dachowego (dodawane do FanEffRef) [%].",
    "description_en": "Forcing fan roof efficiency (added to FanEffRef) [%].",
    "min": -100, "max": 100, "unit": "%"
  },
  {
    "offset": 11, "name": "FanRoofMode",
    "description": "Tryb pracy wentylatora dachowego.",
    "description_en": "Fan roof work mode.",
    "values": {"0": "FR_MD_NS — tylko odczyt", "1": "FR_MD_01 — zależnie od DamperLevelRef i FanEffRef", "2": "FR_MD_02 — zależnie od DamperLevelRef"},
    "values_en": {"0": "FR_MD_NS — read only", "1": "FR_MD_01 — depends on DamperLevelRef and FanEffRef", "2": "FR_MD_02 — depends on DamperLevelRef"}
  },
  {
    "offset": 12, "name": "ThermostatModeState",
    "description": "Tryb termostatyczny wentylatora.",
    "description_en": "Thermostatic mode.",
    "values": {"0": "Wyłączony", "1": "Włączony"},
    "values_en": {"0": "Off", "1": "On"}
  },
  {
    "offset": 13, "name": "ThermostatModeFanEffRef",
    "description": "Wydajność wentylatora w trybie termostatycznym [%].",
    "description_en": "Fan efficiency in thermostatic mode [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 14, "name": "TLeadSensorSelectSupply",
    "description": "Wybór czujnika wiodącego (zasilanie).",
    "description_en": "Leading sensor select (supply).",
    "values": {"0": "TLST_ZONE — czujnik strefy", "2": "TLST_T3 — czujnik T3"},
    "values_en": {"0": "TLST_ZONE — zone sensor", "2": "TLST_T3 — T3 sensor"}
  },
  {
    "offset": 15, "name": "T3LeadSensorOffset",
    "description": "Korekcja odczytu czujnika T3 [°C×0,1].",
    "description_en": "Temperature sensor T3 offset [°C×0.1].",
    "min": -100, "max": 100, "unit": "°C×0.1"
  },
  {
    "offset": 16, "name": "FilterMaxWorkTime",
    "description": "Czas pracy filtra do aktywacji alarmu [h].",
    "description_en": "Time after which the filter alarm will activate [h].",
    "min": 100, "max": 4000, "default": 4000, "unit": "h"
  },
  {
    "offset": 17, "name": "ExternalInputTH1FanRef",
    "description": "Wydajność wentylatora dla sygnału EXT TH1 [%].",
    "description_en": "Fan efficiency for EXT TH1 [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 18, "name": "ExternalInputTH2FanRef",
    "description": "Wydajność wentylatora dla sygnału EXT TH2 [%].",
    "description_en": "Fan efficiency for EXT TH2 [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 19, "name": "ExternalInputTH1DamperRef",
    "description": "Pozycja klapy dla sygnału EXT TH1 [%].",
    "description_en": "Damper position for EXT TH1 [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 20, "name": "ExternalInputTH2DamperRef",
    "description": "Pozycja klapy dla sygnału EXT TH2 [%].",
    "description_en": "Damper position for EXT TH2 [%].",
    "min": 0, "max": 100, "unit": "%"
  }
]

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_km.json OK')
EOF
```

---

## Zmiana 11 — `devices/drv_oxen.json` (OXEN): dodaj `holding_registers_zone`

PDF rozdz. 2.11.2 — 11 rejestrów (offsety 4–14).

```python
python3 << 'EOF'
import json

path = 'devices/drv_oxen.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['holding_registers_zone'] = [
  {
    "offset": 4, "name": "FansEffRef_1",
    "description": "Wydajność wentylatorów grupy I (nawiew) [%]. Uwaga: FansEffRef_1 = FansEffRef_2.",
    "description_en": "Fan efficiency setting group I (supply fans) [%]. Note: FansEffRef_1 = FansEffRef_2.",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 5, "name": "FansEffRef_2",
    "description": "Wydajność wentylatorów grupy II (wywiew) [%].",
    "description_en": "Fan efficiency setting group II (exhaust fans) [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 6, "name": "OxenState",
    "description": "Stan pracy rekuperatora.",
    "description_en": "Work status.",
    "values": {"0": "OXEN_ST_OFF — wyłączony", "1": "OXEN_ST_ECO — włączony (ECO)"},
    "values_en": {"0": "OXEN_ST_OFF — disabled", "1": "OXEN_ST_ECO — enabled"}
  },
  {
    "offset": 7, "name": "OxenMode",
    "description": "Tryb pracy (bypass).",
    "description_en": "Work mode (bypass).",
    "values": {"0": "OXEN_MD_AUTO — regulacja automatyczna", "1": "OXEN_MD_WINTER — tryb zimowy (bypass off)", "2": "OXEN_MD_SUMMER — tryb letni (bypass on)"},
    "values_en": {"0": "OXEN_MD_AUTO — automatic", "1": "OXEN_MD_WINTER — winter (bypass off)", "2": "OXEN_MD_SUMMER — summer (bypass on)"}
  },
  {
    "offset": 8, "name": "FilterMaxWorkTime",
    "description": "Czas pracy filtra do aktywacji alarmu [h].",
    "description_en": "Time after which the filter alarm will activate [h].",
    "min": 100, "max": 4000, "default": 4000, "unit": "h"
  },
  {
    "offset": 9, "name": "TleadSensorSelectSupply",
    "description": "Wybór czujnika wiodącego (zasilanie).",
    "description_en": "Leading sensor select (supply).",
    "values": {"0": "TLST_ZONE — czujnik strefy", "2": "TLST_T3 — czujnik T3 (tylko odczyt)"},
    "values_en": {"0": "TLST_ZONE — zone sensor", "2": "TLST_T3 — read only"}
  },
  {
    "offset": 10, "name": "T3LeadSensorOffset",
    "description": "Korekcja odczytu czujnika T3 [°C×0,1].",
    "description_en": "Temperature sensor T3 offset [°C×0.1].",
    "min": -100, "max": 100, "unit": "°C×0.1"
  },
  {
    "offset": 11, "name": "ExternalInputTH1FanRef1",
    "description": "Wydajność wentylatorów grupy I dla sygnału EXT TH1 [%].",
    "description_en": "Fan efficiency group I (supply fans) for EXT TH1 [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 12, "name": "ExternalInputTH2FanRef1",
    "description": "Wydajność wentylatorów grupy I dla sygnału EXT TH2 [%].",
    "description_en": "Fan efficiency group I (supply fans) for EXT TH2 [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 13, "name": "ExternalInputTH1FanRef2",
    "description": "Wydajność wentylatorów grupy II dla sygnału EXT TH1 [%].",
    "description_en": "Fan efficiency group II (exhaust fans) for EXT TH1 [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 14, "name": "ExternalInputTH2FanRef2",
    "description": "Wydajność wentylatorów grupy II dla sygnału EXT TH2 [%].",
    "description_en": "Fan efficiency group II (exhaust fans) for EXT TH2 [%].",
    "min": 0, "max": 100, "unit": "%"
  }
]

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_oxen.json OK')
EOF
```

---

## Zmiana 12 — `devices/drv_oxen_el.json` (OXEN EL): skopiuj z OXEN

OXEN EL i OXEN mają identyczne rejestry Zone HR.

```python
python3 << 'EOF'
import json

with open('devices/drv_oxen.json', encoding='utf-8') as f:
    oxen = json.load(f)

path = 'devices/drv_oxen_el.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['holding_registers_zone'] = oxen['holding_registers_zone']

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_oxen_el.json OK')
EOF
```

---

## Zmiana 13 — `devices/drv_cube.json` (CUBE): dodaj `holding_registers_zone`

PDF rozdz. 2.12.2 — 12 rejestrów (offsety 4–15). Uwaga: PDF kolejność 0x0A=Clg, 0x0B=Htg.

```python
python3 << 'EOF'
import json

path = 'devices/drv_cube.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['holding_registers_zone'] = [
  {
    "offset": 4, "name": "WorkMode",
    "description": "Tryb pracy centrali dachowej.",
    "description_en": "Work mode.",
    "values": {"1": "WM_OFF — wyłączone", "2": "WM_ON — włączone", "3": "WM_THERM — tryb THERM"},
    "values_en": {"1": "WM_OFF — off", "2": "WM_ON — on", "3": "WM_THERM — therm mode"}
  },
  {
    "offset": 5, "name": "fan_eff",
    "description": "Wydajność wentylatora [%].",
    "description_en": "Fan efficiency setting [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 6, "name": "fan_eff_CO2_I",
    "description": "Wydajność wentylatora dla czujnika CO2 — próg 1 [%].",
    "description_en": "Fan efficiency for CO2 sensor stage 1 [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 7, "name": "fan_eff_CO2_II",
    "description": "Wydajność wentylatora dla czujnika CO2 — próg 2 [%].",
    "description_en": "Fan efficiency for CO2 sensor stage 2 [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 8, "name": "recirculation_mode",
    "description": "Tryb recyrkulacji.",
    "description_en": "Recirculation mode.",
    "values": {"0": "RM_AUTO — tryb automatyczny", "1": "RM_MANUAL — tryb ręczny"},
    "values_en": {"0": "RM_AUTO — auto mode", "1": "RM_MANUAL — manual mode"}
  },
  {
    "offset": 9, "name": "recirculation_value",
    "description": "Stopień recyrkulacji [%].",
    "description_en": "Recirculation value [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 10, "name": "recirculation_value_CO2_I",
    "description": "Stopień recyrkulacji dla CO2 próg 1 [%].",
    "description_en": "Recirculation value for CO2 stage 1 [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 11, "name": "recirculation_value_CO2_II",
    "description": "Stopień recyrkulacji dla CO2 próg 2 [%].",
    "description_en": "Recirculation value for CO2 stage 2 [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 12, "name": "work_mode_NW",
    "description": "Tryb pracy NW (dysze wirowe).",
    "description_en": "Work mode NW (swirl diffuser).",
    "min": 0, "max": 65535
  },
  {
    "offset": 13, "name": "swirl_diffuser_level",
    "description": "Pozycja dyszy wirowej [%].",
    "description_en": "Swirl diffuser level [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 14, "name": "Clg_swirl_diffuser_level",
    "description": "Pozycja dyszy wirowej w trybie chłodzenia [%].",
    "description_en": "Swirl diffuser level in cooling mode [%].",
    "min": 0, "max": 100, "unit": "%"
  },
  {
    "offset": 15, "name": "Htg_swirl_diffuser_level",
    "description": "Pozycja dyszy wirowej w trybie grzania [%].",
    "description_en": "Swirl diffuser level in heating mode [%].",
    "min": 0, "max": 100, "unit": "%"
  }
]

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
print('drv_cube.json OK')
EOF
```

---

## Walidacja i przebudowa

Po wykonaniu wszystkich 13 zmian:

```bash
# Walidacja JSON
python3 -c "import json,os; [json.load(open(f'devices/{f}')) for f in os.listdir('devices') if f.endswith('.json') and f != '_schema.json']; print('JSON OK')"

# Przebudowa devices-data.js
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

# Sync root index.html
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

Dla każdego urządzenia w trybie T-box Zone sprawdź, że:

1. **Adresy HR** zaczynają się od `0x2320` (8992=ZoneID), `0x2321` (8993=DeviceID), `0x2322` (8994=pierwszy rejestr urządzenia)
2. **Nazwy rejestrów** zgadzają się z dokumentacją T-BOX Zone V4.8, rozdz. 2

Przykłady do sprawdzenia:
- **ELIS** — WorkMode na 0x2322, CurtainFanSpeedRef na 0x2323, CurtainProgram na 0x2326 (offset 8 → 8994+4=8998)
- **LEO D** — WorkMode(0x2322), FanEffRef(0x2323), DestTempRef(0x2324), WorkModeTempRef(0x2325)
- **LEO EC** — WorkMode(0x2322), FanEffRef(0x2323), DestEnable(0x2324), DestTempRef(0x2325), ModeAutoMin(0x2327)
- **LEO AC** — WorkMode(0x2322), DestEnable(0x2324), DestTempRef(0x2325), ModeAutoMin(0x2327)
- **OXEN** — FansEffRef_1(0x2322), OxenState(0x2324), OxenMode(0x2325), FilterMaxWorkTime(0x2326)
- **CUBE** — WorkMode(0x2322), Clg_swirl(0x232E=offset 14), Htg_swirl(0x232F=offset 15)
- **ROBUR** — WorkMode(0x2322), STBTemperatureAlarmOn(0x232A=offset 12)

> ELIS AX i LUNA: nie wymagają zmian — `holding_registers_single` jest już zgodne z PDF Zone HR.

---

## Commit

```
fix: add correct holding_registers_zone for all T-box Zone devices per T-BOX Zone V4.8 doc
```
