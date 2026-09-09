# TASK_080 — LUVAQ: usuń values z rejestru SoftType (tbox_zone IR)

> Zmiana w `shared/js/calculator.js` → uruchom `python3 sync.py` po wykonaniu.

---

## Zmiana — rejestr SoftType w `CONTROLLER.tbox_zone.ir`

Usuń `values`, `values_en` i `values_de` — ma zostać tylko opis.

**Plik:** `shared/js/calculator.js`

```js
// Znajdź:
        { addr: 1,  name: 'SoftType',
          description: 'Typ oprogramowania sterownika.',
          description_en: 'Controller firmware type.',
          description_de: 'Firmware-Typ des Steuergeräts.',
          values: { '257': 'OXEN', '513': 'CURTAIN (ELIS/SLIM)', '769': 'KM', '1025': 'HEATER_EC (LEO EC)', '1281': 'DESTRATIFICATOR_AC', '1283': 'DESTRATIFICATOR_EC', '1537': 'CURTAIN_HEATER', '1793': 'HEATER_AC (LEO AC)', '1794': 'HEATER_AC_EL (LEO EL)', '2305': 'KM_RAW', '2561': 'ROBUR_PN', '2817': 'COOL (LEO COOL)', '4097': 'ROBUR_KM', '4098': 'ROBUR_KM_NEXT', '4353': 'ROBUR', '4354': 'ROBUR_NEXT', '4865': 'DRV_V_RAW', '5377': 'CUBE', '5890': 'LUNA', '6146': 'ELIS AX' },
          values_en: { '257': 'OXEN', '513': 'CURTAIN (ELIS/SLIM)', '769': 'KM', '1025': 'HEATER_EC (LEO EC)', '1281': 'DESTRATIFICATOR_AC', '1283': 'DESTRATIFICATOR_EC', '1537': 'CURTAIN_HEATER', '1793': 'HEATER_AC (LEO AC)', '1794': 'HEATER_AC_EL (LEO EL)', '2305': 'KM_RAW', '2561': 'ROBUR_PN', '2817': 'COOL (LEO COOL)', '4097': 'ROBUR_KM', '4098': 'ROBUR_KM_NEXT', '4353': 'ROBUR', '4354': 'ROBUR_NEXT', '4865': 'DRV_V_RAW', '5377': 'CUBE', '5890': 'LUNA', '6146': 'ELIS AX' },
          values_de: { '257': 'OXEN', '513': 'CURTAIN (ELIS/SLIM)', '769': 'KM', '1025': 'HEATER_EC (LEO EC)', '1281': 'DESTRATIFICATOR_AC', '1283': 'DESTRATIFICATOR_EC', '1537': 'CURTAIN_HEATER', '1793': 'HEATER_AC (LEO AC)', '1794': 'HEATER_AC_EL (LEO EL)', '2305': 'KM_RAW', '2561': 'ROBUR_PN', '2817': 'COOL (LEO COOL)', '4097': 'ROBUR_KM', '4098': 'ROBUR_KM_NEXT', '4353': 'ROBUR', '4354': 'ROBUR_NEXT', '4865': 'DRV_V_RAW', '5377': 'CUBE', '5890': 'LUNA', '6146': 'ELIS AX' },
        },

// Zastąp:
        { addr: 1,  name: 'SoftType',
          description: 'Typ oprogramowania sterownika.',
          description_en: 'Controller firmware type.',
          description_de: 'Firmware-Typ des Steuergeräts.' },
```

---

## Po wykonaniu

```bash
python3 sync.py
```

## Weryfikacja

LUVAQ → SMART CONTROL 2.1 → Berechnen → Input Registers → rozwiń SoftType:
- widoczny tylko opis ("Firmware-Typ des Steuergeräts." w DE)
- brak tabeli wartości (OXEN, CURTAIN, KM itd.)

---

## Commit

```
fix: LUVAQ tbox_zone SoftType IR — remove values, keep description only
```
