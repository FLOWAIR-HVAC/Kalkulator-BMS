# TASK_078 — LUVAQ: diagram overflow, badge SC 2.1, rejestry DE, nagłówek GLT

> Zmiany w `shared/js/` → uruchom `python3 sync.py` po wykonaniu.
> Zmiany w `brands/luvaq/` → tylko LUVAQ.

---

## Bug 1 — "SMART CONTROL 2.1" wykracza poza ramkę diagramu

**Plik:** `shared/js/app.js` — w funkcji `buildTutorialDiagram`, blok `tbox_zone`.

Etykieta "SMART CONTROL 2.1" jest za długa na jeden wiersz SVG. Podziel ją na dwa wiersze.

```js
// Znajdź (w bloku if (type === 'tbox' || type === 'tbox_zone')):
      <text text-anchor="middle" font-family="Saira,Poppins,sans-serif" fill="#0d3d4a">
        <tspan x="92" y="${mainY}" font-size="${mainSize}" font-weight="600">${ctrlLbl}</tspan>${modeSpan}
      </text>

// Zastąp:
      <text text-anchor="middle" font-family="Saira,Poppins,sans-serif" fill="#0d3d4a">
        ${(() => {
          const parts = ctrlLbl.split(' ');
          if (parts.length >= 2 && ctrlLbl.length > 10) {
            const l1 = parts[0];
            const l2 = parts.slice(1).join(' ');
            return `<tspan x="92" y="${mainY - 4}" font-size="${mainSize}" font-weight="600">${l1}</tspan>` +
                   `<tspan x="92" dy="10" font-size="${mainSize}" font-weight="600">${l2}</tspan>`;
          }
          return `<tspan x="92" y="${mainY}" font-size="${mainSize}" font-weight="600">${ctrlLbl}</tspan>${modeSpan}`;
        })()}
      </text>
```

---

## Bug 2 — Badge sterownika pokazuje "T-box Zone" zamiast "SMART CONTROL 2.1"

**Plik:** `shared/js/app.js`

```js
// Znajdź:
  blockHeader.innerHTML = `<h3>${t('block.ctrl')}</h3><span class="badge">${controllerType === 'tbox_zone' ? 'T-box Zone' : 'T-box'}</span>`;

// Zastąp:
  const _tboxBadge = (() => {
    if (controllerType !== 'tbox_zone') return 'T-box';
    const lbl = (getBrand().controllerLabels || {})['tbox_zone'];
    return lbl ? (typeof lbl === 'string' ? lbl : (lbl[currentLang] || lbl['en'] || 'T-box Zone')) : 'T-box Zone';
  })();
  blockHeader.innerHTML = `<h3>${t('block.ctrl')}</h3><span class="badge">${_tboxBadge}</span>`;
```

---

## Bug 3 — Opisy rejestrów sterownika w DE po angielsku

**Plik:** `shared/js/calculator.js` — sekcja `CONTROLLER.tbox_zone`.

Dodaj `description_de` (i `values_de` tam gdzie potrzebne) do każdego rejestru:

### IR registers — `CONTROLLER.tbox_zone.ir`

Zastąp cały blok `ir: [...]` w `tbox_zone`:

```js
      ir: [
        { addr: 0,  name: 'HardwareType',
          description: 'Informacja o typie sprzętu i wersji PCB.',
          description_en: 'Hardware type and PCB version information.',
          description_de: 'Hardware-Typ und Leiterplattenversion.' },
        { addr: 1,  name: 'SoftType',
          description: 'Typ oprogramowania sterownika.',
          description_en: 'Controller firmware type.',
          description_de: 'Firmware-Typ des Steuergeräts.',
          values: { '257': 'OXEN', '513': 'CURTAIN (ELIS/SLIM)', '769': 'KM', '1025': 'HEATER_EC (LEO EC)', '1281': 'DESTRATIFICATOR_AC', '1283': 'DESTRATIFICATOR_EC', '1537': 'CURTAIN_HEATER', '1793': 'HEATER_AC (LEO AC)', '1794': 'HEATER_AC_EL (LEO EL)', '2305': 'KM_RAW', '2561': 'ROBUR_PN', '2817': 'COOL (LEO COOL)', '4097': 'ROBUR_KM', '4098': 'ROBUR_KM_NEXT', '4353': 'ROBUR', '4354': 'ROBUR_NEXT', '4865': 'DRV_V_RAW', '5377': 'CUBE', '5890': 'LUNA', '6146': 'ELIS AX' },
          values_en: { '257': 'OXEN', '513': 'CURTAIN (ELIS/SLIM)', '769': 'KM', '1025': 'HEATER_EC (LEO EC)', '1281': 'DESTRATIFICATOR_AC', '1283': 'DESTRATIFICATOR_EC', '1537': 'CURTAIN_HEATER', '1793': 'HEATER_AC (LEO AC)', '1794': 'HEATER_AC_EL (LEO EL)', '2305': 'KM_RAW', '2561': 'ROBUR_PN', '2817': 'COOL (LEO COOL)', '4097': 'ROBUR_KM', '4098': 'ROBUR_KM_NEXT', '4353': 'ROBUR', '4354': 'ROBUR_NEXT', '4865': 'DRV_V_RAW', '5377': 'CUBE', '5890': 'LUNA', '6146': 'ELIS AX' },
          values_de: { '257': 'OXEN', '513': 'CURTAIN (ELIS/SLIM)', '769': 'KM', '1025': 'HEATER_EC (LEO EC)', '1281': 'DESTRATIFICATOR_AC', '1283': 'DESTRATIFICATOR_EC', '1537': 'CURTAIN_HEATER', '1793': 'HEATER_AC (LEO AC)', '1794': 'HEATER_AC_EL (LEO EL)', '2305': 'KM_RAW', '2561': 'ROBUR_PN', '2817': 'COOL (LEO COOL)', '4097': 'ROBUR_KM', '4098': 'ROBUR_KM_NEXT', '4353': 'ROBUR', '4354': 'ROBUR_NEXT', '4865': 'DRV_V_RAW', '5377': 'CUBE', '5890': 'LUNA', '6146': 'ELIS AX' },
        },
        { addr: 2,  name: 'ConnectionCnt',
          description: 'Licznik połączeń — rośnie przy każdym odczycie. Pierwsze zapytanie zawsze zwraca 0x01. Monitoring tego rejestru umożliwia diagnostykę połączenia.',
          description_en: 'Connection counter — increments on each read. First query always returns 0x01. Monitoring this register enables connection diagnostics.',
          description_de: 'Verbindungszähler — erhöht sich bei jedem Lesevorgang. Die erste Abfrage gibt immer 0x01 zurück. Die Überwachung dieses Registers ermöglicht die Verbindungsdiagnose.',
          min: 0, max: 65535 },
        { addr: 3,  name: 'SoftVer',
          description: 'Wersja oprogramowania sterownika.',
          description_en: 'Controller firmware version.',
          description_de: 'Firmware-Version des Steuergeräts.' },
        { addr: 4,  name: 'MainSensorReading',
          description: 'Temperatura zmierzona przez czujnik główny. Wartość 0x7000 = zwarcie, 0x7FFF = brak czujnika.',
          description_en: 'Temperature measured by the main sensor. Value 0x7000 = short circuit, 0x7FFF = sensor not connected.',
          description_de: 'Vom Hauptsensor gemessene Temperatur. Wert 0x7000 = Kurzschluss, 0x7FFF = Sensor nicht angeschlossen.',
          min: -1500, max: 2000, unit: 'x0.1 °C' },
        { addr: 5,  name: 'SecSensorReading',
          description: 'Temperatura zmierzona przez czujnik pomocniczy. Wartość 0x7000 = zwarcie, 0x7FFF = brak czujnika.',
          description_en: 'Temperature measured by the secondary sensor. Value 0x7000 = short circuit, 0x7FFF = sensor not connected.',
          description_de: 'Vom Hilfssensor gemessene Temperatur. Wert 0x7000 = Kurzschluss, 0x7FFF = Sensor nicht angeschlossen.',
          min: -1500, max: 2000, unit: 'x0.1 °C' },
        { addr: 8,  name: 'DeviceCount',
          description: 'Liczba wykrytych urządzeń podłączonych do sterownika.',
          description_en: 'Number of devices detected on the controller.',
          description_de: 'Anzahl der am Steuergerät erkannten Geräte.',
          min: 0, max: 31 },
        { addr: 9,  name: 'ZoneCount',
          description: 'Liczba skonfigurowanych stref.',
          description_en: 'Number of configured zones.',
          description_de: 'Anzahl der konfigurierten Zonen.',
          min: 0, max: 31 },
        { addr: 10, name: 'GroupCount',
          description: 'Liczba grup urządzeń.',
          description_en: 'Number of device groups.',
          description_de: 'Anzahl der Gerätegruppen.',
          min: 0, max: 31 },
        { addr: 11, name: 'DeviceStatus1-16',
          description: 'Status wykrytych urządzeń 1–16. Każdy bit odpowiada jednemu urządzeniu (0=błąd, 1=OK).',
          description_en: 'Status of detected devices 1–16. Each bit corresponds to one device (0=error, 1=OK).',
          description_de: 'Status der erkannten Geräte 1–16. Jedes Bit entspricht einem Gerät (0=Fehler, 1=OK).' },
        { addr: 12, name: 'DeviceStatus17-32',
          description: 'Status wykrytych urządzeń 17–32. Każdy bit odpowiada jednemu urządzeniu (0=błąd, 1=OK).',
          description_en: 'Status of detected devices 17–32. Each bit corresponds to one device (0=error, 1=OK).',
          description_de: 'Status der erkannten Geräte 17–32. Jedes Bit entspricht einem Gerät (0=Fehler, 1=OK).' },
        { addr: 13, name: 'ControlerStatus1-16',
          description: 'Status sterownika — wartość 32-bitowa, bity 1–16.',
          description_en: 'Controller status — 32-bit value, bits 1–16.',
          description_de: 'Steuergerätestatus — 32-Bit-Wert, Bits 1–16.' },
        { addr: 14, name: 'ControlerStatus17-32',
          description: 'Status sterownika — wartość 23-bitowa, bity 17–31.',
          description_en: 'Controller status — bits 17–31.',
          description_de: 'Steuergerätestatus — Bits 17–31.' },
        { addr: 15, name: 'InfoStartPoint',
          description: 'Punkt startowy dynamicznej informacji o urządzeniach. Stała wartość 12345.',
          description_en: 'Start point of dynamic device information. Constant value 12345.',
          description_de: 'Startpunkt der dynamischen Geräteinformationen. Konstanter Wert 12345.',
          values: { '12345': 'Startpoint (wartość stała)' },
          values_en: { '12345': 'Startpoint (constant value)' },
          values_de: { '12345': 'Startpunkt (konstanter Wert)' },
        },
      ],
```

### HR registers — `CONTROLLER.tbox_zone.hr`

Zastąp cały blok `hr: [...]` w `tbox_zone`:

```js
      hr: [
        { addr: 0,  name: 'SetScreenLock',
          description: 'Włącza blokadę ekranu sterownika.',
          description_en: 'Enables controller screen lock.',
          description_de: 'Aktiviert die Displaysperre des Steuergeräts.',
          values: { '0': 'Wyłączona', '1': 'Włączona' },
          values_en: { '0': 'Disabled', '1': 'Enabled' },
          values_de: { '0': 'Deaktiviert', '1': 'Aktiviert' },
        },
        { addr: 1,  name: 'EnableDisableController',
          description: 'Włącza lub wyłącza sterownik i wszystkie podłączone urządzenia.',
          description_en: 'Enables or disables the controller and all connected devices.',
          description_de: 'Aktiviert oder deaktiviert das Steuergerät und alle angeschlossenen Geräte.',
          values: { '0': 'Wyłączony', '1': 'Włączony' },
          values_en: { '0': 'Disabled', '1': 'Enabled' },
          values_de: { '0': 'Deaktiviert', '1': 'Aktiviert' },
        },
        { addr: 2,  name: 'UnlockScreen',
          description: 'Odblokowuje ekran — aktywne gdy blokada ekranu jest włączona.',
          description_en: 'Unlocks the screen — active when screen lock is enabled.',
          description_de: 'Entsperrt das Display — aktiv wenn Displaysperre eingeschaltet ist.',
          values: { '0': 'Brak odblokowania', '1': 'Odblokuj' },
          values_en: { '0': 'No unlock', '1': 'Unlock' },
          values_de: { '0': 'Keine Entsperrung', '1': 'Entsperren' },
        },
        { addr: 4,  name: 'SetYear',
          description: 'Ustawienie daty i czasu — rok.',
          description_en: 'Date and time setting — year.',
          description_de: 'Datums- und Uhrzeiteinstellung — Jahr.',
          min: 2021, max: 2035 },
        { addr: 5,  name: 'SetMonth',
          description: 'Ustawienie daty i czasu — miesiąc (0=styczeń … 11=grudzień).',
          description_en: 'Date and time setting — month (0=January … 11=December).',
          description_de: 'Datums- und Uhrzeiteinstellung — Monat (0=Januar … 11=Dezember).',
          min: 0, max: 11 },
        { addr: 6,  name: 'SetDay',
          description: 'Ustawienie daty i czasu — dzień.',
          description_en: 'Date and time setting — day.',
          description_de: 'Datums- und Uhrzeiteinstellung — Tag.',
          min: 1, max: 31 },
        { addr: 7,  name: 'SetHours',
          description: 'Ustawienie daty i czasu — godzina.',
          description_en: 'Date and time setting — hour.',
          description_de: 'Datums- und Uhrzeiteinstellung — Stunde.',
          min: 0, max: 23 },
        { addr: 8,  name: 'SetMinutes',
          description: 'Ustawienie daty i czasu — minuty.',
          description_en: 'Date and time setting — minutes.',
          description_de: 'Datums- und Uhrzeiteinstellung — Minuten.',
          min: 0, max: 59 },
        { addr: 9,  name: 'SetSeconds',
          description: 'Ustawienie daty i czasu — sekundy.',
          description_en: 'Date and time setting — seconds.',
          description_de: 'Datums- und Uhrzeiteinstellung — Sekunden.',
          min: 0, max: 59 },
        { addr: 10, name: 'SetExternalSignalEnable',
          description: 'Obsługa sygnału zewnętrznego — włącz/wyłącz.',
          description_en: 'External signal handling — enable/disable.',
          description_de: 'Externes Signalhandling — aktivieren/deaktivieren.',
          values: { '0': 'Wyłączona', '1': 'Włączona' },
          values_en: { '0': 'Disabled', '1': 'Enabled' },
          values_de: { '0': 'Deaktiviert', '1': 'Aktiviert' },
        },
        { addr: 11, name: 'SetExternalSignalMode',
          description: 'Tryb i funkcjonalność sygnału zewnętrznego.',
          description_en: 'External signal mode and functionality.',
          description_de: 'Modus und Funktionalität des externen Signals.',
          values: { '0': 'Wyłączony', '1': 'Włączony' },
          values_en: { '0': 'Disabled', '1': 'Enabled' },
          values_de: { '0': 'Deaktiviert', '1': 'Aktiviert' },
        },
        { addr: 12, name: 'SetExternalSignalContact',
          description: 'Konfiguracja polaryzacji styku sygnału zewnętrznego.',
          description_en: 'External signal contact polarity configuration.',
          description_de: 'Konfiguration der Kontaktpolarität des externen Signals.',
          values: { '0': 'NO — normalnie otwarty', '1': 'NC — normalnie zamknięty' },
          values_en: { '0': 'NO — normally open', '1': 'NC — normally closed' },
          values_de: { '0': 'NO — normalerweise offen', '1': 'NC — normalerweise geschlossen' },
        },
        { addr: 13, name: 'SetExternalSignalLevel',
          description: 'Poziom działania sygnału zewnętrznego.',
          description_en: 'External signal action level.',
          description_de: 'Aktionslevel des externen Signals.',
          values: { '0': 'Globalny — wszystkie urządzenia', '1': 'Strefy — wybrane strefy' },
          values_en: { '0': 'Global — all DRVs', '1': 'Zones — selected zones' },
          values_de: { '0': 'Global — alle Geräte', '1': 'Zonen — ausgewählte Zonen' },
        },
      ],
```

---

## Bug 5 — Tłumaczenia DE rejestrów urządzeń (LH Style, Elypse, LH Electra, LH Design)

**Plik:** `add_device_de_translations.py` — uruchom z katalogu głównego projektu.

Skrypt zastępuje puste `description_de` / `values_de` (wstawione przez TASK_077) właściwymi tłumaczeniami niemieckimi dla wszystkich 4 urządzeń LUVAQ.

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""TASK_078 Bug 5 — właściwe tłumaczenia DE dla rejestrów urządzeń LUVAQ."""
import json

# ── Wspólne wartości DE ───────────────────────────────────────────────────────
_VALVE_DE  = {"0": "IDLE — Bereitschaft", "1": "OPEN — öffnet", "2": "CLOSE — schließt"}
_FUSE_DE   = {"0": "(nur Lesen)", "1": "In Betrieb", "2": "Durchgebrannt (ALARM)"}
_ONOFF_DE  = {"1": "WM_ON — aktiviert", "2": "WM_OFF — deaktiviert"}
_AFON_DE   = "Lager-Frostschutz aktivieren/deaktivieren. Bei aktiver Funktion hält das Gerät die Temperatur über dem AntifreezeWareHouseTempRef-Schwellwert."
_AFTREF_DE = "Temperatur-Schwellwert für den Lager-Frostschutz (×0,1 °C). Unterhalb dieses Wertes wird die Schutzheizung aktiviert."
_TREF_DE   = "Temperatursollwert des Geräts (×0,1 °C). Im automatischen Modus versucht der Regler, diese Temperatur zu halten."
_TLEAD_DE  = "Leittemperaturwert vom BMS über Modbus übermittelt (×0,1 °C). Aktiv wenn TLeadSensorSelect = TSL_TLEAD."
_DFORCE_DE = "Erzwingung des Destratifikationsmodus (überschreibt DestMode). Ermöglicht dem BMS die sofortige Aktivierung oder Deaktivierung der Destratifikation."
_DFORCEV_DE = {"1": "DEST_MDF_OFF — Erzwingung aus", "2": "DEST_MDF_ON — Erzwingung ein"}
_DMODE_DE  = "Betriebsmodus der Destratifikation. Definiert ob automatisch (abhängig/unabhängig vom Betriebsmodus) oder deaktiviert."
_DMODEV_DE = {"1": "DEST_MD_OFF — deaktiviert", "2": "DEST_MD_AUTO_DEPEND — AUTO abhängig vom Betriebsmodus", "3": "DEST_MD_AUTO_INDEPEND — AUTO unabhängig"}
_FANREF_DE  = "Lüfterleistungs-Sollwert vom BMS vorgegeben (%). Aktiv im manuellen Modus oder als Begrenzung im AUTO-Modus."
_FANMIN_DE  = "Minimale Lüftereffizienz im AUTO-Modus (%)."
_FANMAX_DE  = "Maximale Lüftereffizienz im AUTO-Modus (%)."
_FANMAN_DE  = "Lüftereffizienz im MANUELL-Modus (%). Fester Geschwindigkeitswert bei manuellem Betrieb."
_WM_FULL_DE = {"0": "WM_DEF — Standard nach Reset", "1": "WM_OFF — Gerät aus", "2": "WM_HT_AUTO — automatisches Heizen", "3": "WM_HT_MANUAL — manuelles Heizen", "4": "WM_COOL_AUTO — automatisches Kühlen", "5": "WM_COOL_MANUAL — manuelles Kühlen", "6": "WM_VENT — Lüftung"}
_WM_ZONE_DE = {"0": "WM_DEF — Standard nach Reset", "1": "WM_OFF — aus", "2": "WM_HT_AUTO — automatisches Heizen", "3": "WM_HT_MANUAL — manuelles Heizen", "4": "WM_COOL_AUTO — automatisches Kühlen", "5": "WM_COOL_MANUAL — manuelles Kühlen", "6": "WM_VENT — Lüftung"}
_CURT_PRG_DE = {"0": "CURT_PRG_NS — keine Überschreibung", "1": "CURT_PRG_K1 — SW3 auf K1 erzwingen", "2": "CURT_PRG_K2 — SW3 auf K2 erzwingen"}
_CURTPRG_Z_DE = {"0": "CURT_PRG_NS — keine Erzwingung", "1": "CURT_PRG_K1 — SW3 auf K1 erzwingen", "2": "CURT_PRG_K2 — SW3 auf K2 erzwingen"}
_FAN3STEP_DE = {"0": "Aus (FAN_SPEED0)", "1..33": "Stufe 1 (FAN_SPEED1)", "34..66": "Stufe 2 (FAN_SPEED2)", "67..100": "Stufe 3 (FAN_SPEED3)"}
_HEAT_DE     = {"0": "HEAT_NS — nur Lesen", "1": "HEAT_ON — Heizung ein", "2": "HEAT_OFF — Heizung aus"}
_DEST_TREF_DE = "Temperaturdifferenz (K×0,1) zwischen oberem und unterem Bereich, ab der die Destratifikation aktiviert wird."
_LHWM_DE    = {"0": "NOT_SET", "1": "WM_OFF — Gerät aus", "2": "WM_HEAT_AUTO — automatisches Heizen", "3": "WM_HEAT_MANUAL — manuelles Heizen", "4": "WM_COOL_AUTO — automatisches Kühlen", "5": "WM_COOL_MANUAL — manuelles Kühlen", "6": "WM_VENTILATION — Lüftung"}
_LHDMODE_DE = {"0": "NOT_SET", "1": "OFF_1 — deaktiviert", "2": "DEST_MD_AUTO_DEPEND — AUTO abhängiger Modus", "3": "DEST_MD_AUTO_INDEPEND — AUTO unabhängiger Modus", "4": "DEST_MD_THERMO — thermostatischer Modus"}
_PUMPC_DE   = "Lüftereffizienz nach Kondensatpumpen-Alarm [%]."
_PUMPTX_DE  = "Alarmdauer X der Kondensatpumpe [s]. Schritt 5."
_PUMPTY_DE  = "Alarmdauer Y der Kondensatpumpe [s]. Schritt 15."
_LH_FAN_DE  = "Lüfterleistungs-Sollwert [%]."
_LH_DEST_T_DE = "Sollwert für den Destratifikationsmodus [K×0,1]."
_LH_FMIN_DE = "Minimale Lüftereffizienz im AUTO-Modus [%]."
_LH_FMAX_DE = "Maximale Lüftereffizienz im AUTO-Modus [%]."
_LH_FMAN_DE = "Lüftereffizienz nach Erreichen der Solltemperatur im MANUELL-Modus [%]."
_LH_DE_ENA  = {"0": "NOT_SET", "1": "OFF_1 — deaktiviert", "2": "ON_2 — aktiviert"}

TRANSLATIONS = {
    # ── LH Style (DRV M) ──────────────────────────────────────────────────────
    'devices/drv_m.json': {
        'input_registers': {
            'T3':             {'description_de': 'Zulufttemperatur nach dem Wasserwärmetauscher (T3-Sensor).'},
            'T4':             {'description_de': 'Raumtemperatur (T4-Sensor).'},
            'FanEff':         {'description_de': 'EC-Lüftereffizienz — Drehzahl [U/min].'},
            'AntifreezeeState':{'description_de': 'Status der Frostschutzfunktion — 8 Bits.'},
            'DestStatus':     {'description_de': 'Status der Destratifikation: aktiv wenn (DestTempRef > Td–Tm) und (Tz > Tm).', 'values_de': {"1": "Bedingung nicht erfüllt — Destratifikation inaktiv", "2": "Bedingung erfüllt — Destratifikation aktiv"}},
            'FanEcConnect':   {'description_de': 'Verbindungsstatus des EC-Lüfters mit dem DRV M-Gerät.', 'values_de': {"1": "Nicht verbunden (ALARM)", "2": "Verbunden"}},
            'FuseState':      {'description_de': 'Status der Lüftersicherung (EC/3V/Dachventilatoren, Bits). Beispiel: 0x100 = 3V-Lüfter OK.', 'values_de': _FUSE_DE},
            'ValveState':     {'description_de': 'Status des Wasserventils.', 'values_de': _VALVE_DE},
        },
        'holding_registers_single': {
            'WorkMode':               {'description_de': 'Betriebsmodus des Geräts — vom BMS gesteuert. Verfügbare Modi hängen vom Gerätetyp ab.', 'values_de': _WM_FULL_DE},
            'AntifreezeWareHouseOn':  {'description_de': _AFON_DE, 'values_de': _ONOFF_DE},
            'AntifreezeWareHouseTempRef': {'description_de': _AFTREF_DE},
            'FanEffRef':              {'description_de': _FANREF_DE},
            'Tref':                   {'description_de': _TREF_DE},
            'TLeadVal':               {'description_de': _TLEAD_DE},
            'TleadSensorSelect':      {'description_de': 'Auswahl der Leittemperaturquelle für den Regelungsalgorithmus.', 'values_de': {"0": "TSL_TNS — nur Lesen", "1": "TSL_TLEAD — Wert über Modbus", "3": "TSL_T4 — T4-Sensor (Luft vor dem Wärmetauscher)"}},
            'DestModeForce':          {'description_de': _DFORCE_DE, 'values_de': _DFORCEV_DE},
            'DestMode':               {'description_de': _DMODE_DE, 'values_de': _DMODEV_DE},
            'DestTempRef':            {'description_de': _DEST_TREF_DE},
            'DestStratTimeDelay':     {'description_de': 'Zeitverzögerung (min) bevor die Destratifikation nach Erreichen des Temperaturschwellwerts startet.'},
            'ModeAuto_FanEffRefMin':  {'description_de': _FANMIN_DE},
            'ModeAuto_FanEffRefMax':  {'description_de': _FANMAX_DE},
            'ModeManual_FanEffRef':   {'description_de': _FANMAN_DE},
        },
        'holding_registers_group': {
            'WorkMode':              {'description_de': 'Betriebsmodus des Geräts — vom BMS gesteuert.', 'values_de': _WM_FULL_DE},
            'FanEffRef':             {'description_de': _FANREF_DE},
            'DestModeForce':         {'description_de': _DFORCE_DE, 'values_de': _DFORCEV_DE},
            'DestTempRef':           {'description_de': _DEST_TREF_DE},
            'DestStratTimeDelay':    {'description_de': 'Zeitverzögerung (min) bevor die Destratifikation nach Erreichen des Temperaturschwellwerts startet.'},
            'ModeAuto_FanEffRefMin': {'description_de': _FANMIN_DE},
            'ModeAuto_FanEffRefMax': {'description_de': _FANMAX_DE},
            'ModeManual_FanEffRef':  {'description_de': _FANMAN_DE},
        },
        'holding_registers_zone': {
            'WorkMode':              {'description_de': 'Betriebsmodus.', 'values_de': _WM_ZONE_DE},
            'FanEffRef':             {'description_de': 'Lüfterleistungs-Einstellung [%].'},
            'DestEnable':            {'description_de': 'Erzwingung des Destratifikationsmodus.', 'values_de': {"1": "Deaktiviert", "2": "Aktiviert"}},
            'DestTempRef':           {'description_de': 'Sollwert zum Auslösen der Destratifikation [K×0,1].'},
            'ModeAuto_FanEffRefMin': {'description_de': 'Minimale Lüftereffizienz im AUTO-Modus [%].'},
            'ModeAuto_FanEffRefMax': {'description_de': 'Maximale Lüftereffizienz im AUTO-Modus [%].'},
            'ModeManual_FanEffRef':  {'description_de': 'Lüftereffizienz nach Erreichen der Solltemperatur im MANUELL-Modus [%].'},
        },
    },

    # ── Elypse (DRV SLIM) ─────────────────────────────────────────────────────
    'devices/drv_slim.json': {
        'input_registers': {
            'T3':                 {'description_de': 'Zulufttemperatur nach dem Wasserwärmetauscher (T3-Sensor).'},
            'T4':                 {'description_de': 'Lufttemperatur vor dem Wasserwärmetauscher (T4-Sensor).'},
            'CurtainFanSpeed':    {'description_de': 'Vorhang-Lüftergeschwindigkeit (3-stufiger AC-Lüfter: 0=Stop, 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3).', 'values_de': _FAN3STEP_DE},
            'ValveState':         {'description_de': 'Status des Wasserventils.', 'values_de': _VALVE_DE},
            'HeaterFanSpeed':     {'description_de': 'Heizgerät-Lüftergeschwindigkeit (3-stufiger AC-Lüfter).', 'values_de': {"0": "IDLE — Bereitschaft", "1": "OPEN — öffnet", "2": "CLOSE — schließt"}},
            'ContactDoor':        {'description_de': 'Status des Türkontakts.', 'values_de': {"1": "DOOR_OPEN — offen", "2": "DOOR_CLOSE — geschlossen"}},
            'HeaterDetect':       {'description_de': 'Heizgerät-Erkennungsverfahren (ELIS-DUO).', 'values_de': {"0": "Erkennung nicht gestartet", "1": "Heizgerät nicht erkannt", "2": "Heizgerät erkannt"}},
            'AntifreezeState':    {'description_de': 'Status der Frostschutzfunktion — 8 Bits für einzelne Modi.'},
            'FuseState':          {'description_de': 'Status der Lüftersicherung (Bits 8–11). Beispiel: 0x100 = OK, 0x200 = durchgebrannt.', 'values_de': _FUSE_DE},
            'CurtainElectricpower':{'description_de': 'Elektrische Heizleistung des Vorhangs (L1/L2-Ausgänge am VALVE-Anschluss).', 'values_de': {"0": "Aus (L1=AUS, L2=AUS)", "1": "Ein (L1=EIN)"}},
        },
        'holding_registers_single': {
            'WorkMode':               {'description_de': 'Betriebsmodus des Geräts — vom BMS gesteuert.', 'values_de': {"0": "WM_NS — nur Lesen", "1": "WM_OFF — Gerät aus", "2": "WM_HEAT — Heizbetrieb", "3": "WM_VENT — Lüftung"}},
            'CurtainFanSpeedRef':     {'description_de': 'Vorhang-Lüfter AC 3-stufig: 0=aus (FAN_SPEED0), 1–33=Stufe 1 (FAN_SPEED1), 34–66=Stufe 2 (FAN_SPEED2), 67–100=Stufe 3 (FAN_SPEED3)'},
            'CurtainHeatRef':         {'description_de': 'Heizungssteuerung des Luftvorhangs — ein/aus/nur Lesen.', 'values_de': _HEAT_DE},
            'HeaterFanSpeedRef':      {'description_de': 'Heizgerät-Lüfter AC 3-stufig: 0=aus (FAN_SPEED0), 1–33=Stufe 1 (FAN_SPEED1), 34–66=Stufe 2 (FAN_SPEED2), 67–100=Stufe 3 (FAN_SPEED3)'},
            'HeaterHeatRef':          {'description_de': 'Heizungssteuerung des Heizgeräts — ein/aus/nur Lesen.', 'values_de': _HEAT_DE},
            'Tref':                   {'description_de': _TREF_DE},
            'TLeadVal':               {'description_de': _TLEAD_DE},
            'TLeadSensorSelect':      {'description_de': 'Auswahl der Leittemperaturquelle für den Regelungsalgorithmus.', 'values_de': {"1": "TSL_TLEAD — Wert über Modbus (TLeadVal)", "3": "TSL_T4 — T4-Sensor (DRV-Anschluss)"}},
            'CurtainProgram':         {'description_de': 'Betriebsprogramm des Vorhangs — wählt den erzwungenen Zustand des Schalters SW3.', 'values_de': _CURT_PRG_DE},
            'CurtainFanIdleRef':      {'description_de': 'Vorhang-Lüfter AC 3-stufig (Bereitschaft): 0=aus (FAN_SPEED0), 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3'},
            'HeaterFanIdleRef':       {'description_de': 'Heizgerät-Lüfter AC 3-stufig (Bereitschaft): 0=aus (FAN_SPEED0), 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3'},
            'FanIdleDelay':           {'description_de': 'Lüfter-Bereitschaftsverzögerung in Sekunden; 65535 = unendlich.'},
            'ValveIdleDelay':         {'description_de': 'Ventil-Bereitschaftsverzögerung in Sekunden; 65535 = unendlich. Bedingung: ValveIdleDelay < FanIdleDelay.'},
            'AntifreezeWareHouseOn':  {'description_de': _AFON_DE, 'values_de': _ONOFF_DE},
            'AntifreezeWareHouseTempRef': {'description_de': _AFTREF_DE},
        },
        'holding_registers_group': {
            'WorkMode':          {'description_de': 'Betriebsmodus des Geräts — vom BMS gesteuert.', 'values_de': {"0": "WM_NS — nur Lesen", "1": "WM_OFF — Gerät aus", "2": "WM_HEAT — Heizbetrieb", "3": "WM_VENT — Lüftung"}},
            'CurtainFanSpeedRef':{'description_de': 'Vorhang-Lüfter AC 3-stufig: 0=aus (FAN_SPEED0), 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3'},
            'CurtainHeatRef':    {'description_de': 'Heizungssteuerung des Luftvorhangs — ein/aus/nur Lesen.', 'values_de': _HEAT_DE},
            'ContactDoor':       {'description_de': 'Status des Türkontakts des Luftvorhangs. Definiert ob die Tür offen oder geschlossen ist.', 'values_de': {"1": "DOOR_OPEN — Tür offen", "2": "DOOR_CLOSE — Tür geschlossen"}},
            'CurtainProgram':    {'description_de': 'Betriebsprogramm des Vorhangs — wählt den erzwungenen Zustand des Schalters SW3.', 'values_de': _CURT_PRG_DE},
            'CurtainFanIdleRef': {'description_de': 'Vorhang-Lüfter AC 3-stufig (Bereitschaft): 0=aus (FAN_SPEED0), 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3'},
            'FanIdleDelay':      {'description_de': 'Lüfter-Bereitschaftsverzögerung in Sekunden; 65535 = unendlich.'},
            'ValveIdleDelay':    {'description_de': 'Ventil-Bereitschaftsverzögerung in Sekunden; 65535 = unendlich. Bedingung: ValveIdleDelay < FanIdleDelay.'},
        },
        'holding_registers_zone': {
            'WorkMode':          {'description_de': 'Betriebsmodus.', 'values_de': {"0": "WM_TS — lokaler TS-Regler", "1": "WM_OFF — Gerät aus", "2": "WM_HEAT — Heizbetrieb", "3": "WM_VENT — Lüftungsbetrieb"}},
            'CurtainFanSpeedRef':{'description_de': 'Lüftergeschwindigkeit erzwingen (S1, S2, S3). AC-Lüfter — 3 Stufen.'},
            'CurtainProgram':    {'description_de': 'Einstellung des Vorhangprogramms.', 'values_de': _CURTPRG_Z_DE},
            'CurtainFanIdleRef': {'description_de': 'Bereitschafts-Lüftergeschwindigkeit.'},
            'FanIdleDelay':      {'description_de': 'Zeitverzögerung des Bereitschafts-Lüfterbetriebs [s]. 65535 = unendlich.'},
            'ValveIdleDelay':    {'description_de': 'Zeitverzögerung des Ventils im Bereitschafts-Lüfterbetrieb [s]. Bedingung: ValveIdleDelay < FanIdleDelay.'},
            'AntifreezeWaterExchanger':       {'description_de': 'Frostschutzstatus des Wasserwärmetauschers.', 'values_de': {"0": "NOT_SET", "1": "ON_1 — aktiviert", "2": "OFF_2 — deaktiviert"}},
            'AntifreezeWaterExchangerTempRef':{'description_de': 'Solltemperatur zum Aktivieren des Wärmetauscher-Frostschutzes [°C×0,1].'},
        },
    },

    # ── LH Electra (DRV EL) ───────────────────────────────────────────────────
    'devices/drv_el.json': {
        'input_registers': {
            'T3':                  {'description_de': 'Deckentemperatur (T3-Sensor).'},
            'T4':                  {'description_de': 'Raumtemperatur (T4-Sensor).'},
            'FanEff':              {'description_de': 'Lüftergeschwindigkeit (3-stufiger AC-Lüfter).', 'values_de': _FAN3STEP_DE},
            'AntifreezeeState':    {'description_de': 'Status der Frostschutzfunktion.', 'values_de': {"1": "Normalbetrieb", "2": "Frostschutz aktiv — Parameter überschrieben (ALARM)"}},
            'DestStatus':          {'description_de': 'Status der Destratifikation.', 'values_de': {"1": "Bedingung nicht erfüllt — Destratifikation inaktiv", "2": "Bedingung erfüllt — Destratifikation aktiv"}},
            'ThermalContactState': {'description_de': 'Status des Thermokontakts. Bei = 1: FanEffRef → 100, ElectricHeaterPTCPower → 0 (Überhitzungsschutz).', 'values_de': {"1": "Überhitzungsalarm — Parameter überschrieben (ALARM)", "2": "Normalbetrieb"}},
            'FuseState':           {'description_de': 'Status der Lüftersicherung (EC/3V/Dachventilatoren, Bits). Beispiel: 0x100 = 3V-Lüfter OK.', 'values_de': _FUSE_DE},
            'PTCHeaterPowerState': {'description_de': 'Leistung des elektrischen PTC-Heizelements. LEO EL L (SW3.5=K1) oder LEO EL S (SW3.5=K2).', 'values_de': {"1": "Aus", "2": "Stufe 1", "3": "Stufe 2", "4": "Stufe 3"}},
            'ElectricHeaterType':  {'description_de': 'Typ des Elektroheizgeräts.', 'values_de': {"1": "LEO EL S (2 Heizstufen)", "2": "LEO EL L (3 Heizstufen)"}},
        },
        'holding_registers_single': {
            'WorkMode':               {'description_de': 'Betriebsmodus des Geräts — vom BMS gesteuert.', 'values_de': {"0": "WM_TS — nur Lesen", "1": "WM_OFF — Gerät aus", "2": "WM_AUTO — automatischer Modus", "3": "WM_HEAT — Heizbetrieb", "4": "WM_VENT — Lüftung", "5": "WM_RAW — Rohbetrieb"}},
            'AntifreezeWareHouseOn':  {'description_de': _AFON_DE, 'values_de': _ONOFF_DE},
            'AntifreezeWareHouseTempRef': {'description_de': _AFTREF_DE},
            'FanEffRef':              {'description_de': '3-stufiger AC-Lüfter: 0=aus (FAN_SPEED0), 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3'},
            'Tref':                   {'description_de': _TREF_DE},
            'TLeadVal':               {'description_de': _TLEAD_DE},
            'TLeadSensorSelect':      {'description_de': 'Auswahl der Leittemperaturquelle für den Regelungsalgorithmus.', 'values_de': {"0": "TSL_TNS — nur Lesen", "1": "TSL_TLEAD — Wert über Modbus (TLeadVal)", "3": "TSL_T4 — T4-Sensor (DRV-Anschluss)"}},
            'DestModeForce':          {'description_de': _DFORCE_DE, 'values_de': {"1": "DEST_MDF_OFF — Destratifikationserzwingung deaktiviert", "2": "DEST_MDF_ON — Destratifikationserzwingung aktiviert"}},
            'DestMode':               {'description_de': _DMODE_DE, 'values_de': _DMODEV_DE},
            'DestTempRef':            {'description_de': 'Destratifikationsschwelle: Bedingung DestTempRef > Td − Tm (Td=T3 Decke, Tm=Leitsensor)'},
            'ElectricHeaterPTCPower': {'description_de': 'SW3.5=K1 (3 Stufen): 1=Aus, 2=Heizen 1, 3=Heizen 2, 4=Heizen 3. SW3.5=K2 (2 Stufen): 1=Aus, 2=Heizen 1, 3=Heizen 2.', 'values_de': {"1": "Aus — Heizung deaktiviert", "2": "1 — Heizstufe 1", "3": "2 — Heizstufe 2", "4": "3 — Heizstufe 3 (nur SW3.5=K1)"}},
            'ModeAuto_FanEffRef':     {'description_de': 'Lüftergeschwindigkeit im AUTO-Modus. 3-stufiger AC-Lüfter: 0=aus, 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3'},
            'ModeManual_FanEffRef':   {'description_de': 'Lüftergeschwindigkeit im manuellen Modus. 3-stufiger AC-Lüfter: 0=aus, 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3'},
        },
        'holding_registers_group': {
            'WorkMode':               {'description_de': 'Betriebsmodus des Geräts — vom BMS gesteuert.', 'values_de': {"0": "WM_TS — nur Lesen", "1": "WM_OFF — Gerät aus", "2": "WM_AUTO — automatischer Modus", "3": "WM_HEAT — Heizbetrieb", "4": "WM_VENT — Lüftung", "5": "WM_RAW — Rohbetrieb"}},
            'FanEffRef':              {'description_de': '3-stufiger AC-Lüfter: 0=aus (FAN_SPEED0), 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3'},
            'Tref':                   {'description_de': _TREF_DE},
            'DestMode':               {'description_de': _DMODE_DE, 'values_de': _DMODEV_DE},
            'ElectricHeaterPTCPower': {'description_de': 'SW3.5=K1 (3 Stufen): 1=Aus, 2=Heizen 1, 3=Heizen 2, 4=Heizen 3. SW3.5=K2 (2 Stufen): 1=Aus, 2=Heizen 1, 3=Heizen 2.', 'values_de': {"1": "Aus — Heizung deaktiviert", "2": "1 — Heizstufe 1", "3": "2 — Heizstufe 2", "4": "3 — Heizstufe 3 (nur SW3.5=K1)"}},
        },
        'holding_registers_zone': {
            'WorkMode':               {'description_de': 'Betriebsmodus.', 'values_de': {"0": "WM_TS — lokaler TS-Regler", "1": "WM_OFF — aus", "2": "WM_AUTO — automatischer Modus", "3": "WM_HEAT — manuelles Heizen", "4": "WM_VENT — Lüftung"}},
            'FanSpeedRef':            {'description_de': 'Lüftereffizienz-Einstellung. AC-Lüfter — 3 Stufen.'},
            'DestTempRef':            {'description_de': 'Sollwert zum Auslösen der Destratifikation [K×0,1].'},
            'ElectricHeaterPTCPowerL':{'description_de': 'Elektrische Heizleistung für LEO EL L im manuellen Heizbetrieb (SW3.5=K1).', 'values_de': {"1": "AUS/AUS — aus", "2": "AUS/EIN — Heizstufe 1", "3": "EIN/AUS — Heizstufe 2", "4": "EIN/EIN — Heizstufe 3"}},
            'ElectricHeaterPTCPowerS':{'description_de': 'Elektrische Heizleistung für LEO EL S im manuellen Heizbetrieb (SW3.5=K2).', 'values_de': {"1": "AUS/AUS — aus", "2": "AUS/EIN — Heizstufe 1", "3": "EIN/EIN — Heizstufe 2", "4": "EIN/EIN — Heizstufe 2"}},
            'ModeAuto_FanEffRefMin':  {'description_de': 'Minimale Lüftereffizienz nach Erreichen der Solltemperatur im AUTO-Modus [%].'},
            'ModeManual_FanEffRef':   {'description_de': 'Lüftereffizienz nach Erreichen der Solltemperatur im MANUELL-Modus [%].'},
        },
    },

    # ── LH Design (DRV LH HK) ─────────────────────────────────────────────────
    'brands/luvaq/devices/drv_lh_hk.json': {
        'input_registers': {
            'T3':                  {'description_de': 'Zulufttemperatur nach dem Wärmetauscher (T3-Sensor) [°C×0,1].', 'values_de': {"28672": "KURZSCHLUSS", "32767": "PT1000_NC — nicht angeschlossen"}},
            'T4':                  {'description_de': 'Raumtemperatur (T4-Sensor) [°C×0,1].', 'values_de': {"28672": "KURZSCHLUSS", "32767": "PT1000_NC — nicht angeschlossen"}},
            'FanEff':              {'description_de': 'Aktuelle EC-Lüftereffizienz [U/min].'},
            'AntifreezeWarehouseState':{'description_de': 'Frostschutz-Lagerstatus.', 'values_de': {"0": "NOT_SET", "1": "OFF_1 — deaktiviert", "2": "ON_2 — aktiviert"}},
            'DestStatus':          {'description_de': 'Status der Destratifikation.', 'values_de': {"0": "NOT_SET", "1": "OFF_1 — deaktiviert", "2": "ON_2 — aktiviert"}},
            'FanEcConnect':        {'description_de': 'Verbindungsstatus des EC-Lüfters.', 'values_de': {"1": "NOT_CONNECTED_1 — nicht verbunden", "2": "CONNECTED_2 — verbunden"}},
            'FuseStateEC':         {'description_de': 'Sicherungsstatus für EC-Lüfter (Bits 4–7 = Sicherungszustand).', 'values_de': {"0": "NOT_SET", "1": "FUSE_OK — Sicherung OK", "2": "FUSE_BLOWN — Sicherung durchgebrannt"}},
            'ValveState':          {'description_de': 'Ventilzustand.', 'values_de': {"0": "IDLE", "1": "ON_1 — offen", "2": "OFF_2 — geschlossen"}},
            'PumpcAlarmState':     {'description_de': 'Alarmstatus der Kondensatpumpe.', 'values_de': {"0": "IDLE", "1": "OFF_1 — deaktiviert", "2": "WARNUNG", "3": "GEFAHR"}},
            'PumpcDetect':         {'description_de': 'Erkennung der Kondensatpumpe.', 'values_de': {"0": "OFF_0 — nicht erkannt", "1": "ON_1 — erkannt"}},
            'PumpcAlarmDuration':  {'description_de': 'Alarmdauer der Kondensatpumpe [s]. 65535 = unendlich.', 'values_de': {"65535": "DELAY_INFINITE — unendlich"}},
            'PumpcInputState':     {'description_de': 'Eingangsstatus VNTLCD_NO der Kondensatpumpe.', 'values_de': {"0": "NOT_SET", "1": "CLOSE_1 — geschlossen", "2": "OPEN_2 — offen"}},
            'PumpcAI_value':       {'description_de': 'Spannung am VNTLCD_AI-Eingang der Kondensatpumpe [V×0,1]. Bereich 0–10 V.'},
        },
        'holding_registers_single': {
            'WorkMode':               {'description_de': 'Betriebsmodus des Geräts — vom BMS gesteuert.', 'values_de': _LHWM_DE},
            'AntifreezeWarehouseON':  {'description_de': 'Frostschutz-Betriebsmodus aktivieren/deaktivieren.', 'values_de': {"0": "NOT_SET", "1": "ON_1 — aktiviert", "2": "OFF_2 — deaktiviert"}},
            'AntifreezeWarehouseTempRef': {'description_de': 'Solltemperatur zum Aktivieren des Frostschutzes [°C×0,1].'},
            'FanEffRef':              {'description_de': _LH_FAN_DE},
            'TRef':                   {'description_de': 'Solltemperatur [°C×0,1].'},
            'TLeadVal':               {'description_de': 'Leittemperatur-Sensorwert über Modbus übermittelt [°C×0,1].'},
            'TLeadSensorSelect':      {'description_de': 'Auswahl des Leitsensors.', 'values_de': {"0": "NOT_SET", "1": "TLST_LEAD — Wert über Modbus (TLeadVal)", "2": "TLST_T3 — nur Lesen", "3": "TLST_T4 — T4-Sensor (Raumtemperatur)"}},
            'DestModeForce':          {'description_de': 'Erzwingung des Destratifikationsmodus.', 'values_de': {"0": "NOT_SET", "1": "OFF_1 — Erzwingung aus", "2": "ON_2 — Erzwingung ein"}},
            'DestMode':               {'description_de': 'Betriebsmodus der Destratifikation.', 'values_de': _LHDMODE_DE},
            'DestTempRef':            {'description_de': _LH_DEST_T_DE},
            'ModeAutoFanEffRefMin':   {'description_de': _LH_FMIN_DE},
            'ModeAutoFanEffRefMax':   {'description_de': _LH_FMAX_DE},
            'ModeManualFanEffRef':    {'description_de': _LH_FMAN_DE},
            'PumpcFanEffRef':         {'description_de': _PUMPC_DE},
            'PumpcAlarmTimeX':        {'description_de': _PUMPTX_DE},
            'PumpcAlarmTimeY':        {'description_de': _PUMPTY_DE},
            'PumpcAlarmRst':          {'description_de': 'Alarm-Reset der Kondensatpumpe.', 'values_de': {"0": "OFF_0 — deaktiviert", "1": "ON_1 — Reset aktiv"}},
        },
        'holding_registers_group': {
            'WorkMode':             {'description_de': 'Betriebsmodus des Geräts — vom BMS gesteuert.', 'values_de': _LHWM_DE},
            'FanEffRef':            {'description_de': _LH_FAN_DE},
            'DestEnable':           {'description_de': 'Erzwingung des Destratifikationsmodus.', 'values_de': _LH_DE_ENA},
            'DestTempRef':          {'description_de': _LH_DEST_T_DE},
            'ModeAutoFanEffRefMin': {'description_de': _LH_FMIN_DE},
            'ModeAutoFanEffRefMax': {'description_de': _LH_FMAX_DE},
            'ModeManualFanEffRef':  {'description_de': _LH_FMAN_DE},
            'PumpcFanEffRef':       {'description_de': _PUMPC_DE},
            'PumpcAlarmTimeX':      {'description_de': _PUMPTX_DE},
            'PumpcAlarmTimeY':      {'description_de': _PUMPTY_DE},
        },
        'holding_registers_zone': {
            'WorkMode':             {'description_de': 'Betriebsmodus des Geräts im Zonenbetrieb.', 'values_de': _LHWM_DE},
            'FanEffRef':            {'description_de': _LH_FAN_DE},
            'DestEnable':           {'description_de': 'Erzwingung des Destratifikationsmodus.', 'values_de': _LH_DE_ENA},
            'DestTempRef':          {'description_de': _LH_DEST_T_DE},
            'ModeAutoFanEffRefMin': {'description_de': _LH_FMIN_DE},
            'ModeAutoFanEffRefMax': {'description_de': _LH_FMAX_DE},
            'ModeManualFanEffRef':  {'description_de': _LH_FMAN_DE},
            'PumpcFanEffRef':       {'description_de': _PUMPC_DE},
            'PumpcAlarmTimeX':      {'description_de': _PUMPTX_DE},
            'PumpcAlarmTimeY':      {'description_de': _PUMPTY_DE},
        },
    },
}

def apply_translations(filepath, sections):
    with open(filepath, encoding='utf-8') as f:
        data = json.load(f)
    for section, regs in sections.items():
        for reg in data.get(section, []):
            name = reg.get('name')
            if name in regs:
                for key, val in regs[name].items():
                    reg[key] = val
    with open(filepath, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f'Updated: {filepath}')

for relpath, sections in TRANSLATIONS.items():
    apply_translations(relpath, sections)

print('All done.')
```

Po uruchomieniu skryptu przebuduj LUVAQ `devices-data.js`:

```python
import json, os

# Urządzenia z devices/ (wspólne)
devices = {}
for fname in sorted(os.listdir('devices')):
    if not fname.endswith('.json') or fname == '_schema.json': continue
    with open(f'devices/{fname}', encoding='utf-8') as f:
        d = json.load(f)
    devices[d['name']] = d

# Urządzenie specyficzne dla LUVAQ
luvaq_dev_dir = 'brands/luvaq/devices'
if os.path.isdir(luvaq_dev_dir):
    for fname in sorted(os.listdir(luvaq_dev_dir)):
        if not fname.endswith('.json'): continue
        with open(f'{luvaq_dev_dir}/{fname}', encoding='utf-8') as f:
            d = json.load(f)
        devices[d['name']] = d

devices_sorted = dict(sorted(devices.items(), key=lambda x: x[1].get('group_priority', 99)))
output = 'const DEVICES_DATA = ' + json.dumps(devices_sorted, ensure_ascii=False, indent=2) + ';\n'
with open('brands/luvaq/js/devices-data.js', 'w', encoding='utf-8') as f:
    f.write(output)
print('LUVAQ devices-data.js rebuilt OK')
```

---

## Bug 4 — Brak tytułu "GLT Registerrechner" w nagłówku LUVAQ

### Krok 4a — `brands/luvaq/js/translations.js`

Dodaj klucz `page.header_title` do obu bloków językowych:

```js
// W bloku de — dodaj po 'page.subtitle':
    'page.header_title': 'GLT Registerrechner',

// W bloku en — dodaj po 'page.subtitle':
    'page.header_title': 'GLT Register Calculator',
```

### Krok 4b — `brands/luvaq/index.html`

```html
<!-- Znajdź: -->
  <div class="header-logo-area">
    <a href="https://luvaq.com" target="_blank" rel="noopener">
      <img src="img/luvaq_logo.svg"
           alt="LUVAQ — Passion for Air"
           class="luvaq-logo"
           style="display:block;">
    </a>
  </div>

<!-- Zastąp: -->
  <div class="header-logo-area">
    <a href="https://luvaq.com" target="_blank" rel="noopener">
      <img src="img/luvaq_logo.svg"
           alt="LUVAQ — Passion for Air"
           class="luvaq-logo"
           style="display:block;">
    </a>
    <div class="header-title">
      <h1 data-i18n="page.header_title">GLT Registerrechner</h1>
    </div>
  </div>
```

### Krok 4c — `brands/luvaq/css/style.css`

Dodaj style dla `.header-title` w ciemnym headerze:

```css
/* Dodaj po .luvaq-logo { ... } */
.header-title {
  border-left: 1px solid rgba(255,255,255,0.25);
  padding-left: 16px;
  margin-left: 16px;
}

.header-title h1 {
  font-size: 14px;
  font-weight: 400;
  color: #ffffff;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
```

---

## Po wykonaniu

```bash
python3 sync.py
```

## Weryfikacja

1. Tutorial DE, SMART CONTROL 2.1 → diagram: "SMART" / "CONTROL 2.1" w dwóch wierszach, mieści się w ramce
2. Wyniki → blok sterownika: badge "SMART CONTROL 2.1" (nie "T-box Zone")
3. Wyniki → sterownik, rozwinięty rejestr (np. ConnectionCnt) → opis po niemiecku
4. Wyniki → urządzenie LH Style, rozwinięty rejestr (np. WorkMode) → opis i wartości po niemiecku
5. Wyniki → urządzenie Elypse, rejestr CurtainFanSpeed → wartości po niemiecku (Stufe 1/2/3)
6. Wyniki → urządzenie LH Design, rejestr PumpcAlarmState → wartości "WARNUNG", "GEFAHR"
7. Header → logo LUVAQ + pionowa kreska + "GLT REGISTERRECHNER" po prawej
8. Przełączenie na EN → "GLT REGISTER CALCULATOR"

---

## Commit

```
fix: LUVAQ diagram 2-line label, SC2.1 badge, DE translations all registers, header title GLT
```
