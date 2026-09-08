// brand.js — konfiguracja marki Flowair
// Ładowany przed app.js; definiuje window.BRAND_CONFIG.
window.BRAND_CONFIG = {
  brandName: 'Flowair BMS',

  // Wszystkie sterowniki dostępne — null = brak filtrowania
  controllers: null,

  // Niestandardowe etykiety sterowników (nadpisują tekst <option>)
  // null = używaj domyślnych z index.html / translations.js
  controllerLabels: null,

  // Whitelist urządzeń po kluczu name z DEVICES_DATA
  // null = pokaż wszystkie
  devices: null,

  // Aliasy nazw urządzeń: { 'oryginalna nazwa': 'wyświetlana nazwa' }
  deviceAliases: {},

  // Dostępne języki i domyślny
  languages: ['pl', 'en'],
  defaultLang: 'pl',
};
