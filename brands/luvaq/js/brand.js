// brand.js — konfiguracja marki LUVAQ GLT
// Ładowany przed app.js; definiuje window.BRAND_CONFIG.
window.BRAND_CONFIG = {
  brandName: 'LUVAQ GLT',

  // Tylko te dwa sterowniki są dostępne w LUVAQ
  controllers: ['tbox_zone', 'drv'],

  // Niestandardowe etykiety sterowników
  controllerLabels: {
    tbox_zone: 'SMART CONTROL 2.1',
    drv: {
      pl: 'SCVM (bezpośrednio)',
      en: 'SCVM (directly)',
      de: 'SCVM (direkt)',
    },
  },

  // Whitelist urządzeń — tylko te klucze z DEVICES_DATA są widoczne
  devices: [
    'LEO EC (DRV M)',
    'LH Premium Style',
    'SLIM (DRV SLIM)',
    'Factory',
    'LEO EL (DRV EL)',
    'LH Design (DRV LH HK)',
  ],

  // Aliasy — wyświetlana nazwa w UI
  deviceAliases: {
    'LEO EC (DRV M)':        'LH Style',
    'LH Premium Style':      'LH Premium Style',
    'SLIM (DRV SLIM)':       'Elypse',
    'Factory':               'Factory',
    'LEO EL (DRV EL)':       'LH Electro',
    'LH Design (DRV LH HK)':'LH Design',
  },

  languages: ['de', 'en'],
  defaultLang: 'de',
};
