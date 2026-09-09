# TASK_079 — LUVAQ: reset formularza, logo jako przycisk powrotu

> Zmiany w `shared/js/` → uruchom `python3 sync.py` po wykonaniu.
> Zmiany w `brands/luvaq/` → tylko LUVAQ.

---

## Bug 1 — "Neue Berechnung" resetuje do złego stanu (Single/Group widoczne, brak Zone)

**Przyczyna:** `resetForm()` hardcoduje `controllerType = 'tbox'`. Dla LUVAQ ta wartość
nie istnieje w allowed controllers, więc `updateFormForControllerType()` traktuje to jak
klasyczny T-box → pokazuje radio Single/Group, ukrywa pola Zone.

**Plik:** `shared/js/app.js` — funkcja `resetForm()`

```js
// Znajdź:
  document.getElementById('controllerType').value = 'tbox';

// Zastąp:
  const _brand = getBrand();
  const _firstCtrl = (_brand.controllers && _brand.controllers.length > 0)
    ? _brand.controllers[0]
    : 'tbox';
  document.getElementById('controllerType').value = _firstCtrl;
```

Po tej zmianie dla LUVAQ `_firstCtrl = 'tbox_zone'`, więc `updateFormForControllerType()`
poprawnie: ukrywa Single/Group, pokazuje pola Zone w wierszach urządzeń.

---

## Bug 2 — Kliknięcie w logo LUVAQ otwiera zewnętrzną stronę luvaq.com

Logo powinno działać jak przycisk "Zurück" (reset do stanu początkowego), nie otwierać
zewnętrznego linku.

**Plik:** `brands/luvaq/index.html`

```html
<!-- Znajdź: -->
    <a href="https://luvaq.com" target="_blank" rel="noopener">
      <img src="img/luvaq_logo.svg"
           alt="LUVAQ — Passion for Air"
           class="luvaq-logo"
           style="display:block;">
    </a>

<!-- Zastąp: -->
    <a href="#" onclick="resetForm();return false;" style="cursor:pointer;" title="Zurück zur Startseite">
      <img src="img/luvaq_logo.svg"
           alt="LUVAQ — Passion for Air"
           class="luvaq-logo"
           style="display:block;">
    </a>
```

---

## Po wykonaniu

```bash
python3 sync.py
```

## Weryfikacja

1. Kalkulator → wybierz SMART CONTROL 2.1, dodaj urządzenie, kliknij Berechnen
2. W wynikach kliknij "Neue Berechnung" → formularz wraca do stanu jak przy starcie:
   - Steuerung: "SMART CONTROL 2.1" (nie pusty)
   - Brak sekcji Betriebsmodus (Single/Group)
   - Wiersz urządzenia ma pola Adresse + Zone
3. W wynikach kliknij logo LUVAQ → ten sam efekt co "Neue Berechnung"
4. Na stronie głównej kliknij logo → formularz się resetuje (bez nawigacji zewnętrznej)

---

## Commit

```
fix: LUVAQ reset form uses brand first controller, logo triggers resetForm
```
