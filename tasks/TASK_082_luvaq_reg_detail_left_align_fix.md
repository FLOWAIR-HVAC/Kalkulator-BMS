# TASK_082 — LUVAQ: poprawka wyrównania opisów rejestrów (korekta TASK_081)

> Zmiana tylko w `brands/luvaq/css/style.css`.

---

## Przyczyna niedziałania TASK_081

`tbody td:first-child` ma specyficzność 0,2,1 i wygrywa z `.reg-detail-cell` (0,1,0),
więc `text-align: left` w `.reg-detail-cell` było ignorowane.

## Poprawka

**Plik:** `brands/luvaq/css/style.css`

### Krok 1 — usuń text-align: left z .reg-detail-cell (cofnij TASK_081)

```css
/* Znajdź: */
.reg-detail-cell {
  padding: 8px 16px 12px 36px;
  background: #f0faf9;
  border-bottom: 1px solid #d5ede9;
  border-left: 3px solid #38B6AC;
  text-align: left;
}

/* Zastąp: */
.reg-detail-cell {
  padding: 8px 16px 12px 36px;
  background: #f0faf9;
  border-bottom: 1px solid #d5ede9;
  border-left: 3px solid #38B6AC;
}
```

### Krok 2 — wyklucz .reg-detail-cell z reguły centrowania

```css
/* Znajdź: */
tbody td:first-child { text-align: center; color: #999; font-size: 11px; }

/* Zastąp: */
tbody td:first-child:not(.reg-detail-cell) { text-align: center; color: #999; font-size: 11px; }
```

---

## Weryfikacja

LUVAQ → SMART CONTROL 2.1 → Berechnen → rozwiń dowolny rejestr:
- opisy i wartości wyrównane do lewej
- kolumna z numerkiem (1, 2, 3…) nadal wycentrowana

---

## Commit

```
fix: LUVAQ reg-detail-cell exclude from td:first-child centering rule
```
