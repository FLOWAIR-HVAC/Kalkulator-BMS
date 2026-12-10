# TASK_086 — Flowair: poprawki sterownika HMI 2.0

## Opis

Poprawki do sterownika HMI 2.0 wdrożonego w TASK_085:

1. Nowy opis sterownika (PL + EN)
2. Diagram w karcie tutorial — blok termostatu ma pokazywać „HMI 2.0" (obecnie „HMI Wi-Fi EC")
3. Prędkości transmisji: dodać 38400
4. Badge w nagłówku wyników: samo „Modbus RTU"
5. HMI 2.0 nie ma rejestrów IR — wszystkie rejestry to Holding Registers (część tylko do odczytu).
   Wyświetlać jedną pulę HR zamiast podziału na sekcje IR / HR.

**Pliki do zmiany:**
- `shared/js/app.js` (wszystkie poprawki)
- `shared/js/calculator.js` (tylko komentarze w `HMI_2` — dane rejestrów bez zmian)
- `python3 sync.py`

---

## Krok 1 — `shared/js/app.js`: TUTORIAL_DATA `hmi_2` (poprawki 1 i 3)

Znajdź:
```js
      desc: 'Ścienny termostat pokojowy BC108 Series do sterowania wentylokonwektorami (FCU). Podłączany bezpośrednio do BMS przez Modbus RTU (RS485). Brak urządzeń podrzędnych — węzeł końcowy magistrali.',
```
Zamień na:
```js
      desc: 'Ścienny termostat pokojowy do sterowania urządzeniami AC i EC. Podłączany bezpośrednio do BMS przez Modbus RTU (RS485). Brak urządzeń podrzędnych — węzeł końcowy magistrali.',
```

Znajdź:
```js
      desc: 'Wall-mounted room thermostat BC108 Series for fan coil unit (FCU) control. Connected directly to the BMS via Modbus RTU (RS485). No downstream devices — terminal node on the bus.',
```
Zamień na:
```js
      desc: 'Wall-mounted room thermostat for controlling AC and EC units. Connected directly to the BMS via Modbus RTU (RS485). No downstream devices — terminal node on the bus.',
```

W bloku `hmi_2` (i **tylko** w nim — nie ruszaj innych sterowników) zamień obie linie z prędkościami:
```js
        ['Prędkość transmisji', '4800, 9600, 19200'],
```
→
```js
        ['Prędkość transmisji', '4800, 9600, 19200, 38400'],
```
oraz
```js
        ['Baudrate',         '4800, 9600, 19200'],
```
→
```js
        ['Baudrate',         '4800, 9600, 19200, 38400'],
```

---

## Krok 2 — `shared/js/app.js`: `buildTutorialDiagram()` (poprawka 2)

Znajdź:
```js
  const tp = type === 'hmi_wifi_ac' ? 'AC' : 'EC';
```
Zamień na:
```js
  // Etykieta bloku termostatu na diagramie
  const hmiLabel = type === 'hmi_2'       ? 'HMI 2.0'
                 : type === 'hmi_wifi_ac' ? 'HMI Wi-Fi AC'
                 : 'HMI Wi-Fi EC';
```

Znajdź:
```js
      <tspan x="135" y="46" font-size="9" font-weight="600">HMI Wi-Fi ${tp}</tspan>
```
Zamień na:
```js
      <tspan x="135" y="46" font-size="9" font-weight="600">${hmiLabel}</tspan>
```

Upewnij się, że zmienna `tp` nie jest używana nigdzie indziej w tej funkcji.

---

## Krok 3 — `shared/js/app.js`: `showHmi2Results()` (poprawki 4 i 5)

Znajdź:
```js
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
```

Zamień na:
```js
  header.innerHTML = '<h3>HMI 2.0</h3><span class="badge">Modbus RTU</span>';
  block.appendChild(header);

  // HMI 2.0 nie posiada Input Registers — wszystkie rejestry to Holding Registers.
  // Jedna pula posortowana po adresie; rejestry tylko do odczytu oznaczone sufiksem (RO),
  // bo tabela wyników nie ma kolumny R/W.
  const hrRows = Calculator.HMI_2.regs
    .slice()
    .sort((a, b) => a.addr - b.addr)
    .map(r => ({
      addrDec: r.addr,
      addrHex: Calculator.toHex(r.addr),
      name:    r.rw === 'RO' ? `${r.name} (RO)` : r.name,
      reg:     r,
    }));

  block.appendChild(buildRegSection('Holding Registers (HR)', hrRows));
```

---

## Krok 4 — `shared/js/calculator.js`: komentarze w `HMI_2`

Dane rejestrów (addr, rw, min/max, values) **bez zmian**. Tylko komentarze:

Znajdź (wewnątrz `HMI_2: { regs: [`):
```js
      // ── R/W — Holding Registers (FC03 odczyt, FC06/FC16 zapis) ──
```
Zamień na:
```js
      // Wszystkie rejestry to Holding Registers (FC03 odczyt, FC06/FC16 zapis).
      // Sterownik NIE posiada Input Registers. rw: 'RO' = HR tylko do odczytu.
      // Kolejność w tablicy nie ma znaczenia — showHmi2Results() sortuje po addr.
```

Znajdź (wewnątrz `HMI_2`):
```js
      // ── RO — tylko do odczytu ──
```
Zamień na:
```js
      // ── HR tylko do odczytu ──
```

---

## Krok 5 — Synchronizacja

```bash
python3 sync.py
```

---

## Weryfikacja

- [ ] Karta tutorial HMI 2.0: opis „…do sterowania urządzeniami AC i EC…"
- [ ] Prędkości transmisji: 4800, 9600, 19200, 38400 (PL i EN)
- [ ] Diagram pokazuje blok „HMI 2.0"; HMI Wi-Fi AC i EC nadal pokazują swoje nazwy
- [ ] Badge wyników: „Modbus RTU"
- [ ] Jedna sekcja „Holding Registers (HR)", brak sekcji IR, adresy rosnąco 0–35 (bez 29)
- [ ] Rejestry 8, 9, 10, 11, 12, 34, 35 mają sufiks „(RO)"
- [ ] Rozwijanie szczegółów rejestru działa jak wcześniej
