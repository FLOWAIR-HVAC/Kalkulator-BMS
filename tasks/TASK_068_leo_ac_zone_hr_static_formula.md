# TASK_068 — LEO AC T-box Zone HR: statyczna formuła adresowania

> **Wymaga wykonanych TASK_065, TASK_066 i TASK_067** przed zastosowaniem tych zmian.

## Cel

LEO AC (DRV V) w trybie T-box Zone wyświetla rejestry HR zaczynając od adresu 0x2300 (8960),
podczas gdy wszystkie inne urządzenia poprawnie używają przestrzeni statycznej (0x2320, 0x2340 itd.).

Przyczyną jest to, że kod wprowadzony w TASK_066 dla urządzeń z `holding_registers_zone`
używa **dynamicznej** formuły adresowania (`8962 + offset`, ZoneID na 0x2300/0x2301),
zamiast tej samej **statycznej** formuły co reszta urządzeń
(`calcZoneDeviceHRGroupAddress(offset, groupId)`, ZoneID na 0x2320+(groupId−1)×32).

Jedyna zmiana: `frontend/js/app.js`.

---

## Zmiana 1 — `frontend/js/app.js`: użyj formuły statycznej dla `holding_registers_zone`

W funkcji `renderTboxZone()` znajdź i zastąp cały blok zmiennych `hrZone` / `hrZoneDynHeader`
oraz logikę warunkową renderowania HR.

### Znajdź (linie ~1556–1604):

```js
    // Gdy urządzenie ma holding_registers_zone — używaj dynamicznego adresowania ZAMIAST statycznego
    const hasZoneRegs = (device.holding_registers_zone || []).length > 0;
    const hrSingle = hasZoneRegs ? [] : (device.holding_registers_single || []).map(mapHR);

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

### Zastąp:

```js
    // Gdy urządzenie ma holding_registers_zone — używaj tych rejestrów (zamiast single),
    // ale adresuj je TĄ SAMĄ formułą statyczną co holding_registers_single
    const hasZoneRegs = (device.holding_registers_zone || []).length > 0;
    const hrZone   = (device.holding_registers_zone || []).map(mapHR);
    const hrSingle = hasZoneRegs ? [] : (device.holding_registers_single || []).map(mapHR);
```

---

Następnie znajdź blok renderowania HR (ok. linia 1600):

### Znajdź:

```js
    if (hasZoneRegs) {
      // HR dynamiczne (ZoneID+DeviceID) zastępuje HR statyczne — nie są wyświetlane obok siebie
      block.appendChild(buildRegSection(t('section.hr'), [...hrZoneDynHeader, ...hrZone]));
    } else if (hrSingle.length > 0) {
      block.appendChild(buildRegSection(t('section.hr'), [...hrHeader, ...hrSingle]));
    }
    if (ir.length === 0 && hrSingle.length === 0 && hrZone.length === 0) {
```

### Zastąp:

```js
    if (hasZoneRegs && hrZone.length > 0) {
      // holding_registers_zone — te same rejestry co w dokumentacji zone, ale w przestrzeni statycznej (groupId)
      block.appendChild(buildRegSection(t('section.hr'), [...hrHeader, ...hrZone]));
    } else if (hrSingle.length > 0) {
      block.appendChild(buildRegSection(t('section.hr'), [...hrHeader, ...hrSingle]));
    }
    if (ir.length === 0 && hrSingle.length === 0 && hrZone.length === 0) {
```

---

## Weryfikacja

1. Wybierz **T-box Zone**.
2. Dodaj **LEO AC (DRV V)** w strefie 1.
3. W sekcji Holding Registers sprawdź, że adresy zaczynają się od **0x2320** (8992):
   - ZoneID: **8992** (0x2320)
   - DeviceID: **8993** (0x2321)
   - WorkMode (offset 0): **8990** (0x231E)
   - FanEffRef (offset 1): **8991** (0x231F)
   - DestEnable (offset 2): **8992** (0x2320)
   - DestTempRef (offset 3): **8993** (0x2321)
   - ModeAuto_FanEffRefMin (offset 5): **8995** (0x2323)
   - ModeManual_FanEffRef (offset 6): **8996** (0x2324)
4. Dodaj **drugie urządzenie** (np. ELIS) w tej samej strefie — jego groupId powinno być 2,
   a jego HR powinny zaczynać się od **0x2340** (9024). Upewnij się, że to działa poprawnie.
5. Sprawdź że inne urządzenia (OXEN, ELIS, ROBUR itp.) bez `holding_registers_zone`
   nadal wyświetlają HR poprawnie.

---

## Commit

```
fix: T-box Zone LEO AC HR — use static address formula (groupId) instead of dynamic (0x2300)
```
