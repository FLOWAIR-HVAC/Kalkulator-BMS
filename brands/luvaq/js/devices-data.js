const DEVICES_DATA = {
  "LEO EC (DRV M)": {
    "name": "LEO EC (DRV M)",
    "description": "Nagrzewnica wodna z wentylatorem EC (płynna regulacja)",
    "group_priority": 6,
    "input_registers": [
      {
        "offset": 4,
        "name": "T3",
        "description": "Temperatura powietrza za wymiennikiem wodnym (czujnik T3).",
        "description_en": "Supply air temperature after water heat exchanger (T3 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C",
        "description_de": "Supply air temperature after water heat exchanger (T3 sensor)."
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura w pomieszczeniu (czujnik T4).",
        "description_en": "Room temperature (T4 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C",
        "description_de": "Room temperature (T4 sensor)."
      },
      {
        "offset": 6,
        "name": "FanEff",
        "description": "Wydajność wentylatora EC — prędkość obrotowa [rpm].",
        "description_en": "EC fan efficiency — rotational speed [rpm].",
        "min": 0,
        "max": 3000,
        "unit": "RPM",
        "description_de": "EC fan efficiency — rotational speed [rpm]."
      },
      {
        "offset": 7,
        "name": "AntifreezeeState",
        "description": "Stan ochrony przeciwzamrożeniowej — 8 bitów.",
        "description_en": "Antifreeze protection state — 8 bits.",
        "description_de": "Antifreeze protection state — 8 bits."
      },
      {
        "offset": 8,
        "name": "DestStatus",
        "description": "Stan destratyfikacji: aktywna gdy (DestTempRef > Td–Tm) oraz (Tz > Tm).",
        "description_en": "Destratification state: active when (DestTempRef > Td–Tm) and (Tz > Tm).",
        "values": {
          "1": "Warunek niespełniony — destratyfikacja nieaktywna",
          "2": "Warunek spełniony — destratyfikacja aktywna"
        },
        "values_en": {
          "1": "Condition not met — destratification inactive",
          "2": "Condition met — destratification active"
        },
        "description_de": "Destratification state: active when (DestTempRef > Td–Tm) and (Tz > Tm).",
        "values_de": {
          "1": "Condition not met — destratification inactive",
          "2": "Condition met — destratification active"
        }
      },
      {
        "offset": 9,
        "name": "FanEcConnect",
        "description": "Status połączenia wentylatora EC z urządzeniem DRV M.",
        "description_en": "EC fan connection status with DRV M device.",
        "values": {
          "1": "Niepodłączony (ALARM)",
          "2": "Podłączony"
        },
        "values_en": {
          "1": "Not connected (ALARM)",
          "2": "Connected"
        },
        "description_de": "EC fan connection status with DRV M device.",
        "values_de": {
          "1": "Not connected (ALARM)",
          "2": "Connected"
        }
      },
      {
        "offset": 10,
        "name": "FuseState",
        "description": "Stan bezpiecznika wentylatorów EC/3V/dachowych (bity). Przykład: 0x100 = wentylator 3V OK.",
        "description_en": "Fan fuse state (EC/3V/roof fans, bits). Example: 0x100 = 3V fan OK.",
        "values": {
          "0": "(tylko odczyt)",
          "1": "Sprawny",
          "2": "Uszkodzony (ALARM)"
        },
        "values_en": {
          "0": "(read only)",
          "1": "Working",
          "2": "Blown (ALARM)"
        },
        "description_de": "Fan fuse state (EC/3V/roof fans, bits). Example: 0x100 = 3V fan OK.",
        "values_de": {
          "0": "(read only)",
          "1": "Working",
          "2": "Blown (ALARM)"
        }
      },
      {
        "offset": 11,
        "name": "ValveState",
        "description": "Stan zaworu wodnego.",
        "description_en": "Water valve state.",
        "values": {
          "0": "IDLE — stand-by",
          "1": "OPEN — otwieranie",
          "2": "CLOSE — zamykanie"
        },
        "values_en": {
          "0": "IDLE — stand-by",
          "1": "OPEN — opening",
          "2": "CLOSE — closing"
        },
        "description_de": "Water valve state.",
        "values_de": {
          "0": "IDLE — stand-by",
          "1": "OPEN — opening",
          "2": "CLOSE — closing"
        }
      }
    ],
    "holding_registers_single": [
      {
        "offset": 4,
        "name": "WorkMode",
        "default": 0,
        "values": {
          "0": "WM_DEF — domyślny po resecie",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HT_AUTO — grzanie automatyczne",
          "3": "WM_HT_MANUAL — grzanie ręczne",
          "4": "WM_COOL_AUTO — chłodzenie automatyczne",
          "5": "WM_COOL_MANUAL — chłodzenie ręczne",
          "6": "WM_VENT — wentylacja"
        },
        "values_en": {
          "0": "WM_DEF — default after reset",
          "1": "WM_OFF — device off",
          "2": "WM_HT_AUTO — automatic heating",
          "3": "WM_HT_MANUAL — grzanie ręczne",
          "4": "WM_COOL_AUTO — chłodzenie automatyczne",
          "5": "WM_COOL_MANUAL — chłodzenie ręczne",
          "6": "WM_VENT — ventilation"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type.",
        "description_de": "Device operating mode — controlled by BMS. Available modes depend on device type.",
        "values_de": {
          "0": "WM_DEF — default after reset",
          "1": "WM_OFF — device off",
          "2": "WM_HT_AUTO — automatic heating",
          "3": "WM_HT_MANUAL — grzanie ręczne",
          "4": "WM_COOL_AUTO — chłodzenie automatyczne",
          "5": "WM_COOL_MANUAL — chłodzenie ręczne",
          "6": "WM_VENT — ventilation"
        }
      },
      {
        "offset": 5,
        "name": "AntifreezeWareHouseOn",
        "values": {
          "1": "WM_ON — włączony",
          "2": "WM_OFF — wyłączony"
        },
        "values_en": {
          "1": "WM_ON — enabled",
          "2": "WM_OFF — disabled"
        },
        "description": "Włączenie/wyłączenie ochrony przeciwzamrożeniowej pomieszczenia. Gdy aktywna, urządzenie utrzymuje temperaturę powyżej progu AntifreezeWareHouseTempRef.",
        "description_en": "Enable/disable warehouse antifreeze protection. When active, the device maintains temperature above the AntifreezeWareHouseTempRef threshold.",
        "description_de": "Enable/disable warehouse antifreeze protection. When active, the device maintains temperature above the AntifreezeWareHouseTempRef threshold.",
        "values_de": {
          "1": "WM_ON — enabled",
          "2": "WM_OFF — disabled"
        }
      },
      {
        "offset": 6,
        "name": "AntifreezeWareHouseTempRef",
        "min": 50,
        "max": 150,
        "unit": "°C×0.1",
        "description": "Temperatura progowa ochrony przeciwzamrożeniowej pomieszczenia (x0,1 degC). Poniżej tej wartości aktywuje się grzanie zabezpieczające.",
        "description_en": "Warehouse antifreeze temperature threshold (x0.1 degC). Below this value, the protective heating is activated.",
        "description_de": "Warehouse antifreeze temperature threshold (x0.1 degC). Below this value, the protective heating is activated."
      },
      {
        "offset": 7,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Nastawa wydajności wentylatora zadawana przez BMS (%). Aktywna w trybie ręcznym lub jako ograniczenie w trybie automatycznym.",
        "description_en": "Fan efficiency setpoint commanded by BMS (%). Active in manual mode or as a limit in automatic mode.",
        "description_de": "Fan efficiency setpoint commanded by BMS (%). Active in manual mode or as a limit in automatic mode."
      },
      {
        "offset": 8,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes.",
        "description_de": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes."
      },
      {
        "offset": 9,
        "name": "TLeadVal",
        "min": -600,
        "max": 600,
        "unit": "°C×0.1",
        "description": "Wartość temperatury wiodącej podawana przez BMS przez Modbus (x0,1 degC). Aktywna gdy TLeadSensorSelect = TSL_TLEAD.",
        "description_en": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD.",
        "description_de": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD."
      },
      {
        "offset": 10,
        "name": "TleadSensorSelect",
        "values": {
          "0": "TSL_TNS — tylko odczyt",
          "1": "TSL_TLEAD — wartość przez Modbus",
          "3": "TSL_T4 — czujnik T4 (powietrze przed wymiennikiem)"
        },
        "values_en": {
          "0": "TSL_TNS — read-only",
          "1": "TSL_TLEAD — value via Modbus",
          "3": "TSL_T4 — T4 sensor (air before heat exchanger)"
        },
        "description": "Wybór źródła temperatury wiodącej używanej przez algorytm sterowania.",
        "description_en": "Selection of the lead temperature source used by the control algorithm.",
        "description_de": "Selection of the lead temperature source used by the control algorithm.",
        "values_de": {
          "0": "TSL_TNS — read-only",
          "1": "TSL_TLEAD — value via Modbus",
          "3": "TSL_T4 — T4 sensor (air before heat exchanger)"
        }
      },
      {
        "offset": 11,
        "name": "DestModeForce",
        "values": {
          "1": "DEST_MDF_OFF — wymuś wyłączenie",
          "2": "DEST_MDF_ON — wymuś włączenie"
        },
        "values_en": {
          "1": "DEST_MDF_OFF — force off",
          "2": "DEST_MDF_ON — force on"
        },
        "description": "Wymuszenie trybu destratyfikacji (nadpisuje ustawienie DestMode). Pozwala BMS-owi natychmiast włączyć lub wyłączyć destratyfikację.",
        "description_en": "Destratification mode override (overrides the DestMode setting). Allows BMS to immediately enable or disable destratification.",
        "description_de": "Destratification mode override (overrides the DestMode setting). Allows BMS to immediately enable or disable destratification.",
        "values_de": {
          "1": "DEST_MDF_OFF — force off",
          "2": "DEST_MDF_ON — force on"
        }
      },
      {
        "offset": 12,
        "name": "DestMode",
        "values": {
          "1": "DEST_MD_OFF — wyłączony",
          "2": "DEST_MD_AUTO_DEPEND — AUTO zależny od trybu pracy",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO niezależny"
        },
        "values_en": {
          "1": "DEST_MD_OFF — disabled",
          "2": "DEST_MD_AUTO_DEPEND — AUTO dependent on operating mode",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO independent"
        },
        "description": "Tryb pracy destratyfikacji. Definiuje czy destratyfikacja działa automatycznie (zależnie lub niezależnie od trybu pracy) czy jest wyłączona.",
        "description_en": "Destratification operating mode. Defines whether destratification operates automatically (dependent on or independent of operating mode) or is disabled.",
        "description_de": "Destratification operating mode. Defines whether destratification operates automatically (dependent on or independent of operating mode) or is disabled.",
        "values_de": {
          "1": "DEST_MD_OFF — disabled",
          "2": "DEST_MD_AUTO_DEPEND — AUTO dependent on operating mode",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO independent"
        }
      },
      {
        "offset": 13,
        "name": "DestTempRef",
        "default": 50,
        "min": 0,
        "max": 100,
        "unit": "K×0.1",
        "description": "Różnica temperatur (K x0,1) między strefą górną a dolną, powyżej której uruchamia się destratyfikacja.",
        "description_en": "Temperature difference (K x0.1) between the upper and lower zone above which destratification activates.",
        "description_de": "Temperature difference (K x0.1) between the upper and lower zone above which destratification activates."
      },
      {
        "offset": 14,
        "name": "DestStratTimeDelay",
        "description": "Opóźnienie czasowe (min) przed uruchomieniem destratyfikacji po osiągnięciu progu temperatury.",
        "description_en": "Time delay (min) before destratification starts after the temperature threshold is reached.",
        "description_de": "Time delay (min) before destratification starts after the temperature threshold is reached."
      },
      {
        "offset": 15,
        "name": "ModeAuto_FanEffRefMin",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Minimalna wydajność wentylatora w trybie AUTO (%). Wentylator nie zejdzie poniżej tej wartości podczas automatycznej regulacji.",
        "description_en": "Minimum fan efficiency in AUTO mode (%). The fan will not go below this value during automatic control.",
        "description_de": "Minimum fan efficiency in AUTO mode (%). The fan will not go below this value during automatic control."
      },
      {
        "offset": 16,
        "name": "ModeAuto_FanEffRefMax",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Maksymalna wydajność wentylatora w trybie AUTO (%). Wentylator nie przekroczy tej wartości podczas automatycznej regulacji.",
        "description_en": "Maximum fan efficiency in AUTO mode (%). The fan will not exceed this value during automatic control.",
        "description_de": "Maximum fan efficiency in AUTO mode (%). The fan will not exceed this value during automatic control."
      },
      {
        "offset": 17,
        "name": "ModeManual_FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora w trybie MANUAL (%). Stała wartość obrotów stosowana gdy sterownik pracuje w trybie ręcznym.",
        "description_en": "Fan efficiency in MANUAL mode (%). Fixed speed value applied when the controller operates in manual mode.",
        "description_de": "Fan efficiency in MANUAL mode (%). Fixed speed value applied when the controller operates in manual mode."
      }
    ],
    "holding_registers_group": [
      {
        "offset": 4,
        "name": "WorkMode",
        "default": 0,
        "values": {
          "0": "WM_DEF — domyślny po resecie",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HT_AUTO — grzanie automatyczne",
          "3": "WM_HT_MANUAL — grzanie ręczne",
          "4": "WM_COOL_AUTO — chłodzenie automatyczne",
          "5": "WM_COOL_MANUAL — chłodzenie ręczne",
          "6": "WM_VENT — wentylacja"
        },
        "values_en": {
          "0": "WM_DEF — default after reset",
          "1": "WM_OFF — device off",
          "2": "WM_HT_AUTO — automatic heating",
          "3": "WM_HT_MANUAL — grzanie ręczne",
          "4": "WM_COOL_AUTO — chłodzenie automatyczne",
          "5": "WM_COOL_MANUAL — chłodzenie ręczne",
          "6": "WM_VENT — ventilation"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type.",
        "description_de": "Device operating mode — controlled by BMS. Available modes depend on device type.",
        "values_de": {
          "0": "WM_DEF — default after reset",
          "1": "WM_OFF — device off",
          "2": "WM_HT_AUTO — automatic heating",
          "3": "WM_HT_MANUAL — grzanie ręczne",
          "4": "WM_COOL_AUTO — chłodzenie automatyczne",
          "5": "WM_COOL_MANUAL — chłodzenie ręczne",
          "6": "WM_VENT — ventilation"
        }
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Nastawa wydajności wentylatora zadawana przez BMS (%). Aktywna w trybie ręcznym lub jako ograniczenie w trybie automatycznym.",
        "description_en": "Fan efficiency setpoint commanded by BMS (%). Active in manual mode or as a limit in automatic mode.",
        "description_de": "Fan efficiency setpoint commanded by BMS (%). Active in manual mode or as a limit in automatic mode."
      },
      {
        "offset": 6,
        "name": "DestModeForce",
        "values": {
          "1": "DEST_MDF_OFF — wymuś wyłączenie",
          "2": "DEST_MDF_ON — wymuś włączenie"
        },
        "values_en": {
          "1": "DEST_MDF_OFF — force off",
          "2": "DEST_MDF_ON — force on"
        },
        "description": "Wymuszenie trybu destratyfikacji (nadpisuje ustawienie DestMode). Pozwala BMS-owi natychmiast włączyć lub wyłączyć destratyfikację.",
        "description_en": "Destratification mode override (overrides the DestMode setting). Allows BMS to immediately enable or disable destratification.",
        "description_de": "Destratification mode override (overrides the DestMode setting). Allows BMS to immediately enable or disable destratification.",
        "values_de": {
          "1": "DEST_MDF_OFF — force off",
          "2": "DEST_MDF_ON — force on"
        }
      },
      {
        "offset": 7,
        "name": "DestTempRef",
        "default": 50,
        "min": 0,
        "max": 100,
        "unit": "K×0.1",
        "description": "Różnica temperatur (K x0,1) między strefą górną a dolną, powyżej której uruchamia się destratyfikacja.",
        "description_en": "Temperature difference (K x0.1) between the upper and lower zone above which destratification activates.",
        "description_de": "Temperature difference (K x0.1) between the upper and lower zone above which destratification activates."
      },
      {
        "offset": 8,
        "name": "DestStratTimeDelay",
        "description": "Opóźnienie czasowe (min) przed uruchomieniem destratyfikacji po osiągnięciu progu temperatury.",
        "description_en": "Time delay (min) before destratification starts after the temperature threshold is reached.",
        "description_de": "Time delay (min) before destratification starts after the temperature threshold is reached."
      },
      {
        "offset": 9,
        "name": "ModeAuto_FanEffRefMin",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Minimalna wydajność wentylatora w trybie AUTO (%). Wentylator nie zejdzie poniżej tej wartości podczas automatycznej regulacji.",
        "description_en": "Minimum fan efficiency in AUTO mode (%). The fan will not go below this value during automatic control.",
        "description_de": "Minimum fan efficiency in AUTO mode (%). The fan will not go below this value during automatic control."
      },
      {
        "offset": 10,
        "name": "ModeAuto_FanEffRefMax",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Maksymalna wydajność wentylatora w trybie AUTO (%). Wentylator nie przekroczy tej wartości podczas automatycznej regulacji.",
        "description_en": "Maximum fan efficiency in AUTO mode (%). The fan will not exceed this value during automatic control.",
        "description_de": "Maximum fan efficiency in AUTO mode (%). The fan will not exceed this value during automatic control."
      },
      {
        "offset": 11,
        "name": "ModeManual_FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora w trybie MANUAL (%). Stała wartość obrotów stosowana gdy sterownik pracuje w trybie ręcznym.",
        "description_en": "Fan efficiency in MANUAL mode (%). Fixed speed value applied when the controller operates in manual mode.",
        "description_de": "Fan efficiency in MANUAL mode (%). Fixed speed value applied when the controller operates in manual mode."
      }
    ],
    "description_en": "Water heater with EC fan (continuous regulation)",
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy nagrzewnicy EC.",
        "description_en": "Work mode.",
        "values": {
          "0": "WM_DEF — domyślny po resecie",
          "1": "WM_OFF — wyłączone",
          "2": "WM_HT_AUTO — grzanie auto",
          "3": "WM_HT_MANUAL — grzanie ręczne",
          "4": "WM_COOL_AUTO — chłodzenie auto",
          "5": "WM_COOL_MANUAL — chłodzenie ręczne",
          "6": "WM_VENT — wentylacja"
        },
        "values_en": {
          "0": "WM_DEF — default after reset",
          "1": "WM_OFF — off",
          "2": "WM_HT_AUTO — automatic heating",
          "3": "WM_HT_MANUAL — manual heating",
          "4": "WM_COOL_AUTO — automatic cooling",
          "5": "WM_COOL_MANUAL — manual cooling",
          "6": "WM_VENT — ventilation"
        },
        "description_de": "Work mode.",
        "values_de": {
          "0": "WM_DEF — default after reset",
          "1": "WM_OFF — off",
          "2": "WM_HT_AUTO — automatic heating",
          "3": "WM_HT_MANUAL — manual heating",
          "4": "WM_COOL_AUTO — automatic cooling",
          "5": "WM_COOL_MANUAL — manual cooling",
          "6": "WM_VENT — ventilation"
        }
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "description": "Wydajność wentylatora EC [%].",
        "description_en": "Fan efficiency setting [%].",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description_de": "Fan efficiency setting [%]."
      },
      {
        "offset": 6,
        "name": "DestEnable",
        "description": "Wymuszenie trybu destratyfikacji.",
        "description_en": "Forcing destratification mode.",
        "values": {
          "1": "Disabled — wyłączone",
          "2": "Enabled — włączone"
        },
        "values_en": {
          "1": "Disabled",
          "2": "Enabled"
        },
        "description_de": "Forcing destratification mode.",
        "values_de": {
          "1": "Disabled",
          "2": "Enabled"
        }
      },
      {
        "offset": 7,
        "name": "DestTempRef",
        "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1].",
        "description_en": "Target value for launching destratification [K×0.1].",
        "min": 0,
        "max": 100,
        "default": 50,
        "unit": "K×0.1",
        "description_de": "Target value for launching destratification [K×0.1]."
      },
      {
        "offset": 9,
        "name": "ModeAuto_FanEffRefMin",
        "description": "Minimalna wydajność wentylatora w trybie AUTO [%].",
        "description_en": "Minimal fan efficiency in AUTO mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description_de": "Minimal fan efficiency in AUTO mode [%]."
      },
      {
        "offset": 10,
        "name": "ModeAuto_FanEffRefMax",
        "description": "Maksymalna wydajność wentylatora w trybie AUTO [%].",
        "description_en": "Maximal fan efficiency in AUTO mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description_de": "Maximal fan efficiency in AUTO mode [%]."
      },
      {
        "offset": 11,
        "name": "ModeManual_FanEffRef",
        "description": "Wydajność wentylatora po osiągnięciu temp. zadanej w trybie MANUAL [%].",
        "description_en": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description_de": "Fan efficiency after attaining target temperature in MANUAL mode [%]."
      }
    ]
  },
  "LEO EL (DRV EL)": {
    "name": "LEO EL (DRV EL)",
    "description": "Nagrzewnica elektryczna",
    "group_priority": 9,
    "input_registers": [
      {
        "offset": 4,
        "name": "T3",
        "description": "Temperatura przy suficie (czujnik T3).",
        "description_en": "Ceiling temperature (T3 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C",
        "description_de": "Ceiling temperature (T3 sensor)."
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura w pomieszczeniu (czujnik T4).",
        "description_en": "Room temperature (T4 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C",
        "description_de": "Room temperature (T4 sensor)."
      },
      {
        "offset": 6,
        "name": "FanEff",
        "description": "Prędkość wentylatora (AC 3-biegowy).",
        "description_en": "Fan speed (3-speed AC fan).",
        "values": {
          "0": "Wył (FAN_SPEED0)",
          "1..33": "Bieg 1 (FAN_SPEED1)",
          "34..66": "Bieg 2 (FAN_SPEED2)",
          "67..100": "Bieg 3 (FAN_SPEED3)"
        },
        "values_en": {
          "0": "Off (FAN_SPEED0)",
          "1..33": "Speed 1 (FAN_SPEED1)",
          "34..66": "Speed 2 (FAN_SPEED2)",
          "67..100": "Speed 3 (FAN_SPEED3)"
        },
        "description_de": "Fan speed (3-speed AC fan).",
        "values_de": {
          "0": "Off (FAN_SPEED0)",
          "1..33": "Speed 1 (FAN_SPEED1)",
          "34..66": "Speed 2 (FAN_SPEED2)",
          "67..100": "Speed 3 (FAN_SPEED3)"
        }
      },
      {
        "offset": 7,
        "name": "AntifreezeeState",
        "description": "Stan ochrony przeciwzamrożeniowej.",
        "description_en": "Antifreeze protection state.",
        "values": {
          "1": "Tryb normalny",
          "2": "Aktywna ochrona — parametry nadpisane (ALARM)"
        },
        "values_en": {
          "1": "Normal mode",
          "2": "Antifreeze active — parameters overwritten (ALARM)"
        },
        "description_de": "Antifreeze protection state.",
        "values_de": {
          "1": "Normal mode",
          "2": "Antifreeze active — parameters overwritten (ALARM)"
        }
      },
      {
        "offset": 8,
        "name": "DestStatus",
        "description": "Stan destratyfikacji.",
        "description_en": "Destratification state.",
        "values": {
          "1": "Warunek niespełniony — destratyfikacja nieaktywna",
          "2": "Warunek spełniony — destratyfikacja aktywna"
        },
        "values_en": {
          "1": "Condition not met — destratification inactive",
          "2": "Condition met — destratification active"
        },
        "description_de": "Destratification state.",
        "values_de": {
          "1": "Condition not met — destratification inactive",
          "2": "Condition met — destratification active"
        }
      },
      {
        "offset": 9,
        "name": "ThermalContactState",
        "description": "Stan styku termicznego. Gdy = 1: FanEffRef → 100, ElectricHeaterPTCPower → 0 (ochrona przed przegrzaniem).",
        "description_en": "Thermal contact state. When = 1: FanEffRef → 100, ElectricHeaterPTCPower → 0 (overheating protection).",
        "values": {
          "1": "Alarm przegrzania — parametry nadpisane (ALARM)",
          "2": "Praca normalna"
        },
        "values_en": {
          "1": "Overheat alarm — parameters overwritten (ALARM)",
          "2": "Normal work"
        },
        "description_de": "Thermal contact state. When = 1: FanEffRef → 100, ElectricHeaterPTCPower → 0 (overheating protection).",
        "values_de": {
          "1": "Overheat alarm — parameters overwritten (ALARM)",
          "2": "Normal work"
        }
      },
      {
        "offset": 10,
        "name": "FuseState",
        "description": "Stan bezpiecznika wentylatorów EC/3V/dachowych (bity). Przykład: 0x100 = wentylator 3V OK.",
        "description_en": "Fan fuse state (EC/3V/roof fans, bits). Example: 0x100 = 3V fan OK.",
        "values": {
          "0": "(tylko odczyt)",
          "1": "Sprawny",
          "2": "Uszkodzony (ALARM)"
        },
        "values_en": {
          "0": "(read only)",
          "1": "Working",
          "2": "Blown (ALARM)"
        },
        "description_de": "Fan fuse state (EC/3V/roof fans, bits). Example: 0x100 = 3V fan OK.",
        "values_de": {
          "0": "(read only)",
          "1": "Working",
          "2": "Blown (ALARM)"
        }
      },
      {
        "offset": 11,
        "name": "PTCHeaterPowerState",
        "description": "Moc nagrzewnicy elektrycznej PTC. LEO EL L (SW3.5=K1) lub LEO EL S (SW3.5=K2).",
        "description_en": "PTC electric heater power. LEO EL L (SW3.5=K1) or LEO EL S (SW3.5=K2).",
        "values": {
          "1": "Wył",
          "2": "Stopień 1",
          "3": "Stopień 2",
          "4": "Stopień 3"
        },
        "values_en": {
          "1": "Off",
          "2": "Stage 1",
          "3": "Stage 2",
          "4": "Stage 3"
        },
        "description_de": "PTC electric heater power. LEO EL L (SW3.5=K1) or LEO EL S (SW3.5=K2).",
        "values_de": {
          "1": "Off",
          "2": "Stage 1",
          "3": "Stage 2",
          "4": "Stage 3"
        }
      },
      {
        "offset": 12,
        "name": "ElectricHeaterType",
        "description": "Typ elektrycznej nagrzewnicy.",
        "description_en": "Electric heater type.",
        "values": {
          "1": "LEO EL S (2 stopnie grzania)",
          "2": "LEO EL L (3 stopnie grzania)"
        },
        "values_en": {
          "1": "LEO EL S (2 heating stages)",
          "2": "LEO EL L (3 heating stages)"
        },
        "description_de": "Electric heater type.",
        "values_de": {
          "1": "LEO EL S (2 heating stages)",
          "2": "LEO EL L (3 heating stages)"
        }
      }
    ],
    "holding_registers_single": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "0": "WM_TS — tylko odczyt",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_AUTO — tryb automatyczny",
          "3": "WM_HEAT — tryb grzania",
          "4": "WM_VENT — wentylacja",
          "5": "WM_RAW — tryb surowy"
        },
        "values_en": {
          "0": "WM_TS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_AUTO — automatic mode",
          "3": "WM_HEAT — heating mode",
          "4": "WM_VENT — ventilation",
          "5": "WM_RAW — raw mode"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type.",
        "description_de": "Device operating mode — controlled by BMS. Available modes depend on device type.",
        "values_de": {
          "0": "WM_TS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_AUTO — automatic mode",
          "3": "WM_HEAT — heating mode",
          "4": "WM_VENT — ventilation",
          "5": "WM_RAW — raw mode"
        }
      },
      {
        "offset": 5,
        "name": "AntifreezeWareHouseOn",
        "values": {
          "1": "WM_ON — włączony",
          "2": "WM_OFF — wyłączony"
        },
        "values_en": {
          "1": "WM_ON — enabled",
          "2": "WM_OFF — disabled"
        },
        "description": "Włączenie/wyłączenie ochrony przeciwzamrożeniowej pomieszczenia. Gdy aktywna, urządzenie utrzymuje temperaturę powyżej progu AntifreezeWareHouseTempRef.",
        "description_en": "Enable/disable warehouse antifreeze protection. When active, the device maintains temperature above the AntifreezeWareHouseTempRef threshold.",
        "description_de": "Enable/disable warehouse antifreeze protection. When active, the device maintains temperature above the AntifreezeWareHouseTempRef threshold.",
        "values_de": {
          "1": "WM_ON — enabled",
          "2": "WM_OFF — disabled"
        }
      },
      {
        "offset": 6,
        "name": "AntifreezeWareHouseTempRef",
        "min": 50,
        "max": 150,
        "unit": "°C×0.1",
        "description": "Temperatura progowa ochrony przeciwzamrożeniowej pomieszczenia (x0,1 degC). Poniżej tej wartości aktywuje się grzanie zabezpieczające.",
        "description_en": "Warehouse antifreeze temperature threshold (x0.1 degC). Below this value, the protective heating is activated.",
        "description_de": "Warehouse antifreeze temperature threshold (x0.1 degC). Below this value, the protective heating is activated."
      },
      {
        "offset": 7,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "3-speed AC fan: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)",
        "description_de": "3-speed AC fan: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 8,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes.",
        "description_de": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes."
      },
      {
        "offset": 9,
        "name": "TLeadVal",
        "min": -600,
        "max": 600,
        "unit": "°C×0.1",
        "description": "Wartość temperatury wiodącej podawana przez BMS przez Modbus (x0,1 degC). Aktywna gdy TLeadSensorSelect = TSL_TLEAD.",
        "description_en": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD.",
        "description_de": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD."
      },
      {
        "offset": 10,
        "name": "TLeadSensorSelect",
        "values": {
          "0": "TSL_TNS — tylko odczyt",
          "1": "TSL_TLEAD — wartość przez Modbus (TLeadVal)",
          "3": "TSL_T4 — czujnik T4 (złącze DRV)"
        },
        "values_en": {
          "0": "TSL_TNS — read-only",
          "1": "TSL_TLEAD — value via Modbus (TLeadVal)",
          "3": "TSL_T4 — T4 sensor (DRV connector)"
        },
        "description": "Wybór źródła temperatury wiodącej używanej przez algorytm sterowania.",
        "description_en": "Selection of the lead temperature source used by the control algorithm.",
        "description_de": "Selection of the lead temperature source used by the control algorithm.",
        "values_de": {
          "0": "TSL_TNS — read-only",
          "1": "TSL_TLEAD — value via Modbus (TLeadVal)",
          "3": "TSL_T4 — T4 sensor (DRV connector)"
        }
      },
      {
        "offset": 11,
        "name": "DestModeForce",
        "values": {
          "1": "DEST_MDF_OFF — wymuszanie destratyfikacji wyłączone",
          "2": "DEST_MDF_ON — wymuszanie destratyfikacji włączone"
        },
        "values_en": {
          "1": "DEST_MDF_OFF — destratification forcing disabled",
          "2": "DEST_MDF_ON — destratification forcing enabled"
        },
        "description": "Wymuszenie trybu destratyfikacji (nadpisuje ustawienie DestMode). Pozwala BMS-owi natychmiast włączyć lub wyłączyć destratyfikację.",
        "description_en": "Destratification mode override (overrides the DestMode setting). Allows BMS to immediately enable or disable destratification.",
        "description_de": "Destratification mode override (overrides the DestMode setting). Allows BMS to immediately enable or disable destratification.",
        "values_de": {
          "1": "DEST_MDF_OFF — destratification forcing disabled",
          "2": "DEST_MDF_ON — destratification forcing enabled"
        }
      },
      {
        "offset": 12,
        "name": "DestMode",
        "values": {
          "1": "DEST_MD_OFF — destratyfikacja wyłączona",
          "2": "DEST_MD_AUTO_DEPEND — AUTO zależny od trybu pracy",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO niezależny"
        },
        "values_en": {
          "1": "DEST_MD_OFF — destratification disabled",
          "2": "DEST_MD_AUTO_DEPEND — AUTO dependent on operating mode",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO independent"
        },
        "description": "Tryb pracy destratyfikacji. Definiuje czy destratyfikacja działa automatycznie (zależnie lub niezależnie od trybu pracy) czy jest wyłączona.",
        "description_en": "Destratification operating mode. Defines whether destratification operates automatically (dependent on or independent of operating mode) or is disabled.",
        "description_de": "Destratification operating mode. Defines whether destratification operates automatically (dependent on or independent of operating mode) or is disabled.",
        "values_de": {
          "1": "DEST_MD_OFF — destratification disabled",
          "2": "DEST_MD_AUTO_DEPEND — AUTO dependent on operating mode",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO independent"
        }
      },
      {
        "offset": 13,
        "name": "DestTempRef",
        "min": 0,
        "max": 100,
        "unit": "K×0.1",
        "description": "Próg destratyfikacji: warunek DestTempRef > Td − Tm (Td=T3 sufit, Tm=czujnik prowadzący)",
        "description_en": "Destratification threshold: condition DestTempRef > Td − Tm (Td=T3 ceiling, Tm=lead sensor)",
        "description_de": "Destratification threshold: condition DestTempRef > Td − Tm (Td=T3 ceiling, Tm=lead sensor)"
      },
      {
        "offset": 15,
        "name": "ElectricHeaterPTCPower",
        "values": {
          "1": "Off — grzanie wyłączone",
          "2": "1 — 1 stopień grzania",
          "3": "2 — 2 stopnie grzania",
          "4": "3 — 3 stopnie grzania (tylko SW3.5=K1)"
        },
        "description": "SW3.5=K1 (3 stopnie): 1=Off, 2=1heat, 3=2heat, 4=3heat. SW3.5=K2 (2 stopnie): 1=Off, 2=1heat, 3=2heat, 4=2heat",
        "values_en": {
          "1": "Off — heating disabled",
          "2": "1 — heating stage 1",
          "3": "2 — heating stage 2",
          "4": "3 — heating stage 3 (only SW3.5=K1)"
        },
        "description_en": "SW3.5=K1 (3 stages): 1=Off, 2=1heat, 3=2heat, 4=3heat. SW3.5=K2 (2 stages): 1=Off, 2=1heat, 3=2heat, 4=2heat",
        "description_de": "SW3.5=K1 (3 stages): 1=Off, 2=1heat, 3=2heat, 4=3heat. SW3.5=K2 (2 stages): 1=Off, 2=1heat, 3=2heat, 4=2heat",
        "values_de": {
          "1": "Off — heating disabled",
          "2": "1 — heating stage 1",
          "3": "2 — heating stage 2",
          "4": "3 — heating stage 3 (only SW3.5=K1)"
        }
      },
      {
        "offset": 16,
        "name": "ModeAuto_FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Prędkość wentylatora w trybie AUTO. AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1, 34–66=bieg 2, 67–100=bieg 3",
        "description_en": "Fan speed in AUTO mode. 3-speed AC fan: 0=off, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3",
        "description_de": "Fan speed in AUTO mode. 3-speed AC fan: 0=off, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3"
      },
      {
        "offset": 17,
        "name": "ModeManual_FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Prędkość wentylatora w trybie ręcznym. AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1, 34–66=bieg 2, 67–100=bieg 3",
        "description_en": "Fan speed in manual mode. 3-speed AC fan: 0=off, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3",
        "description_de": "Fan speed in manual mode. 3-speed AC fan: 0=off, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3"
      }
    ],
    "holding_registers_group": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "0": "WM_TS — tylko odczyt",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_AUTO — tryb automatyczny",
          "3": "WM_HEAT — tryb grzania",
          "4": "WM_VENT — wentylacja",
          "5": "WM_RAW — tryb surowy"
        },
        "values_en": {
          "0": "WM_TS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_AUTO — automatic mode",
          "3": "WM_HEAT — heating mode",
          "4": "WM_VENT — ventilation",
          "5": "WM_RAW — raw mode"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type.",
        "description_de": "Device operating mode — controlled by BMS. Available modes depend on device type.",
        "values_de": {
          "0": "WM_TS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_AUTO — automatic mode",
          "3": "WM_HEAT — heating mode",
          "4": "WM_VENT — ventilation",
          "5": "WM_RAW — raw mode"
        }
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "3-speed AC fan: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)",
        "description_de": "3-speed AC fan: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 6,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes.",
        "description_de": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes."
      },
      {
        "offset": 7,
        "name": "DestMode",
        "values": {
          "1": "DEST_MD_OFF — destratyfikacja wyłączona",
          "2": "DEST_MD_AUTO_DEPEND — AUTO zależny od trybu pracy",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO niezależny"
        },
        "values_en": {
          "1": "DEST_MD_OFF — destratification disabled",
          "2": "DEST_MD_AUTO_DEPEND — AUTO dependent on operating mode",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO independent"
        },
        "description": "Tryb pracy destratyfikacji. Definiuje czy destratyfikacja działa automatycznie (zależnie lub niezależnie od trybu pracy) czy jest wyłączona.",
        "description_en": "Destratification operating mode. Defines whether destratification operates automatically (dependent on or independent of operating mode) or is disabled.",
        "description_de": "Destratification operating mode. Defines whether destratification operates automatically (dependent on or independent of operating mode) or is disabled.",
        "values_de": {
          "1": "DEST_MD_OFF — destratification disabled",
          "2": "DEST_MD_AUTO_DEPEND — AUTO dependent on operating mode",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO independent"
        }
      },
      {
        "offset": 8,
        "name": "ElectricHeaterPTCPower",
        "values": {
          "1": "Off — grzanie wyłączone",
          "2": "1 — 1 stopień grzania",
          "3": "2 — 2 stopnie grzania",
          "4": "3 — 3 stopnie grzania (tylko SW3.5=K1)"
        },
        "description": "SW3.5=K1 (3 stopnie): 1=Off, 2=1heat, 3=2heat, 4=3heat. SW3.5=K2 (2 stopnie): 1=Off, 2=1heat, 3=2heat, 4=2heat",
        "values_en": {
          "1": "Off — heating disabled",
          "2": "1 — heating stage 1",
          "3": "2 — heating stage 2",
          "4": "3 — heating stage 3 (only SW3.5=K1)"
        },
        "description_en": "SW3.5=K1 (3 stages): 1=Off, 2=1heat, 3=2heat, 4=3heat. SW3.5=K2 (2 stages): 1=Off, 2=1heat, 3=2heat, 4=2heat",
        "description_de": "SW3.5=K1 (3 stages): 1=Off, 2=1heat, 3=2heat, 4=3heat. SW3.5=K2 (2 stages): 1=Off, 2=1heat, 3=2heat, 4=2heat",
        "values_de": {
          "1": "Off — heating disabled",
          "2": "1 — heating stage 1",
          "3": "2 — heating stage 2",
          "4": "3 — heating stage 3 (only SW3.5=K1)"
        }
      }
    ],
    "description_en": "Electric heater",
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy nagrzewnicy elektrycznej.",
        "description_en": "Work mode.",
        "values": {
          "0": "WM_TS — lokalny regulator TS",
          "1": "WM_OFF — wyłączone",
          "2": "WM_AUTO — tryb automatyczny",
          "3": "WM_HEAT — grzanie ręczne",
          "4": "WM_VENT — wentylacja"
        },
        "values_en": {
          "0": "WM_TS — local TS regulator",
          "1": "WM_OFF — off",
          "2": "WM_AUTO — automatic mode",
          "3": "WM_HEAT — manual heating",
          "4": "WM_VENT — ventilation"
        },
        "description_de": "Work mode.",
        "values_de": {
          "0": "WM_TS — local TS regulator",
          "1": "WM_OFF — off",
          "2": "WM_AUTO — automatic mode",
          "3": "WM_HEAT — manual heating",
          "4": "WM_VENT — ventilation"
        }
      },
      {
        "offset": 5,
        "name": "FanSpeedRef",
        "description": "Wydajność wentylatora AC 3-biegowego.",
        "description_en": "Fan efficiency setting. AC Fan - 3 steps.",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description_de": "Fan efficiency setting. AC Fan - 3 steps."
      },
      {
        "offset": 6,
        "name": "DestTempRef",
        "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1].",
        "description_en": "Target value for launching destratification [K×0.1].",
        "min": 0,
        "max": 100,
        "default": 50,
        "unit": "K×0.1",
        "description_de": "Target value for launching destratification [K×0.1]."
      },
      {
        "offset": 9,
        "name": "ElectricHeaterPTCPowerL",
        "description": "Moc grzałki elektrycznej LEO EL L w trybie grzania ręcznego (SW3.5=K1).",
        "description_en": "Electric heater power for LEO EL L in manual heating mode (SW3.5=K1).",
        "values": {
          "1": "OFF/OFF — wyłączone",
          "2": "OFF/ON — 1 stopień grzania",
          "3": "ON/OFF — 2 stopień grzania",
          "4": "ON/ON — 3 stopień grzania"
        },
        "values_en": {
          "1": "OFF/OFF — off",
          "2": "OFF/ON — 1 heat setting",
          "3": "ON/OFF — 2 heat setting",
          "4": "ON/ON — 3 heat setting"
        },
        "description_de": "Electric heater power for LEO EL L in manual heating mode (SW3.5=K1).",
        "values_de": {
          "1": "OFF/OFF — off",
          "2": "OFF/ON — 1 heat setting",
          "3": "ON/OFF — 2 heat setting",
          "4": "ON/ON — 3 heat setting"
        }
      },
      {
        "offset": 10,
        "name": "ElectricHeaterPTCPowerS",
        "description": "Moc grzałki elektrycznej LEO EL S w trybie grzania ręcznego (SW3.5=K2).",
        "description_en": "Electric heater power for LEO EL S in manual heating mode (SW3.5=K2).",
        "values": {
          "1": "OFF/OFF — wyłączone",
          "2": "OFF/ON — 1 stopień grzania",
          "3": "ON/ON — 2 stopień grzania",
          "4": "ON/ON — 2 stopień grzania"
        },
        "values_en": {
          "1": "OFF/OFF — off",
          "2": "OFF/ON — 1 heat setting",
          "3": "ON/ON — 2 heat setting",
          "4": "ON/ON — 2 heat setting"
        },
        "description_de": "Electric heater power for LEO EL S in manual heating mode (SW3.5=K2).",
        "values_de": {
          "1": "OFF/OFF — off",
          "2": "OFF/ON — 1 heat setting",
          "3": "ON/ON — 2 heat setting",
          "4": "ON/ON — 2 heat setting"
        }
      },
      {
        "offset": 11,
        "name": "ModeAuto_FanEffRefMin",
        "description": "Minimalna wydajność wentylatora po osiągnięciu temp. zadanej w trybie AUTO [%].",
        "description_en": "Minimal fan efficiency after attaining target temperature in AUTO mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description_de": "Minimal fan efficiency after attaining target temperature in AUTO mode [%]."
      },
      {
        "offset": 12,
        "name": "ModeManual_FanEffRef",
        "description": "Wydajność wentylatora po osiągnięciu temp. zadanej w trybie MANUAL [%].",
        "description_en": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description_de": "Fan efficiency after attaining target temperature in MANUAL mode [%]."
      }
    ]
  },
  "SLIM (DRV SLIM)": {
    "name": "SLIM (DRV SLIM)",
    "description": "Kurtyna powietrzna SLIM",
    "group_priority": 15,
    "input_registers": [
      {
        "offset": 4,
        "name": "T3",
        "description": "Temperatura powietrza za wymiennikiem wodnym (czujnik T3).",
        "description_en": "Supply air temperature after water heat exchanger (T3 sensor).",
        "min": -350,
        "max": 350,
        "unit": "x0.1 °C",
        "description_de": "Supply air temperature after water heat exchanger (T3 sensor)."
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura powietrza przed wymiennikiem wodnym (czujnik T4).",
        "description_en": "Air temperature before water heat exchanger (T4 sensor).",
        "min": -350,
        "max": 350,
        "unit": "x0.1 °C",
        "description_de": "Air temperature before water heat exchanger (T4 sensor)."
      },
      {
        "offset": 6,
        "name": "CurtainFanSpeed",
        "description": "Prędkość wentylatora kurtyny (AC 3-biegowy: 0=stop, 1–33=bieg1, 34–66=bieg2, 67–100=bieg3).",
        "description_en": "Curtain fan speed (3-speed AC fan: 0=stop, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3).",
        "values": {
          "0": "Wył (FAN_SPEED0)",
          "1..33": "Bieg 1 (FAN_SPEED1)",
          "34..66": "Bieg 2 (FAN_SPEED2)",
          "67..100": "Bieg 3 (FAN_SPEED3)"
        },
        "values_en": {
          "0": "Off (FAN_SPEED0)",
          "1..33": "Speed 1 (FAN_SPEED1)",
          "34..66": "Speed 2 (FAN_SPEED2)",
          "67..100": "Speed 3 (FAN_SPEED3)"
        },
        "description_de": "Curtain fan speed (3-speed AC fan: 0=stop, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3).",
        "values_de": {
          "0": "Off (FAN_SPEED0)",
          "1..33": "Speed 1 (FAN_SPEED1)",
          "34..66": "Speed 2 (FAN_SPEED2)",
          "67..100": "Speed 3 (FAN_SPEED3)"
        }
      },
      {
        "offset": 7,
        "name": "ValveState",
        "description": "Stan zaworu wodnego.",
        "description_en": "Water valve state.",
        "values": {
          "0": "IDLE — stand-by",
          "1": "OPEN — otwieranie",
          "2": "CLOSE — zamykanie"
        },
        "values_en": {
          "0": "IDLE — stand-by",
          "1": "OPEN — opening",
          "2": "CLOSE — closing"
        },
        "description_de": "Water valve state.",
        "values_de": {
          "0": "IDLE — stand-by",
          "1": "OPEN — opening",
          "2": "CLOSE — closing"
        }
      },
      {
        "offset": 8,
        "name": "HeaterFanSpeed",
        "description": "Prędkość wentylatora nagrzewnicy (AC 3-biegowy).",
        "description_en": "Heater fan speed (3-speed AC fan).",
        "values": {
          "0": "IDLE — stand-by",
          "1": "OPEN — otwieranie",
          "2": "CLOSE — zamykanie"
        },
        "values_en": {
          "0": "IDLE — stand-by",
          "1": "OPEN — opening",
          "2": "CLOSE — closing"
        },
        "description_de": "Heater fan speed (3-speed AC fan).",
        "values_de": {
          "0": "IDLE — stand-by",
          "1": "OPEN — opening",
          "2": "CLOSE — closing"
        }
      },
      {
        "offset": 9,
        "name": "ContactDoor",
        "description": "Stan styku drzwiowego.",
        "description_en": "Door contact state.",
        "values": {
          "1": "DOOR_OPEN — otwarte",
          "2": "DOOR_CLOSE — zamknięte"
        },
        "values_en": {
          "1": "DOOR_OPEN — open",
          "2": "DOOR_CLOSE — closed"
        },
        "description_de": "Door contact state.",
        "values_de": {
          "1": "DOOR_OPEN — open",
          "2": "DOOR_CLOSE — closed"
        }
      },
      {
        "offset": 10,
        "name": "HeaterDetect",
        "description": "Procedura wykrywania nagrzewnicy (ELIS-DUO).",
        "description_en": "Heater detection procedure (ELIS-DUO).",
        "values": {
          "0": "Procedura nie uruchomiona",
          "1": "Nagrzewnica nieznaleziona",
          "2": "Nagrzewnica wykryta"
        },
        "values_en": {
          "0": "Detection not started",
          "1": "Heater not detected",
          "2": "Heater detected"
        },
        "description_de": "Heater detection procedure (ELIS-DUO).",
        "values_de": {
          "0": "Detection not started",
          "1": "Heater not detected",
          "2": "Heater detected"
        }
      },
      {
        "offset": 11,
        "name": "AntifreezeState",
        "description": "Stan ochrony przeciwzamrożeniowej — 8 bitów dla poszczególnych trybów.",
        "description_en": "Antifreeze protection state — 8 bits for individual modes.",
        "description_de": "Antifreeze protection state — 8 bits for individual modes."
      },
      {
        "offset": 12,
        "name": "FuseState",
        "description": "Stan bezpiecznika wentylatora 3V (bity 8–11). Przykład: 0x100 = OK, 0x200 = przepalony.",
        "description_en": "Fan fuse state (bits 8–11). Example: 0x100 = OK, 0x200 = blown.",
        "values": {
          "0": "(tylko odczyt)",
          "1": "Sprawny",
          "2": "Uszkodzony (ALARM)"
        },
        "values_en": {
          "0": "(read only)",
          "1": "Working",
          "2": "Blown (ALARM)"
        },
        "description_de": "Fan fuse state (bits 8–11). Example: 0x100 = OK, 0x200 = blown.",
        "values_de": {
          "0": "(read only)",
          "1": "Working",
          "2": "Blown (ALARM)"
        }
      },
      {
        "offset": 13,
        "name": "CurtainElectricpower",
        "description": "Moc elektrycznej nagrzewnicy kurtyny (wyjścia L1/L2 na złączu VALVE).",
        "description_en": "Curtain electric heater power (L1/L2 outputs on VALVE connector).",
        "values": {
          "0": "Wył (L1=OFF, L2=OFF)",
          "1": "Wł (L1=ON)"
        },
        "values_en": {
          "0": "Off (L1=OFF, L2=OFF)",
          "1": "On (L1=ON)"
        },
        "description_de": "Curtain electric heater power (L1/L2 outputs on VALVE connector).",
        "values_de": {
          "0": "Off (L1=OFF, L2=OFF)",
          "1": "On (L1=ON)"
        }
      }
    ],
    "holding_registers_single": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "0": "WM_NS — tylko odczyt",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HEAT — tryb grzania",
          "3": "WM_VENT — wentylacja"
        },
        "values_en": {
          "0": "WM_NS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT — heating mode",
          "3": "WM_VENT — wentylacja"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type.",
        "description_de": "Device operating mode — controlled by BMS. Available modes depend on device type.",
        "values_de": {
          "0": "WM_NS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT — heating mode",
          "3": "WM_VENT — wentylacja"
        }
      },
      {
        "offset": 5,
        "name": "CurtainFanSpeedRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator kurtyny AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "Curtain fan AC 3-speed: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)",
        "description_de": "Curtain fan AC 3-speed: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 6,
        "name": "CurtainHeatRef",
        "values": {
          "0": "HEAT_NS — tylko odczyt",
          "1": "HEAT_ON — grzanie włączone",
          "2": "HEAT_OFF — grzanie wyłączone"
        },
        "values_en": {
          "0": "HEAT_NS — read-only",
          "1": "HEAT_ON — heating on",
          "2": "HEAT_OFF — heating off"
        },
        "description": "Sterowanie grzaniem kurtyny powietrznej — włącz/wyłącz/tylko odczyt. Definiuje stan nagrzewnicy kurtyny.",
        "description_en": "Air curtain heating control — on/off/read-only. Defines the curtain heater state.",
        "description_de": "Air curtain heating control — on/off/read-only. Defines the curtain heater state.",
        "values_de": {
          "0": "HEAT_NS — read-only",
          "1": "HEAT_ON — heating on",
          "2": "HEAT_OFF — heating off"
        }
      },
      {
        "offset": 7,
        "name": "HeaterFanSpeedRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator nagrzewnicy AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "Heater fan AC 3-speed: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)",
        "description_de": "Heater fan AC 3-speed: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 8,
        "name": "HeaterHeatRef",
        "values": {
          "0": "HEAT_NS — tylko odczyt",
          "1": "HEAT_ON — grzanie włączone",
          "2": "HEAT_OFF — grzanie wyłączone"
        },
        "values_en": {
          "0": "HEAT_NS — read-only",
          "1": "HEAT_ON — heating on",
          "2": "HEAT_OFF — heating off"
        },
        "description": "Sterowanie grzaniem nagrzewnicy jednostki — włącz/wyłącz/tylko odczyt. Definiuje stan nagrzewnicy głównej.",
        "description_en": "Unit heater heating control — on/off/read-only. Defines the main heater state.",
        "description_de": "Unit heater heating control — on/off/read-only. Defines the main heater state.",
        "values_de": {
          "0": "HEAT_NS — read-only",
          "1": "HEAT_ON — heating on",
          "2": "HEAT_OFF — heating off"
        }
      },
      {
        "offset": 10,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes.",
        "description_de": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes."
      },
      {
        "offset": 11,
        "name": "TLeadVal",
        "min": -600,
        "max": 600,
        "unit": "°C×0.1",
        "description": "Wartość temperatury wiodącej podawana przez BMS przez Modbus (x0,1 degC). Aktywna gdy TLeadSensorSelect = TSL_TLEAD.",
        "description_en": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD.",
        "description_de": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD."
      },
      {
        "offset": 12,
        "name": "TLeadSensorSelect",
        "values": {
          "1": "TSL_TLEAD — wartość przez Modbus (TLeadVal)",
          "3": "TSL_T4 — czujnik T4 (złącze DRV)"
        },
        "values_en": {
          "1": "TSL_TLEAD — value via Modbus (TLeadVal)",
          "3": "TSL_T4 — T4 sensor (DRV connector)"
        },
        "description": "Wybór źródła temperatury wiodącej używanej przez algorytm sterowania.",
        "description_en": "Selection of the lead temperature source used by the control algorithm.",
        "description_de": "Selection of the lead temperature source used by the control algorithm.",
        "values_de": {
          "1": "TSL_TLEAD — value via Modbus (TLeadVal)",
          "3": "TSL_T4 — T4 sensor (DRV connector)"
        }
      },
      {
        "offset": 13,
        "name": "CurtainProgram",
        "values": {
          "0": "CURT_PRG_NS — brak wymuszenia",
          "1": "CURT_PRG_K1 — wymuszenie SW3 na K1",
          "2": "CURT_PRG_K2 — wymuszenie SW3 na K2"
        },
        "values_en": {
          "0": "CURT_PRG_NS — no override",
          "1": "CURT_PRG_K1 — force SW3 to K1",
          "2": "CURT_PRG_K2 — force SW3 to K2"
        },
        "description": "Program pracy kurtyny — wybór wymuszonego stanu przełącznika SW3 (K1 / K2 / brak wymuszenia).",
        "description_en": "Curtain operating program — selects the forced state of switch SW3 (K1 / K2 / no override).",
        "description_de": "Curtain operating program — selects the forced state of switch SW3 (K1 / K2 / no override).",
        "values_de": {
          "0": "CURT_PRG_NS — no override",
          "1": "CURT_PRG_K1 — force SW3 to K1",
          "2": "CURT_PRG_K2 — force SW3 to K2"
        }
      },
      {
        "offset": 14,
        "name": "CurtainFanIdleRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator kurtyny AC 3-biegowy (stand-by): 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "Curtain fan AC 3-speed (stand-by): 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)",
        "description_de": "Curtain fan AC 3-speed (stand-by): 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 15,
        "name": "HeaterFanIdleRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator nagrzewnicy AC 3-biegowy (stand-by): 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "Heater fan AC 3-speed (stand-by): 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)",
        "description_de": "Heater fan AC 3-speed (stand-by): 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 16,
        "name": "FanIdleDelay",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description": "Opóźnienie stand-by wentylatora w sekundach; 65535 = nieskończone",
        "description_en": "Fan stand-by delay in seconds; 65535 = infinite",
        "description_de": "Fan stand-by delay in seconds; 65535 = infinite"
      },
      {
        "offset": 17,
        "name": "ValveIdleDelay",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description": "Opóźnienie zaworu w trybie stand-by w sekundach; 65535 = nieskończone. Warunek: ValveIdleDelay < FanIdleDelay",
        "description_en": "Valve stand-by delay in seconds; 65535 = infinite. Constraint: ValveIdleDelay < FanIdleDelay",
        "description_de": "Valve stand-by delay in seconds; 65535 = infinite. Constraint: ValveIdleDelay < FanIdleDelay"
      },
      {
        "offset": 18,
        "name": "AntifreezeWareHouseOn",
        "values": {
          "1": "WM_ON — włączony",
          "2": "WM_OFF — wyłączony"
        },
        "values_en": {
          "1": "WM_ON — enabled",
          "2": "WM_OFF — disabled"
        },
        "description": "Włączenie/wyłączenie ochrony przeciwzamrożeniowej pomieszczenia. Gdy aktywna, urządzenie utrzymuje temperaturę powyżej progu AntifreezeWareHouseTempRef.",
        "description_en": "Enable/disable warehouse antifreeze protection. When active, the device maintains temperature above the AntifreezeWareHouseTempRef threshold.",
        "description_de": "Enable/disable warehouse antifreeze protection. When active, the device maintains temperature above the AntifreezeWareHouseTempRef threshold.",
        "values_de": {
          "1": "WM_ON — enabled",
          "2": "WM_OFF — disabled"
        }
      },
      {
        "offset": 19,
        "name": "AntifreezeWareHouseTempRef",
        "min": 50,
        "max": 150,
        "unit": "°C×0.1",
        "description": "Temperatura progowa ochrony przeciwzamrożeniowej pomieszczenia (x0,1 degC). Poniżej tej wartości aktywuje się grzanie zabezpieczające.",
        "description_en": "Warehouse antifreeze temperature threshold (x0.1 degC). Below this value, the protective heating is activated.",
        "description_de": "Warehouse antifreeze temperature threshold (x0.1 degC). Below this value, the protective heating is activated."
      }
    ],
    "holding_registers_group": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "0": "WM_NS — tylko odczyt",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HEAT — tryb grzania",
          "3": "WM_VENT — wentylacja"
        },
        "values_en": {
          "0": "WM_NS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT — heating mode",
          "3": "WM_VENT — wentylacja"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type.",
        "description_de": "Device operating mode — controlled by BMS. Available modes depend on device type.",
        "values_de": {
          "0": "WM_NS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT — heating mode",
          "3": "WM_VENT — wentylacja"
        }
      },
      {
        "offset": 5,
        "name": "CurtainFanSpeedRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator kurtyny AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "Curtain fan AC 3-speed: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)",
        "description_de": "Curtain fan AC 3-speed: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 6,
        "name": "CurtainHeatRef",
        "values": {
          "0": "HEAT_NS — tylko odczyt",
          "1": "HEAT_ON — grzanie włączone",
          "2": "HEAT_OFF — grzanie wyłączone"
        },
        "values_en": {
          "0": "HEAT_NS — read-only",
          "1": "HEAT_ON — heating on",
          "2": "HEAT_OFF — heating off"
        },
        "description": "Sterowanie grzaniem kurtyny powietrznej — włącz/wyłącz/tylko odczyt. Definiuje stan nagrzewnicy kurtyny.",
        "description_en": "Air curtain heating control — on/off/read-only. Defines the curtain heater state.",
        "description_de": "Air curtain heating control — on/off/read-only. Defines the curtain heater state.",
        "values_de": {
          "0": "HEAT_NS — read-only",
          "1": "HEAT_ON — heating on",
          "2": "HEAT_OFF — heating off"
        }
      },
      {
        "offset": 7,
        "name": "ContactDoor",
        "values": {
          "1": "DOOR_OPEN — drzwi otwarte",
          "2": "DOOR_CLOSE — drzwi zamknięte"
        },
        "values_en": {
          "1": "DOOR_OPEN — door open",
          "2": "DOOR_CLOSE — door closed"
        },
        "description": "Stan styku drzwiowego kurtyny powietrznej. Definiuje czy drzwi są otwarte czy zamknięte.",
        "description_en": "Air curtain door contact state. Defines whether the door is open or closed.",
        "description_de": "Air curtain door contact state. Defines whether the door is open or closed.",
        "values_de": {
          "1": "DOOR_OPEN — door open",
          "2": "DOOR_CLOSE — door closed"
        }
      },
      {
        "offset": 8,
        "name": "CurtainProgram",
        "values": {
          "0": "CURT_PRG_NS — brak wymuszenia",
          "1": "CURT_PRG_K1 — wymuszenie SW3 na K1",
          "2": "CURT_PRG_K2 — wymuszenie SW3 na K2"
        },
        "values_en": {
          "0": "CURT_PRG_NS — no override",
          "1": "CURT_PRG_K1 — force SW3 to K1",
          "2": "CURT_PRG_K2 — force SW3 to K2"
        },
        "description": "Program pracy kurtyny — wybór wymuszonego stanu przełącznika SW3 (K1 / K2 / brak wymuszenia).",
        "description_en": "Curtain operating program — selects the forced state of switch SW3 (K1 / K2 / no override).",
        "description_de": "Curtain operating program — selects the forced state of switch SW3 (K1 / K2 / no override).",
        "values_de": {
          "0": "CURT_PRG_NS — no override",
          "1": "CURT_PRG_K1 — force SW3 to K1",
          "2": "CURT_PRG_K2 — force SW3 to K2"
        }
      },
      {
        "offset": 9,
        "name": "CurtainFanIdleRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator kurtyny AC 3-biegowy (stand-by): 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "Curtain fan AC 3-speed (stand-by): 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)",
        "description_de": "Curtain fan AC 3-speed (stand-by): 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 10,
        "name": "FanIdleDelay",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description": "Opóźnienie stand-by wentylatora w sekundach; 65535 = nieskończone",
        "description_en": "Fan stand-by delay in seconds; 65535 = infinite",
        "description_de": "Fan stand-by delay in seconds; 65535 = infinite"
      },
      {
        "offset": 11,
        "name": "ValveIdleDelay",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description": "Opóźnienie zaworu w trybie stand-by w sekundach; 65535 = nieskończone. Warunek: ValveIdleDelay < FanIdleDelay",
        "description_en": "Valve stand-by delay in seconds; 65535 = infinite. Constraint: ValveIdleDelay < FanIdleDelay",
        "description_de": "Valve stand-by delay in seconds; 65535 = infinite. Constraint: ValveIdleDelay < FanIdleDelay"
      }
    ],
    "description_en": "SLIM air curtain",
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy kurtyny powietrznej.",
        "description_en": "Work mode.",
        "values": {
          "0": "WM_TS — lokalny regulator TS",
          "1": "WM_OFF — wyłączone",
          "2": "WM_HEAT — ogrzewanie",
          "3": "WM_VENT — wentylacja"
        },
        "values_en": {
          "0": "WM_TS — local TS regulator",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT — heat mode",
          "3": "WM_VENT — ventilation mode"
        },
        "description_de": "Work mode.",
        "values_de": {
          "0": "WM_TS — local TS regulator",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT — heat mode",
          "3": "WM_VENT — ventilation mode"
        }
      },
      {
        "offset": 5,
        "name": "CurtainFanSpeedRef",
        "description": "Wymuszenie prędkości wentylatora kurtyny (3 biegi AC).",
        "description_en": "Forcing fan speed (S1, S2, S3). AC Fan - 3 steps.",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description_de": "Forcing fan speed (S1, S2, S3). AC Fan - 3 steps."
      },
      {
        "offset": 8,
        "name": "CurtainProgram",
        "description": "Program pracy kurtyny.",
        "description_en": "Curtain program setting.",
        "values": {
          "0": "CURT_PRG_NS — brak wymuszenia",
          "1": "CURT_PRG_K1 — SW3=K1 (temp. lub drzwi)",
          "2": "CURT_PRG_K2 — SW3=K2 (drzwi, potem temp.)"
        },
        "values_en": {
          "0": "CURT_PRG_NS — no forcing",
          "1": "CURT_PRG_K1 — force SW3 to K1",
          "2": "CURT_PRG_K2 — force SW3 to K2"
        },
        "description_de": "Curtain program setting.",
        "values_de": {
          "0": "CURT_PRG_NS — no forcing",
          "1": "CURT_PRG_K1 — force SW3 to K1",
          "2": "CURT_PRG_K2 — force SW3 to K2"
        }
      },
      {
        "offset": 9,
        "name": "CurtainFanIdleRef",
        "description": "Prędkość wentylatora kurtyny w trybie czuwania.",
        "description_en": "Stand-by fan operation speed.",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description_de": "Stand-by fan operation speed."
      },
      {
        "offset": 10,
        "name": "FanIdleDelay",
        "description": "Opóźnienie włączenia wentylatora w trybie czuwania [s]. 65535 = bez końca.",
        "description_en": "Time delay of stand-by fan operation [s]. 65535 = infinite.",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description_de": "Time delay of stand-by fan operation [s]. 65535 = infinite."
      },
      {
        "offset": 11,
        "name": "ValveIdleDelay",
        "description": "Opóźnienie zamknięcia zaworu w trybie czuwania [s]. Warunek: ValveIdleDelay < FanIdleDelay.",
        "description_en": "Time delay of valve in stand-by fan operation [s]. Condition: ValveIdleDelay < FanIdleDelay.",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description_de": "Time delay of valve in stand-by fan operation [s]. Condition: ValveIdleDelay < FanIdleDelay."
      },
      {
        "offset": 12,
        "name": "AntifreezeWaterExchanger",
        "description": "Ochrona przeciwzamrożeniowa wymiennika wody.",
        "description_en": "Water exchanger antifreeze state.",
        "values": {
          "0": "NOT_SET — nie ustawiono",
          "1": "ON_1 — włączone",
          "2": "OFF_2 — wyłączone"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "ON_1 — enabled",
          "2": "OFF_2 — disabled"
        },
        "description_de": "Water exchanger antifreeze state.",
        "values_de": {
          "0": "NOT_SET",
          "1": "ON_1 — enabled",
          "2": "OFF_2 — disabled"
        }
      },
      {
        "offset": 13,
        "name": "AntifreezeWaterExchangerTempRef",
        "description": "Temperatura docelowa aktywacji ochrony przeciwzamrożeniowej wymiennika [°C×0,1].",
        "description_en": "Target temperature to enable water exchanger antifreeze [°C×0.1].",
        "min": 50,
        "max": 150,
        "unit": "°C×0.1",
        "description_de": "Target temperature to enable water exchanger antifreeze [°C×0.1]."
      }
    ]
  },
  "LH Design (DRV LH HK)": {
    "name": "LH Design (DRV LH HK)",
    "description": "Nagrzewnica kanałowa EC z pompą kondensatu. Sterownik DRV-LH-HK. Obsługuje tryby grzania, chłodzenia i wentylacji.",
    "description_en": "EC duct heater/cooler with condensate pump. DRV-LH-HK driver. Supports heating, cooling and ventilation modes.",
    "group_priority": 20,
    "input_registers": [
      {
        "offset": 4,
        "name": "T3",
        "description": "Temperatura powietrza za wymiennikiem (czujnik T3) [°C×0,1].",
        "description_en": "Supply air temperature after heat exchanger (T3 sensor) [°C×0.1].",
        "description_de": "Supply air temperature after heat exchanger (T3 sensor) [°C×0.1].",
        "min": -1500,
        "max": 2000,
        "unit": "x0.1 °C",
        "values": {
          "28672": "SHORT_CIRCUIT — zwarcie czujnika",
          "32767": "PT1000_NC — czujnik niepodłączony"
        },
        "values_en": {
          "28672": "SHORT_CIRCUIT",
          "32767": "PT1000_NC — not connected"
        },
        "values_de": {
          "28672": "SHORT_CIRCUIT",
          "32767": "PT1000_NC — not connected"
        }
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura w pomieszczeniu (czujnik T4) [°C×0,1].",
        "description_en": "Room temperature (T4 sensor) [°C×0.1].",
        "description_de": "Room temperature (T4 sensor) [°C×0.1].",
        "min": -1500,
        "max": 2000,
        "unit": "x0.1 °C",
        "values": {
          "28672": "SHORT_CIRCUIT — zwarcie czujnika",
          "32767": "PT1000_NC — czujnik niepodłączony"
        },
        "values_en": {
          "28672": "SHORT_CIRCUIT",
          "32767": "PT1000_NC — not connected"
        },
        "values_de": {
          "28672": "SHORT_CIRCUIT",
          "32767": "PT1000_NC — not connected"
        }
      },
      {
        "offset": 6,
        "name": "FanEff",
        "description": "Aktualna wydajność wentylatora EC [rpm].",
        "description_en": "Current EC fan efficiency [rpm].",
        "description_de": "Current EC fan efficiency [rpm].",
        "min": 0,
        "max": 65535,
        "unit": "RPM"
      },
      {
        "offset": 7,
        "name": "AntifreezeWarehouseState",
        "description": "Stan ochrony przeciwzamrożeniowej.",
        "description_en": "Antifreeze warehouse status.",
        "description_de": "Antifreeze warehouse status.",
        "values": {
          "0": "NOT_SET — nie ustawiono",
          "1": "OFF_1 — wyłączona",
          "2": "ON_2 — włączona"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "OFF_1 — disabled",
          "2": "ON_2 — enabled"
        },
        "values_de": {
          "0": "NOT_SET",
          "1": "OFF_1 — disabled",
          "2": "ON_2 — enabled"
        }
      },
      {
        "offset": 8,
        "name": "DestStatus",
        "description": "Stan destratyfikacji.",
        "description_en": "Destratification status.",
        "description_de": "Destratification status.",
        "values": {
          "0": "NOT_SET — nie ustawiono",
          "1": "OFF_1 — wyłączona",
          "2": "ON_2 — włączona"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "OFF_1 — disabled",
          "2": "ON_2 — enabled"
        },
        "values_de": {
          "0": "NOT_SET",
          "1": "OFF_1 — disabled",
          "2": "ON_2 — enabled"
        }
      },
      {
        "offset": 9,
        "name": "FanEcConnect",
        "description": "Status połączenia wentylatora EC.",
        "description_en": "EC fan connection status.",
        "description_de": "EC fan connection status.",
        "values": {
          "1": "NOT_CONNECTED_1 — niepodłączony",
          "2": "CONNECTED_2 — podłączony"
        },
        "values_en": {
          "1": "NOT_CONNECTED_1 — not connected",
          "2": "CONNECTED_2 — connected"
        },
        "values_de": {
          "1": "NOT_CONNECTED_1 — not connected",
          "2": "CONNECTED_2 — connected"
        }
      },
      {
        "offset": 10,
        "name": "FuseStateEC",
        "description": "Stan bezpiecznika wentylatora EC (bity 4–7 = stan bezpiecznika).",
        "description_en": "Fuse state for EC fan (bits 4–7 = fuse condition).",
        "description_de": "Fuse state for EC fan (bits 4–7 = fuse condition).",
        "values": {
          "0": "NOT_SET",
          "1": "FUSE_OK — bezpiecznik sprawny",
          "2": "FUSE_BLOWN — bezpiecznik przepalony"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "FUSE_OK — fuse OK",
          "2": "FUSE_BLOWN — fuse blown"
        },
        "values_de": {
          "0": "NOT_SET",
          "1": "FUSE_OK — fuse OK",
          "2": "FUSE_BLOWN — fuse blown"
        }
      },
      {
        "offset": 11,
        "name": "ValveState",
        "description": "Stan zaworu.",
        "description_en": "Valve state.",
        "description_de": "Valve state.",
        "values": {
          "0": "IDLE — stan spoczynku",
          "1": "ON_1 — otwarty",
          "2": "OFF_2 — zamknięty"
        },
        "values_en": {
          "0": "IDLE",
          "1": "ON_1 — open",
          "2": "OFF_2 — closed"
        },
        "values_de": {
          "0": "IDLE",
          "1": "ON_1 — open",
          "2": "OFF_2 — closed"
        }
      },
      {
        "offset": 12,
        "name": "PumpcAlarmState",
        "description": "Stan alarmu pompy kondensatu.",
        "description_en": "Drain pump alarm state.",
        "description_de": "Drain pump alarm state.",
        "values": {
          "0": "IDLE — spoczynek",
          "1": "OFF_1 — wyłączona",
          "2": "WARNING — ostrzeżenie",
          "3": "DANGER — alarm"
        },
        "values_en": {
          "0": "IDLE",
          "1": "OFF_1 — disabled",
          "2": "WARNING",
          "3": "DANGER"
        },
        "values_de": {
          "0": "IDLE",
          "1": "OFF_1 — disabled",
          "2": "WARNING",
          "3": "DANGER"
        }
      },
      {
        "offset": 13,
        "name": "PumpcDetect",
        "description": "Detekcja pompy kondensatu.",
        "description_en": "Drain pump detect.",
        "description_de": "Drain pump detect.",
        "values": {
          "0": "OFF_0 — niewykryta",
          "1": "ON_1 — wykryta"
        },
        "values_en": {
          "0": "OFF_0 — not detected",
          "1": "ON_1 — detected"
        },
        "values_de": {
          "0": "OFF_0 — not detected",
          "1": "ON_1 — detected"
        }
      },
      {
        "offset": 14,
        "name": "PumpcAlarmDuration",
        "description": "Czas trwania alarmu pompy kondensatu [s]. 65535 = nieskończony.",
        "description_en": "Pump drain alarm duration [s]. 65535 = infinite.",
        "description_de": "Pump drain alarm duration [s]. 65535 = infinite.",
        "min": 0,
        "max": 65534,
        "unit": "s",
        "values": {
          "65535": "DELAY_INFINITE — nieskończony"
        },
        "values_en": {
          "65535": "DELAY_INFINITE — infinite"
        },
        "values_de": {
          "65535": "DELAY_INFINITE — infinite"
        }
      },
      {
        "offset": 15,
        "name": "PumpcInputState",
        "description": "Stan wejścia VNTLCD_NO pompy kondensatu.",
        "description_en": "Drain pump VNTLCD_NO input state.",
        "description_de": "Drain pump VNTLCD_NO input state.",
        "values": {
          "0": "NOT_SET",
          "1": "CLOSE_1 — zamknięty",
          "2": "OPEN_2 — otwarty"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "CLOSE_1 — closed",
          "2": "OPEN_2 — open"
        },
        "values_de": {
          "0": "NOT_SET",
          "1": "CLOSE_1 — closed",
          "2": "OPEN_2 — open"
        }
      },
      {
        "offset": 16,
        "name": "PumpcAI_value",
        "description": "Napięcie wejścia analogowego pompy kondensatu [V×0,1].",
        "description_en": "Drain pump VNTLCD_AI voltage [V×0.1]. Range 0–10V.",
        "description_de": "Drain pump VNTLCD_AI voltage [V×0.1]. Range 0–10V.",
        "min": 0,
        "max": 100,
        "unit": "x0.1 V"
      }
    ],
    "holding_registers_group": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy urządzenia — sterowany przez BMS.",
        "description_en": "Device work mode — controlled by BMS.",
        "description_de": "Device work mode — controlled by BMS.",
        "default": 2,
        "values": {
          "0": "NOT_SET — nie ustawiono",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HEAT_AUTO — grzanie automatyczne",
          "3": "WM_HEAT_MANUAL — grzanie ręczne",
          "4": "WM_COOL_AUTO — chłodzenie automatyczne",
          "5": "WM_COOL_MANUAL — chłodzenie ręczne",
          "6": "WM_VENTILATION — wentylacja"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT_AUTO — automatic heating",
          "3": "WM_HEAT_MANUAL — manual heating",
          "4": "WM_COOL_AUTO — automatic cooling",
          "5": "WM_COOL_MANUAL — manual cooling",
          "6": "WM_VENTILATION — ventilation"
        },
        "values_de": {
          "0": "NOT_SET",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT_AUTO — automatic heating",
          "3": "WM_HEAT_MANUAL — manual heating",
          "4": "WM_COOL_AUTO — automatic cooling",
          "5": "WM_COOL_MANUAL — manual cooling",
          "6": "WM_VENTILATION — ventilation"
        }
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "description": "Nastawa wydajności wentylatora EC [%].",
        "description_en": "Fan efficiency setpoint [%].",
        "description_de": "Fan efficiency setpoint [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 6,
        "name": "DestEnable",
        "description": "Wymuszenie trybu destratyfikacji.",
        "description_en": "Forcing destratification mode.",
        "description_de": "Forcing destratification mode.",
        "default": 1,
        "values": {
          "0": "NOT_SET — nie ustawiono",
          "1": "OFF_1 — wyłączone",
          "2": "ON_2 — włączone"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "OFF_1 — disabled",
          "2": "ON_2 — enabled"
        },
        "values_de": {
          "0": "NOT_SET",
          "1": "OFF_1 — disabled",
          "2": "ON_2 — enabled"
        }
      },
      {
        "offset": 7,
        "name": "DestTempRef",
        "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1].",
        "description_en": "Target value for destratification mode [K×0.1].",
        "description_de": "Target value for destratification mode [K×0.1].",
        "min": 0,
        "max": 100,
        "default": 50,
        "unit": "K×0.1"
      },
      {
        "offset": 9,
        "name": "ModeAutoFanEffRefMin",
        "description": "Minimalna wydajność wentylatora po osiągnięciu temp. zadanej w trybie AUTO [%].",
        "description_en": "Minimal fan efficiency in AUTO mode [%].",
        "description_de": "Minimal fan efficiency in AUTO mode [%].",
        "min": 0,
        "max": 100,
        "default": 30,
        "unit": "%"
      },
      {
        "offset": 10,
        "name": "ModeAutoFanEffRefMax",
        "description": "Maksymalna wydajność wentylatora w trybie AUTO [%].",
        "description_en": "Maximal fan efficiency in AUTO mode [%].",
        "description_de": "Maximal fan efficiency in AUTO mode [%].",
        "min": 0,
        "max": 100,
        "default": 100,
        "unit": "%"
      },
      {
        "offset": 11,
        "name": "ModeManualFanEffRef",
        "description": "Wydajność wentylatora po osiągnięciu temp. zadanej w trybie MANUAL [%].",
        "description_en": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
        "description_de": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 12,
        "name": "PumpcFanEffRef",
        "description": "Wydajność wentylatora po alarmie pompy kondensatu [%].",
        "description_en": "Fan efficiency after pump condensate alarm [%].",
        "description_de": "Fan efficiency after pump condensate alarm [%].",
        "min": 5,
        "max": 100,
        "default": 20,
        "unit": "%"
      },
      {
        "offset": 13,
        "name": "PumpcAlarmTimeX",
        "description": "Czas X alarmu pompy kondensatu [s]. Krok 5.",
        "description_en": "Condensate pump alarm time X [s]. Step 5.",
        "description_de": "Condensate pump alarm time X [s]. Step 5.",
        "min": 15,
        "max": 300,
        "default": 15,
        "unit": "s"
      },
      {
        "offset": 14,
        "name": "PumpcAlarmTimeY",
        "description": "Czas Y alarmu pompy kondensatu [s]. Krok 15.",
        "description_en": "Condensate pump alarm time Y [s]. Step 15.",
        "description_de": "Condensate pump alarm time Y [s]. Step 15.",
        "min": 15,
        "max": 2100,
        "default": 480,
        "unit": "s"
      }
    ],
    "holding_registers_single": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy urządzenia — sterowany przez BMS.",
        "description_en": "Device work mode — controlled by BMS.",
        "description_de": "Device work mode — controlled by BMS.",
        "default": 1,
        "values": {
          "0": "NOT_SET — nie ustawiono",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HEAT_AUTO — grzanie automatyczne",
          "3": "WM_HEAT_MANUAL — grzanie ręczne",
          "4": "WM_COOL_AUTO — chłodzenie automatyczne",
          "5": "WM_COOL_MANUAL — chłodzenie ręczne",
          "6": "WM_VENTILATION — wentylacja"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT_AUTO — automatic heating",
          "3": "WM_HEAT_MANUAL — manual heating",
          "4": "WM_COOL_AUTO — automatic cooling",
          "5": "WM_COOL_MANUAL — manual cooling",
          "6": "WM_VENTILATION — ventilation"
        },
        "values_de": {
          "0": "NOT_SET",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT_AUTO — automatic heating",
          "3": "WM_HEAT_MANUAL — manual heating",
          "4": "WM_COOL_AUTO — automatic cooling",
          "5": "WM_COOL_MANUAL — manual cooling",
          "6": "WM_VENTILATION — ventilation"
        }
      },
      {
        "offset": 5,
        "name": "AntifreezeWarehouseON",
        "description": "Włączenie/wyłączenie ochrony przeciwzamrożeniowej.",
        "description_en": "Antifreeze work mode enable/disable.",
        "description_de": "Antifreeze work mode enable/disable.",
        "default": 2,
        "values": {
          "0": "NOT_SET — nie ustawiono",
          "1": "ON_1 — włączona",
          "2": "OFF_2 — wyłączona"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "ON_1 — enabled",
          "2": "OFF_2 — disabled"
        },
        "values_de": {
          "0": "NOT_SET",
          "1": "ON_1 — enabled",
          "2": "OFF_2 — disabled"
        }
      },
      {
        "offset": 6,
        "name": "AntifreezeWarehouseTempRef",
        "description": "Temperatura progowa aktywacji ochrony przeciwzamrożeniowej [°C×0,1].",
        "description_en": "Target temperature to enable antifreeze [°C×0.1].",
        "description_de": "Target temperature to enable antifreeze [°C×0.1].",
        "min": 50,
        "max": 150,
        "default": 100,
        "unit": "°C×0.1"
      },
      {
        "offset": 7,
        "name": "FanEffRef",
        "description": "Nastawa wydajności wentylatora EC [%].",
        "description_en": "Fan efficiency setpoint [%].",
        "description_de": "Fan efficiency setpoint [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 8,
        "name": "TRef",
        "description": "Temperatura zadana [°C×0,1].",
        "description_en": "Target temperature [°C×0.1].",
        "description_de": "Target temperature [°C×0.1].",
        "min": 50,
        "max": 450,
        "default": 250,
        "unit": "°C×0.1"
      },
      {
        "offset": 9,
        "name": "TLeadVal",
        "description": "Wartość wiodącego czujnika temperatury przesyłana przez Modbus [°C×0,1].",
        "description_en": "Lead temperature sensor value transmitted via Modbus [°C×0.1].",
        "description_de": "Lead temperature sensor value transmitted via Modbus [°C×0.1].",
        "min": -600,
        "max": 600,
        "default": 251,
        "unit": "°C×0.1"
      },
      {
        "offset": 10,
        "name": "TLeadSensorSelect",
        "description": "Wybór wiodącego czujnika temperatury.",
        "description_en": "Lead sensor selection.",
        "description_de": "Lead sensor selection.",
        "default": 3,
        "values": {
          "0": "NOT_SET — nie ustawiono",
          "1": "TLST_LEAD — wartość z Modbus (TLeadVal)",
          "2": "TLST_T3 — tylko odczyt",
          "3": "TLST_T4 — czujnik T4 (temperatura pomieszczenia)"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "TLST_LEAD — value via Modbus (TLeadVal)",
          "2": "TLST_T3 — read only",
          "3": "TLST_T4 — T4 sensor (room temperature)"
        },
        "values_de": {
          "0": "NOT_SET",
          "1": "TLST_LEAD — value via Modbus (TLeadVal)",
          "2": "TLST_T3 — read only",
          "3": "TLST_T4 — T4 sensor (room temperature)"
        }
      },
      {
        "offset": 11,
        "name": "DestModeForce",
        "description": "Wymuszenie trybu destratyfikacji.",
        "description_en": "Forcing destratification mode.",
        "description_de": "Forcing destratification mode.",
        "default": 1,
        "values": {
          "0": "NOT_SET — nie ustawiono",
          "1": "OFF_1 — wymuś wyłączenie",
          "2": "ON_2 — wymuś włączenie"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "OFF_1 — force off",
          "2": "ON_2 — force on"
        },
        "values_de": {
          "0": "NOT_SET",
          "1": "OFF_1 — force off",
          "2": "ON_2 — force on"
        }
      },
      {
        "offset": 12,
        "name": "DestMode",
        "description": "Tryb pracy destratyfikacji.",
        "description_en": "Destratification work mode.",
        "description_de": "Destratification work mode.",
        "default": 1,
        "values": {
          "0": "NOT_SET — nie ustawiono",
          "1": "OFF_1 — wyłączona",
          "2": "DEST_MD_AUTO_DEPEND — tryb AUTO zależny",
          "3": "DEST_MD_AUTO_INDEPEND — tryb AUTO niezależny",
          "4": "DEST_MD_THERMO — tryb termostatyczny"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "OFF_1 — disabled",
          "2": "DEST_MD_AUTO_DEPEND — AUTO dependent mode",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO independent mode",
          "4": "DEST_MD_THERMO — thermostatic mode"
        },
        "values_de": {
          "0": "NOT_SET",
          "1": "OFF_1 — disabled",
          "2": "DEST_MD_AUTO_DEPEND — AUTO dependent mode",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO independent mode",
          "4": "DEST_MD_THERMO — thermostatic mode"
        }
      },
      {
        "offset": 13,
        "name": "DestTempRef",
        "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1].",
        "description_en": "Target value for destratification mode [K×0.1].",
        "description_de": "Target value for destratification mode [K×0.1].",
        "min": 0,
        "max": 100,
        "default": 50,
        "unit": "K×0.1"
      },
      {
        "offset": 15,
        "name": "ModeAutoFanEffRefMin",
        "description": "Minimalna wydajność wentylatora w trybie AUTO [%].",
        "description_en": "Minimal fan efficiency in AUTO mode [%].",
        "description_de": "Minimal fan efficiency in AUTO mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 16,
        "name": "ModeAutoFanEffRefMax",
        "description": "Maksymalna wydajność wentylatora w trybie AUTO [%].",
        "description_en": "Maximal fan efficiency in AUTO mode [%].",
        "description_de": "Maximal fan efficiency in AUTO mode [%].",
        "min": 0,
        "max": 100,
        "default": 100,
        "unit": "%"
      },
      {
        "offset": 17,
        "name": "ModeManualFanEffRef",
        "description": "Wydajność wentylatora po osiągnięciu temp. zadanej w trybie MANUAL [%].",
        "description_en": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
        "description_de": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 18,
        "name": "PumpcFanEffRef",
        "description": "Wydajność wentylatora po alarmie pompy kondensatu [%].",
        "description_en": "Fan efficiency after pump condensate alarm [%].",
        "description_de": "Fan efficiency after pump condensate alarm [%].",
        "min": 5,
        "max": 100,
        "default": 20,
        "unit": "%"
      },
      {
        "offset": 19,
        "name": "PumpcAlarmTimeX",
        "description": "Czas X alarmu pompy kondensatu [s]. Krok 5.",
        "description_en": "Condensate pump alarm time X [s]. Step 5.",
        "description_de": "Condensate pump alarm time X [s]. Step 5.",
        "min": 15,
        "max": 300,
        "default": 15,
        "unit": "s"
      },
      {
        "offset": 20,
        "name": "PumpcAlarmTimeY",
        "description": "Czas Y alarmu pompy kondensatu [s]. Krok 15.",
        "description_en": "Condensate pump alarm time Y [s]. Step 15.",
        "description_de": "Condensate pump alarm time Y [s]. Step 15.",
        "min": 15,
        "max": 2100,
        "default": 480,
        "unit": "s"
      },
      {
        "offset": 21,
        "name": "PumpcAlarmRst",
        "description": "Reset alarmu pompy kondensatu.",
        "description_en": "Condensate pump alarm reset.",
        "description_de": "Condensate pump alarm reset.",
        "values": {
          "0": "OFF_0 — wyłączony",
          "1": "ON_1 — reset aktywny"
        },
        "values_en": {
          "0": "OFF_0 — disabled",
          "1": "ON_1 — reset active"
        },
        "values_de": {
          "0": "OFF_0 — disabled",
          "1": "ON_1 — reset active"
        }
      }
    ],
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy urządzenia w trybie Zone.",
        "description_en": "Device work mode in Zone mode.",
        "description_de": "Device work mode in Zone mode.",
        "default": 2,
        "values": {
          "0": "NOT_SET — nie ustawiono",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HEAT_AUTO — grzanie automatyczne",
          "3": "WM_HEAT_MANUAL — grzanie ręczne",
          "4": "WM_COOL_AUTO — chłodzenie automatyczne",
          "5": "WM_COOL_MANUAL — chłodzenie ręczne",
          "6": "WM_VENTILATION — wentylacja"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT_AUTO — automatic heating",
          "3": "WM_HEAT_MANUAL — manual heating",
          "4": "WM_COOL_AUTO — automatic cooling",
          "5": "WM_COOL_MANUAL — manual cooling",
          "6": "WM_VENTILATION — ventilation"
        },
        "values_de": {
          "0": "NOT_SET",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT_AUTO — automatic heating",
          "3": "WM_HEAT_MANUAL — manual heating",
          "4": "WM_COOL_AUTO — automatic cooling",
          "5": "WM_COOL_MANUAL — manual cooling",
          "6": "WM_VENTILATION — ventilation"
        }
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "description": "Nastawa wydajności wentylatora EC [%].",
        "description_en": "Fan efficiency setpoint [%].",
        "description_de": "Fan efficiency setpoint [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 6,
        "name": "DestEnable",
        "description": "Wymuszenie trybu destratyfikacji.",
        "description_en": "Forcing destratification mode.",
        "description_de": "Forcing destratification mode.",
        "default": 1,
        "values": {
          "0": "NOT_SET — nie ustawiono",
          "1": "OFF_1 — wyłączone",
          "2": "ON_2 — włączone"
        },
        "values_en": {
          "0": "NOT_SET",
          "1": "OFF_1 — disabled",
          "2": "ON_2 — enabled"
        },
        "values_de": {
          "0": "NOT_SET",
          "1": "OFF_1 — disabled",
          "2": "ON_2 — enabled"
        }
      },
      {
        "offset": 7,
        "name": "DestTempRef",
        "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1].",
        "description_en": "Target value for destratification mode [K×0.1].",
        "description_de": "Target value for destratification mode [K×0.1].",
        "min": 0,
        "max": 100,
        "default": 50,
        "unit": "K×0.1"
      },
      {
        "offset": 9,
        "name": "ModeAutoFanEffRefMin",
        "description": "Minimalna wydajność wentylatora w trybie AUTO [%].",
        "description_en": "Minimal fan efficiency in AUTO mode [%].",
        "description_de": "Minimal fan efficiency in AUTO mode [%].",
        "min": 0,
        "max": 100,
        "default": 30,
        "unit": "%"
      },
      {
        "offset": 10,
        "name": "ModeAutoFanEffRefMax",
        "description": "Maksymalna wydajność wentylatora w trybie AUTO [%].",
        "description_en": "Maximal fan efficiency in AUTO mode [%].",
        "description_de": "Maximal fan efficiency in AUTO mode [%].",
        "min": 0,
        "max": 100,
        "default": 100,
        "unit": "%"
      },
      {
        "offset": 11,
        "name": "ModeManualFanEffRef",
        "description": "Wydajność wentylatora po osiągnięciu temp. zadanej w trybie MANUAL [%].",
        "description_en": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
        "description_de": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 12,
        "name": "PumpcFanEffRef",
        "description": "Wydajność wentylatora po alarmie pompy kondensatu [%].",
        "description_en": "Fan efficiency after pump condensate alarm [%].",
        "description_de": "Fan efficiency after pump condensate alarm [%].",
        "min": 5,
        "max": 100,
        "default": 20,
        "unit": "%"
      },
      {
        "offset": 13,
        "name": "PumpcAlarmTimeX",
        "description": "Czas X alarmu pompy kondensatu [s]. Krok 5.",
        "description_en": "Condensate pump alarm time X [s]. Step 5.",
        "description_de": "Condensate pump alarm time X [s]. Step 5.",
        "min": 15,
        "max": 300,
        "default": 15,
        "unit": "s"
      },
      {
        "offset": 14,
        "name": "PumpcAlarmTimeY",
        "description": "Czas Y alarmu pompy kondensatu [s]. Krok 15.",
        "description_en": "Condensate pump alarm time Y [s]. Step 15.",
        "description_de": "Condensate pump alarm time Y [s]. Step 15.",
        "min": 15,
        "max": 2100,
        "default": 480,
        "unit": "s"
      }
    ]
  }
};
