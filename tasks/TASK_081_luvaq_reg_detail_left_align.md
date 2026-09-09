# TASK_081 — LUVAQ: wyrównanie opisów i wartości rejestrów do lewej

> Zmiana tylko w `brands/luvaq/css/style.css`.

---

## Przyczyna

Rozwinięty wiersz rejestru renderuje `<td colspan="4" class="reg-detail-cell">` jako
jedyny element `<tr>`. CSS-owy selektor `tbody td:first-child { text-align: center }`
dopasowuje go (jest pierwszym i jedynym dzieckiem), przez co opisy i wartości
są wycentrowane.

## Poprawka

**Plik:** `brands/luvaq/css/style.css`

```css
/* Znajdź: */
.reg-detail-cell {
  padding: 8px 16px 12px 36px;
  background: #f0faf9;
  border-bottom: 1px solid #d5ede9;
  border-left: 3px solid #38B6AC;
}

/* Zastąp: */
.reg-detail-cell {
  padding: 8px 16px 12px 36px;
  background: #f0faf9;
  border-bottom: 1px solid #d5ede9;
  border-left: 3px solid #38B6AC;
  text-align: left;
}
```

---

## Weryfikacja

LUVAQ → SMART CONTROL 2.1 → Berechnen → rozwiń dowolny rejestr:
- opis (`val-desc`) wyrównany do lewej
- lista wartości (`values-list`) wyrównana do lewej
- kolumna z numerem porządkowym (pierwsza) nadal wycentrowana

---

## Commit

```
fix: LUVAQ reg-detail-cell text-align left — descriptions and values no longer centered
```
