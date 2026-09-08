# TASK_072 — Tłumaczenia DE dla LUVAQ + poprawka initBrand

> **Wymaga TASK_071.**

## Dwie zmiany w tym tasku

1. **Poprawka buga z TASK_071**: `initBrand()` używa klucza `'lang'` w localStorage,
   ale `translations.js` czyta klucz `'bms_lang'`. Trzeba ujednolicić.

2. **Nowy plik `brands/luvaq/js/translations.js`** z blokami DE i EN (bez PL).

---

## Zmiana 1 — Poprawka `shared/js/app.js`: klucz localStorage w `initBrand()`

W funkcji `initBrand()` znajdź i popraw:

```js
// Znajdź:
localStorage.setItem('lang', brand.defaultLang || allowedLangs[0]);

// Zastąp:
localStorage.setItem('bms_lang', brand.defaultLang || allowedLangs[0]);
```

Oraz w sprawdzaniu zapisanego języka:

```js
// Znajdź:
const savedLang = localStorage.getItem('lang');

// Zastąp:
const savedLang = localStorage.getItem('bms_lang');
```

Po tej zmianie uruchom `python3 sync.py` żeby zsynchronizować app.js do obu brandów.

---

## Zmiana 2 — Nowy plik `brands/luvaq/js/translations.js`

Zastąp (lub utwórz od zera) plik `brands/luvaq/js/translations.js`:

```js
/**
 * translations.js — LUVAQ GLT (DE / EN)
 *
 * Użycie:  t('klucz')             → tekst w aktywnym języku
 *          t('klucz', val1, val2) → tekst z podstawionymi {0}, {1}
 */

const TRANSLATIONS = {

  // =========================================================
  // DEUTSCH
  // =========================================================
  de: {
    /* Seite */
    'page.title':    'LUVAQ GLT — Modbus-Registerrechner',
    'page.h1':       'LUVAQ GLT Registerrechner',
    'page.subtitle': 'Berechnung von Modbus-Registeradressen für Geräte an LUVAQ-GLT-Steuerungen',

    /* Formular */
    'form.controller':      'Steuerung',
    'form.mode':            'Betriebsmodus',
    'form.devices':         'Geräte',
    'form.address':         'Adresse:',
    'form.zone':            'Zone:',
    'form.remove_title':    'Gerät entfernen',
    'form.mode.single_tip': 'In diesem Modus wird jedes Gerät einzeln gesteuert. Der Bildschirm der Steuerung ist gesperrt.',
    'form.mode.group_tip':  'In diesem Modus werden Gruppen gleicher Geräte gesteuert. Der Bildschirm der Steuerung ist entsperrt.',

    /* Schaltflächen */
    'btn.add_device':  '+ Gerät hinzufügen',
    'btn.calculate':   'Berechnen',
    'btn.back':        '← Zurück',
    'btn.reset':       'Neue Berechnung',
    'btn.print':       'Drucken',
    'btn.export_xlsx': 'Excel exportieren',
    'btn.show_ctrl':   'Steuerungsregister anzeigen',
    'btn.hide_ctrl':   'Steuerungsregister ausblenden',
    'btn.show_sys':    'Systemregister anzeigen',
    'btn.hide_sys':    'Systemregister ausblenden',

    /* Ergebnisse */
    'result.h2':          'Ergebnisse',
    'result.mode_tzone':  'Modus: SMART CONTROL 2.1',
    'result.mode_single': 'Single (einzelnes Gerät)',
    'result.mode_group':  'Group (Gruppenmodus)',
    'result.mode_tbox':   'Modus: {0} — Steuerung: SMART CONTROL 2.1',

    /* Registerabschnitte (Tabellenüberschriften) */
    'section.ir':    'Input Register (IR) — nur lesen',
    'section.hr':    'Holding Register (HR) — Einstellungen',
    'section.hr_rw': 'Holding Register (HR) — lesen/schreiben',

    /* Ergebnisblöcke */
    'block.ctrl':            'Steuerungsregister',
    'block.zone':            'Zone {0}',
    'block.zone_badge':      'Zonenregister',
    'block.sys':             'Systemregister',
    'block.sys_badge':       'M-box',
    'block.group_badge':     'Holding Register — Gruppe {0}',
    'block.addr_modbus':     'Modbus-Adresse: {0}',
    'block.addr_modbus_grp': 'Modbus-Adresse: {0} | Gruppe: {1}',
    'block.addr_zone':       'Adresse: {0} | Zone: {1}',
    'block.addr_only':       'Adresse: {0}',

    /* Tabellenkopfzeilen */
    'table.num':  '#',
    'table.hex':  'HEX-Adresse',
    'table.dec':  'DEC-Adresse',
    'table.name': 'Registername',

    /* Kopfregister (SMART CONTROL 2.1 Zone) */
    'reg.softwaretype': 'Firmware-Typ des Geräts (Modellkennung)',
    'reg.zoneid':       'Zonenkennung des Geräts (1–31)',
    'reg.deviceid':     'Gerätetyp-Kennung (Software-Typ, siehe Kap. 2.1 der Dokumentation)',

    /* Steuerungs-Dropdown */
    'ctrl.drv_direct':  'SCVM (direkt)',
    'ctrl.cube_direct': 'Cube (direkt)',

    /* Fehlermeldungen */
    'error.no_data':       'Keine Gerätedaten verfügbar.',
    'error.no_devices':    'Mindestens ein Gerät hinzufügen.',
    'error.bad_addr':      'Ungültige Modbus-Adresse (muss 1–31 sein).',
    'error.dup_addr':      'Modbus-Adresse {0} wird mehrfach verwendet. Jedes Gerät muss eine eindeutige Adresse haben.',
    'error.bad_zone':      'Ungültige Zonennummer (muss 1–31 sein).',
    'error.bad_device_id': 'Die Geräte-ID muss eine Zahl von 1 bis 32 sein.',
    'error.bad_zone_mbox': 'Die Zonennummer muss zwischen 1 und 6 liegen.',

    /* Verschiedenes */
    'misc.no_regs':  'Keine Register für dieses Gerät.',
    'misc.lang_btn': 'DE',

    /* Tutorial */
    'tutorial.label':    'Was ist das?',
    'tutorial.collapse': 'einklappen',
    'tutorial.expand':   'ausklappen',
    'tutorial.params':   'Übertragungsparameter',
    'tutorial.modes':    'Betriebsmodi',
  },

  // =========================================================
  // ENGLISH
  // =========================================================
  en: {
    /* Page */
    'page.title':    'LUVAQ GLT — Modbus Register Calculator',
    'page.h1':       'LUVAQ GLT Register Calculator',
    'page.subtitle': 'Modbus register address calculator for devices connected to LUVAQ GLT controllers',

    /* Form */
    'form.controller':      'Controller',
    'form.mode':            'Operating mode',
    'form.devices':         'Devices',
    'form.address':         'Address:',
    'form.zone':            'Zone:',
    'form.remove_title':    'Remove device',
    'form.mode.single_tip': 'In this mode each device is controlled individually. The controller display is locked.',
    'form.mode.group_tip':  'In this mode groups of identical devices are controlled. The controller display is unlocked.',

    /* Buttons */
    'btn.add_device':  '+ Add device',
    'btn.calculate':   'Calculate',
    'btn.back':        '← Back',
    'btn.reset':       'New calculation',
    'btn.print':       'Print',
    'btn.export_xlsx': 'Export Excel',
    'btn.show_ctrl':   'Show controller registers',
    'btn.hide_ctrl':   'Hide controller registers',
    'btn.show_sys':    'Show system registers',
    'btn.hide_sys':    'Hide system registers',

    /* Results */
    'result.h2':          'Results',
    'result.mode_tzone':  'Mode: SMART CONTROL 2.1',
    'result.mode_single': 'Single (individual device)',
    'result.mode_group':  'Group (group mode)',
    'result.mode_tbox':   'Mode: {0} — Controller: SMART CONTROL 2.1',

    /* Register sections */
    'section.ir':    'Input Registers (IR) — read only',
    'section.hr':    'Holding Registers (HR) — Settings',
    'section.hr_rw': 'Holding Registers (HR) — read/write',

    /* Result blocks */
    'block.ctrl':            'Controller registers',
    'block.zone':            'Zone {0}',
    'block.zone_badge':      'Zone registers',
    'block.sys':             'System registers',
    'block.sys_badge':       'M-box',
    'block.group_badge':     'Holding Registers — Group {0}',
    'block.addr_modbus':     'Modbus address: {0}',
    'block.addr_modbus_grp': 'Modbus address: {0} | Group: {1}',
    'block.addr_zone':       'Address: {0} | Zone: {1}',
    'block.addr_only':       'Address: {0}',

    /* Table headers */
    'table.num':  '#',
    'table.hex':  'HEX Address',
    'table.dec':  'DEC Address',
    'table.name': 'Register name',

    /* Header registers */
    'reg.softwaretype': 'Device firmware type (model identifier)',
    'reg.zoneid':       'Zone identifier assigned to this device (1–31)',
    'reg.deviceid':     'Device type identifier (software type, see chapter 2.1 of documentation)',

    /* Controller dropdown */
    'ctrl.drv_direct':  'SCVM (directly)',
    'ctrl.cube_direct': 'Cube (direct)',

    /* Error messages */
    'error.no_data':       'No device data available.',
    'error.no_devices':    'Add at least one device.',
    'error.bad_addr':      'Invalid Modbus address (must be 1–31).',
    'error.dup_addr':      'Modbus address {0} is used more than once. Each device must have a unique address.',
    'error.bad_zone':      'Invalid zone number (must be 1–31).',
    'error.bad_device_id': 'Device ID must be a number from 1 to 32.',
    'error.bad_zone_mbox': 'Zone number must be between 1 and 6.',

    /* Misc */
    'misc.no_regs':  'No registers for this device.',
    'misc.lang_btn': 'EN',

    /* Tutorial */
    'tutorial.label':    'What is this?',
    'tutorial.collapse': 'collapse',
    'tutorial.expand':   'expand',
    'tutorial.params':   'Transmission parameters',
    'tutorial.modes':    'Operating modes',
  },
};

// =========================================================
// Aktywny język — domyślnie DE dla LUVAQ
// =========================================================
let currentLang = localStorage.getItem('bms_lang') || 'de';
// Zabezpieczenie: jeśli zapisany język nie istnieje w tym pliku, wróć do DE
if (!TRANSLATIONS[currentLang]) currentLang = 'de';

/**
 * Zwraca przetłumaczony tekst.
 * Fallback: EN → klucz (nigdy PL — nie istnieje w LUVAQ).
 */
function t(key, ...params) {
  let str = (TRANSLATIONS[currentLang] || TRANSLATIONS.en)[key]
         ?? TRANSLATIONS.en[key]
         ?? key;
  params.forEach((val, i) => { str = str.replace(`{${i}}`, val); });
  return str;
}

/**
 * Zmienia język i zapisuje w localStorage.
 */
function setLang(lang) {
  if (!TRANSLATIONS[lang]) return; // ignoruj nieznane języki
  currentLang = lang;
  localStorage.setItem('bms_lang', lang);
}
```

---

## Weryfikacja

1. Otwórz `brands/luvaq/index.html` — domyślnie powinien pojawić się język DE
2. Sprawdź: tytuł strony, etykiety formularza, etykiety wyników — wszystko po niemiecku
3. Przełącz na EN — cały UI zmienia się na angielski
4. Przełącz z powrotem na DE — pamiętany po odświeżeniu (localStorage)
5. Flowair (`index.html`) — upewnij się że nadal działa PL/EN bez zmian

---

## Commit

```
feat: LUVAQ translations DE+EN, fix initBrand localStorage key
```
