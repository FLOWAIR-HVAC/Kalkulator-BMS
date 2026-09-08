# TASK_075 — Layout LUVAQ per księgę identyfikacji wizualnej

> **Wymaga TASK_071 + TASK_072.** Plik logo już wgrany: `brands/luvaq/img/luvaq_logo.png`

## Cel

Zastąpić layout LUVAQ (skopiowany z Flowair) właściwym brandingiem LUVAQ:
- Font: **Saira** (zamiast Poppins)
- Header: ciemny (#373A3B) z białym logo + teal akcenty
- Reszta: jasne tło z teal akcentami (#38B6AC)
- Prostokątne formy — zero border-radius
- Kolor aktywny (przyciski, badge'y, nagłówki tabel): #38B6AC

---

## Krok 1 — Zaktualizuj `brands/luvaq/index.html`

### 1a — Zmień Google Font: Poppins → Saira

```html
<!-- Znajdź: -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap" rel="stylesheet">

<!-- Zastąp: -->
<link href="https://fonts.googleapis.com/css2?family=Saira:wght@200;300;400;500;600&display=swap" rel="stylesheet">
```

### 1b — Zastąp header logo

```html
<!-- Znajdź cały blok: -->
  <div class="header-logo-area" style="cursor:pointer">
    <div class="flowair-logo">
      <img src="https://flowair.com/themes/custom/droopler_subtheme/logo.svg"
           alt="FLOWAIR"
           height="36"
           style="display:block;">
    </div>
    <div class="header-title">
      <h1 data-i18n="page.h1">Kalkulator BMS</h1>
      <p data-i18n="page.subtitle">Rejestry Modbus — SYSTEM FLOWAIR</p>
    </div>
  </div>

<!-- Zastąp: -->
  <div class="header-logo-area">
    <a href="https://luvaq.com" target="_blank" rel="noopener">
      <img src="img/luvaq_logo.png"
           alt="LUVAQ — Passion for Air"
           class="luvaq-logo"
           style="display:block;">
    </a>
  </div>
```

---

## Krok 2 — Zastąp `brands/luvaq/css/style.css`

Nadpisz cały plik poniższą treścią:

```css
/* ============================================================
   Kalkulator BMS — Style (LUVAQ Brand)
   Kolory: Dunkelgrau #373A3B | Türkis #38B6AC | Weiß #FFFFFF
   Font: Saira (Google Fonts)
   ============================================================ */

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Saira', 'Segoe UI', Arial, sans-serif;
  font-size: 14px;
  background: #f0f2f3;
  color: #1a1a1a;
}

/* ---- Header ---- */
header {
  background: #373A3B;
  border-bottom: 3px solid #38B6AC;
  padding: 12px 24px 10px 24px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 64px;
}

.header-logo-area {
  display: flex;
  align-items: center;
}

.luvaq-logo {
  height: 42px;
  width: auto;
}

/* ---- Przełącznik języka ---- */
.lang-switcher {
  position: absolute;
  bottom: 10px;
  right: 24px;
  display: flex;
  border: 1px solid rgba(255,255,255,0.35);
  overflow: hidden;
}

.lang-btn {
  background: transparent;
  color: #ffffff;
  border: none;
  border-right: 1px solid rgba(255,255,255,0.35);
  padding: 4px 14px;
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  line-height: 1.6;
  letter-spacing: 0.04em;
  transition: background 0.15s;
}

.lang-btn:last-child { border-right: none; }

.lang-btn:hover { background: rgba(56,182,172,0.25); }

.lang-btn.active {
  background: #38B6AC;
  color: #ffffff;
}

/* ---- Main layout ---- */
main {
  max-width: 960px;
  margin: 24px auto;
  padding: 0 16px;
}

/* ---- Sekcja formularza ---- */
.form-section {
  background: #ffffff;
  border-top: 3px solid #38B6AC;
  padding: 20px 24px 24px 24px;
  margin-bottom: 24px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
}

.form-row {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
  align-items: flex-start;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex: 1;
  min-width: 180px;
}

.field-group label {
  font-size: 12px;
  font-weight: 500;
  color: #555;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.field-group select,
.field-group input[type="number"],
.field-group input[type="text"] {
  border: 1px solid #d0d4d6;
  padding: 7px 10px;
  font-size: 14px;
  font-family: inherit;
  background: #fff;
  color: #1a1a1a;
  outline: none;
  appearance: none;
  -webkit-appearance: none;
  transition: border-color 0.15s;
}

.field-group select:focus,
.field-group input:focus {
  border-color: #38B6AC;
  box-shadow: 0 0 0 2px rgba(56,182,172,0.15);
}

/* ---- Radio group (Single/Group) ---- */
.radio-group {
  display: flex;
  gap: 16px;
  padding-top: 4px;
}

.radio-group label {
  font-size: 14px;
  font-weight: 400;
  text-transform: none;
  letter-spacing: 0;
  color: #1a1a1a;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.radio-group input[type="radio"] {
  accent-color: #38B6AC;
}

/* ---- Karta samouczka ---- */
.tutorial-card {
  background: #f7f9fa;
  border-left: 3px solid #38B6AC;
  margin-top: 16px;
  padding: 12px 16px;
}

.tutorial-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
}

.tutorial-title {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #373A3B;
}

.tutorial-toggle {
  font-size: 11px;
  color: #38B6AC;
  font-weight: 500;
}

.tutorial-body { margin-top: 10px; }
.tutorial-body p { font-size: 13px; color: #444; line-height: 1.5; margin-bottom: 6px; }
.tutorial-body strong { color: #373A3B; }

/* ---- Sekcja urządzeń ---- */
.devices-section {
  margin-top: 20px;
}

.device-row {
  display: flex;
  gap: 12px;
  align-items: flex-end;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.device-row .field-group {
  flex: 2;
  min-width: 160px;
}

.device-row .field-group.addr-field,
.device-row .field-group.zone-field {
  flex: 0 0 90px;
  min-width: 80px;
}

.btn-remove {
  background: transparent;
  border: 1px solid #ccc;
  color: #888;
  padding: 7px 10px;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
  transition: border-color 0.15s, color 0.15s;
  align-self: flex-end;
}

.btn-remove:hover { border-color: #c0392b; color: #c0392b; }

/* ---- Przyciski akcji ---- */
.btn-primary {
  background: #38B6AC;
  color: #ffffff;
  border: none;
  padding: 9px 22px;
  font-size: 14px;
  font-weight: 600;
  font-family: inherit;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: background 0.15s;
}

.btn-primary:hover { background: #2ea49a; }

.btn-secondary {
  background: transparent;
  color: #373A3B;
  border: 1px solid #c0c4c6;
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  transition: border-color 0.15s;
}

.btn-secondary:hover { border-color: #38B6AC; color: #38B6AC; }

.btn-add-device {
  background: transparent;
  border: 1px dashed #38B6AC;
  color: #38B6AC;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  margin-top: 4px;
  transition: background 0.15s;
}

.btn-add-device:hover { background: rgba(56,182,172,0.08); }

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 20px;
  flex-wrap: wrap;
  align-items: center;
}

/* ---- Sekcja wyników ---- */
.result-section {
  background: #ffffff;
  border-top: 3px solid #38B6AC;
  padding: 20px 24px 24px 24px;
  margin-bottom: 24px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
}

.result-section h2 {
  font-size: 16px;
  font-weight: 600;
  color: #373A3B;
  margin-bottom: 4px;
  letter-spacing: 0.02em;
}

.result-meta {
  font-size: 12px;
  color: #666;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e8eaeb;
}

/* ---- Bloki urządzenia ---- */
.device-block {
  margin-bottom: 20px;
  border: 1px solid #e0e3e5;
}

.device-block-header {
  background: #373A3B;
  color: #ffffff;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  display: flex;
  align-items: center;
  gap: 10px;
}

.device-block-header .badge {
  background: #38B6AC;
  color: #ffffff;
  font-size: 11px;
  font-weight: 500;
  padding: 2px 8px;
  letter-spacing: 0.05em;
}

.device-block-meta {
  font-size: 11px;
  color: rgba(255,255,255,0.65);
  font-weight: 300;
  margin-left: auto;
}

/* ---- Sekcje rejestrów (IR / HR) ---- */
.reg-section { margin: 0; }

.reg-section-title {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #38B6AC;
  padding: 8px 14px 4px 14px;
  border-bottom: 1px solid #eceef0;
  background: #f7f9fa;
}

/* ---- Tabele rejestrów ---- */
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

thead th {
  background: #38B6AC;
  color: #ffffff;
  text-align: left;
  padding: 7px 12px;
  font-weight: 500;
  font-size: 12px;
  letter-spacing: 0.04em;
}

thead th:first-child { width: 36px; text-align: center; }

tbody td {
  padding: 6px 12px;
  border-bottom: 1px solid #eceef0;
  color: #1a1a1a;
  vertical-align: middle;
}

tbody td:first-child { text-align: center; color: #999; font-size: 12px; }

tbody tr:last-child td { border-bottom: none; }
tbody tr:hover td { background: #f0faf9; }

.td-hex { font-family: 'Courier New', monospace; color: #38B6AC; font-weight: 500; }
.td-dec { font-family: 'Courier New', monospace; color: #555; }

/* ---- Badge'e trybu (Zone, Group itp.) ---- */
.zone-header, .group-header {
  background: #f0faf9;
  border-top: 2px solid #38B6AC;
  padding: 7px 14px;
  font-size: 12px;
  font-weight: 600;
  color: #373A3B;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

/* ---- Przyciski show/hide rejestrów ---- */
.btn-toggle-section {
  background: transparent;
  border: none;
  color: #38B6AC;
  font-size: 12px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  padding: 6px 14px;
  text-align: left;
  letter-spacing: 0.03em;
}

.btn-toggle-section:hover { text-decoration: underline; }

/* ---- Akcje wyników ---- */
.result-actions {
  display: flex;
  gap: 10px;
  margin-top: 16px;
  flex-wrap: wrap;
}

/* ---- Komunikaty błędów ---- */
.error-msg {
  color: #c0392b;
  font-size: 13px;
  margin-top: 8px;
  display: none;
}

.error-msg.visible { display: block; }

/* ---- Komunikat "brak rejestrów" ---- */
.no-regs {
  padding: 12px 14px;
  font-size: 13px;
  color: #888;
  font-style: italic;
}

/* ---- Footer ---- */
footer {
  text-align: center;
  padding: 16px;
  font-size: 11px;
  color: #aaa;
  border-top: 1px solid #e0e3e5;
  margin-top: 32px;
}

/* ---- Drukowanie ---- */
@media print {
  header { background: #373A3B !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  thead th { background: #38B6AC !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .device-block-header { background: #373A3B !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .btn-primary, .btn-secondary, .btn-add-device,
  .btn-toggle-section, .lang-switcher, .form-actions { display: none !important; }
  .form-section { display: none !important; }
  body { background: #fff; }
}

/* ---- Responsive ---- */
@media (max-width: 600px) {
  main { margin: 12px auto; }
  header { padding: 10px 14px 10px 14px; min-height: 56px; }
  .luvaq-logo { height: 34px; }
  .lang-switcher { right: 14px; bottom: 8px; }
  .form-section, .result-section { padding: 14px 14px 18px 14px; }
  .form-row { flex-direction: column; gap: 12px; }
  table { font-size: 12px; }
  thead th, tbody td { padding: 6px 8px; }
}
```

---

## Weryfikacja

1. Otwórz `brands/luvaq/index.html` lokalnie
2. Header: ciemny (#373A3B), logo LUVAQ widoczne, przełącznik języka biały
3. Aktywny język (DE): przycisk teal
4. Sekcje formularza i wyników: białe karty z teal top-border
5. Tabele: nagłówki teal, wiersze z hover #f0faf9
6. Flowair (`brands/flowair/index.html`) — bez zmian, nadal Poppins + stary styl

---

## Commit

```
feat: LUVAQ brand layout — Saira font, dark header, teal accents
```
