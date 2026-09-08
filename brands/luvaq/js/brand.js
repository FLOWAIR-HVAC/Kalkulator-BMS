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
    'SLIM (DRV SLIM)',
    'LEO EL (DRV EL)',
    'LH Design (DRV LH HK)', // dodane w TASK_073
  ],

  // Aliasy — wyświetlana nazwa w UI
  deviceAliases: {
    'LEO EC (DRV M)':    'LH Style',
    'SLIM (DRV SLIM)':   'Elypse',
    'LEO EL (DRV EL)':  'LH Electra',
    'LH Design (DRV LH HK)': 'LH Design',
  },

  languages: ['de', 'en'],
  defaultLang: 'de',
};
