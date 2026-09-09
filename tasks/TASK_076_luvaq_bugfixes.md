# TASK_076 — Poprawki LUVAQ: nazwy sterowników, tłumaczenia DE, nazwy urządzeń w wynikach

> **Wymaga TASK_075.** Zmiany w `shared/js/` → po wykonaniu uruchom `python3 sync.py`.

## 5 bugów do naprawy

---

## Bug 1 — Tutorial: nazwa sterownika ignoruje BRAND_CONFIG

**Plik:** `shared/js/app.js`

W funkcji `renderTutorialCard` nazwa sterownika pochodzi z `TUTORIAL_DATA`, która
zawsze zwraca Flowair-owe nazwy (np. "T-box Zone"). Dla LUVAQ powinna być
"SMART CONTROL 2.1" lub "SCVM (direkt)".

```js
// Znajdź:
  const d = data[currentLang] || data['pl'];

  /* Nagłówek */
  document.getElementById('tut-ctrl-name').textContent = d.name;

// Zastąp:
  const d = data[currentLang] || data['en'] || data['pl'];

  /* Nagłówek — użyj etykiety z BRAND_CONFIG jeśli dostępna */
  const _brandLabels = getBrand().controllerLabels || {};
  const _rawLabel = _brandLabels[controllerType];
  let _ctrlName = d.name;
  if (_rawLabel) {
    _ctrlName = (typeof _rawLabel === 'string')
      ? _rawLabel
      : (_rawLabel[currentLang] || _rawLabel['en'] || d.name);
  }
  document.getElementById('tut-ctrl-name').textContent = _ctrlName;
```

> Zmiana `|| data['pl']` → `|| data['en'] || data['pl']` naprawia jednocześnie Bug 2.

---

## Bug 2 — Tutorial: treść po polsku zamiast po niemiecku

Ta sama zmiana co w Bug 1 — `data[currentLang] || data['en'] || data['pl']` powoduje,
że dla `currentLang === 'de'` (brak bloku `de` w `TUTORIAL_DATA`) fallback idzie do
angielskiego zamiast polskiego.

---

## Bug 3 — Turkusowy pasek przy lewej krawędzi obejmuje sekcję GERÄTE

**Plik:** `brands/luvaq/css/style.css`

`.devices-header` ma `border-left: 3px solid #38B6AC` — przez co wygląda jak
kontynuacja karty tutoriala. Trzeba to usunąć i wizualnie oddzielić sekcję.

```css
/* Znajdź: */
.devices-header {
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  color: #666;
  letter-spacing: 0.06em;
  margin-bottom: 8px;
  border-left: 3px solid #38B6AC;
  padding-left: 8px;
}

/* Zastąp: */
.devices-header {
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  color: #666;
  letter-spacing: 0.06em;
  margin-bottom: 8px;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid #e0e3e5;
}
```

---

## Bug 4 — Opisy i wartości rejestrów w DE wyświetlane po polsku

**Plik:** `shared/js/calculator.js`

Warunek `currentLang === 'en'` powoduje, że dla `de` zwracane są polskie opisy
(`reg.description`) zamiast angielskich (`reg.description_en`). JSON nie ma wersji `_de`,
dlatego `_en` jest właściwym fallbackiem dla wszystkich języków innych niż PL.

```js
// Znajdź:
    const regValues = (currentLang === 'en' && reg.values_en) ? reg.values_en : reg.values;

// Zastąp:
    const regValues = (currentLang !== 'pl' && reg.values_en) ? reg.values_en : reg.values;
```

```js
// Znajdź:
    const desc = (currentLang === 'en' && reg.description_en) ? reg.description_en : reg.description;

// Zastąp:
    const desc = (currentLang !== 'pl' && reg.description_en) ? reg.description_en : reg.description;
```

---

## Bug 5 — Nagłówek wyników DRV pokazuje oryginalną nazwę zamiast aliasu LUVAQ

**Plik:** `shared/js/app.js`

W funkcji `showDrvResults()` nagłówek wynikowego bloku pokazuje `name` (wartość z
`select.value`, czyli np. "SLIM (DRV SLIM)") zamiast aliasu LUVAQ ("Elypse").
Dodatkowo etykieta "Połączenie bezpośrednie" nie jest tłumaczona na DE.

```js
// Znajdź:
  const headerLabel = currentLang === 'en' ? 'Direct connection' : 'Połączenie bezpośrednie';
  header.innerHTML = `<h3>${name}</h3><span class="badge">${headerLabel} — Modbus RTU</span>`;

// Zastąp:
  const headerLabel = currentLang === 'en' ? 'Direct connection'
    : currentLang === 'de' ? 'Direktverbindung'
    : 'Połączenie bezpośrednie';
  header.innerHTML = `<h3>${deviceDisplayName(name)}</h3><span class="badge">${headerLabel} — Modbus RTU</span>`;
```

---

## Po wykonaniu wszystkich zmian

```bash
python3 sync.py
```

Weryfikacja:
1. LUVAQ / DE + SMART CONTROL 2.1 → tutorial pokazuje "SMART CONTROL 2.1" w nagłówku i treść po angielsku (nie po polsku)
2. LUVAQ / DE + SCVM (direkt) → tutorial pokazuje "SCVM (direkt)"
3. Sekcja GERÄTE wyraźnie odseparowana od tutoriala (bez turkusowego paska po lewej)
4. LUVAQ / DE + Elypse → kliknięcie "Berechnen" → nagłówek wyników pokazuje "Elypse"
5. Rozwinięcie rejestru → opis po angielsku (nie po polsku)
6. Flowair (PL) — bez zmian

---

## Commit

```
fix: LUVAQ tutorial brand name, DE fallback to EN, device alias in results, register desc for DE/EN
```
