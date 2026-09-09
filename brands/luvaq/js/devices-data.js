const DEVICES_DATA = {
  "OXEN (DRV OXEN)": {
    "name": "OXEN (DRV OXEN)",
    "description": "Rekuperator OXEN",
    "group_priority": 1,
    "input_registers": [
      {
        "offset": 0,
        "name": "Status1",
        "description": "Rejestr statusu nr 1 (bitowy).",
        "description_en": "Status register 1 (bitfield)."
      },
      {
        "offset": 2,
        "name": "T1",
        "description": "Temperatura powietrza nawiewanego (czujnik T1).",
        "description_en": "Supply air temperature (T1 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 3,
        "name": "T2",
        "description": "Temperatura powietrza przy wentylatorze wyciągowym (czujnik T2).",
        "description_en": "Air temperature at exhaust fan (T2 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 4,
        "name": "T3",
        "description": "Temperatura powietrza za wymiennikiem wodnym (czujnik T3).",
        "description_en": "Air temperature after water heat exchanger (T3 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura powietrza powrotnego / pomieszczenia (czujnik T4).",
        "description_en": "Return air / room temperature (T4 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 6,
        "name": "T5",
        "description": "Temperatura wymiennika wodnego (czujnik T5).",
        "description_en": "Heat exchanger water temperature (T5 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 7,
        "name": "Outputs",
        "description": "Stan wyjść sterownika.",
        "description_en": "Controller output states."
      },
      {
        "offset": 8,
        "name": "Inputs",
        "description": "Stan wejść sterownika (wejścia beznap. i przełączniki).",
        "description_en": "Controller input states (volt-free inputs and switches)."
      },
      {
        "offset": 9,
        "name": "FilterWorkTime",
        "description": "Czas pracy filtra.",
        "description_en": "Filter operating time.",
        "min": 0,
        "max": 65534,
        "unit": "x5 min"
      },
      {
        "offset": 10,
        "name": "FansEff_1",
        "description": "Wydajność wentylatorów grupy I — nawiew [%].",
        "description_en": "Supply fan group I capacity [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 11,
        "name": "FansEff_2",
        "description": "Wydajność wentylatorów grupy II — wyciąg [%].",
        "description_en": "Exhaust fan group II capacity [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 12,
        "name": "OxenElectricHeaterPTCPOwer",
        "values": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        },
        "values_en": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        },
        "description": "Status mocy nagrzewnicy elektrycznej (odczyt aktualnego stopnia PTC).",
        "description_en": "Electric heater power status (current PTC stage read)."
      },
      {
        "offset": 13,
        "name": "OxenThermalContactState",
        "values": {
          "1": "OFF",
          "2": "ON"
        },
        "values_en": {
          "1": "OFF",
          "2": "ON"
        },
        "description": "Stan zabezpieczenia termicznego.",
        "description_en": "Thermal protection contact state."
      }
    ],
    "holding_registers_single": [
      {
        "offset": 0,
        "name": "FanEffRef1",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora grupy I — nawiew (0–100%).",
        "description_en": "Supply fan group I capacity (0–100%)."
      },
      {
        "offset": 1,
        "name": "FanEffRef2",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora grupy II — wyciąg (0–100%).",
        "description_en": "Exhaust fan group II capacity (0–100%)."
      },
      {
        "offset": 2,
        "name": "OxenState",
        "values": {
          "0": "OFF",
          "1": "ON"
        },
        "values_en": {
          "0": "OFF",
          "1": "ON"
        },
        "description": "Stan pracy centrali wentylacyjnej OXEN.",
        "description_en": "OXEN ventilation unit operating state."
      },
      {
        "offset": 3,
        "name": "OxenMode",
        "values": {
          "0": "OXEN_MD_AUTO — automatyczny (automatyczna regulacja bypass)",
          "1": "OXEN_MD_WINTER — tryb zimowy (bypass wyłączony)",
          "2": "OXEN_MD_SUMMER — tryb letni (bypass włączony)"
        },
        "values_en": {
          "0": "OXEN_MD_AUTO — automatic (automatic bypass control)",
          "1": "OXEN_MD_WINTER — winter mode (bypass off)",
          "2": "OXEN_MD_SUMMER — summer mode (bypass on)"
        },
        "description": "Tryb pracy centrali OXEN.",
        "description_en": "OXEN unit operating mode."
      },
      {
        "offset": 4,
        "name": "FilterMaxWorkTime",
        "min": 100,
        "max": 4000,
        "description": "Maksymalny czas pracy filtrów.",
        "description_en": "Maximum filter operating time."
      },
      {
        "offset": 6,
        "name": "T3LeadSensorOffset",
        "min": -100,
        "max": 100,
        "unit": "x0.1 °C",
        "description": "Offset czujnika wiodącego (skalowanie x0.1: zakres –10.0°C do 10.0°C).",
        "description_en": "Lead sensor offset (scale ×0.1: range –10.0 °C to 10.0 °C)."
      },
      {
        "offset": 7,
        "name": "WorkMode",
        "values": {
          "1": "WM_AUTO_OXEN_EL — tryb automatyczny z nagrzewnicą elektryczną",
          "2": "WM_MANUAL_OXEN_EL — tryb ręczny z nagrzewnicą elektryczną"
        },
        "values_en": {
          "1": "WM_AUTO_OXEN_EL — automatic mode with electric heater",
          "2": "WM_MANUAL_OXEN_EL — manual mode with electric heater"
        },
        "description": "Tryb grzania.",
        "description_en": "Heating mode."
      },
      {
        "offset": 8,
        "name": "OxenElectricHeaterPTCPOwer",
        "values": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        },
        "values_en": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        },
        "description": "Moc nagrzewnicy elektrycznej.",
        "description_en": "Electric heater power."
      },
      {
        "offset": 9,
        "name": "ExternalInputTH1FanRef1",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora grupy I dla wejścia EXT TH1.",
        "description_en": "Fan group I capacity for external input EXT TH1."
      },
      {
        "offset": 10,
        "name": "ExternalInputTH2FanRef1",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora grupy I dla wejścia EXT TH2.",
        "description_en": "Fan group I capacity for external input EXT TH2."
      },
      {
        "offset": 11,
        "name": "ExternalInputTH1FanRef2",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora grupy II dla wejścia EXT TH1.",
        "description_en": "Fan group II capacity for external input EXT TH1."
      },
      {
        "offset": 12,
        "name": "ExternalInputTH2FanRef2",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora grupy II dla wejścia EXT TH2.",
        "description_en": "Fan group II capacity for external input EXT TH2."
      },
      {
        "offset": 14,
        "name": "OxenElectricHeaterPTCPOwer_ref",
        "values": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        },
        "values_en": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        },
        "description": "Moc nagrzewnicy elektrycznej (zapis setpoint).",
        "description_en": "Electric heater power (write setpoint)."
      }
    ],
    "holding_registers_group": [
      {
        "offset": 2,
        "name": "FanEffRef_1",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator EC — wentylatory nawiewne (grupa I), płynna regulacja 0–100%",
        "description_en": "EC fan — supply fans (group I), continuous regulation 0–100%"
      },
      {
        "offset": 3,
        "name": "FanEffRef_2",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator EC — wentylatory wywiewne (grupa II), płynna regulacja 0–100%",
        "description_en": "EC fan — exhaust fans (group II), continuous regulation 0–100%"
      },
      {
        "offset": 5,
        "name": "OxenMode",
        "values": {
          "0": "OXEN_MD_AUTO — automatyczny (automatyczna regulacja bypass)",
          "1": "OXEN_MD_WINTER — tryb zimowy (bypass wyłączony)",
          "2": "OXEN_MD_SUMMER — tryb letni (bypass włączony)"
        },
        "values_en": {
          "0": "OXEN_MD_AUTO — automatic (automatic bypass control)",
          "1": "OXEN_MD_WINTER — winter mode (bypass off)",
          "2": "OXEN_MD_SUMMER — summer mode (bypass on)"
        },
        "description": "Tryb pracy centrali OXEN: AUTO (automatyczna regulacja bypass), WINTER (bypass wyłączony) lub SUMMER (bypass włączony).",
        "description_en": "OXEN unit operating mode: AUTO (automatic bypass control), WINTER (bypass off) or SUMMER (bypass on)."
      },
      {
        "offset": 6,
        "name": "TempRef",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana centrali OXEN (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybie automatycznym.",
        "description_en": "OXEN unit temperature setpoint (x0.1 degC). The controller maintains this temperature in automatic mode."
      },
      {
        "offset": 11,
        "name": "OxenElectricHeaterPTCPOwer",
        "values": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        },
        "values_en": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        },
        "description": "Moc nagrzewnicy elektrycznej (sterowanie grupą).",
        "description_en": "Electric heater power (group control)."
      }
    ],
    "description_en": "OXEN heat recovery unit",
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "FansEffRef_1",
        "description": "Wydajność wentylatorów grupy I (nawiew) [%]. Uwaga: FansEffRef_1 = FansEffRef_2.",
        "description_en": "Fan efficiency setting group I (supply fans) [%]. Note: FansEffRef_1 = FansEffRef_2.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 5,
        "name": "FansEffRef_2",
        "description": "Wydajność wentylatorów grupy II (wywiew) [%].",
        "description_en": "Fan efficiency setting group II (exhaust fans) [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 6,
        "name": "OxenState",
        "description": "Stan pracy rekuperatora.",
        "description_en": "Work status.",
        "values": {
          "0": "OXEN_ST_OFF — wyłączony",
          "1": "OXEN_ST_ECO — włączony (ECO)"
        },
        "values_en": {
          "0": "OXEN_ST_OFF — disabled",
          "1": "OXEN_ST_ECO — enabled"
        }
      },
      {
        "offset": 7,
        "name": "OxenMode",
        "description": "Tryb pracy (bypass).",
        "description_en": "Work mode (bypass).",
        "values": {
          "0": "OXEN_MD_AUTO — regulacja automatyczna",
          "1": "OXEN_MD_WINTER — tryb zimowy (bypass off)",
          "2": "OXEN_MD_SUMMER — tryb letni (bypass on)"
        },
        "values_en": {
          "0": "OXEN_MD_AUTO — automatic",
          "1": "OXEN_MD_WINTER — winter (bypass off)",
          "2": "OXEN_MD_SUMMER — summer (bypass on)"
        }
      },
      {
        "offset": 8,
        "name": "FilterMaxWorkTime",
        "description": "Czas pracy filtra do aktywacji alarmu [h].",
        "description_en": "Time after which the filter alarm will activate [h].",
        "min": 100,
        "max": 4000,
        "default": 4000,
        "unit": "h"
      },
      {
        "offset": 9,
        "name": "TleadSensorSelectSupply",
        "description": "Wybór czujnika wiodącego (zasilanie).",
        "description_en": "Leading sensor select (supply).",
        "values": {
          "0": "TLST_ZONE — czujnik strefy",
          "2": "TLST_T3 — czujnik T3 (tylko odczyt)"
        },
        "values_en": {
          "0": "TLST_ZONE — zone sensor",
          "2": "TLST_T3 — read only"
        }
      },
      {
        "offset": 10,
        "name": "T3LeadSensorOffset",
        "description": "Korekcja odczytu czujnika T3 [°C×0,1].",
        "description_en": "Temperature sensor T3 offset [°C×0.1].",
        "min": -100,
        "max": 100,
        "unit": "°C×0.1"
      },
      {
        "offset": 11,
        "name": "ExternalInputTH1FanRef1",
        "description": "Wydajność wentylatorów grupy I dla sygnału EXT TH1 [%].",
        "description_en": "Fan efficiency group I (supply fans) for EXT TH1 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 12,
        "name": "ExternalInputTH2FanRef1",
        "description": "Wydajność wentylatorów grupy I dla sygnału EXT TH2 [%].",
        "description_en": "Fan efficiency group I (supply fans) for EXT TH2 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 13,
        "name": "ExternalInputTH1FanRef2",
        "description": "Wydajność wentylatorów grupy II dla sygnału EXT TH1 [%].",
        "description_en": "Fan efficiency group II (exhaust fans) for EXT TH1 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 14,
        "name": "ExternalInputTH2FanRef2",
        "description": "Wydajność wentylatorów grupy II dla sygnału EXT TH2 [%].",
        "description_en": "Fan efficiency group II (exhaust fans) for EXT TH2 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      }
    ]
  },
  "LEO KM (DRV KM)": {
    "name": "LEO KM (DRV KM)",
    "description": "Centrala wentylacyjna z klapą mieszającą",
    "group_priority": 2,
    "input_registers": [
      {
        "offset": 4,
        "name": "T1",
        "description": "Temperatura powietrza świeżego (czujnik T1).",
        "description_en": "Fresh air temperature (T1 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 5,
        "name": "T3",
        "description": "Temperatura czujnika T3 (powietrze za wymiennikiem wodnym).",
        "description_en": "T3 sensor temperature (air after water heat exchanger).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 6,
        "name": "T4",
        "description": "Temperatura powietrza przed wymiennikiem (czujnik T4).",
        "description_en": "Air temperature before heat exchanger (T4 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 7,
        "name": "T5",
        "description": "Temperatura wody na wymienniku (czujnik T5).",
        "description_en": "Heat exchanger water temperature (T5 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 8,
        "name": "ExternalGasDetectTH1",
        "description": "Sygnał zewnętrznego czujnika gazu — próg pierwszy.",
        "description_en": "External gas sensor signal — first threshold.",
        "values": {
          "0": "Stężenie poniżej progu",
          "1": "Stężenie powyżej progu (ALARM)"
        },
        "values_en": {
          "0": "Concentration below threshold",
          "1": "Concentration exceeds threshold (ALARM)"
        }
      },
      {
        "offset": 9,
        "name": "ExternalGasDetectTH2",
        "description": "Sygnał zewnętrznego czujnika gazu — próg drugi.",
        "description_en": "External gas sensor signal — second threshold.",
        "values": {
          "0": "Stężenie poniżej progu",
          "1": "Stężenie powyżej progu (ALARM)"
        },
        "values_en": {
          "0": "Concentration below threshold",
          "1": "Concentration exceeds threshold (ALARM)"
        }
      },
      {
        "offset": 10,
        "name": "ExternalGasDetectVal",
        "description": "Stężenie gazu — wejście 0–10V DC.",
        "description_en": "Gas concentration — 0–10V DC input.",
        "min": 0,
        "max": 100,
        "unit": "x0.1 V (0–10 V DC)"
      },
      {
        "offset": 11,
        "name": "FanRoofTK",
        "description": "Sygnał TK z wentylatora dachowego.",
        "description_en": "TK signal from roof fan.",
        "values": {
          "1": "Temperatura poniżej limitu",
          "2": "Temperatura powyżej limitu (ALARM)"
        },
        "values_en": {
          "1": "Temperature below safe limit",
          "2": "Temperature above safe limit (ALARM)"
        }
      },
      {
        "offset": 12,
        "name": "FanEff",
        "description": "Wydajność wentylatora EC lub AC (3-biegowy).",
        "description_en": "EC or AC fan capacity (3-speed).",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 13,
        "name": "FanRoofEff",
        "description": "Wydajność wentylatora dachowego.",
        "description_en": "Roof fan capacity.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 14,
        "name": "DamperLevel",
        "description": "Aktualna pozycja klapy.",
        "description_en": "Current damper position.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 15,
        "name": "DamperForceState",
        "description": "Stan wymuszenia pozycji klapy.",
        "description_en": "Damper forcing state.",
        "values": {
          "1": "Temp >= DamperForceTempRef",
          "2": "Temp < DamperForceTempRef"
        },
        "values_en": {
          "1": "Temp >= DamperForceTempRef",
          "2": "Temp < DamperForceTempRef"
        }
      },
      {
        "offset": 16,
        "name": "AntiFreezeState",
        "description": "Stan ochrony przeciwzamrożeniowej — 8 bitów.",
        "description_en": "Antifreeze protection state — 8 bits."
      },
      {
        "offset": 17,
        "name": "FilterWorkTime",
        "description": "Czas pracy filtra. Czas rzeczywisty = 5 × wartość [min].",
        "description_en": "Filter operating time. Actual value = 5 × register value [min].",
        "min": 0,
        "max": 65535,
        "unit": "x5 min"
      },
      {
        "offset": 18,
        "name": "FilterPressureSwitchState",
        "description": "Stan presostatu filtra.",
        "description_en": "Filter pressure switch state.",
        "values": {
          "0": "Niepodłączony",
          "1": "Podłączony — dobry stan",
          "2": "Podłączony — zabrudzony (WARNING)"
        },
        "values_en": {
          "0": "Not connected",
          "1": "Connected — good condition",
          "2": "Connected — bad condition (WARNING)"
        }
      },
      {
        "offset": 19,
        "name": "FanEcConnect",
        "description": "Status połączenia wentylatora EC.",
        "description_en": "EC fan connection status.",
        "values": {
          "1": "Niepodłączony (ALARM)",
          "2": "Podłączony"
        },
        "values_en": {
          "1": "Not connected (ALARM)",
          "2": "Connected"
        }
      },
      {
        "offset": 20,
        "name": "FuseState",
        "description": "Stan bezpiecznika wentylatorów EC/3V/dachowych (bity maskowane).",
        "description_en": "Fan fuse state (EC/3V/roof fans, masked bits).",
        "values": {
          "0": "(tylko odczyt)",
          "1": "Sprawny",
          "2": "Uszkodzony (ALARM)"
        },
        "values_en": {
          "0": "(read only)",
          "1": "Working",
          "2": "Blown (ALARM)"
        }
      },
      {
        "offset": 21,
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
          "2": "WM_HT — tryb grzania",
          "3": "WM_COOL — tryb chłodzenia",
          "4": "WM_VENT — wentylacja"
        },
        "values_en": {
          "0": "WM_NS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_HT — tryb grzania",
          "3": "WM_COOL — tryb chłodzenia",
          "4": "WM_VENT — ventilation"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
      },
      {
        "offset": 5,
        "name": "AntiFreezeWareHouseOn",
        "values": {
          "1": "disable — wyłączony",
          "2": "enable — włączony"
        },
        "values_en": {
          "1": "disable — disabled",
          "2": "enable — enabled"
        },
        "description": "Włączenie/wyłączenie ochrony przeciwzamrożeniowej pomieszczenia. Gdy aktywna, urządzenie utrzymuje temperaturę powyżej progu AntifreezeWareHouseTempRef.",
        "description_en": "Enable/disable warehouse antifreeze protection. When active, the device maintains temperature above the AntifreezeWareHouseTempRef threshold."
      },
      {
        "offset": 6,
        "name": "AntifreezeWareHouseTempRef",
        "min": 50,
        "max": 150,
        "unit": "°C×0.1",
        "description": "Temperatura progowa ochrony przeciwzamrożeniowej pomieszczenia (x0,1 degC). Poniżej tej wartości aktywuje się grzanie zabezpieczające.",
        "description_en": "Warehouse antifreeze temperature threshold (x0.1 degC). Below this value, the protective heating is activated."
      },
      {
        "offset": 7,
        "name": "DamperForceMode",
        "values": {
          "0": "DAMPER_FMD_NS — tylko odczyt",
          "1": "DAMPER_FMD_OFF — wymuszanie wyłączone",
          "2": "DAMPER_FMD_ON — wymuszanie włączone (jeśli T1 < DamperForceTempRef)"
        },
        "values_en": {
          "0": "DAMPER_FMD_NS — read-only",
          "1": "DAMPER_FMD_OFF — forcing disabled",
          "2": "DAMPER_FMD_ON — forcing enabled (if T1 < DamperForceTempRef)"
        },
        "description": "Tryb wymuszenia pozycji przepustnicy powietrza. Gdy aktywny, przepustnica przyjmuje pozycję DamperForceLevelRef jeśli temperatura T1 < DamperForceTempRef.",
        "description_en": "Air damper position forcing mode. When active, the damper moves to DamperForceLevelRef position if temperature T1 < DamperForceTempRef."
      },
      {
        "offset": 8,
        "name": "DamperForceTempRef",
        "min": -100,
        "max": 150,
        "unit": "°C×0.1",
        "description": "Temperatura progowa (x0,1 degC) aktywująca wymuszenie pozycji przepustnicy. Gdy T1 spadnie poniżej tej wartości i DamperForceMode=ON, przepustnica przechodzi do pozycji DamperForceLevelRef.",
        "description_en": "Temperature threshold (x0.1 degC) that activates damper position forcing. When T1 falls below this value and DamperForceMode=ON, the damper moves to the DamperForceLevelRef position."
      },
      {
        "offset": 9,
        "name": "DamperForceLevelRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wymuszone położenie przepustnicy (%) aktywowane gdy T1 < DamperForceTempRef i DamperForceMode=ON.",
        "description_en": "Forced damper position (%) activated when T1 < DamperForceTempRef and DamperForceMode=ON."
      },
      {
        "offset": 10,
        "name": "DamperLevelRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Zadane otwarcie przepustnicy powietrza (%). Wartość docelowa w normalnym trybie pracy.",
        "description_en": "Air damper opening setpoint (%). Target value in normal operating mode."
      },
      {
        "offset": 11,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator EC: płynna regulacja 0–100%. Wentylator AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "EC fan: continuous regulation 0–100%. 3-speed AC fan: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 12,
        "name": "FanRoofForceEffRef",
        "min": -10,
        "max": 10,
        "unit": "%",
        "description": "Korekta prędkości wentylatora dachowego — wartość dodawana do aktualnej prędkości",
        "description_en": "Roof fan speed correction — value added to current speed"
      },
      {
        "offset": 13,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes."
      },
      {
        "offset": 14,
        "name": "TLeadVal",
        "min": -600,
        "max": 600,
        "unit": "°C×0.1",
        "description": "Wartość temperatury wiodącej podawana przez BMS przez Modbus (x0,1 degC). Aktywna gdy TLeadSensorSelect = TSL_TLEAD.",
        "description_en": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD."
      },
      {
        "offset": 15,
        "name": "TLeadSensorSelect",
        "values": {
          "0": "TSL_TNS — tylko odczyt",
          "1": "TSL_TLEAD — wartość przez Modbus (TLeadVal)",
          "3": "TSL_T4 — czujnik T4 (powietrze przed wymiennikiem)"
        },
        "values_en": {
          "0": "TSL_TNS — read-only",
          "1": "TSL_TLEAD — value via Modbus (TLeadVal)",
          "3": "TSL_T4 — T4 sensor (air before heat exchanger)"
        },
        "description": "Wybór źródła temperatury wiodącej używanej przez algorytm sterowania.",
        "description_en": "Selection of the lead temperature source used by the control algorithm."
      },
      {
        "offset": 16,
        "name": "FanRoofMode",
        "values": {
          "0": "FR_MD_NS — tylko odczyt",
          "1": "FR_MD_01 — zależny od pozycji klapy (DamperLevelRef) i nastawy wentylatora (FanEffRef)",
          "2": "FR_MD_02 — zależny wyłącznie od pozycji klapy (DamperLevelRef)"
        },
        "values_en": {
          "0": "FR_MD_NS — read-only",
          "1": "FR_MD_01 — dependent on damper position (DamperLevelRef) and fan setpoint (FanEffRef)",
          "2": "FR_MD_02 — dependent on damper position only (DamperLevelRef)"
        },
        "description": "Tryb pracy wentylatora dachowego/wywiewnego. Określa zależność pracy wentylatora od pozycji przepustnicy i nastawy.",
        "description_en": "Roof/exhaust fan operating mode. Defines the fan's dependency on damper position and setpoint."
      },
      {
        "offset": 17,
        "name": "FilterTimeCntRst",
        "values": {
          "0": "FLT_CNT_RST_NS — tylko odczyt (po resecie)",
          "1": "FLT_CNT_RST — reset licznika czasu filtra"
        },
        "values_en": {
          "0": "FLT_CNT_RST_NS — read-only (after reset)",
          "1": "FLT_CNT_RST — reset filter time counter"
        },
        "description": "Reset licznika czasu pracy filtra. Zapis wartości FLT_CNT_RST zeruje rejestr FilterWorkTime.",
        "description_en": "Filter operating time counter reset. Writing FLT_CNT_RST zeroes the FilterWorkTime register."
      },
      {
        "offset": 18,
        "name": "ThermostatModeState",
        "values": {
          "1": "THERMO_MD_ON — tryb termostatu włączony",
          "2": "THERMO_MD_OFF — tryb termostatu wyłączony"
        },
        "values_en": {
          "1": "THERMO_MD_ON — thermostat mode on",
          "2": "THERMO_MD_OFF — thermostat mode off"
        },
        "description": "Tryb pracy wentylatora z termostatem. Gdy włączony, wentylator sterowany jest przez termostat zamiast przez algorytm PID.",
        "description_en": "Fan thermostat operating mode. When enabled, the fan is controlled by the thermostat instead of the PID algorithm."
      },
      {
        "offset": 19,
        "name": "ThermostatModeFanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Prędkość wentylatora w trybie termostatu. EC: płynna 0–100%. AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1, 34–66=bieg 2, 67–100=bieg 3",
        "description_en": "Fan speed in thermostat mode. EC: continuous 0–100%. 3-speed AC fan: 0=off, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3"
      }
    ],
    "holding_registers_group": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "0": "WM_NS — tylko odczyt",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HT — tryb grzania",
          "3": "WM_COOL — tryb chłodzenia",
          "4": "WM_VENT — wentylacja"
        },
        "values_en": {
          "0": "WM_NS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_HT — tryb grzania",
          "3": "WM_COOL — tryb chłodzenia",
          "4": "WM_VENT — ventilation"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
      },
      {
        "offset": 5,
        "name": "DamperForceMode",
        "values": {
          "0": "DAMPER_FMD_NS — tylko odczyt",
          "1": "DAMPER_FMD_OFF — wymuszanie wyłączone",
          "2": "DAMPER_FMD_ON — wymuszanie włączone (jeśli T1 < DamperForceTempRef)"
        },
        "values_en": {
          "0": "DAMPER_FMD_NS — read-only",
          "1": "DAMPER_FMD_OFF — forcing disabled",
          "2": "DAMPER_FMD_ON — forcing enabled (if T1 < DamperForceTempRef)"
        },
        "description": "Tryb wymuszenia pozycji przepustnicy powietrza. Gdy aktywny, przepustnica przyjmuje pozycję DamperForceLevelRef jeśli temperatura T1 < DamperForceTempRef.",
        "description_en": "Air damper position forcing mode. When active, the damper moves to DamperForceLevelRef position if temperature T1 < DamperForceTempRef."
      },
      {
        "offset": 6,
        "name": "DamperForceTempRef",
        "min": -100,
        "max": 150,
        "unit": "°C×0.1",
        "description": "Temperatura progowa (x0,1 degC) aktywująca wymuszenie pozycji przepustnicy. Gdy T1 spadnie poniżej tej wartości i DamperForceMode=ON, przepustnica przechodzi do pozycji DamperForceLevelRef.",
        "description_en": "Temperature threshold (x0.1 degC) that activates damper position forcing. When T1 falls below this value and DamperForceMode=ON, the damper moves to the DamperForceLevelRef position."
      },
      {
        "offset": 7,
        "name": "DamperForceLevelRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wymuszone położenie przepustnicy (%) aktywowane gdy T1 < DamperForceTempRef i DamperForceMode=ON.",
        "description_en": "Forced damper position (%) activated when T1 < DamperForceTempRef and DamperForceMode=ON."
      },
      {
        "offset": 8,
        "name": "DamperLevelRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Zadane otwarcie przepustnicy powietrza (%). Wartość docelowa w normalnym trybie pracy.",
        "description_en": "Air damper opening setpoint (%). Target value in normal operating mode."
      },
      {
        "offset": 9,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator EC: płynna regulacja 0–100%. Wentylator AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "EC fan: continuous regulation 0–100%. 3-speed AC fan: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 10,
        "name": "FanRoofForceEffRef",
        "min": -10,
        "max": 10,
        "unit": "%",
        "description": "Korekta prędkości wentylatora dachowego — wartość dodawana do aktualnej prędkości",
        "description_en": "Roof fan speed correction — value added to current speed"
      },
      {
        "offset": 11,
        "name": "FanRoofMode",
        "values": {
          "0": "FR_MD_NS — tylko odczyt",
          "1": "FR_MD_01 — zależny od pozycji klapy (DamperLevelRef) i nastawy wentylatora (FanEffRef)",
          "2": "FR_MD_02 — zależny wyłącznie od pozycji klapy (DamperLevelRef)"
        },
        "values_en": {
          "0": "FR_MD_NS — read-only",
          "1": "FR_MD_01 — dependent on damper position (DamperLevelRef) and fan setpoint (FanEffRef)",
          "2": "FR_MD_02 — dependent on damper position only (DamperLevelRef)"
        },
        "description": "Tryb pracy wentylatora dachowego/wywiewnego. Określa zależność pracy wentylatora od pozycji przepustnicy i nastawy.",
        "description_en": "Roof/exhaust fan operating mode. Defines the fan's dependency on damper position and setpoint."
      },
      {
        "offset": 12,
        "name": "ThermostatModeState",
        "values": {
          "1": "THERMO_MD_ON — tryb termostatu włączony",
          "2": "THERMO_MD_OFF — tryb termostatu wyłączony"
        },
        "values_en": {
          "1": "THERMO_MD_ON — thermostat mode on",
          "2": "THERMO_MD_OFF — thermostat mode off"
        },
        "description": "Tryb pracy wentylatora z termostatem. Gdy włączony, wentylator sterowany jest przez termostat zamiast przez algorytm PID.",
        "description_en": "Fan thermostat operating mode. When enabled, the fan is controlled by the thermostat instead of the PID algorithm."
      },
      {
        "offset": 13,
        "name": "ThermostatModeFanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Prędkość wentylatora w trybie termostatu. EC: płynna 0–100%. AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1, 34–66=bieg 2, 67–100=bieg 3",
        "description_en": "Fan speed in thermostat mode. EC: continuous 0–100%. 3-speed AC fan: 0=off, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3"
      }
    ],
    "description_en": "Mixing chamber ventilation unit",
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy nagrzewnicy z komorą mieszania.",
        "description_en": "Work mode.",
        "values": {
          "0": "WM_NS — tylko odczyt",
          "1": "WM_OFF — wyłączone",
          "2": "WM_HT — grzanie",
          "3": "WM_COOL — chłodzenie",
          "4": "WM_VENT — wentylacja"
        },
        "values_en": {
          "0": "WM_NS — read only",
          "1": "WM_OFF — off",
          "2": "WM_HT — heat",
          "3": "WM_COOL — cool",
          "4": "WM_VENT — ventilation"
        }
      },
      {
        "offset": 5,
        "name": "DamperForceMode",
        "description": "Tryb wymuszenia klapy mieszania.",
        "description_en": "Damper forcing mode.",
        "values": {
          "0": "DAMPER_FMD_NS — tylko odczyt",
          "1": "DAMPER_FMD_OFF — wyłączone",
          "2": "DAMPER_FMD_ON — zależnie od temp. T1"
        },
        "values_en": {
          "0": "DAMPER_FMD_NS — read only",
          "1": "DAMPER_FMD_OFF — off",
          "2": "DAMPER_FMD_ON — depends on T1"
        }
      },
      {
        "offset": 6,
        "name": "DamperForceTempRef",
        "description": "Temperatura graniczna otwierania klapy w trybie wymuszenia [°C×0,1].",
        "description_en": "Target temperature to open damper in forcing mode [°C×0.1].",
        "min": -100,
        "max": 150,
        "unit": "°C×0.1"
      },
      {
        "offset": 7,
        "name": "DamperForceLevelRef",
        "description": "Pozycja klapy w trybie wymuszenia [%].",
        "description_en": "Damper position in forcing mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 8,
        "name": "DamperLevelRef",
        "description": "Pozycja klapy mieszania [%].",
        "description_en": "Damper position [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 9,
        "name": "FanEffRef",
        "description": "Wydajność wentylatora [%].",
        "description_en": "Fan efficiency setting [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 10,
        "name": "FanRoofForceEffRef",
        "description": "Wymuszenie wydajności wentylatora dachowego (dodawane do FanEffRef) [%].",
        "description_en": "Forcing fan roof efficiency (added to FanEffRef) [%].",
        "min": -100,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 11,
        "name": "FanRoofMode",
        "description": "Tryb pracy wentylatora dachowego.",
        "description_en": "Fan roof work mode.",
        "values": {
          "0": "FR_MD_NS — tylko odczyt",
          "1": "FR_MD_01 — zależnie od DamperLevelRef i FanEffRef",
          "2": "FR_MD_02 — zależnie od DamperLevelRef"
        },
        "values_en": {
          "0": "FR_MD_NS — read only",
          "1": "FR_MD_01 — depends on DamperLevelRef and FanEffRef",
          "2": "FR_MD_02 — depends on DamperLevelRef"
        }
      },
      {
        "offset": 12,
        "name": "ThermostatModeState",
        "description": "Tryb termostatyczny wentylatora.",
        "description_en": "Thermostatic mode.",
        "values": {
          "0": "Wyłączony",
          "1": "Włączony"
        },
        "values_en": {
          "0": "Off",
          "1": "On"
        }
      },
      {
        "offset": 13,
        "name": "ThermostatModeFanEffRef",
        "description": "Wydajność wentylatora w trybie termostatycznym [%].",
        "description_en": "Fan efficiency in thermostatic mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 14,
        "name": "TLeadSensorSelectSupply",
        "description": "Wybór czujnika wiodącego (zasilanie).",
        "description_en": "Leading sensor select (supply).",
        "values": {
          "0": "TLST_ZONE — czujnik strefy",
          "2": "TLST_T3 — czujnik T3"
        },
        "values_en": {
          "0": "TLST_ZONE — zone sensor",
          "2": "TLST_T3 — T3 sensor"
        }
      },
      {
        "offset": 15,
        "name": "T3LeadSensorOffset",
        "description": "Korekcja odczytu czujnika T3 [°C×0,1].",
        "description_en": "Temperature sensor T3 offset [°C×0.1].",
        "min": -100,
        "max": 100,
        "unit": "°C×0.1"
      },
      {
        "offset": 16,
        "name": "FilterMaxWorkTime",
        "description": "Czas pracy filtra do aktywacji alarmu [h].",
        "description_en": "Time after which the filter alarm will activate [h].",
        "min": 100,
        "max": 4000,
        "default": 4000,
        "unit": "h"
      },
      {
        "offset": 17,
        "name": "ExternalInputTH1FanRef",
        "description": "Wydajność wentylatora dla sygnału EXT TH1 [%].",
        "description_en": "Fan efficiency for EXT TH1 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 18,
        "name": "ExternalInputTH2FanRef",
        "description": "Wydajność wentylatora dla sygnału EXT TH2 [%].",
        "description_en": "Fan efficiency for EXT TH2 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 19,
        "name": "ExternalInputTH1DamperRef",
        "description": "Pozycja klapy dla sygnału EXT TH1 [%].",
        "description_en": "Damper position for EXT TH1 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 20,
        "name": "ExternalInputTH2DamperRef",
        "description": "Pozycja klapy dla sygnału EXT TH2 [%].",
        "description_en": "Damper position for EXT TH2 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      }
    ]
  },
  "ELIS (DRV ELIS)": {
    "name": "ELIS (DRV ELIS)",
    "description": "Kurtyna powietrzna ELIS",
    "group_priority": 3,
    "input_registers": [
      {
        "offset": 4,
        "name": "T3",
        "description": "Temperatura powietrza za wymiennikiem wodnym (czujnik T3).",
        "description_en": "Supply air temperature after water heat exchanger (T3 sensor).",
        "min": -350,
        "max": 350,
        "unit": "x0.1 °C"
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura powietrza przed wymiennikiem wodnym (czujnik T4).",
        "description_en": "Air temperature before water heat exchanger (T4 sensor).",
        "min": -350,
        "max": 350,
        "unit": "x0.1 °C"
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
        }
      },
      {
        "offset": 11,
        "name": "AntifreezeState",
        "description": "Stan ochrony przeciwzamrożeniowej — 8 bitów dla poszczególnych trybów.",
        "description_en": "Antifreeze protection state — 8 bits for individual modes."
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
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
      },
      {
        "offset": 5,
        "name": "CurtainFanSpeedRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator kurtyny AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "Curtain fan AC 3-speed: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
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
        "description_en": "Air curtain heating control — on/off/read-only. Defines the curtain heater state."
      },
      {
        "offset": 7,
        "name": "HeaterFanSpeedRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator nagrzewnicy AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "Heater fan AC 3-speed: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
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
        "description_en": "Unit heater heating control — on/off/read-only. Defines the main heater state."
      },
      {
        "offset": 10,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes."
      },
      {
        "offset": 11,
        "name": "TLeadVal",
        "min": -600,
        "max": 600,
        "unit": "°C×0.1",
        "description": "Wartość temperatury wiodącej podawana przez BMS przez Modbus (x0,1 degC). Aktywna gdy TLeadSensorSelect = TSL_TLEAD.",
        "description_en": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD."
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
        "description_en": "Selection of the lead temperature source used by the control algorithm."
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
        "description_en": "Curtain operating program — selects the forced state of switch SW3 (K1 / K2 / no override)."
      },
      {
        "offset": 14,
        "name": "CurtainFanIdleRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator kurtyny AC 3-biegowy (stand-by): 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "Curtain fan AC 3-speed (stand-by): 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 15,
        "name": "HeaterFanIdleRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator nagrzewnicy AC 3-biegowy (stand-by): 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "Heater fan AC 3-speed (stand-by): 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 16,
        "name": "FanIdleDelay",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description": "Opóźnienie stand-by wentylatora w sekundach; 65535 = nieskończone",
        "description_en": "Fan stand-by delay in seconds; 65535 = infinite"
      },
      {
        "offset": 17,
        "name": "ValveIdleDelay",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description": "Opóźnienie zaworu w trybie stand-by w sekundach; 65535 = nieskończone. Warunek: ValveIdleDelay < FanIdleDelay",
        "description_en": "Valve stand-by delay in seconds; 65535 = infinite. Constraint: ValveIdleDelay < FanIdleDelay"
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
        "description_en": "Enable/disable warehouse antifreeze protection. When active, the device maintains temperature above the AntifreezeWareHouseTempRef threshold."
      },
      {
        "offset": 19,
        "name": "AntifreezeWareHouseTempRef",
        "min": 50,
        "max": 150,
        "unit": "°C×0.1",
        "description": "Temperatura progowa ochrony przeciwzamrożeniowej pomieszczenia (x0,1 degC). Poniżej tej wartości aktywuje się grzanie zabezpieczające.",
        "description_en": "Warehouse antifreeze temperature threshold (x0.1 degC). Below this value, the protective heating is activated."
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
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
      },
      {
        "offset": 5,
        "name": "CurtainFanSpeedRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator kurtyny AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "Curtain fan AC 3-speed: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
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
        "description_en": "Air curtain heating control — on/off/read-only. Defines the curtain heater state."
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
        "description_en": "Air curtain door contact state. Defines whether the door is open or closed."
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
        "description_en": "Curtain operating program — selects the forced state of switch SW3 (K1 / K2 / no override)."
      },
      {
        "offset": 9,
        "name": "CurtainFanIdleRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator kurtyny AC 3-biegowy (stand-by): 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "Curtain fan AC 3-speed (stand-by): 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 10,
        "name": "FanIdleDelay",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description": "Opóźnienie stand-by wentylatora w sekundach; 65535 = nieskończone",
        "description_en": "Fan stand-by delay in seconds; 65535 = infinite"
      }
    ],
    "description_en": "ELIS air curtain",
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
        }
      },
      {
        "offset": 5,
        "name": "CurtainFanSpeedRef",
        "description": "Wymuszenie prędkości wentylatora kurtyny (3 biegi AC).",
        "description_en": "Forcing fan speed (S1, S2, S3). AC Fan - 3 steps.",
        "min": 0,
        "max": 100,
        "unit": "%"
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
        }
      },
      {
        "offset": 9,
        "name": "CurtainFanIdleRef",
        "description": "Prędkość wentylatora kurtyny w trybie czuwania.",
        "description_en": "Stand-by fan operation speed.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 10,
        "name": "FanIdleDelay",
        "description": "Opóźnienie włączenia wentylatora w trybie czuwania [s]. 65535 = bez końca.",
        "description_en": "Time delay of stand-by fan operation [s]. 65535 = infinite.",
        "min": 0,
        "max": 65535,
        "unit": "s"
      },
      {
        "offset": 11,
        "name": "ValveIdleDelay",
        "description": "Opóźnienie zamknięcia zaworu w trybie czuwania [s]. Warunek: ValveIdleDelay < FanIdleDelay.",
        "description_en": "Time delay of valve in stand-by fan operation [s]. Condition: ValveIdleDelay < FanIdleDelay.",
        "min": 0,
        "max": 65535,
        "unit": "s"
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
        }
      },
      {
        "offset": 13,
        "name": "AntifreezeWaterExchangerTempRef",
        "description": "Temperatura docelowa aktywacji ochrony przeciwzamrożeniowej wymiennika [°C×0,1].",
        "description_en": "Target temperature to enable water exchanger antifreeze [°C×0.1].",
        "min": 50,
        "max": 150,
        "unit": "°C×0.1"
      }
    ]
  },
  "ELIS AX (DRV AX)": {
    "name": "ELIS AX (DRV AX)",
    "description": "Kurtyna powietrzna ELIS AX (wielobiegowe wentylatory EC)",
    "group_priority": 4,
    "tbox_zone_only": true,
    "input_registers": [
      {
        "offset": 4,
        "name": "T1",
        "description": "Temperatura powietrza zewnętrznego (czujnik T1).",
        "description_en": "Outdoor air temperature (T1 sensor).",
        "min": -1500,
        "max": 2000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 5,
        "name": "T3",
        "description": "Temperatura powietrza za wymiennikiem wodnym (czujnik T3).",
        "description_en": "Supply air temperature after water heat exchanger (T3 sensor).",
        "min": -1500,
        "max": 2000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 6,
        "name": "T4",
        "description": "Temperatura w pomieszczeniu (czujnik T4).",
        "description_en": "Room temperature (T4 sensor).",
        "min": -1500,
        "max": 2000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 7,
        "name": "T5",
        "description": "Temperatura wymiennika wodnego — rura powrotna (czujnik T5).",
        "description_en": "Water heat exchanger return pipe temperature (T5 sensor).",
        "min": -1500,
        "max": 2000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 8,
        "name": "CurtainState1",
        "description": "Rejestr statusu sterownika — bity reprezentują aktywne funkcje i tryby pracy.",
        "description_en": "Controller status register — bits represent active functions and operating modes."
      },
      {
        "offset": 9,
        "name": "CurtainState2",
        "description": "Rozszerzenie rejestru statusu sterownika.",
        "description_en": "Controller status register extension."
      },
      {
        "offset": 10,
        "name": "CurtainState3",
        "description": "Rozszerzenie rejestru statusu sterownika.",
        "description_en": "Controller status register extension."
      },
      {
        "offset": 11,
        "name": "Fan1Speed",
        "description": "Rzeczywista prędkość wentylatora nawiewnego 1 [RPM].",
        "description_en": "Actual supply fan 1 speed [RPM].",
        "min": 0,
        "max": 5000,
        "unit": "RPM"
      },
      {
        "offset": 12,
        "name": "Fan2Speed",
        "description": "Rzeczywista prędkość wentylatora nawiewnego 2 [RPM].",
        "description_en": "Actual supply fan 2 speed [RPM].",
        "min": 0,
        "max": 5000,
        "unit": "RPM"
      },
      {
        "offset": 13,
        "name": "Fan3Speed",
        "description": "Rzeczywista prędkość wentylatora nawiewnego 3 [RPM].",
        "description_en": "Actual supply fan 3 speed [RPM].",
        "min": 0,
        "max": 5000,
        "unit": "RPM"
      },
      {
        "offset": 14,
        "name": "Fan4Speed",
        "description": "Rzeczywista prędkość wentylatora nawiewnego 4 [RPM].",
        "description_en": "Actual supply fan 4 speed [RPM].",
        "min": 0,
        "max": 5000,
        "unit": "RPM"
      },
      {
        "offset": 15,
        "name": "Fan5Speed",
        "description": "Rzeczywista prędkość wentylatora nawiewnego 5 [RPM].",
        "description_en": "Actual supply fan 5 speed [RPM].",
        "min": 0,
        "max": 5000,
        "unit": "RPM"
      },
      {
        "offset": 16,
        "name": "Fan6Speed",
        "description": "Rzeczywista prędkość wentylatora nawiewnego 6 [RPM].",
        "description_en": "Actual supply fan 6 speed [RPM].",
        "min": 0,
        "max": 5000,
        "unit": "RPM"
      },
      {
        "offset": 17,
        "name": "Fan7Speed",
        "description": "Rzeczywista prędkość wentylatora nawiewnego 7 [RPM].",
        "description_en": "Actual supply fan 7 speed [RPM].",
        "min": 0,
        "max": 5000,
        "unit": "RPM"
      },
      {
        "offset": 18,
        "name": "FilterWorkTime",
        "description": "Czas pracy filtra. Czas rzeczywisty = 5 × wartość [min].",
        "description_en": "Filter operating time. Actual value = 5 × register value [min].",
        "min": 0,
        "max": 65535,
        "unit": "x5 min"
      },
      {
        "offset": 19,
        "name": "ValveRelaysState",
        "description": "Aktualny status zaworu na stykach VALVE_RELAYS (L1, L2). 0=otwarty, 1=zamknięty.",
        "description_en": "Current valve status on VALVE_RELAYS contacts (L1, L2). 0=open, 1=closed.",
        "values": {
          "0": "IDLE — stand-by",
          "1": "OPEN — otwieranie",
          "2": "CLOSE — zamykanie"
        },
        "values_en": {
          "0": "IDLE — stand-by",
          "1": "OPEN — opening",
          "2": "CLOSE — closing"
        }
      },
      {
        "offset": 20,
        "name": "Valve0-10State",
        "description": "Aktualny status zaworu 0–10V.",
        "description_en": "Current 0–10V valve status.",
        "min": 0,
        "max": 100,
        "unit": "%"
      }
    ],
    "holding_registers_single": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "0": "OFF — urządzenie wyłączone",
          "1": "HEAT — tryb grzania",
          "2": "VENT — wentylacja",
          "3": "SMART — tryb automatyczny"
        },
        "values_en": {
          "0": "OFF — device off",
          "1": "HEAT — heating mode",
          "2": "VENT — ventilation",
          "3": "SMART — automatic mode"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
      },
      {
        "offset": 5,
        "name": "FanWorkMode",
        "values": {
          "0": "AUTO",
          "1": "MANUAL"
        },
        "description": "Tryb pracy wentylatora. Domyślnie MANUAL.",
        "description_en": "Fan operating mode. Default: MANUAL."
      },
      {
        "offset": 6,
        "name": "Program",
        "description": "Program pracy kurtyny (K1, K2...). Domyślnie K1.",
        "description_en": "Curtain operating program (K1, K2...). Default: K1."
      },
      {
        "offset": 7,
        "name": "FWM_ManualHeatVentRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora w trybie MANUAL (HEAT lub VENT). Domyślnie 50%.",
        "description_en": "Fan capacity in MANUAL mode (HEAT or VENT). Default: 50%."
      },
      {
        "offset": 8,
        "name": "FWM_StandbyRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora w trybie STANDBY. Domyślnie 20%.",
        "description_en": "Fan capacity in STANDBY mode. Default: 20%."
      },
      {
        "offset": 9,
        "name": "FWM_AutoHeatVentMin",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Minimalna wydajność wentylatora w trybie AUTO (HEAT/VENT). Warunek: Min < Max. Domyślnie 0%.",
        "description_en": "Minimum fan capacity in AUTO mode (HEAT/VENT). Constraint: Min < Max. Default: 0%."
      },
      {
        "offset": 10,
        "name": "FWM_AutoHeatVentMax",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Maksymalna wydajność wentylatora w trybie AUTO (HEAT/VENT). Warunek: Max > Min. Domyślnie 100%.",
        "description_en": "Maximum fan capacity in AUTO mode (HEAT/VENT). Constraint: Max > Min. Default: 100%."
      },
      {
        "offset": 11,
        "name": "EWM_HeatT3Ref",
        "min": 0,
        "max": 999,
        "unit": "×0.1°C",
        "description": "Temperatura zadana nawiewu dla trybu grzania (HEAT). Domyślnie 320 = 32.0°C.",
        "description_en": "Supply air setpoint temperature for HEAT mode. Default: 320 = 32.0°C."
      },
      {
        "offset": 12,
        "name": "EWM_HeatT5Max",
        "min": 0,
        "max": 999,
        "unit": "×0.1°C",
        "description": "Ograniczenie temperatury wody powrotnej dla trybu grzania. Domyślnie 320 = 32.0°C.",
        "description_en": "Return water temperature limit for HEAT mode. Default: 320 = 32.0°C."
      },
      {
        "offset": 13,
        "name": "EWM_HeatT5LimitMode",
        "values": {
          "1": "ON — aktywne",
          "2": "OFF — wyłączone"
        },
        "description": "Włącz/wyłącz ograniczenie temperatury wody powrotnej. Domyślnie OFF.",
        "description_en": "Enable/disable return water temperature limit. Default: OFF.",
        "values_en": {
          "1": "ON — active",
          "2": "OFF — disabled"
        }
      },
      {
        "offset": 14,
        "name": "PreheatT5Ref",
        "min": 0,
        "max": 999,
        "unit": "×0.1°C",
        "description": "Temperatura wody powrotnej po której włącza się wentylator (PREHEAT). Domyślnie 300 = 30.0°C.",
        "description_en": "Return water temperature (T5) threshold to start fan (PREHEAT). Default: 300 = 30.0°C."
      },
      {
        "offset": 15,
        "name": "StandbyFanIdleDelay",
        "min": 0,
        "max": 9999,
        "unit": "s",
        "description": "Opóźnienie pracy wentylatora w trybie STANDBY [s]. Domyślnie 300s. Warunek: ≥ StandbyValveIdleDelay.",
        "description_en": "Fan idle delay in STANDBY mode [s]. Default: 300s. Constraint: ≥ StandbyValveIdleDelay."
      },
      {
        "offset": 16,
        "name": "StandbyValveIdleDelay",
        "min": 0,
        "max": 9999,
        "unit": "s",
        "description": "Opóźnienie pracy zaworu w trybie STANDBY [s]. Domyślnie 300s. Warunek: ≤ StandbyFanIdleDelay.",
        "description_en": "Valve idle delay in STANDBY mode [s]. Default: 300s. Constraint: ≤ StandbyFanIdleDelay."
      },
      {
        "offset": 17,
        "name": "AntifreezeWareHouseOn",
        "values": {
          "1": "ON — aktywne",
          "2": "OFF — wyłączone"
        },
        "description": "Ochrona przeciwzamrożeniowa magazynu. Domyślnie OFF.",
        "description_en": "Warehouse antifreeze protection. Default: OFF.",
        "values_en": {
          "1": "ON — active",
          "2": "OFF — disabled"
        }
      },
      {
        "offset": 18,
        "name": "AntifreezeWareTempOn",
        "min": 0,
        "max": 999,
        "unit": "×0.1°C",
        "description": "Temperatura progowa aktywacji ochrony przeciwzamrożeniowej magazynu. Domyślnie 70 = 7.0°C.",
        "description_en": "Warehouse antifreeze activation temperature threshold. Default: 70 = 7.0°C."
      },
      {
        "offset": 19,
        "name": "AntifreezeWaterExchangeOn",
        "values": {
          "1": "ON — aktywne",
          "2": "OFF — wyłączone"
        },
        "description": "Ochrona przeciwzamrożeniowa wymiennika wodnego. Domyślnie ON.",
        "description_en": "Water heat exchanger antifreeze protection. Default: ON.",
        "values_en": {
          "1": "ON — active",
          "2": "OFF — disabled"
        }
      },
      {
        "offset": 20,
        "name": "AntifreezeWaterExchangeT3",
        "min": 0,
        "max": 999,
        "unit": "×0.1°C",
        "description": "Progowa temperatura nawiewu T3 dla aktywacji ochrony wymiennika. Domyślnie 70 = 7.0°C.",
        "description_en": "Supply air temperature (T3) threshold for exchanger antifreeze activation. Default: 70 = 7.0°C."
      },
      {
        "offset": 21,
        "name": "AntifreezeWaterExchangeT5",
        "min": 0,
        "max": 999,
        "unit": "×0.1°C",
        "description": "Progowa temperatura wody T5 dla aktywacji ochrony wymiennika. Domyślnie 70 = 7.0°C.",
        "description_en": "Water temperature (T5) threshold for exchanger antifreeze activation. Default: 70 = 7.0°C."
      },
      {
        "offset": 22,
        "name": "PreheatOnOff",
        "values": {
          "1": "ON",
          "2": "OFF"
        },
        "description": "Włącz/wyłącz podgrzewanie wstępne (PREHEAT). Domyślnie OFF.",
        "description_en": "Enable/disable preheat function. Default: OFF."
      },
      {
        "offset": 23,
        "name": "FilterMaxWorkTime",
        "description": "Kasowanie licznika czasu pracy filtra. Domyślnie OFF.",
        "description_en": "Reset filter operating time counter. Default: OFF."
      },
      {
        "offset": 24,
        "name": "DoorOpenFreqAlphaThreshold",
        "min": 0,
        "max": 100,
        "description": "Próg detekcji częstotliwości otwierania drzwi w trybie SMART. Domyślnie 60.",
        "description_en": "Door opening frequency detection threshold in SMART mode. Default: 60."
      },
      {
        "offset": 25,
        "name": "DoorOpenFreqTimePeriod",
        "unit": "s",
        "description": "Okres detekcji częstotliwości otwierania drzwi w trybie SMART. Domyślnie 300s.",
        "description_en": "Door opening frequency detection time period in SMART mode. Default: 300s."
      },
      {
        "offset": 26,
        "name": "FWMAutoAddHeatMin",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Minimalna wydajność wentylatora w trybie dogrzewania (ADD HEAT), Auto. Domyślnie 5%. Warunek: Min < Max.",
        "description_en": "Minimum fan capacity in ADD HEAT mode, Auto. Default: 5%. Constraint: Min < Max."
      },
      {
        "offset": 27,
        "name": "FWMAutoAddHeatMax",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Maksymalna wydajność wentylatora w trybie dogrzewania (ADD HEAT), Auto. Domyślnie 5%. Warunek: Min < Max.",
        "description_en": "Maximum fan capacity in ADD HEAT mode, Auto. Default: 5%. Constraint: Max > Min."
      },
      {
        "offset": 28,
        "name": "EWMSmartT124h",
        "min": 0,
        "max": 999,
        "unit": "×0.1°C",
        "description": "Temperatura zadana przejścia VENT→HEAT w trybie SMART. Domyślnie 170 = 17.0°C. Warunek: ≤ EWMSmartT13h − 1K.",
        "description_en": "Setpoint for VENT→HEAT transition in SMART mode. Default: 170 = 17.0°C. Constraint: ≤ EWMSmartT13h − 1K."
      },
      {
        "offset": 29,
        "name": "EWMSmartT13h",
        "min": 0,
        "max": 999,
        "unit": "×0.1°C",
        "description": "Temperatura zadana przejścia HEAT→VENT w trybie SMART. Domyślnie 210 = 21.0°C. Warunek: ≥ EWMSmartT124h + 1K.",
        "description_en": "Setpoint for HEAT→VENT transition in SMART mode. Default: 210 = 21.0°C. Constraint: ≥ EWMSmartT124h + 1K."
      },
      {
        "offset": 30,
        "name": "HeatT3_PI_KP",
        "description": "Wzmocnienie KP regulatora PI temperatury nawiewu T3. Domyślnie 3.",
        "description_en": "Proportional gain KP of the T3 supply temperature PI controller. Default: 3."
      },
      {
        "offset": 31,
        "name": "HeatT3_PI_TI",
        "unit": "s",
        "description": "Czas podwajania TI regulatora PI temperatury nawiewu T3. Domyślnie 180s.",
        "description_en": "Integral time TI of the T3 supply temperature PI controller. Default: 180s."
      },
      {
        "offset": 32,
        "name": "HeatT5_PI_KP",
        "description": "Wzmocnienie KP regulatora PI temperatury wody powrotnej T5. Domyślnie 3.",
        "description_en": "Proportional gain KP of the T5 return water temperature PI controller. Default: 3."
      },
      {
        "offset": 33,
        "name": "HeatT5_PI_TI",
        "unit": "s",
        "description": "Czas TI regulatora PI temperatury wody powrotnej T5. Domyślnie 180s.",
        "description_en": "Integral time TI of the T5 return water temperature PI controller. Default: 180s."
      }
    ],
    "holding_registers_group": [],
    "description_en": "ELIS AX air curtain (multi-speed EC fans)"
  },
  "LEO AC (DRV V)": {
    "name": "LEO AC (DRV V)",
    "description": "Nagrzewnica wodna z wentylatorem EC",
    "group_priority": 5,
    "input_registers": [
      {
        "offset": 4,
        "name": "T3",
        "description": "Temperatura przy suficie (czujnik T3).",
        "description_en": "Ceiling temperature (T3 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura w pomieszczeniu (czujnik T4).",
        "description_en": "Room temperature (T4 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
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
        }
      },
      {
        "offset": 7,
        "name": "AntifreezeeState",
        "description": "Stan ochrony przeciwzamrożeniowej magazynu — 8 bitów.",
        "description_en": "Warehouse antifreeze protection state — 8 bits.",
        "values": {
          "1": "Tryb normalny",
          "2": "Aktywna ochrona — parametry nadpisane (ALARM)"
        },
        "values_en": {
          "1": "Normal mode",
          "2": "Antifreeze active — parameters overwritten (ALARM)"
        }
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
        }
      },
      {
        "offset": 9,
        "name": "FilterPressureState",
        "description": "Stan presostatu filtra.",
        "description_en": "Filter pressure switch state.",
        "values": {
          "0": "Zły stan / niepodłączony",
          "2": "Dobry stan"
        },
        "values_en": {
          "0": "Bad condition or not connected",
          "2": "Good condition, connected"
        }
      },
      {
        "offset": 10,
        "name": "FuseState",
        "description": "Stan bezpiecznika wentylatorów (bity). Przykład: 0x100 = OK, 0x200 = przepalony.",
        "description_en": "Fan fuse state (bits). Example: 0x100 = OK, 0x200 = blown.",
        "values": {
          "0": "(tylko odczyt)",
          "1": "Sprawny",
          "2": "Uszkodzony (ALARM)"
        },
        "values_en": {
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
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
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
        "description_en": "Enable/disable warehouse antifreeze protection. When active, the device maintains temperature above the AntifreezeWareHouseTempRef threshold."
      },
      {
        "offset": 6,
        "name": "AntifreezeWareHouseTempRef",
        "min": 50,
        "max": 150,
        "unit": "°C×0.1",
        "description": "Temperatura progowa ochrony przeciwzamrożeniowej pomieszczenia (x0,1 degC). Poniżej tej wartości aktywuje się grzanie zabezpieczające.",
        "description_en": "Warehouse antifreeze temperature threshold (x0.1 degC). Below this value, the protective heating is activated."
      },
      {
        "offset": 7,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "3-speed AC fan: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 8,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes."
      },
      {
        "offset": 9,
        "name": "TLeadVal",
        "min": -600,
        "max": 600,
        "unit": "°C×0.1",
        "description": "Wartość temperatury wiodącej podawana przez BMS przez Modbus (x0,1 degC). Aktywna gdy TLeadSensorSelect = TSL_TLEAD.",
        "description_en": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD."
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
        "description_en": "Selection of the lead temperature source used by the control algorithm."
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
        "description_en": "Destratification mode override (overrides the DestMode setting). Allows BMS to immediately enable or disable destratification."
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
        "description_en": "Destratification operating mode. Defines whether destratification operates automatically (dependent on or independent of operating mode) or is disabled."
      },
      {
        "offset": 13,
        "name": "DestTempRef",
        "default": 50,
        "min": 0,
        "max": 100,
        "unit": "K×0.1",
        "description": "Różnica temperatur (K x0,1) między strefą górną a dolną, powyżej której uruchamia się destratyfikacja.",
        "description_en": "Temperature difference (K x0.1) between the upper and lower zone above which destratification activates."
      },
      {
        "offset": 14,
        "name": "DestStratTimeDelay",
        "description": "Opóźnienie czasowe (min) przed uruchomieniem destratyfikacji po osiągnięciu progu temperatury.",
        "description_en": "Time delay (min) before destratification starts after the temperature threshold is reached."
      },
      {
        "offset": 15,
        "name": "ModeAuto_FanEffRefMin",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Minimalna wydajność wentylatora w trybie AUTO (%). Wentylator nie zejdzie poniżej tej wartości podczas automatycznej regulacji.",
        "description_en": "Minimum fan efficiency in AUTO mode (%). The fan will not go below this value during automatic control."
      },
      {
        "offset": 16,
        "name": "ModeAuto_FanEffRefMax",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Maksymalna wydajność wentylatora w trybie AUTO (%). Wentylator nie przekroczy tej wartości podczas automatycznej regulacji.",
        "description_en": "Maximum fan efficiency in AUTO mode (%). The fan will not exceed this value during automatic control."
      },
      {
        "offset": 17,
        "name": "ModeManual_FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora w trybie MANUAL (%). Stała wartość obrotów stosowana gdy sterownik pracuje w trybie ręcznym.",
        "description_en": "Fan efficiency in MANUAL mode (%). Fixed speed value applied when the controller operates in manual mode."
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
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Nastawa wydajności wentylatora zadawana przez BMS (%). Aktywna w trybie ręcznym lub jako ograniczenie w trybie automatycznym.",
        "description_en": "Fan efficiency setpoint commanded by BMS (%). Active in manual mode or as a limit in automatic mode."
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
        "description_en": "Destratification mode override (overrides the DestMode setting). Allows BMS to immediately enable or disable destratification."
      },
      {
        "offset": 7,
        "name": "DestTempRef",
        "default": 50,
        "min": 0,
        "max": 100,
        "unit": "K×0.1",
        "description": "Różnica temperatur (K x0,1) między strefą górną a dolną, powyżej której uruchamia się destratyfikacja.",
        "description_en": "Temperature difference (K x0.1) between the upper and lower zone above which destratification activates."
      },
      {
        "offset": 8,
        "name": "DestStratTimeDelay",
        "description": "Opóźnienie czasowe (min) przed uruchomieniem destratyfikacji po osiągnięciu progu temperatury.",
        "description_en": "Time delay (min) before destratification starts after the temperature threshold is reached."
      },
      {
        "offset": 9,
        "name": "ModeAuto_FanEffRefMin",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Minimalna wydajność wentylatora w trybie AUTO (%). Wentylator nie zejdzie poniżej tej wartości podczas automatycznej regulacji.",
        "description_en": "Minimum fan efficiency in AUTO mode (%). The fan will not go below this value during automatic control."
      },
      {
        "offset": 10,
        "name": "ModeManual_FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora w trybie MANUAL (%). Stała wartość obrotów stosowana gdy sterownik pracuje w trybie ręcznym.",
        "description_en": "Fan efficiency in MANUAL mode (%). Fixed speed value applied when the controller operates in manual mode."
      }
    ],
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy urządzenia sterowany przez BMS.",
        "description_en": "Device operating mode controlled by BMS.",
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
          "3": "WM_HT_MANUAL — manual heating",
          "4": "WM_COOL_AUTO — automatic cooling",
          "5": "WM_COOL_MANUAL — manual cooling",
          "6": "WM_VENT — ventilation"
        }
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "description": "Wydajność wentylatora AC 3-biegowego: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3).",
        "description_en": "3-speed AC fan efficiency: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3).",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 6,
        "name": "DestEnable",
        "description": "Wymuszenie trybu destratyfikacji.",
        "description_en": "Forcing destratification mode.",
        "values": {
          "1": "Disabled — destratyfikacja wyłączona",
          "2": "Enabled — destratyfikacja włączona"
        },
        "values_en": {
          "1": "Disabled",
          "2": "Enabled"
        }
      },
      {
        "offset": 7,
        "name": "DestTempRef",
        "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1]. Warunek: DestTempRef > Td − Tm (Td=czujnik T3 pod sufitem, Tm=temperatura pomieszczenia wg TleadSensorSelect).",
        "description_en": "Temperature difference threshold activating destratification [K×0.1]. Condition: DestTempRef > Td − Tm (Td=T3 ceiling sensor, Tm=room temperature per TleadSensorSelect).",
        "min": 0,
        "max": 100,
        "default": 50,
        "unit": "K×0.1"
      },
      {
        "offset": 9,
        "name": "ModeAuto_FanEffRefMin",
        "description": "Minimalna wydajność wentylatora AC po osiągnięciu temperatury zadanej w trybie AUTO: 0=FAN_SPEED0, 1–33=FAN_SPEED1, 34–66=FAN_SPEED2, 67–100=FAN_SPEED3.",
        "description_en": "Minimum AC fan efficiency after reaching target temperature in AUTO mode: 0=FAN_SPEED0, 1–33=FAN_SPEED1, 34–66=FAN_SPEED2, 67–100=FAN_SPEED3.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 10,
        "name": "ModeManual_FanEffRef",
        "description": "Wydajność wentylatora AC po osiągnięciu temperatury zadanej w trybie MANUAL: 0=FAN_SPEED0, 1–33=FAN_SPEED1, 34–66=FAN_SPEED2, 67–100=FAN_SPEED3.",
        "description_en": "AC fan efficiency after reaching target temperature in MANUAL mode: 0=FAN_SPEED0, 1–33=FAN_SPEED1, 34–66=FAN_SPEED2, 67–100=FAN_SPEED3.",
        "min": 0,
        "max": 100,
        "unit": "%"
      }
    ],
    "description_en": "Water heater with EC fan"
  },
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
        "description_de": "Zulufttemperatur nach dem Wasserwärmetauscher (T3-Sensor)."
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura w pomieszczeniu (czujnik T4).",
        "description_en": "Room temperature (T4 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C",
        "description_de": "Raumtemperatur (T4-Sensor)."
      },
      {
        "offset": 6,
        "name": "FanEff",
        "description": "Wydajność wentylatora EC — prędkość obrotowa [rpm].",
        "description_en": "EC fan efficiency — rotational speed [rpm].",
        "min": 0,
        "max": 3000,
        "unit": "RPM",
        "description_de": "EC-Lüftereffizienz — Drehzahl [U/min]."
      },
      {
        "offset": 7,
        "name": "AntifreezeeState",
        "description": "Stan ochrony przeciwzamrożeniowej — 8 bitów.",
        "description_en": "Antifreeze protection state — 8 bits.",
        "description_de": "Status der Frostschutzfunktion — 8 Bits."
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
        "description_de": "Status der Destratifikation: aktiv wenn (DestTempRef > Td–Tm) und (Tz > Tm).",
        "values_de": {
          "1": "Bedingung nicht erfüllt — Destratifikation inaktiv",
          "2": "Bedingung erfüllt — Destratifikation aktiv"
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
        "description_de": "Verbindungsstatus des EC-Lüfters mit dem DRV M-Gerät.",
        "values_de": {
          "1": "Nicht verbunden (ALARM)",
          "2": "Verbunden"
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
        "description_de": "Status der Lüftersicherung (EC/3V/Dachventilatoren, Bits). Beispiel: 0x100 = 3V-Lüfter OK.",
        "values_de": {
          "0": "(nur Lesen)",
          "1": "In Betrieb",
          "2": "Durchgebrannt (ALARM)"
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
        "description_de": "Status des Wasserventils.",
        "values_de": {
          "0": "IDLE — Bereitschaft",
          "1": "OPEN — öffnet",
          "2": "CLOSE — schließt"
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
        "description_de": "Betriebsmodus des Geräts — vom BMS gesteuert. Verfügbare Modi hängen vom Gerätetyp ab.",
        "values_de": {
          "0": "WM_DEF — Standard nach Reset",
          "1": "WM_OFF — Gerät aus",
          "2": "WM_HT_AUTO — automatisches Heizen",
          "3": "WM_HT_MANUAL — manuelles Heizen",
          "4": "WM_COOL_AUTO — automatisches Kühlen",
          "5": "WM_COOL_MANUAL — manuelles Kühlen",
          "6": "WM_VENT — Lüftung"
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
        "description_de": "Lager-Frostschutz aktivieren/deaktivieren. Bei aktiver Funktion hält das Gerät die Temperatur über dem AntifreezeWareHouseTempRef-Schwellwert.",
        "values_de": {
          "1": "WM_ON — aktiviert",
          "2": "WM_OFF — deaktiviert"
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
        "description_de": "Temperatur-Schwellwert für den Lager-Frostschutz (×0,1 °C). Unterhalb dieses Wertes wird die Schutzheizung aktiviert."
      },
      {
        "offset": 7,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Nastawa wydajności wentylatora zadawana przez BMS (%). Aktywna w trybie ręcznym lub jako ograniczenie w trybie automatycznym.",
        "description_en": "Fan efficiency setpoint commanded by BMS (%). Active in manual mode or as a limit in automatic mode.",
        "description_de": "Lüfterleistungs-Sollwert vom BMS vorgegeben (%). Aktiv im manuellen Modus oder als Begrenzung im AUTO-Modus."
      },
      {
        "offset": 8,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes.",
        "description_de": "Temperatursollwert des Geräts (×0,1 °C). Im automatischen Modus versucht der Regler, diese Temperatur zu halten."
      },
      {
        "offset": 9,
        "name": "TLeadVal",
        "min": -600,
        "max": 600,
        "unit": "°C×0.1",
        "description": "Wartość temperatury wiodącej podawana przez BMS przez Modbus (x0,1 degC). Aktywna gdy TLeadSensorSelect = TSL_TLEAD.",
        "description_en": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD.",
        "description_de": "Leittemperaturwert vom BMS über Modbus übermittelt (×0,1 °C). Aktiv wenn TLeadSensorSelect = TSL_TLEAD."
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
        "description_de": "Auswahl der Leittemperaturquelle für den Regelungsalgorithmus.",
        "values_de": {
          "0": "TSL_TNS — nur Lesen",
          "1": "TSL_TLEAD — Wert über Modbus",
          "3": "TSL_T4 — T4-Sensor (Luft vor dem Wärmetauscher)"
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
        "description_de": "Erzwingung des Destratifikationsmodus (überschreibt DestMode). Ermöglicht dem BMS die sofortige Aktivierung oder Deaktivierung der Destratifikation.",
        "values_de": {
          "1": "DEST_MDF_OFF — Erzwingung aus",
          "2": "DEST_MDF_ON — Erzwingung ein"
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
        "description_de": "Betriebsmodus der Destratifikation. Definiert ob automatisch (abhängig/unabhängig vom Betriebsmodus) oder deaktiviert.",
        "values_de": {
          "1": "DEST_MD_OFF — deaktiviert",
          "2": "DEST_MD_AUTO_DEPEND — AUTO abhängig vom Betriebsmodus",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO unabhängig"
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
        "description_de": "Temperaturdifferenz (K×0,1) zwischen oberem und unterem Bereich, ab der die Destratifikation aktiviert wird."
      },
      {
        "offset": 14,
        "name": "DestStratTimeDelay",
        "description": "Opóźnienie czasowe (min) przed uruchomieniem destratyfikacji po osiągnięciu progu temperatury.",
        "description_en": "Time delay (min) before destratification starts after the temperature threshold is reached.",
        "description_de": "Zeitverzögerung (min) bevor die Destratifikation nach Erreichen des Temperaturschwellwerts startet."
      },
      {
        "offset": 15,
        "name": "ModeAuto_FanEffRefMin",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Minimalna wydajność wentylatora w trybie AUTO (%). Wentylator nie zejdzie poniżej tej wartości podczas automatycznej regulacji.",
        "description_en": "Minimum fan efficiency in AUTO mode (%). The fan will not go below this value during automatic control.",
        "description_de": "Minimale Lüftereffizienz im AUTO-Modus (%)."
      },
      {
        "offset": 16,
        "name": "ModeAuto_FanEffRefMax",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Maksymalna wydajność wentylatora w trybie AUTO (%). Wentylator nie przekroczy tej wartości podczas automatycznej regulacji.",
        "description_en": "Maximum fan efficiency in AUTO mode (%). The fan will not exceed this value during automatic control.",
        "description_de": "Maximale Lüftereffizienz im AUTO-Modus (%)."
      },
      {
        "offset": 17,
        "name": "ModeManual_FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora w trybie MANUAL (%). Stała wartość obrotów stosowana gdy sterownik pracuje w trybie ręcznym.",
        "description_en": "Fan efficiency in MANUAL mode (%). Fixed speed value applied when the controller operates in manual mode.",
        "description_de": "Lüftereffizienz im MANUELL-Modus (%). Fester Geschwindigkeitswert bei manuellem Betrieb."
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
        "description_de": "Betriebsmodus des Geräts — vom BMS gesteuert.",
        "values_de": {
          "0": "WM_DEF — Standard nach Reset",
          "1": "WM_OFF — Gerät aus",
          "2": "WM_HT_AUTO — automatisches Heizen",
          "3": "WM_HT_MANUAL — manuelles Heizen",
          "4": "WM_COOL_AUTO — automatisches Kühlen",
          "5": "WM_COOL_MANUAL — manuelles Kühlen",
          "6": "WM_VENT — Lüftung"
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
        "description_de": "Lüfterleistungs-Sollwert vom BMS vorgegeben (%). Aktiv im manuellen Modus oder als Begrenzung im AUTO-Modus."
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
        "description_de": "Erzwingung des Destratifikationsmodus (überschreibt DestMode). Ermöglicht dem BMS die sofortige Aktivierung oder Deaktivierung der Destratifikation.",
        "values_de": {
          "1": "DEST_MDF_OFF — Erzwingung aus",
          "2": "DEST_MDF_ON — Erzwingung ein"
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
        "description_de": "Temperaturdifferenz (K×0,1) zwischen oberem und unterem Bereich, ab der die Destratifikation aktiviert wird."
      },
      {
        "offset": 8,
        "name": "DestStratTimeDelay",
        "description": "Opóźnienie czasowe (min) przed uruchomieniem destratyfikacji po osiągnięciu progu temperatury.",
        "description_en": "Time delay (min) before destratification starts after the temperature threshold is reached.",
        "description_de": "Zeitverzögerung (min) bevor die Destratifikation nach Erreichen des Temperaturschwellwerts startet."
      },
      {
        "offset": 9,
        "name": "ModeAuto_FanEffRefMin",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Minimalna wydajność wentylatora w trybie AUTO (%). Wentylator nie zejdzie poniżej tej wartości podczas automatycznej regulacji.",
        "description_en": "Minimum fan efficiency in AUTO mode (%). The fan will not go below this value during automatic control.",
        "description_de": "Minimale Lüftereffizienz im AUTO-Modus (%)."
      },
      {
        "offset": 10,
        "name": "ModeAuto_FanEffRefMax",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Maksymalna wydajność wentylatora w trybie AUTO (%). Wentylator nie przekroczy tej wartości podczas automatycznej regulacji.",
        "description_en": "Maximum fan efficiency in AUTO mode (%). The fan will not exceed this value during automatic control.",
        "description_de": "Maximale Lüftereffizienz im AUTO-Modus (%)."
      },
      {
        "offset": 11,
        "name": "ModeManual_FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora w trybie MANUAL (%). Stała wartość obrotów stosowana gdy sterownik pracuje w trybie ręcznym.",
        "description_en": "Fan efficiency in MANUAL mode (%). Fixed speed value applied when the controller operates in manual mode.",
        "description_de": "Lüftereffizienz im MANUELL-Modus (%). Fester Geschwindigkeitswert bei manuellem Betrieb."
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
        "description_de": "Betriebsmodus.",
        "values_de": {
          "0": "WM_DEF — Standard nach Reset",
          "1": "WM_OFF — aus",
          "2": "WM_HT_AUTO — automatisches Heizen",
          "3": "WM_HT_MANUAL — manuelles Heizen",
          "4": "WM_COOL_AUTO — automatisches Kühlen",
          "5": "WM_COOL_MANUAL — manuelles Kühlen",
          "6": "WM_VENT — Lüftung"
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
        "description_de": "Lüfterleistungs-Einstellung [%]."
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
        "description_de": "Erzwingung des Destratifikationsmodus.",
        "values_de": {
          "1": "Deaktiviert",
          "2": "Aktiviert"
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
        "description_de": "Sollwert zum Auslösen der Destratifikation [K×0,1]."
      },
      {
        "offset": 9,
        "name": "ModeAuto_FanEffRefMin",
        "description": "Minimalna wydajność wentylatora w trybie AUTO [%].",
        "description_en": "Minimal fan efficiency in AUTO mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description_de": "Minimale Lüftereffizienz im AUTO-Modus [%]."
      },
      {
        "offset": 10,
        "name": "ModeAuto_FanEffRefMax",
        "description": "Maksymalna wydajność wentylatora w trybie AUTO [%].",
        "description_en": "Maximal fan efficiency in AUTO mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description_de": "Maximale Lüftereffizienz im AUTO-Modus [%]."
      },
      {
        "offset": 11,
        "name": "ModeManual_FanEffRef",
        "description": "Wydajność wentylatora po osiągnięciu temp. zadanej w trybie MANUAL [%].",
        "description_en": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description_de": "Lüftereffizienz nach Erreichen der Solltemperatur im MANUELL-Modus [%]."
      }
    ]
  },
  "LEO D (DRV D)": {
    "name": "LEO D (DRV D)",
    "description": "Destratyfikator (DRV D / LEO D)",
    "group_priority": 7,
    "input_registers": [
      {
        "offset": 4,
        "name": "T3",
        "description": "Temperatura przy suficie (czujnik T3).",
        "description_en": "Ceiling temperature (T3 sensor).",
        "min": -350,
        "max": 350,
        "unit": "x0.1 °C"
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura w pomieszczeniu (czujnik T4).",
        "description_en": "Room temperature (T4 sensor).",
        "min": -350,
        "max": 350,
        "unit": "x0.1 °C"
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
        }
      },
      {
        "offset": 7,
        "name": "DestStatus",
        "description": "Stan destratyfikacji: aktywna gdy (DestTempRef > Td–Tm) oraz (Tz > Tm). Td=T3, Tm=TLeadVal lub T4.",
        "description_en": "Destratification state: active when (DestTempRef > Td–Tm) and (Tz > Tm). Td=T3, Tm=TLeadVal or T4.",
        "values": {
          "1": "Warunek niespełniony — destratyfikacja nieaktywna",
          "2": "Warunek spełniony — destratyfikacja aktywna"
        },
        "values_en": {
          "1": "Condition not met — destratification inactive",
          "2": "Condition met — destratification active"
        }
      },
      {
        "offset": 8,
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
        }
      }
    ],
    "holding_registers_single": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "1": "WM_OFF — odszranianie wyłączone",
          "2": "WM_AUTO_DEPEND — AUTO zależny od trybu pracy",
          "3": "WM_AUTO_INDEPEND — AUTO niezależny",
          "4": "WM_MANUAL — tryb ręczny"
        },
        "values_en": {
          "1": "WM_OFF — defrost disabled",
          "2": "WM_AUTO_DEPEND — AUTO dependent on operating mode",
          "3": "WM_AUTO_INDEPEND — AUTO independent",
          "4": "WM_MANUAL — manual mode"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "3-speed AC fan: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 6,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes."
      },
      {
        "offset": 7,
        "name": "TLeadVal",
        "min": -600,
        "max": 600,
        "unit": "°C×0.1",
        "description": "Wartość temperatury wiodącej podawana przez BMS przez Modbus (x0,1 degC). Aktywna gdy TLeadSensorSelect = TSL_TLEAD.",
        "description_en": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD."
      },
      {
        "offset": 8,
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
        "description_en": "Selection of the lead temperature source used by the control algorithm."
      },
      {
        "offset": 10,
        "name": "DestTempRef",
        "min": 0,
        "max": 100,
        "unit": "K×0.1",
        "description": "Próg odszraniania: warunek DestTempRef > Td − Tm (Td=T3 sufit, Tm=czujnik prowadzący)",
        "description_en": "Destratification threshold: condition DestTempRef > Td − Tm (Td=T3 ceiling, Tm=lead sensor)"
      },
      {
        "offset": 11,
        "name": "WorkModeTempRef",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Docelowa temperatura przy suficie w trybie ręcznym; warunek: WorkModeTempRef > czujnik prowadzący",
        "description_en": "Target ceiling temperature in manual mode; condition: WorkModeTempRef > lead sensor"
      }
    ],
    "holding_registers_group": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "1": "WM_OFF — odszranianie wyłączone",
          "2": "WM_AUTO_DEPEND — AUTO zależny od trybu pracy",
          "3": "WM_AUTO_INDEPEND — AUTO niezależny",
          "4": "WM_MANUAL — tryb ręczny"
        },
        "values_en": {
          "1": "WM_OFF — defrost disabled",
          "2": "WM_AUTO_DEPEND — AUTO dependent on operating mode",
          "3": "WM_AUTO_INDEPEND — AUTO independent",
          "4": "WM_MANUAL — manual mode"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "3-speed AC fan: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 6,
        "name": "DestTempRef",
        "min": 0,
        "max": 100,
        "unit": "K×0.1",
        "description": "Próg odszraniania: warunek DestTempRef > Td − Tm (Td=T3 sufit, Tm=czujnik prowadzący)",
        "description_en": "Destratification threshold: condition DestTempRef > Td − Tm (Td=T3 ceiling, Tm=lead sensor)"
      },
      {
        "offset": 7,
        "name": "WorkModeTempRef",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Docelowa temperatura przy suficie w trybie ręcznym; warunek: WorkModeTempRef > czujnik prowadzący",
        "description_en": "Target ceiling temperature in manual mode; condition: WorkModeTempRef > lead sensor"
      }
    ],
    "description_en": "Destratification fan (DRV D / LEO D)",
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy destratyfikatora.",
        "description_en": "Work mode.",
        "values": {
          "1": "WM_OFF — destratyfikacja wyłączona",
          "3": "WM_AUTO — tryb AUTO",
          "4": "WM_MANUAL — tryb MANUAL"
        },
        "values_en": {
          "1": "WM_OFF — off",
          "3": "WM_AUTO — automatic mode",
          "4": "WM_MANUAL — manual mode"
        }
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "description": "Wydajność wentylatora (3 biegi AC).",
        "description_en": "Fan efficiency setting. AC Fan - 3 steps.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 6,
        "name": "DestTempRef",
        "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1]. Warunek: DestTempRef > T3 − Tm.",
        "description_en": "Target value for launching destratification [K×0.1]. Condition: DestTempRef > Td − Tm.",
        "min": 0,
        "max": 100,
        "default": 50,
        "unit": "K×0.1"
      },
      {
        "offset": 7,
        "name": "WorkModeTempRef",
        "description": "Temperatura zadana destratyfikacji w trybie MANUAL [°C×0,1].",
        "description_en": "Target temperature for destratification in MANUAL mode [°C×0.1].",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1"
      }
    ]
  },
  "OXEN EL (DRV OXEN EL)": {
    "name": "OXEN EL (DRV OXEN EL)",
    "group_priority": 8,
    "input_registers": [
      {
        "offset": 0,
        "name": "Status1",
        "description": "Rejestr statusu nr 1 (bitowy).",
        "description_en": "Status register 1 (bitfield)."
      },
      {
        "offset": 2,
        "name": "T1",
        "description": "Temperatura powietrza nawiewanego (czujnik T1).",
        "description_en": "Supply air temperature (T1 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 3,
        "name": "T2",
        "description": "Temperatura powietrza przy wentylatorze wyciągowym (czujnik T2).",
        "description_en": "Air temperature at exhaust fan (T2 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 4,
        "name": "T3",
        "description": "Temperatura powietrza za wymiennikiem wodnym (czujnik T3).",
        "description_en": "Air temperature after water heat exchanger (T3 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura powietrza powrotnego / pomieszczenia (czujnik T4).",
        "description_en": "Return air / room temperature (T4 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 6,
        "name": "T5",
        "description": "Temperatura wymiennika wodnego (czujnik T5).",
        "description_en": "Heat exchanger water temperature (T5 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 7,
        "name": "Outputs",
        "description": "Stan wyjść sterownika.",
        "description_en": "Controller output states."
      },
      {
        "offset": 8,
        "name": "Inputs",
        "description": "Stan wejść sterownika (wejścia beznap. i przełączniki).",
        "description_en": "Controller input states (volt-free inputs and switches)."
      },
      {
        "offset": 9,
        "name": "FilterWorkTime",
        "description": "Czas pracy filtra.",
        "description_en": "Filter operating time.",
        "min": 0,
        "max": 65534,
        "unit": "x5 min"
      },
      {
        "offset": 10,
        "name": "FansEff_1",
        "description": "Wydajność wentylatorów grupy I — nawiew [%].",
        "description_en": "Supply fan group I capacity [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 11,
        "name": "FansEff_2",
        "description": "Wydajność wentylatorów grupy II — wyciąg [%].",
        "description_en": "Exhaust fan group II capacity [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 12,
        "name": "OxenElectricHeaterPTCPOwer",
        "values": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        },
        "values_en": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        },
        "description": "Status mocy nagrzewnicy elektrycznej (odczyt aktualnego stopnia PTC).",
        "description_en": "Electric heater power status (current PTC stage read)."
      },
      {
        "offset": 13,
        "name": "OxenThermalContactState",
        "values": {
          "1": "OFF",
          "2": "ON"
        },
        "values_en": {
          "1": "OFF",
          "2": "ON"
        },
        "description": "Stan zabezpieczenia termicznego.",
        "description_en": "Thermal protection contact state."
      }
    ],
    "holding_registers_single": [
      {
        "offset": 0,
        "name": "FanEffRef1",
        "description": "Wydajność wentylatora grupy I — nawiew (0–100%).",
        "description_en": "Supply fan group I efficiency (0–100%).",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 1,
        "name": "FanEffRef2",
        "description": "Wydajność wentylatora grupy II — wyciąg (0–100%).",
        "description_en": "Exhaust fan group II efficiency (0–100%).",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 2,
        "name": "OxenState",
        "description": "Stan pracy centrali wentylacyjnej OXEN.",
        "description_en": "OXEN air handling unit operating state."
      },
      {
        "offset": 3,
        "name": "OxenMode",
        "description": "Tryb pracy centrali OXEN.",
        "description_en": "OXEN operating mode.",
        "values": {
          "0": "OFF",
          "1": "AUTO",
          "2": "WINTER",
          "3": "SUMMER"
        },
        "values_en": {
          "0": "OFF",
          "1": "AUTO",
          "2": "WINTER",
          "3": "SUMMER"
        }
      },
      {
        "offset": 4,
        "name": "FilterMaxWorkTime",
        "description": "Maksymalny czas pracy filtrów.",
        "description_en": "Maximum filter operating time.",
        "unit": "x5 min"
      },
      {
        "offset": 6,
        "name": "T3LeadSensorOffset",
        "description": "Offset czujnika wiodącego (skalowanie x0.1: zakres –10.0°C do 10.0°C).",
        "description_en": "Lead sensor offset (scaling x0.1: range –10.0°C to 10.0°C).",
        "min": -100,
        "max": 100,
        "unit": "x0.1 °C"
      },
      {
        "offset": 7,
        "name": "WorkMode",
        "description": "Tryb grzania.",
        "description_en": "Heating mode.",
        "values": {
          "0": "OFF",
          "1": "ON"
        },
        "values_en": {
          "0": "OFF",
          "1": "ON"
        }
      },
      {
        "offset": 8,
        "name": "OxenElectricHeaterPTCPOwer",
        "description": "Moc nagrzewnicy elektrycznej.",
        "description_en": "Electric heater power.",
        "values": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        },
        "values_en": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        }
      },
      {
        "offset": 9,
        "name": "ExternalInputTH1FanRef1",
        "description": "Wydajność wentylatora grupy I dla wejścia EXT TH1.",
        "description_en": "Supply fan group I efficiency for EXT TH1 input.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 10,
        "name": "ExternalInputTH2FanRef1",
        "description": "Wydajność wentylatora grupy I dla wejścia EXT TH2.",
        "description_en": "Supply fan group I efficiency for EXT TH2 input.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 11,
        "name": "ExternalInputTH1FanRef2",
        "description": "Wydajność wentylatora grupy II dla wejścia EXT TH1.",
        "description_en": "Exhaust fan group II efficiency for EXT TH1 input.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 12,
        "name": "ExternalInputTH2FanRef2",
        "description": "Wydajność wentylatora grupy II dla wejścia EXT TH2.",
        "description_en": "Exhaust fan group II efficiency for EXT TH2 input.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 14,
        "name": "OxenElectricHeaterPTCPOwer_ref",
        "description": "Moc nagrzewnicy elektrycznej (zapis setpoint).",
        "description_en": "Electric heater power setpoint.",
        "values": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        },
        "values_en": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        }
      }
    ],
    "holding_registers_group": [
      {
        "offset": 2,
        "name": "FanEffRef_1",
        "description": "Wentylator EC — wentylatory nawiewne (grupa I), płynna regulacja 0–100%.",
        "description_en": "EC fan — supply fans (group I), continuous control 0–100%.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 3,
        "name": "FanEffRef_2",
        "description": "Wentylator EC — wentylatory wywiewne (grupa II), płynna regulacja 0–100%.",
        "description_en": "EC fan — exhaust fans (group II), continuous control 0–100%.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 5,
        "name": "OxenMode",
        "description": "Tryb pracy centrali OXEN: AUTO (automatyczna regulacja bypass), WINTER (bypass wyłączony) lub SUMMER (bypass włączony).",
        "description_en": "OXEN operating mode: AUTO (automatic bypass control), WINTER (bypass off) or SUMMER (bypass on).",
        "values": {
          "0": "OFF",
          "1": "AUTO",
          "2": "WINTER",
          "3": "SUMMER"
        },
        "values_en": {
          "0": "OFF",
          "1": "AUTO",
          "2": "WINTER",
          "3": "SUMMER"
        }
      },
      {
        "offset": 6,
        "name": "TempRef",
        "description": "Temperatura zadana centrali OXEN (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybie automatycznym.",
        "description_en": "OXEN target temperature (x0.1 degC). The controller maintains this temperature in automatic mode.",
        "min": 50,
        "max": 450,
        "unit": "x0.1 °C"
      },
      {
        "offset": 11,
        "name": "OxenElectricHeaterPTCPOwer",
        "description": "Moc nagrzewnicy elektrycznej (sterowanie grupą).",
        "description_en": "Electric heater power (group control).",
        "values": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        },
        "values_en": {
          "1": "OFF",
          "2": "EH_PTC_PWR_01",
          "3": "EH_PTC_PWR_02",
          "4": "EH_PTC_PWR_03"
        }
      }
    ],
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "FansEffRef_1",
        "description": "Wydajność wentylatorów grupy I (nawiew) [%]. Uwaga: FansEffRef_1 = FansEffRef_2.",
        "description_en": "Fan efficiency setting group I (supply fans) [%]. Note: FansEffRef_1 = FansEffRef_2.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 5,
        "name": "FansEffRef_2",
        "description": "Wydajność wentylatorów grupy II (wywiew) [%].",
        "description_en": "Fan efficiency setting group II (exhaust fans) [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 6,
        "name": "OxenState",
        "description": "Stan pracy rekuperatora.",
        "description_en": "Work status.",
        "values": {
          "0": "OXEN_ST_OFF — wyłączony",
          "1": "OXEN_ST_ECO — włączony (ECO)"
        },
        "values_en": {
          "0": "OXEN_ST_OFF — disabled",
          "1": "OXEN_ST_ECO — enabled"
        }
      },
      {
        "offset": 7,
        "name": "OxenMode",
        "description": "Tryb pracy (bypass).",
        "description_en": "Work mode (bypass).",
        "values": {
          "0": "OXEN_MD_AUTO — regulacja automatyczna",
          "1": "OXEN_MD_WINTER — tryb zimowy (bypass off)",
          "2": "OXEN_MD_SUMMER — tryb letni (bypass on)"
        },
        "values_en": {
          "0": "OXEN_MD_AUTO — automatic",
          "1": "OXEN_MD_WINTER — winter (bypass off)",
          "2": "OXEN_MD_SUMMER — summer (bypass on)"
        }
      },
      {
        "offset": 8,
        "name": "FilterMaxWorkTime",
        "description": "Czas pracy filtra do aktywacji alarmu [h].",
        "description_en": "Time after which the filter alarm will activate [h].",
        "min": 100,
        "max": 4000,
        "default": 4000,
        "unit": "h"
      },
      {
        "offset": 9,
        "name": "TleadSensorSelectSupply",
        "description": "Wybór czujnika wiodącego (zasilanie).",
        "description_en": "Leading sensor select (supply).",
        "values": {
          "0": "TLST_ZONE — czujnik strefy",
          "2": "TLST_T3 — czujnik T3 (tylko odczyt)"
        },
        "values_en": {
          "0": "TLST_ZONE — zone sensor",
          "2": "TLST_T3 — read only"
        }
      },
      {
        "offset": 10,
        "name": "T3LeadSensorOffset",
        "description": "Korekcja odczytu czujnika T3 [°C×0,1].",
        "description_en": "Temperature sensor T3 offset [°C×0.1].",
        "min": -100,
        "max": 100,
        "unit": "°C×0.1"
      },
      {
        "offset": 11,
        "name": "ExternalInputTH1FanRef1",
        "description": "Wydajność wentylatorów grupy I dla sygnału EXT TH1 [%].",
        "description_en": "Fan efficiency group I (supply fans) for EXT TH1 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 12,
        "name": "ExternalInputTH2FanRef1",
        "description": "Wydajność wentylatorów grupy I dla sygnału EXT TH2 [%].",
        "description_en": "Fan efficiency group I (supply fans) for EXT TH2 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 13,
        "name": "ExternalInputTH1FanRef2",
        "description": "Wydajność wentylatorów grupy II dla sygnału EXT TH1 [%].",
        "description_en": "Fan efficiency group II (exhaust fans) for EXT TH1 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 14,
        "name": "ExternalInputTH2FanRef2",
        "description": "Wydajność wentylatorów grupy II dla sygnału EXT TH2 [%].",
        "description_en": "Fan efficiency group II (exhaust fans) for EXT TH2 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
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
        "description_de": "Deckentemperatur (T3-Sensor)."
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura w pomieszczeniu (czujnik T4).",
        "description_en": "Room temperature (T4 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C",
        "description_de": "Raumtemperatur (T4-Sensor)."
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
        "description_de": "Lüftergeschwindigkeit (3-stufiger AC-Lüfter).",
        "values_de": {
          "0": "Aus (FAN_SPEED0)",
          "1..33": "Stufe 1 (FAN_SPEED1)",
          "34..66": "Stufe 2 (FAN_SPEED2)",
          "67..100": "Stufe 3 (FAN_SPEED3)"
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
        "description_de": "Status der Frostschutzfunktion.",
        "values_de": {
          "1": "Normalbetrieb",
          "2": "Frostschutz aktiv — Parameter überschrieben (ALARM)"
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
        "description_de": "Status der Destratifikation.",
        "values_de": {
          "1": "Bedingung nicht erfüllt — Destratifikation inaktiv",
          "2": "Bedingung erfüllt — Destratifikation aktiv"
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
        "description_de": "Status des Thermokontakts. Bei = 1: FanEffRef → 100, ElectricHeaterPTCPower → 0 (Überhitzungsschutz).",
        "values_de": {
          "1": "Überhitzungsalarm — Parameter überschrieben (ALARM)",
          "2": "Normalbetrieb"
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
        "description_de": "Status der Lüftersicherung (EC/3V/Dachventilatoren, Bits). Beispiel: 0x100 = 3V-Lüfter OK.",
        "values_de": {
          "0": "(nur Lesen)",
          "1": "In Betrieb",
          "2": "Durchgebrannt (ALARM)"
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
        "description_de": "Leistung des elektrischen PTC-Heizelements. LEO EL L (SW3.5=K1) oder LEO EL S (SW3.5=K2).",
        "values_de": {
          "1": "Aus",
          "2": "Stufe 1",
          "3": "Stufe 2",
          "4": "Stufe 3"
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
        "description_de": "Typ des Elektroheizgeräts.",
        "values_de": {
          "1": "LEO EL S (2 Heizstufen)",
          "2": "LEO EL L (3 Heizstufen)"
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
        "description_de": "Betriebsmodus des Geräts — vom BMS gesteuert.",
        "values_de": {
          "0": "WM_TS — nur Lesen",
          "1": "WM_OFF — Gerät aus",
          "2": "WM_AUTO — automatischer Modus",
          "3": "WM_HEAT — Heizbetrieb",
          "4": "WM_VENT — Lüftung",
          "5": "WM_RAW — Rohbetrieb"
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
        "description_de": "Lager-Frostschutz aktivieren/deaktivieren. Bei aktiver Funktion hält das Gerät die Temperatur über dem AntifreezeWareHouseTempRef-Schwellwert.",
        "values_de": {
          "1": "WM_ON — aktiviert",
          "2": "WM_OFF — deaktiviert"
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
        "description_de": "Temperatur-Schwellwert für den Lager-Frostschutz (×0,1 °C). Unterhalb dieses Wertes wird die Schutzheizung aktiviert."
      },
      {
        "offset": 7,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "3-speed AC fan: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)",
        "description_de": "3-stufiger AC-Lüfter: 0=aus (FAN_SPEED0), 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3"
      },
      {
        "offset": 8,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes.",
        "description_de": "Temperatursollwert des Geräts (×0,1 °C). Im automatischen Modus versucht der Regler, diese Temperatur zu halten."
      },
      {
        "offset": 9,
        "name": "TLeadVal",
        "min": -600,
        "max": 600,
        "unit": "°C×0.1",
        "description": "Wartość temperatury wiodącej podawana przez BMS przez Modbus (x0,1 degC). Aktywna gdy TLeadSensorSelect = TSL_TLEAD.",
        "description_en": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD.",
        "description_de": "Leittemperaturwert vom BMS über Modbus übermittelt (×0,1 °C). Aktiv wenn TLeadSensorSelect = TSL_TLEAD."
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
        "description_de": "Auswahl der Leittemperaturquelle für den Regelungsalgorithmus.",
        "values_de": {
          "0": "TSL_TNS — nur Lesen",
          "1": "TSL_TLEAD — Wert über Modbus (TLeadVal)",
          "3": "TSL_T4 — T4-Sensor (DRV-Anschluss)"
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
        "description_de": "Erzwingung des Destratifikationsmodus (überschreibt DestMode). Ermöglicht dem BMS die sofortige Aktivierung oder Deaktivierung der Destratifikation.",
        "values_de": {
          "1": "DEST_MDF_OFF — Destratifikationserzwingung deaktiviert",
          "2": "DEST_MDF_ON — Destratifikationserzwingung aktiviert"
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
        "description_de": "Betriebsmodus der Destratifikation. Definiert ob automatisch (abhängig/unabhängig vom Betriebsmodus) oder deaktiviert.",
        "values_de": {
          "1": "DEST_MD_OFF — deaktiviert",
          "2": "DEST_MD_AUTO_DEPEND — AUTO abhängig vom Betriebsmodus",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO unabhängig"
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
        "description_de": "Destratifikationsschwelle: Bedingung DestTempRef > Td − Tm (Td=T3 Decke, Tm=Leitsensor)"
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
        "description_de": "SW3.5=K1 (3 Stufen): 1=Aus, 2=Heizen 1, 3=Heizen 2, 4=Heizen 3. SW3.5=K2 (2 Stufen): 1=Aus, 2=Heizen 1, 3=Heizen 2.",
        "values_de": {
          "1": "Aus — Heizung deaktiviert",
          "2": "1 — Heizstufe 1",
          "3": "2 — Heizstufe 2",
          "4": "3 — Heizstufe 3 (nur SW3.5=K1)"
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
        "description_de": "Lüftergeschwindigkeit im AUTO-Modus. 3-stufiger AC-Lüfter: 0=aus, 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3"
      },
      {
        "offset": 17,
        "name": "ModeManual_FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Prędkość wentylatora w trybie ręcznym. AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1, 34–66=bieg 2, 67–100=bieg 3",
        "description_en": "Fan speed in manual mode. 3-speed AC fan: 0=off, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3",
        "description_de": "Lüftergeschwindigkeit im manuellen Modus. 3-stufiger AC-Lüfter: 0=aus, 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3"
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
        "description_de": "Betriebsmodus des Geräts — vom BMS gesteuert.",
        "values_de": {
          "0": "WM_TS — nur Lesen",
          "1": "WM_OFF — Gerät aus",
          "2": "WM_AUTO — automatischer Modus",
          "3": "WM_HEAT — Heizbetrieb",
          "4": "WM_VENT — Lüftung",
          "5": "WM_RAW — Rohbetrieb"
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
        "description_de": "3-stufiger AC-Lüfter: 0=aus (FAN_SPEED0), 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3"
      },
      {
        "offset": 6,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes.",
        "description_de": "Temperatursollwert des Geräts (×0,1 °C). Im automatischen Modus versucht der Regler, diese Temperatur zu halten."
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
        "description_de": "Betriebsmodus der Destratifikation. Definiert ob automatisch (abhängig/unabhängig vom Betriebsmodus) oder deaktiviert.",
        "values_de": {
          "1": "DEST_MD_OFF — deaktiviert",
          "2": "DEST_MD_AUTO_DEPEND — AUTO abhängig vom Betriebsmodus",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO unabhängig"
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
        "description_de": "SW3.5=K1 (3 Stufen): 1=Aus, 2=Heizen 1, 3=Heizen 2, 4=Heizen 3. SW3.5=K2 (2 Stufen): 1=Aus, 2=Heizen 1, 3=Heizen 2.",
        "values_de": {
          "1": "Aus — Heizung deaktiviert",
          "2": "1 — Heizstufe 1",
          "3": "2 — Heizstufe 2",
          "4": "3 — Heizstufe 3 (nur SW3.5=K1)"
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
        "description_de": "Betriebsmodus.",
        "values_de": {
          "0": "WM_TS — lokaler TS-Regler",
          "1": "WM_OFF — aus",
          "2": "WM_AUTO — automatischer Modus",
          "3": "WM_HEAT — manuelles Heizen",
          "4": "WM_VENT — Lüftung"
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
        "description_de": "Lüftereffizienz-Einstellung. AC-Lüfter — 3 Stufen."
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
        "description_de": "Sollwert zum Auslösen der Destratifikation [K×0,1]."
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
        "description_de": "Elektrische Heizleistung für LEO EL L im manuellen Heizbetrieb (SW3.5=K1).",
        "values_de": {
          "1": "AUS/AUS — aus",
          "2": "AUS/EIN — Heizstufe 1",
          "3": "EIN/AUS — Heizstufe 2",
          "4": "EIN/EIN — Heizstufe 3"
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
        "description_de": "Elektrische Heizleistung für LEO EL S im manuellen Heizbetrieb (SW3.5=K2).",
        "values_de": {
          "1": "AUS/AUS — aus",
          "2": "AUS/EIN — Heizstufe 1",
          "3": "EIN/EIN — Heizstufe 2",
          "4": "EIN/EIN — Heizstufe 2"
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
        "description_de": "Minimale Lüftereffizienz nach Erreichen der Solltemperatur im AUTO-Modus [%]."
      },
      {
        "offset": 12,
        "name": "ModeManual_FanEffRef",
        "description": "Wydajność wentylatora po osiągnięciu temp. zadanej w trybie MANUAL [%].",
        "description_en": "Fan efficiency after attaining target temperature in MANUAL mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description_de": "Lüftereffizienz nach Erreichen der Solltemperatur im MANUELL-Modus [%]."
      }
    ]
  },
  "ROBUR NEXT-R (DRV ROBUR)": {
    "name": "ROBUR NEXT-R (DRV ROBUR)",
    "description": "Nagrzewnica gazowa ROBUR NEXT",
    "group_priority": 10,
    "input_registers": [
      {
        "offset": 5,
        "name": "T3",
        "description": "Temperatura przy suficie (czujnik T3).",
        "description_en": "Ceiling temperature (T3 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 6,
        "name": "T4",
        "description": "Temperatura w pomieszczeniu (czujnik T4).",
        "description_en": "Room temperature (T4 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 8,
        "name": "ExternalGasDetectTH1",
        "description": "Sygnał zewnętrznego czujnika gazu — próg pierwszy.",
        "description_en": "External gas sensor signal — first threshold.",
        "values": {
          "0": "Stężenie poniżej progu",
          "1": "Stężenie powyżej progu (ALARM)"
        },
        "values_en": {
          "0": "Concentration below threshold",
          "1": "Concentration exceeds threshold (ALARM)"
        }
      },
      {
        "offset": 9,
        "name": "ExternalGasDetectTH2",
        "description": "Sygnał zewnętrznego czujnika gazu — próg drugi.",
        "description_en": "External gas sensor signal — second threshold.",
        "values": {
          "0": "Stężenie poniżej progu",
          "1": "Stężenie powyżej progu (ALARM)"
        },
        "values_en": {
          "0": "Concentration below threshold",
          "1": "Concentration exceeds threshold (ALARM)"
        }
      },
      {
        "offset": 10,
        "name": "ExternalGasDetectVal",
        "description": "Stężenie gazu — wejście 0–10V DC (wymagana kalibracja czujnika).",
        "description_en": "Gas concentration — 0–10V DC input (sensor calibration required).",
        "min": 0,
        "max": 100,
        "unit": "x0.1 V (0–10 V DC)"
      },
      {
        "offset": 15,
        "name": "AntifreezeStateWarehouse",
        "description": "Stan ochrony przeciwzamrożeniowej magazynu.",
        "description_en": "Warehouse antifreeze protection state.",
        "values": {
          "1": "Praca normalna",
          "2": "Aktywna ochrona przeciwzamrożeniowa (ALARM)"
        },
        "values_en": {
          "1": "Normal work mode",
          "2": "Antifreeze protection active (ALARM)"
        }
      },
      {
        "offset": 16,
        "name": "FuseState",
        "description": "Stan bezpiecznika wentylatora.",
        "description_en": "Fan fuse state.",
        "values": {
          "0": "(tylko odczyt)",
          "1": "Sprawny",
          "2": "Uszkodzony (ALARM)"
        },
        "values_en": {
          "0": "(read only)",
          "1": "Working",
          "2": "Blown (ALARM)"
        }
      },
      {
        "offset": 17,
        "name": "GasAlarmState",
        "description": "Alarm Robur — gaz/płomień. Odczyt z zacisku nr 6 (terminal wewnątrz nagrzewnicy).",
        "description_en": "Robur alarm — gas/flame. Read from terminal 6 (inside heater).",
        "values": {
          "1": "Alarm (palnik / gaz) — ALARM",
          "2": "Brak alarmu"
        },
        "values_en": {
          "1": "Alarm (gas/flame) — ALARM",
          "2": "No alarm"
        }
      },
      {
        "offset": 18,
        "name": "STBAlarmState",
        "description": "Alarm temperatury wyciągu powietrza (STB).",
        "description_en": "Exhaust air temperature alarm (STB).",
        "values": {
          "0": "Brak czujnika (ALARM)",
          "1": "Alarm STB aktywny (T3 >= T_STB_REF) — ALARM",
          "2": "Brak alarmu STB"
        },
        "values_en": {
          "0": "Sensor not connected (ALARM)",
          "1": "STB alarm active (T3 >= T_STB_REF) — ALARM",
          "2": "No STB alarm"
        }
      },
      {
        "offset": 19,
        "name": "FilterWorkTime",
        "description": "Czas pracy filtra. Czas rzeczywisty = 5 × wartość [min].",
        "description_en": "Filter operating time. Actual value = 5 × register value [min].",
        "min": 0,
        "max": 65535,
        "unit": "x5 min"
      }
    ],
    "holding_registers_single": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "0": "WM_NS — tylko odczyt",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HEAT_AUTO — automatyczne grzanie",
          "3": "WM_HEAT_MANUAL — ręczne grzanie",
          "4": "WM_VENTILATION — wentylacja"
        },
        "values_en": {
          "0": "WM_NS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT_AUTO — automatic heating",
          "3": "WM_HEAT_MANUAL — manual heating",
          "4": "WM_VENTILATION — ventilation"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
      },
      {
        "offset": 5,
        "name": "AntifreezeWareHouseOn",
        "values": {
          "1": "ON — włączony",
          "2": "OFF — wyłączony"
        },
        "values_en": {
          "1": "ON — enabled",
          "2": "OFF — disabled"
        },
        "description": "Włączenie/wyłączenie ochrony przeciwzamrożeniowej pomieszczenia. Gdy aktywna, urządzenie utrzymuje temperaturę powyżej progu AntifreezeWareHouseTempRef.",
        "description_en": "Enable/disable warehouse antifreeze protection. When active, the device maintains temperature above the AntifreezeWareHouseTempRef threshold."
      },
      {
        "offset": 6,
        "name": "AntifreezeWareHouseTempRef",
        "min": 50,
        "max": 150,
        "unit": "°C×0.1",
        "description": "Temperatura progowa ochrony przeciwzamrożeniowej pomieszczenia (x0,1 degC). Poniżej tej wartości aktywuje się grzanie zabezpieczające.",
        "description_en": "Warehouse antifreeze temperature threshold (x0.1 degC). Below this value, the protective heating is activated."
      },
      {
        "offset": 12,
        "name": "GasAlarmReset",
        "values": {
          "0": "RO — tylko odczyt",
          "1": "ON — wysyłanie sygnału resetującego (ciągłe)",
          "2": "OFF — zatrzymanie sygnału resetującego"
        },
        "description": "Reset alarmu gazowego/płomieniowego. Czas resetu nie powinien przekraczać 5 s (następnie ustawić wartość na 0x02)",
        "values_en": {
          "0": "RO — read-only",
          "1": "ON — sending reset signal (continuous)",
          "2": "OFF — stop reset signal"
        },
        "description_en": "Gas/flame alarm reset. Reset time must not exceed 5 s (then set value to 0x02)"
      },
      {
        "offset": 14,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes."
      },
      {
        "offset": 15,
        "name": "TLeadVal",
        "min": -600,
        "max": 600,
        "unit": "°C×0.1",
        "description": "Wartość temperatury wiodącej podawana przez BMS przez Modbus (x0,1 degC). Aktywna gdy TLeadSensorSelect = TSL_TLEAD.",
        "description_en": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD."
      },
      {
        "offset": 16,
        "name": "TLeadSensorSelect",
        "values": {
          "0": "TSL_TNS — tylko odczyt",
          "1": "TSL_TLEAD — wartość przez Modbus (TLeadVal)",
          "3": "TSL_T4 — czujnik T4 (temperatura pomieszczenia)"
        },
        "values_en": {
          "0": "TSL_TNS — read-only",
          "1": "TSL_TLEAD — value via Modbus (TLeadVal)",
          "3": "TSL_T4 — T4 sensor (room temperature)"
        },
        "description": "Wybór źródła temperatury wiodącej używanej przez algorytm sterowania.",
        "description_en": "Selection of the lead temperature source used by the control algorithm."
      },
      {
        "offset": 18,
        "name": "STBTemperatureAlarmOn",
        "min": 810,
        "max": 1200,
        "unit": "°C×0.1",
        "description": "Temperatura progowa alarmu STB (Input Register 0x12). Alarm aktywny gdy wartość ustawiona > T3 (IR 0x05). Domyślna wartość 900 zapewnia wystąpienie błędu przed rzeczywistym alarmem STB Robur (który wymaga ręcznego resetu ze skrzynki sterowniczej)",
        "description_en": "STB alarm activation temperature threshold (Input Register 0x12). Alarm active when set value > T3 (IR 0x05). Default value 900 ensures fault before actual Robur STB alarm (which requires manual reset from control box)"
      },
      {
        "offset": 19,
        "name": "FilterTimeCntRst",
        "values": {
          "0": "FLT_CNT_RST_NS — tylko odczyt (po resecie)",
          "1": "FLT_CNT_RST — reset licznika czasu filtra (FilterWorkTime = 0)"
        },
        "values_en": {
          "0": "FLT_CNT_RST_NS — read-only (after reset)",
          "1": "FLT_CNT_RST — reset filter time counter (FilterWorkTime = 0)"
        },
        "description": "Reset licznika czasu pracy filtra. Zapis wartości FLT_CNT_RST zeruje rejestr FilterWorkTime.",
        "description_en": "Filter operating time counter reset. Writing FLT_CNT_RST zeroes the FilterWorkTime register."
      },
      {
        "offset": 20,
        "name": "STBTemperatureAlarmOff",
        "min": 610,
        "max": 800,
        "unit": "°C×0.1",
        "description": "Temperatura resetowania alarmu STB. Reset możliwy gdy wartość ustawiona > T3 (IR 0x05). Dodatkowy warunek: STB_T_OFF < STB_T_REF",
        "description_en": "STB alarm reset temperature. Reset possible when set value > T3 (IR 0x05). Additional condition: STB_T_OFF < STB_T_REF"
      },
      {
        "offset": 21,
        "name": "STBAlarmReset",
        "values": {
          "1": "ON — reset alarmu aktywny",
          "2": "OFF — reset alarmu nieaktywny"
        },
        "description": "Jeśli STB_T (T3, IR 0x03) < STBTemperatureAlarmOff (HR 0x14), rejestr zostanie automatycznie ustawiony na 0x02 (OFF)",
        "values_en": {
          "1": "ON — alarm reset active",
          "2": "OFF — alarm reset inactive"
        },
        "description_en": "If STB_T (T3, IR 0x03) < STBTemperatureAlarmOff (HR 0x14), register will be automatically set to 0x02 (OFF)"
      },
      {
        "offset": 22,
        "name": "ContModeFanSpeedRef",
        "values": {
          "0": "Fan OFF — wentylator wyłączony",
          "100": "Fan ON — wentylator włączony"
        },
        "description": "Ustawienie wydajności wentylatora po osiągnięciu temperatury docelowej",
        "values_en": {
          "0": "Fan OFF — fan off",
          "100": "Fan ON — fan on"
        },
        "description_en": "Fan capacity setpoint after reaching target temperature"
      },
      {
        "offset": 23,
        "name": "GasBurnerLvlRef",
        "values": {
          "0": "RO — tylko odczyt",
          "1": "FIRST_STEP — pierwszy stopień spalania",
          "2": "SECOND_STEP — drugi stopień spalania"
        },
        "description": "Ustawienie stopnia spalania gazu (aktywne tylko w trybie ręcznego grzania WM_HEAT_MANUAL)",
        "values_en": {
          "0": "RO — read-only",
          "1": "FIRST_STEP — first combustion stage",
          "2": "SECOND_STEP — second combustion stage"
        },
        "description_en": "Gas combustion stage setting (active only in WM_HEAT_MANUAL mode)"
      }
    ],
    "holding_registers_group": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "0": "WM_NS — tylko odczyt",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HEAT_AUTO — automatyczne grzanie",
          "3": "WM_HEAT_MANUAL — ręczne grzanie",
          "4": "WM_VENTILATION — wentylacja"
        },
        "values_en": {
          "0": "WM_NS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT_AUTO — automatic heating",
          "3": "WM_HEAT_MANUAL — manual heating",
          "4": "WM_VENTILATION — ventilation"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
      },
      {
        "offset": 12,
        "name": "STBTemperatureAlarmOn",
        "min": 810,
        "max": 1200,
        "unit": "°C×0.1",
        "description": "Temperatura progowa aktywacji alarmu STB.",
        "description_en": "STB alarm activation temperature threshold (Input Register 0x12). Alarm active when set value > T3 (IR 0x05). Default value 900 ensures fault before actual Robur STB alarm (which requires manual reset from control box)"
      },
      {
        "offset": 13,
        "name": "STBTemperatureAlarmOff",
        "min": 610,
        "max": 800,
        "unit": "°C×0.1",
        "description": "Temperatura resetowania alarmu STB.",
        "description_en": "STB alarm reset temperature. Reset possible when set value > T3 (IR 0x05). Additional condition: STB_T_OFF < STB_T_REF"
      },
      {
        "offset": 14,
        "name": "ContModeFanSpeedRef",
        "values": {
          "0": "Fan OFF — wentylator wyłączony",
          "100": "Fan ON — wentylator włączony"
        },
        "description": "Wydajność wentylatora po osiągnięciu temperatury docelowej.",
        "values_en": {
          "0": "Fan OFF — fan off",
          "100": "Fan ON — fan on"
        },
        "description_en": "Fan capacity setpoint after reaching target temperature"
      },
      {
        "offset": 15,
        "name": "GasBurnerLvlRef",
        "values": {
          "0": "RO — tylko odczyt",
          "1": "FIRST_STEP — pierwszy stopień spalania",
          "2": "SECOND_STEP — drugi stopień spalania"
        },
        "description": "Stopień spalania gazu (aktywne w trybie WM_HEAT_MANUAL).",
        "values_en": {
          "0": "RO — read-only",
          "1": "FIRST_STEP — first combustion stage",
          "2": "SECOND_STEP — second combustion stage"
        },
        "description_en": "Gas combustion stage setting (active only in WM_HEAT_MANUAL mode)"
      }
    ],
    "description_en": "ROBUR NEXT gas heater",
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy nagrzewnicy gazowej ROBUR.",
        "description_en": "Work mode.",
        "values": {
          "0": "NS — tylko odczyt",
          "1": "OFF — wyłączone",
          "2": "HEAT_AUTO — grzanie automatyczne",
          "3": "HEAT_MANUAL — grzanie ręczne",
          "4": "VENT — wentylacja"
        },
        "values_en": {
          "0": "NS — read only",
          "1": "OFF — off",
          "2": "HEAT_AUTO — automatic heating",
          "3": "HEAT_MANUAL — manual heating",
          "4": "VENT — ventilation"
        }
      },
      {
        "offset": 12,
        "name": "STBTemperatureAlarmOn",
        "description": "Temperatura aktywacji alarmu STB (T3 ≥ próg → alarm). Domyślnie 90,0°C [K×0,1].",
        "description_en": "Target temperature to invoke STB alarm state (T3 >= threshold). Default 90.0°C [K×0.1].",
        "min": 810,
        "max": 1200,
        "default": 900,
        "unit": "K×0.1"
      },
      {
        "offset": 13,
        "name": "STBTemperatureAlarmOff",
        "description": "Temperatura kasowania alarmu STB [K×0,1]. Warunek: STB_T_OFF < STB_T_REF.",
        "description_en": "Target temperature to reset STB alarm state [K×0.1]. Condition: STB_T_OFF < STB_T_REF.",
        "min": 610,
        "max": 800,
        "unit": "K×0.1"
      },
      {
        "offset": 14,
        "name": "ContModeFanSpeedRef",
        "description": "Prędkość wentylatora po osiągnięciu temperatury zadanej (0=wyłączony, 100=włączony).",
        "description_en": "Fan speed after attaining target temperature (0=off, 100=on).",
        "values": {
          "0": "Fan off — wentylator wyłączony",
          "100": "Fan on — wentylator włączony"
        }
      },
      {
        "offset": 15,
        "name": "GasBurnerLvlRef",
        "description": "Moc palnika gazowego w trybie grzania ręcznego.",
        "description_en": "Gas heater power in manual heating work mode.",
        "values": {
          "0": "Read only — tylko odczyt",
          "1": "Stopień 1 palnika",
          "2": "Stopień 2 palnika"
        },
        "values_en": {
          "0": "Read only",
          "1": "Gas burner first step",
          "2": "Gas burner second step"
        }
      }
    ]
  },
  "ROBUR NEXT-R KM (DRV ROBUR KM)": {
    "name": "ROBUR NEXT-R KM (DRV ROBUR KM)",
    "description": "Nagrzewnica gazowa ROBUR NEXT z klapą mieszającą",
    "group_priority": 11,
    "input_registers": [
      {
        "offset": 4,
        "name": "T1",
        "description": "Temperatura powietrza świeżego (czujnik T1).",
        "description_en": "Fresh air temperature (T1 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 5,
        "name": "T3",
        "description": "Temperatura wyciągu powietrza (czujnik T3).",
        "description_en": "Exhaust air temperature (T3 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 6,
        "name": "T4",
        "description": "Temperatura w pomieszczeniu (czujnik T4).",
        "description_en": "Room temperature (T4 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 8,
        "name": "ExternalGasDetectTH1",
        "description": "Sygnał zewnętrznego czujnika gazu — próg pierwszy.",
        "description_en": "External gas sensor signal — first threshold.",
        "values": {
          "0": "Stężenie poniżej progu",
          "1": "Stężenie powyżej progu (ALARM)"
        },
        "values_en": {
          "0": "Concentration below threshold",
          "1": "Concentration exceeds threshold (ALARM)"
        }
      },
      {
        "offset": 9,
        "name": "ExternalGasDetectTH2",
        "description": "Sygnał zewnętrznego czujnika gazu — próg drugi.",
        "description_en": "External gas sensor signal — second threshold.",
        "values": {
          "0": "Stężenie poniżej progu",
          "1": "Stężenie powyżej progu (ALARM)"
        },
        "values_en": {
          "0": "Concentration below threshold",
          "1": "Concentration exceeds threshold (ALARM)"
        }
      },
      {
        "offset": 10,
        "name": "ExternalGasDetectVal",
        "description": "Stężenie gazu — wejście 0–10V DC.",
        "description_en": "Gas concentration — 0–10V DC input.",
        "min": 0,
        "max": 100,
        "unit": "x0.1 V (0–10 V DC)"
      },
      {
        "offset": 11,
        "name": "FanRoofTK",
        "description": "Sygnał TK z wentylatora dachowego.",
        "description_en": "TK signal from roof fan.",
        "values": {
          "1": "Temperatura poniżej limitu bezpieczeństwa",
          "2": "Temperatura powyżej limitu (ALARM)"
        },
        "values_en": {
          "1": "Temperature below safe limit",
          "2": "Temperature above safe limit (ALARM)"
        }
      },
      {
        "offset": 12,
        "name": "FanRoofEff",
        "description": "Wydajność wentylatora dachowego.",
        "description_en": "Roof fan capacity.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 13,
        "name": "DamperLevel",
        "description": "Aktualna pozycja klapy mieszania.",
        "description_en": "Current mixing damper position.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 14,
        "name": "DamperForceState",
        "description": "Stan wymuszenia pozycji klapy (tryb DamperForceMode = ON).",
        "description_en": "Damper forcing state (DamperForceMode = ON).",
        "values": {
          "1": "T4 >= DamperForceTempRef",
          "2": "T4 < DamperForceTempRef"
        },
        "values_en": {
          "1": "T4 >= DamperForceTempRef",
          "2": "T4 < DamperForceTempRef"
        }
      },
      {
        "offset": 15,
        "name": "AntifreezeStateWarehouse",
        "description": "Stan ochrony przeciwzamrożeniowej magazynu.",
        "description_en": "Warehouse antifreeze protection state.",
        "values": {
          "1": "Praca normalna",
          "2": "Aktywna ochrona przeciwzamrożeniowa (ALARM)"
        },
        "values_en": {
          "1": "Normal work mode",
          "2": "Antifreeze protection active (ALARM)"
        }
      },
      {
        "offset": 16,
        "name": "FuseState",
        "description": "Stan bezpiecznika wentylatora.",
        "description_en": "Fan fuse state.",
        "values": {
          "0": "(tylko odczyt)",
          "1": "Sprawny",
          "2": "Uszkodzony (ALARM)"
        },
        "values_en": {
          "0": "(read only)",
          "1": "Working",
          "2": "Blown (ALARM)"
        }
      },
      {
        "offset": 17,
        "name": "GasAlarmState",
        "description": "Alarm Robur — gaz/płomień.",
        "description_en": "Robur alarm — gas/flame.",
        "values": {
          "1": "Alarm (palnik / gaz) — ALARM",
          "2": "Brak alarmu"
        },
        "values_en": {
          "1": "Alarm (gas/flame) — ALARM",
          "2": "No alarm"
        }
      },
      {
        "offset": 18,
        "name": "STBAlarmState",
        "description": "Alarm STB — temperatura wyciągu powietrza.",
        "description_en": "STB alarm — exhaust air temperature.",
        "values": {
          "0": "Brak czujnika (ALARM)",
          "1": "Alarm STB aktywny (T3 >= T_STB_REF) — ALARM",
          "2": "Brak alarmu STB"
        },
        "values_en": {
          "0": "Sensor not connected (ALARM)",
          "1": "STB alarm active (T3 >= T_STB_REF) — ALARM",
          "2": "No STB alarm"
        }
      },
      {
        "offset": 19,
        "name": "FilterWorkTime",
        "description": "Czas pracy filtra. Czas rzeczywisty = 5 × wartość [min].",
        "description_en": "Filter operating time. Actual value = 5 × register value [min].",
        "min": 0,
        "max": 65535,
        "unit": "x5 min"
      }
    ],
    "holding_registers_single": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "0": "WM_NS — tylko odczyt",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HEAT_AUTO — automatyczne grzanie",
          "3": "WM_HEAT_MANUAL — ręczne grzanie",
          "4": "WM_VENTILATION — wentylacja"
        },
        "values_en": {
          "0": "WM_NS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT_AUTO — automatic heating",
          "3": "WM_HEAT_MANUAL — manual heating",
          "4": "WM_VENTILATION — ventilation"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
      },
      {
        "offset": 5,
        "name": "AntifreezeWareHouseOn",
        "values": {
          "1": "ON — włączony",
          "2": "OFF — wyłączony"
        },
        "values_en": {
          "1": "ON — enabled",
          "2": "OFF — disabled"
        },
        "description": "Włączenie/wyłączenie ochrony przeciwzamrożeniowej pomieszczenia. Gdy aktywna, urządzenie utrzymuje temperaturę powyżej progu AntifreezeWareHouseTempRef.",
        "description_en": "Enable/disable warehouse antifreeze protection. When active, the device maintains temperature above the AntifreezeWareHouseTempRef threshold."
      },
      {
        "offset": 6,
        "name": "AntifreezeWareHouseTempRef",
        "min": 50,
        "max": 150,
        "unit": "°C×0.1",
        "description": "Temperatura progowa ochrony przeciwzamrożeniowej pomieszczenia (x0,1 degC). Poniżej tej wartości aktywuje się grzanie zabezpieczające.",
        "description_en": "Warehouse antifreeze temperature threshold (x0.1 degC). Below this value, the protective heating is activated."
      },
      {
        "offset": 7,
        "name": "DamperForceMode",
        "values": {
          "0": "DAMPER_FMD_NS — tylko odczyt",
          "1": "DAMPER_FMD_OFF — wymuszanie wyłączone",
          "2": "DAMPER_FMD_ON — wymuszanie włączone (jeśli T1 < DamperForceTempRef)"
        },
        "values_en": {
          "0": "DAMPER_FMD_NS — read-only",
          "1": "DAMPER_FMD_OFF — forcing disabled",
          "2": "DAMPER_FMD_ON — forcing enabled (if T1 < DamperForceTempRef)"
        },
        "description": "Tryb wymuszenia pozycji przepustnicy powietrza. Gdy aktywny, przepustnica przyjmuje pozycję DamperForceLevelRef jeśli temperatura T1 < DamperForceTempRef.",
        "description_en": "Air damper position forcing mode. When active, the damper moves to DamperForceLevelRef position if temperature T1 < DamperForceTempRef."
      },
      {
        "offset": 8,
        "name": "DamperForceTempRef",
        "min": -100,
        "max": 150,
        "unit": "°C×0.1",
        "description": "Temperatura wymuszonego otwarcia klapy. Połączona z T1 (temperatura świeżego powietrza — IR 0x04)",
        "description_en": "Forced damper opening temperature. Connected to T1 (fresh air temperature — IR 0x04)"
      },
      {
        "offset": 9,
        "name": "DamperForceLevelRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Docelowe otwarcie klapy przy wymuszeniu (DamperForceMode == DAMPER_FMD_ON, warunek: Temp < DamperForceTempRef)",
        "description_en": "Target damper opening when forced (DamperForceMode == DAMPER_FMD_ON, condition: Temp < DamperForceTempRef)"
      },
      {
        "offset": 10,
        "name": "DamperLevelRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Pozycja klapy mieszającej",
        "description_en": "Mixing damper position"
      },
      {
        "offset": 11,
        "name": "DamperContLevelRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Pozycja klapy gdy WorkMode == WM_WINTER_CONT",
        "description_en": "Damper position when WorkMode == WM_WINTER_CONT"
      },
      {
        "offset": 12,
        "name": "GasAlarmReset",
        "values": {
          "0": "RO — tylko odczyt",
          "1": "ON — wysyłanie sygnału resetującego (ciągłe)",
          "2": "OFF — zatrzymanie sygnału resetującego"
        },
        "description": "Reset alarmu gazowego/płomieniowego. Czas resetu nie powinien przekraczać 5 s (następnie ustawić wartość na 0x02)",
        "values_en": {
          "0": "RO — read-only",
          "1": "ON — sending reset signal (continuous)",
          "2": "OFF — stop reset signal"
        },
        "description_en": "Gas/flame alarm reset. Reset time must not exceed 5 s (then set value to 0x02)"
      },
      {
        "offset": 13,
        "name": "FanRoofForceEffRef",
        "min": -100,
        "max": 100,
        "unit": "%",
        "description": "Wymuszenie prędkości wentylatora dachowego — wartość dodawana do aktualnej prędkości",
        "description_en": "Roof fan speed override — value added to current speed"
      },
      {
        "offset": 14,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes."
      },
      {
        "offset": 15,
        "name": "TLeadVal",
        "min": -600,
        "max": 600,
        "unit": "°C×0.1",
        "description": "Wartość temperatury wiodącej podawana przez BMS przez Modbus (x0,1 degC). Aktywna gdy TLeadSensorSelect = TSL_TLEAD.",
        "description_en": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD."
      },
      {
        "offset": 16,
        "name": "TLeadSensorSelect",
        "values": {
          "0": "TSL_TNS — tylko odczyt",
          "1": "TSL_TLEAD — wartość przez Modbus (TLeadVal)",
          "3": "TSL_T4 — czujnik T4 (temperatura pomieszczenia)"
        },
        "values_en": {
          "0": "TSL_TNS — read-only",
          "1": "TSL_TLEAD — value via Modbus (TLeadVal)",
          "3": "TSL_T4 — T4 sensor (room temperature)"
        },
        "description": "Wybór źródła temperatury wiodącej używanej przez algorytm sterowania.",
        "description_en": "Selection of the lead temperature source used by the control algorithm."
      },
      {
        "offset": 17,
        "name": "FanRoofMode",
        "values": {
          "0": "FR_MD_NS — tylko odczyt",
          "1": "FR_MD_01 — zależny od pozycji klapy (DamperLevelRef) i nastawy wentylatora (FanEffRef)",
          "2": "FR_MD_02 — zależny wyłącznie od pozycji klapy (DamperLevelRef)"
        },
        "values_en": {
          "0": "FR_MD_NS — read-only",
          "1": "FR_MD_01 — dependent on damper position (DamperLevelRef) and fan setpoint (FanEffRef)",
          "2": "FR_MD_02 — dependent on damper position only (DamperLevelRef)"
        },
        "description": "Tryb pracy wentylatora dachowego/wywiewnego. Określa zależność pracy wentylatora od pozycji przepustnicy i nastawy.",
        "description_en": "Roof/exhaust fan operating mode. Defines the fan's dependency on damper position and setpoint."
      },
      {
        "offset": 18,
        "name": "STBTemperatureAlarmOn",
        "min": 810,
        "max": 1200,
        "unit": "°C×0.1",
        "description": "Temperatura progowa alarmu STB (IR 0x12). Alarm aktywny gdy wartość ustawiona > T3 (IR 0x05)",
        "description_en": "STB alarm activation temperature threshold (IR 0x12). Alarm active when set value > T3 (IR 0x05)"
      },
      {
        "offset": 19,
        "name": "FilterTimeCntRst",
        "values": {
          "0": "FLT_CNT_RST_NS — tylko odczyt (po resecie)",
          "1": "FLT_CNT_RST — reset licznika czasu filtra (FilterWorkTime = 0)"
        },
        "values_en": {
          "0": "FLT_CNT_RST_NS — read-only (after reset)",
          "1": "FLT_CNT_RST — reset filter time counter (FilterWorkTime = 0)"
        },
        "description": "Reset licznika czasu pracy filtra. Zapis wartości FLT_CNT_RST zeruje rejestr FilterWorkTime.",
        "description_en": "Filter operating time counter reset. Writing FLT_CNT_RST zeroes the FilterWorkTime register."
      },
      {
        "offset": 20,
        "name": "STBTemperatureAlarmOff",
        "min": 610,
        "max": 800,
        "unit": "°C×0.1",
        "description": "Temperatura resetowania alarmu STB. Reset możliwy gdy wartość ustawiona > T3. Dodatkowy warunek: STB_T_OFF < STB_T_REF",
        "description_en": "STB alarm reset temperature. Reset possible when set value > T3. Additional condition: STB_T_OFF < STB_T_REF"
      },
      {
        "offset": 21,
        "name": "STBAlarmReset",
        "values": {
          "1": "ON — reset alarmu aktywny",
          "2": "OFF — reset alarmu nieaktywny"
        },
        "description": "Jeśli STB_T (T3, IR 0x03) < STBTemperatureAlarmOff (HR 0x14), rejestr zostanie automatycznie ustawiony na 0x02 (OFF)",
        "values_en": {
          "1": "ON — alarm reset active",
          "2": "OFF — alarm reset inactive"
        },
        "description_en": "If STB_T (T3, IR 0x03) < STBTemperatureAlarmOff (HR 0x14), register will be automatically set to 0x02 (OFF)"
      },
      {
        "offset": 22,
        "name": "ContModeFanSpeedRef",
        "values": {
          "0": "Fan OFF — wentylator wyłączony",
          "100": "Fan ON — wentylator włączony"
        },
        "description": "Ustawienie wydajności wentylatora po osiągnięciu temperatury docelowej",
        "values_en": {
          "0": "Fan OFF — fan off",
          "100": "Fan ON — fan on"
        },
        "description_en": "Fan capacity setpoint after reaching target temperature"
      },
      {
        "offset": 23,
        "name": "GasBurnerLvlRef",
        "values": {
          "0": "RO — tylko odczyt",
          "1": "FIRST_STEP — pierwszy stopień spalania",
          "2": "SECOND_STEP — drugi stopień spalania"
        },
        "description": "Ustawienie stopnia spalania gazu (aktywne tylko w trybie ręcznego grzania WM_HEAT_MANUAL)",
        "values_en": {
          "0": "RO — read-only",
          "1": "FIRST_STEP — first combustion stage",
          "2": "SECOND_STEP — second combustion stage"
        },
        "description_en": "Gas combustion stage setting (active only in WM_HEAT_MANUAL mode)"
      }
    ],
    "holding_registers_group": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "0": "WM_NS — tylko odczyt",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HEAT_AUTO — automatyczne grzanie",
          "3": "WM_HEAT_MANUAL — ręczne grzanie",
          "4": "WM_VENTILATION — wentylacja"
        },
        "values_en": {
          "0": "WM_NS — read-only",
          "1": "WM_OFF — device off",
          "2": "WM_HEAT_AUTO — automatic heating",
          "3": "WM_HEAT_MANUAL — manual heating",
          "4": "WM_VENTILATION — ventilation"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
      },
      {
        "offset": 5,
        "name": "DamperForceMode",
        "values": {
          "0": "DAMPER_FMD_NS — tylko odczyt",
          "1": "DAMPER_FMD_OFF — wymuszanie wyłączone",
          "2": "DAMPER_FMD_ON — wymuszanie włączone (jeśli T1 < DamperForceTempRef)"
        },
        "values_en": {
          "0": "DAMPER_FMD_NS — read-only",
          "1": "DAMPER_FMD_OFF — forcing disabled",
          "2": "DAMPER_FMD_ON — forcing enabled (if T1 < DamperForceTempRef)"
        },
        "description": "Tryb wymuszenia pozycji przepustnicy powietrza. Gdy aktywny, przepustnica przyjmuje pozycję DamperForceLevelRef jeśli temperatura T1 < DamperForceTempRef.",
        "description_en": "Air damper position forcing mode. When active, the damper moves to DamperForceLevelRef position if temperature T1 < DamperForceTempRef."
      },
      {
        "offset": 6,
        "name": "DamperForceTempRef",
        "min": -100,
        "max": 150,
        "unit": "°C×0.1",
        "description": "Temperatura wymuszonego otwarcia klapy.",
        "description_en": "Forced damper opening temperature. Connected to T1 (fresh air temperature — IR 0x04)"
      },
      {
        "offset": 7,
        "name": "DamperForceLevelRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Docelowe otwarcie klapy przy wymuszeniu.",
        "description_en": "Target damper opening when forced (DamperForceMode == DAMPER_FMD_ON, condition: Temp < DamperForceTempRef)"
      },
      {
        "offset": 8,
        "name": "DamperLevelRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Pozycja klapy mieszającej.",
        "description_en": "Mixing damper position"
      },
      {
        "offset": 9,
        "name": "DamperContLevelRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Pozycja klapy gdy WorkMode = WM_WINTER_CONT.",
        "description_en": "Damper position when WorkMode == WM_WINTER_CONT"
      },
      {
        "offset": 10,
        "name": "FanRoofForceEffRef",
        "min": -100,
        "max": 100,
        "unit": "%",
        "description": "Wymuszenie prędkości wentylatora dachowego.",
        "description_en": "Roof fan speed override — value added to current speed"
      },
      {
        "offset": 11,
        "name": "FanRoofMode",
        "values": {
          "0": "FR_MD_NS — tylko odczyt",
          "1": "FR_MD_01 — zależny od pozycji klapy i nastawy wentylatora",
          "2": "FR_MD_02 — zależny wyłącznie od pozycji klapy"
        },
        "values_en": {
          "0": "FR_MD_NS — read-only",
          "1": "FR_MD_01 — dependent on damper position and fan setpoint",
          "2": "FR_MD_02 — dependent on damper position only"
        },
        "description": "Tryb pracy wentylatora dachowego/wywiewnego. Określa zależność pracy wentylatora od pozycji przepustnicy i nastawy.",
        "description_en": "Roof/exhaust fan operating mode. Defines the fan's dependency on damper position and setpoint."
      },
      {
        "offset": 12,
        "name": "STBTemperatureAlarmOn",
        "min": 810,
        "max": 1200,
        "unit": "°C×0.1",
        "description": "Temperatura progowa aktywacji alarmu STB.",
        "description_en": "STB alarm activation temperature threshold (IR 0x12). Alarm active when set value > T3 (IR 0x05)"
      },
      {
        "offset": 13,
        "name": "STBTemperatureAlarmOff",
        "min": 610,
        "max": 800,
        "unit": "°C×0.1",
        "description": "Temperatura resetowania alarmu STB.",
        "description_en": "STB alarm reset temperature. Reset possible when set value > T3. Additional condition: STB_T_OFF < STB_T_REF"
      },
      {
        "offset": 14,
        "name": "ContModeFanSpeedRef",
        "values": {
          "0": "Fan OFF — wentylator wyłączony",
          "100": "Fan ON — wentylator włączony"
        },
        "description": "Wydajność wentylatora po osiągnięciu temperatury docelowej.",
        "values_en": {
          "0": "Fan OFF — fan off",
          "100": "Fan ON — fan on"
        },
        "description_en": "Fan capacity setpoint after reaching target temperature"
      },
      {
        "offset": 15,
        "name": "GasBurnerLvlRef",
        "values": {
          "0": "RO — tylko odczyt",
          "1": "FIRST_STEP — pierwszy stopień spalania",
          "2": "SECOND_STEP — drugi stopień spalania"
        },
        "description": "Stopień spalania gazu (aktywne w trybie WM_HEAT_MANUAL).",
        "values_en": {
          "0": "RO — read-only",
          "1": "FIRST_STEP — first combustion stage",
          "2": "SECOND_STEP — second combustion stage"
        },
        "description_en": "Gas combustion stage setting (active only in WM_HEAT_MANUAL mode)"
      },
      {
        "offset": 16,
        "name": "ExternalInputTH1DamperLevelRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Pozycja klapy dla wejścia EXT TH1. Krok: 5.",
        "description_en": "Damper position for EXT TH1 input. Step: 5."
      },
      {
        "offset": 17,
        "name": "FilterMaxWorkTime",
        "description": "Czas po którym aktywuje się alarm filtra. Krok: 100.",
        "description_en": "Time after which filter alarm activates. Step: 100."
      },
      {
        "offset": 18,
        "name": "ExternalInputTH2DamperLevelRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Pozycja klapy dla wejścia EXT TH2. Krok: 5.",
        "description_en": "Damper position for EXT TH2 input. Step: 5."
      }
    ],
    "description_en": "ROBUR NEXT gas heater with mixing damper",
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy nagrzewnicy gazowej ROBUR KM.",
        "description_en": "Work mode.",
        "values": {
          "0": "NS — tylko odczyt",
          "1": "OFF — wyłączone",
          "2": "HEAT_AUTO — grzanie automatyczne",
          "3": "HEAT_MANUAL — grzanie ręczne",
          "4": "VENT — wentylacja"
        },
        "values_en": {
          "0": "NS — read only",
          "1": "OFF — off",
          "2": "HEAT_AUTO — automatic heating",
          "3": "HEAT_MANUAL — manual heating",
          "4": "VENT — ventilation"
        }
      },
      {
        "offset": 5,
        "name": "DamperForceMode",
        "description": "Tryb wymuszenia klapy mieszania.",
        "description_en": "Damper forcing mode.",
        "values": {
          "0": "DAMPER_FMD_NS — tylko odczyt",
          "1": "DAMPER_FMD_OFF — wymuszenie wyłączone",
          "2": "DAMPER_FMD_ON — zależnie od temperatury T1"
        },
        "values_en": {
          "0": "DAMPER_FMD_NS — read only",
          "1": "DAMPER_FMD_OFF — forcing off",
          "2": "DAMPER_FMD_ON — depends on T1 temperature"
        }
      },
      {
        "offset": 6,
        "name": "DamperForceTempRef",
        "description": "Temperatura graniczna otwierania klapy w trybie wymuszenia [K×0,1].",
        "description_en": "Target temperature to open damper in forcing mode [K×0.1].",
        "min": -100,
        "max": 150,
        "unit": "K×0.1"
      },
      {
        "offset": 7,
        "name": "DamperForceLevelRef",
        "description": "Pozycja klapy w trybie wymuszenia DAMPER_FMD_ON [%].",
        "description_en": "Damper position in DAMPER_FMD_ON mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 8,
        "name": "DamperLevelRef",
        "description": "Pozycja klapy mieszania [%].",
        "description_en": "Damper position [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 9,
        "name": "DamperContLevelRef",
        "description": "Pozycja klapy w trybie WM_WINTER_CONT [%]. Domyślnie 30%.",
        "description_en": "Damper position in WM_WINTER_CONT mode [%]. Default 30%.",
        "min": 0,
        "max": 100,
        "default": 30,
        "unit": "%"
      },
      {
        "offset": 10,
        "name": "FanRoofForceEffRef",
        "description": "Wymuszenie zwiększenia prędkości wentylatora dachowego (dodawane do FanEffRef) [%].",
        "description_en": "Forcing fan roof speed increase (added to FanEffRef) [%].",
        "min": -100,
        "max": 100,
        "default": 0,
        "unit": "%"
      },
      {
        "offset": 11,
        "name": "FanRoofMode",
        "description": "Tryb pracy wentylatora dachowego.",
        "description_en": "Fan roof work mode.",
        "values": {
          "0": "FR_MD_NS — tylko odczyt",
          "1": "FR_MD_01 — zależnie od DamperLevelRef i FanEffRef",
          "2": "FR_MD_02 — zależnie od DamperLevelRef"
        },
        "values_en": {
          "0": "FR_MD_NS — read only",
          "1": "FR_MD_01 — depends on DamperLevelRef and FanEffRef",
          "2": "FR_MD_02 — depends on DamperLevelRef"
        }
      },
      {
        "offset": 12,
        "name": "STBTemperatureAlarmOn",
        "description": "Temperatura aktywacji alarmu STB [K×0,1]. Domyślnie 90,0°C.",
        "description_en": "Target temperature to invoke STB alarm state [K×0.1]. Default 90.0°C.",
        "min": 810,
        "max": 1200,
        "default": 900,
        "unit": "K×0.1"
      },
      {
        "offset": 13,
        "name": "STBTemperatureAlarmOff",
        "description": "Temperatura kasowania alarmu STB [K×0,1].",
        "description_en": "Target temperature to reset STB alarm state [K×0.1].",
        "min": 610,
        "max": 800,
        "unit": "K×0.1"
      },
      {
        "offset": 14,
        "name": "ContModeFanSpeedRef",
        "description": "Prędkość wentylatora po osiągnięciu temperatury zadanej (0=wyłączony, 100=włączony).",
        "description_en": "Fan speed after attaining target temperature (0=off, 100=on).",
        "values": {
          "0": "Fan off — wentylator wyłączony",
          "100": "Fan on — wentylator włączony"
        }
      },
      {
        "offset": 15,
        "name": "GasBurnerLvlRef",
        "description": "Moc palnika gazowego w trybie grzania ręcznego.",
        "description_en": "Gas heater power in manual heating work mode.",
        "values": {
          "0": "Read only — tylko odczyt",
          "1": "Stopień 1 palnika",
          "2": "Stopień 2 palnika"
        },
        "values_en": {
          "0": "Read only",
          "1": "Gas burner first step",
          "2": "Gas burner second step"
        }
      },
      {
        "offset": 16,
        "name": "ExternalInputTH1DamperLevelRef",
        "description": "Pozycja klapy dla sygnału zewnętrznego EXT TH1 [%].",
        "description_en": "Damper position for EXT TH1 [%].",
        "min": 0,
        "max": 100,
        "default": 100,
        "unit": "%"
      },
      {
        "offset": 17,
        "name": "FilterMaxWorkTime",
        "description": "Czas pracy filtra do aktywacji alarmu filtra [h].",
        "description_en": "Time after which the filter alarm will activate [h].",
        "min": 100,
        "max": 4000,
        "default": 4000,
        "unit": "h"
      },
      {
        "offset": 18,
        "name": "ExternalInputTH2DamperLevelRef",
        "description": "Pozycja klapy dla sygnału zewnętrznego EXT TH2 [%].",
        "description_en": "Damper position for EXT TH2 [%].",
        "min": 0,
        "max": 100,
        "default": 100,
        "unit": "%"
      }
    ]
  },
  "LEO COOL (DRV COOL)": {
    "name": "LEO COOL (DRV COOL)",
    "description": "Nagrzewnica/chłodnica wodna",
    "group_priority": 12,
    "input_registers": [
      {
        "offset": 4,
        "name": "T3",
        "description": "Temperatura przy suficie (czujnik T3).",
        "description_en": "Ceiling temperature (T3 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura w pomieszczeniu (czujnik T4).",
        "description_en": "Room temperature (T4 sensor).",
        "min": -500,
        "max": 1000,
        "unit": "x0.1 °C"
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
        }
      },
      {
        "offset": 7,
        "name": "AntifreezeState",
        "description": "Stan ochrony przeciwzamrożeniowej magazynu — 8 bitów.",
        "description_en": "Warehouse antifreeze protection state — 8 bits.",
        "values": {
          "1": "Tryb normalny",
          "2": "Aktywna ochrona — parametry nadpisane (ALARM)"
        },
        "values_en": {
          "1": "Normal mode",
          "2": "Antifreeze active — parameters overwritten (ALARM)"
        }
      },
      {
        "offset": 9,
        "name": "FilterPressureState",
        "description": "Stan presostatu filtra.",
        "description_en": "Filter pressure switch state.",
        "values": {
          "0": "Zły stan / niepodłączony",
          "2": "Dobry stan"
        },
        "values_en": {
          "0": "Bad condition or not connected",
          "2": "Good condition, connected"
        }
      },
      {
        "offset": 10,
        "name": "FuseState",
        "description": "Stan bezpiecznika wentylatorów (bity). Przykład: 0x100 = OK, 0x200 = przepalony.",
        "description_en": "Fan fuse state (bits). Example: 0x100 = OK, 0x200 = blown.",
        "values": {
          "0": "(tylko odczyt)",
          "1": "Sprawny",
          "2": "Uszkodzony (ALARM)"
        },
        "values_en": {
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
        }
      }
    ],
    "holding_registers_single": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "0": "WM_DEF — wartość domyślna po resecie zasilania",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HT_AUTO — automatyczne grzanie",
          "3": "WM_HT_MANUAL — ręczne grzanie",
          "4": "WM_COOL_AUTO — automatyczne chłodzenie",
          "5": "WM_COOL_MANUAL — ręczne chłodzenie",
          "6": "WM_VENT — wentylacja"
        },
        "values_en": {
          "0": "WM_DEF — default after power reset",
          "1": "WM_OFF — device off",
          "2": "WM_HT_AUTO — automatic heating",
          "3": "WM_HT_MANUAL — manual heating",
          "4": "WM_COOL_AUTO — automatic cooling",
          "5": "WM_COOL_MANUAL — manual cooling",
          "6": "WM_VENT — ventilation"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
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
        "description_en": "Enable/disable warehouse antifreeze protection. When active, the device maintains temperature above the AntifreezeWareHouseTempRef threshold."
      },
      {
        "offset": 6,
        "name": "AntifreezeWareHouseTempRef",
        "min": 50,
        "max": 150,
        "unit": "°C×0.1",
        "description": "Temperatura progowa ochrony przeciwzamrożeniowej pomieszczenia (x0,1 degC). Poniżej tej wartości aktywuje się grzanie zabezpieczające.",
        "description_en": "Warehouse antifreeze temperature threshold (x0.1 degC). Below this value, the protective heating is activated."
      },
      {
        "offset": 7,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "3-speed AC fan: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 8,
        "name": "Tref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura zadana urządzenia (x0,1 degC). Sterownik dąży do utrzymania tej temperatury w trybach automatycznych.",
        "description_en": "Device temperature setpoint (x0.1 degC). The controller tries to maintain this temperature in automatic modes."
      },
      {
        "offset": 9,
        "name": "TLeadVal",
        "min": -600,
        "max": 600,
        "unit": "°C×0.1",
        "description": "Wartość temperatury wiodącej podawana przez BMS przez Modbus (x0,1 degC). Aktywna gdy TLeadSensorSelect = TSL_TLEAD.",
        "description_en": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD."
      },
      {
        "offset": 10,
        "name": "TLeadSensorSelect",
        "values": {
          "0": "TSL_TNS — tylko odczyt",
          "1": "TSL_TLEAD — wartość przez Modbus (TLeadVal)",
          "3": "TSL_T4 — czujnik T4 (powietrze przed wymiennikiem wodnym)"
        },
        "values_en": {
          "0": "TSL_TNS — read-only",
          "1": "TSL_TLEAD — value via Modbus (TLeadVal)",
          "3": "TSL_T4 — T4 sensor (air before water heat exchanger)"
        },
        "description": "Wybór źródła temperatury wiodącej używanej przez algorytm sterowania.",
        "description_en": "Selection of the lead temperature source used by the control algorithm."
      },
      {
        "offset": 15,
        "name": "ModeAuto_FanEffRefMin",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Minimalna wydajność wentylatora w trybie AUTO. AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1, 34–66=bieg 2, 67–100=bieg 3",
        "description_en": "Minimum fan capacity in AUTO mode. 3-speed AC fan: 0=off, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3"
      },
      {
        "offset": 16,
        "name": "ModeAuto_FanEffRefMax",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Maksymalna wydajność wentylatora w trybie AUTO. AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1, 34–66=bieg 2, 67–100=bieg 3",
        "description_en": "Maximum fan capacity in AUTO mode. 3-speed AC fan: 0=off, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3"
      },
      {
        "offset": 17,
        "name": "ModeManual_FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora po osiągnięciu temperatury docelowej w trybie MANUAL. AC 3-biegowy: 0=wyłączony (FAN_SPEED0), 1–33=bieg 1, 34–66=bieg 2, 67–100=bieg 3",
        "description_en": "Fan capacity after reaching target temperature in MANUAL mode. 3-speed AC fan: 0=off, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3"
      }
    ],
    "holding_registers_group": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "0": "WM_DEF — wartość domyślna po resecie zasilania",
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_HT_AUTO — automatyczne grzanie",
          "3": "WM_HT_MANUAL — ręczne grzanie",
          "4": "WM_COOL_AUTO — automatyczne chłodzenie",
          "5": "WM_COOL_MANUAL — ręczne chłodzenie",
          "6": "WM_VENT — wentylacja"
        },
        "values_en": {
          "0": "WM_DEF — default after power reset",
          "1": "WM_OFF — device off",
          "2": "WM_HT_AUTO — automatic heating",
          "3": "WM_HT_MANUAL — manual heating",
          "4": "WM_COOL_AUTO — automatic cooling",
          "5": "WM_COOL_MANUAL — manual cooling",
          "6": "WM_VENT — ventilation"
        },
        "description": "Tryb pracy urządzenia — sterowany przez BMS. Dostępne tryby zależą od typu urządzenia.",
        "description_en": "Device operating mode — controlled by BMS. Available modes depend on device type."
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora. AC 3-biegowy.",
        "description_en": "3-speed AC fan: 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)"
      },
      {
        "offset": 9,
        "name": "ModeAuto_FanEffRefMin",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Minimalna wydajność wentylatora w trybie AUTO.",
        "description_en": "Minimum fan capacity in AUTO mode. 3-speed AC fan: 0=off, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3"
      },
      {
        "offset": 10,
        "name": "ModeManual_FanEffRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wydajność wentylatora po osiągnięciu temperatury docelowej w trybie MANUAL.",
        "description_en": "Fan capacity after reaching target temperature in MANUAL mode. 3-speed AC fan: 0=off, 1–33=speed 1, 34–66=speed 2, 67–100=speed 3"
      }
    ],
    "description_en": "Water heating/cooling unit",
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy chłodnicy.",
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
        }
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "description": "Wydajność wentylatora AC 3-biegowego.",
        "description_en": "Fan efficiency setting. AC Fan - 3 steps.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 9,
        "name": "ModeAuto_FanEffRefMin",
        "description": "Minimalna wydajność wentylatora w trybie AUTO [%].",
        "description_en": "Minimal fan efficiency after attaining target temperature in AUTO mode. AC Fan - 3 steps.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 10,
        "name": "ModeManual_FanEffRef",
        "description": "Wydajność wentylatora w trybie MANUAL [%].",
        "description_en": "Fan efficiency after attaining target temperature in MANUAL mode. AC Fan - 3 steps.",
        "min": 0,
        "max": 100,
        "unit": "%"
      }
    ]
  },
  "CUBE (DRV CUBE)": {
    "name": "CUBE (DRV CUBE)",
    "description": "Jednostka wentylacyjna CUBE z dyfuzorem wirowym i czujnikiem CO2",
    "group_priority": 13,
    "input_registers": [
      {
        "offset": 9,
        "name": "ambient_temp_value",
        "description": "Temperatura zewnętrzna.",
        "description_en": "Outdoor air temperature.",
        "min": -640,
        "max": 640,
        "unit": "x0.1 °C"
      },
      {
        "offset": 10,
        "name": "supply_temp_value",
        "description": "Temperatura powietrza nawiewanego.",
        "description_en": "Supply air temperature.",
        "min": -640,
        "max": 640,
        "unit": "x0.1 °C"
      },
      {
        "offset": 11,
        "name": "return_temp_value",
        "description": "Temperatura powietrza wyciąganego.",
        "description_en": "Return air temperature.",
        "min": -640,
        "max": 640,
        "unit": "x0.1 °C"
      },
      {
        "offset": 12,
        "name": "water_temp_value",
        "description": "Temperatura wymiennika wodnego.",
        "description_en": "Heat exchanger water temperature.",
        "min": -640,
        "max": 1500,
        "unit": "x0.1 °C"
      },
      {
        "offset": 13,
        "name": "TempRoom_ADD",
        "description": "Temperatura z dodatkowego czujnika pokojowego.",
        "description_en": "Temperature from additional room sensor.",
        "min": -640,
        "max": 1500,
        "unit": "x0.1 °C"
      },
      {
        "offset": 14,
        "name": "recirculation_damper_level",
        "description": "Aktualna pozycja klapy recyrkulacji.",
        "description_en": "Current recirculation damper position.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 16,
        "name": "swirl_diffuser_position",
        "description": "Pozycja dyfuzora wirowego.",
        "description_en": "Swirl diffuser position.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 17,
        "name": "rotary_level",
        "description": "Poziom obrotowego (rotary).",
        "description_en": "Rotary level.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 18,
        "name": "fan_supply_flow",
        "description": "Przepływ powietrza nawiewanego.",
        "description_en": "Supply air flow.",
        "min": 0,
        "max": 10000
      },
      {
        "offset": 19,
        "name": "gas_heating_value",
        "description": "Wartość ogrzewania gazowego.",
        "description_en": "Gas heating value.",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 20,
        "name": "CO2_status",
        "description": "Status CO2 — wartość LSB (MSB ignorowany).",
        "description_en": "CO2 status written by T-box to the device. 16-bit register: MSB ignored, LSB = status",
        "values": {
          "0": "CO2 OK",
          "1": "Poziom CO2 — próg 1 (ALARM)",
          "2": "Poziom CO2 — próg 2 (ALARM)"
        },
        "values_en": {
          "0": "CO2 OK",
          "1": "CO2 level 1 (ALARM)",
          "2": "CO2 level 2 (ALARM)"
        }
      },
      {
        "offset": 21,
        "name": "Rooftop_work_mode",
        "description": "Zadany tryb pracy jednostki dachowej — wartość LSB.",
        "description_en": "Rooftop unit operating mode setpoint — LSB value.",
        "values": {
          "1": "Wentylacja",
          "2": "Grzanie",
          "3": "Grzanie z odzyskiem ciepła",
          "4": "Chłodzenie",
          "5": "Chłodzenie z odzyskiem"
        },
        "values_en": {
          "1": "Ventilation",
          "2": "Heating",
          "3": "Heating with recovery",
          "4": "Cooling",
          "5": "Cooling with recovery"
        }
      },
      {
        "offset": 22,
        "name": "Rooftop_current_work_mode",
        "description": "Aktualny tryb pracy jednostki dachowej — wartość LSB.",
        "description_en": "Rooftop unit current operating mode — LSB value.",
        "values": {
          "1": "STOP",
          "2": "FREEZ",
          "3": "OFF",
          "4": "STARTUP",
          "5": "ECO",
          "6": "COMFORT",
          "7": "CO2",
          "8": "THERMOSTAT",
          "9": "NIGHT COOLING",
          "10": "OVERRUN",
          "11": "DEFROST"
        },
        "values_en": {
          "1": "STOP",
          "2": "FREEZ",
          "3": "OFF",
          "4": "STARTUP",
          "5": "ECO",
          "6": "COMFORT",
          "7": "CO2",
          "8": "THERMOSTAT",
          "9": "NIGHT COOLING",
          "10": "OVERRUN",
          "11": "DEFROST"
        }
      },
      {
        "offset": 23,
        "name": "Alarm",
        "description": "Stan alarmów — wartość LSB.",
        "description_en": "Alarm state — LSB value.",
        "values": {
          "0": "OK",
          "1": "Konserwacja (MAINTENANCE)",
          "2": "Ostrzeżenie (WARNING)",
          "3": "Błąd (FAULT)",
          "4": "Niebezpieczeństwo (DANGER)"
        },
        "values_en": {
          "0": "OK",
          "1": "Maintenance",
          "2": "Warning",
          "3": "Fault",
          "4": "Danger"
        }
      }
    ],
    "holding_registers_single": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_ON — urządzenie włączone",
          "3": "WM_THERM — tryb termostatyczny"
        },
        "description": "Rejestr 16-bit: MSB ignorowany, LSB = tryb pracy",
        "values_en": {
          "1": "WM_OFF — device off",
          "2": "WM_ON — device on",
          "3": "WM_THERM — thermostat mode"
        },
        "description_en": "16-bit register: MSB ignored, LSB = operating mode"
      },
      {
        "offset": 5,
        "name": "fan_eff",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Nastawa wydajności wentylatora EC, płynna regulacja 0–100%",
        "description_en": "EC fan capacity setpoint, continuous regulation 0–100%"
      },
      {
        "offset": 6,
        "name": "fan_eff_CO2_I",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Nastawa wydajności wentylatora EC dla 1. progu czujnika CO2",
        "description_en": "EC fan capacity setpoint for CO2 sensor threshold 1"
      },
      {
        "offset": 7,
        "name": "fan_eff_CO2_II",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Nastawa wydajności wentylatora EC dla 2. progu czujnika CO2",
        "description_en": "EC fan capacity setpoint for CO2 sensor threshold 2"
      },
      {
        "offset": 8,
        "name": "recirculation_mode",
        "values": {
          "0": "RM_AUTO — tryb automatyczny",
          "1": "RM_MANUAL — tryb ręczny"
        },
        "description": "Rejestr 16-bit: MSB ignorowany, LSB = tryb recyrkulacji",
        "values_en": {
          "0": "RM_AUTO — automatic mode",
          "1": "RM_MANUAL — manual mode"
        },
        "description_en": "16-bit register: MSB ignored, LSB = recirculation mode"
      },
      {
        "offset": 9,
        "name": "recirculation_value",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wartość recyrkulacji, płynna regulacja 0–100%",
        "description_en": "Recirculation value, continuous regulation 0–100%"
      },
      {
        "offset": 10,
        "name": "recirculation_value_CO2_I",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wartość recyrkulacji dla 1. progu czujnika CO2",
        "description_en": "Recirculation value for CO2 sensor threshold 1"
      },
      {
        "offset": 11,
        "name": "recirculation_value_CO2_II",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wartość recyrkulacji dla 2. progu czujnika CO2",
        "description_en": "Recirculation value for CO2 sensor threshold 2"
      },
      {
        "offset": 12,
        "name": "work_mode_NW",
        "values": {
          "0": "WM_NW_AUTO — tryb automatyczny dyfuzora",
          "1": "WM_NW_MANUAL — tryb ręczny dyfuzora"
        },
        "description": "Tryb pracy dyfuzora wirowego (NW). Rejestr 16-bit: MSB ignorowany, LSB = tryb",
        "values_en": {
          "0": "WM_NW_AUTO — automatic diffuser mode",
          "1": "WM_NW_MANUAL — manual diffuser mode"
        },
        "description_en": "Swirl diffuser (NW) operating mode. 16-bit register: MSB ignored, LSB = mode"
      },
      {
        "offset": 13,
        "name": "swirl_diffuser_level",
        "min": 30,
        "max": 100,
        "unit": "%",
        "description": "Poziom otwarcia dyfuzora wirowego",
        "description_en": "Swirl diffuser opening level"
      },
      {
        "offset": 14,
        "name": "Htg_swirl_diffuser_level",
        "min": 30,
        "max": 100,
        "unit": "%",
        "description": "Poziom otwarcia dyfuzora wirowego w trybie grzania",
        "description_en": "Swirl diffuser opening level in heating mode"
      },
      {
        "offset": 15,
        "name": "Clg_swirl_diffuser_level",
        "min": 30,
        "max": 100,
        "unit": "%",
        "description": "Poziom otwarcia dyfuzora wirowego w trybie chłodzenia",
        "description_en": "Swirl diffuser opening level in cooling mode"
      },
      {
        "offset": 16,
        "name": "temperature_ref",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Docelowa temperatura pomieszczenia",
        "description_en": "Target room temperature"
      },
      {
        "offset": 17,
        "name": "temperature_room",
        "min": 50,
        "max": 450,
        "unit": "°C×0.1",
        "description": "Temperatura pomieszczenia przekazywana do urządzenia przez Modbus",
        "description_en": "Room temperature sent to the device via Modbus"
      },
      {
        "offset": 18,
        "name": "room_sensor_selection",
        "values": {
          "1": "TSL_PREFERRED_TLEAD — wartość przez Modbus (gdy lokalny czujnik CUBE jest aktywny)",
          "2": "TSL_TLEAD — wartość przez Modbus (tylko gdy lokalny czujnik CUBE jest wyłączony)",
          "3": "TSL_PREFERRED_LOCAL — czujnik lokalny CUBE (gdy jest aktywny)"
        },
        "description": "Wybór źródła temperatury pomieszczenia",
        "values_en": {
          "1": "TSL_PREFERRED_TLEAD — value via Modbus (when local CUBE sensor is active)",
          "2": "TSL_TLEAD — value via Modbus (only when local CUBE sensor is disabled)",
          "3": "TSL_PREFERRED_LOCAL — local CUBE sensor (when active)"
        },
        "description_en": "Room temperature source selection"
      },
      {
        "offset": 19,
        "name": "CO2_status",
        "values": {
          "0": "CO2_STAT_OK — status CO2 OK",
          "1": "CO2_STAT_L1 — poziom CO2 próg 1",
          "2": "CO2_STAT_L2 — poziom CO2 próg 2"
        },
        "description": "Status CO2 zapisywany przez T-box do urządzenia. Rejestr 16-bit: MSB ignorowany, LSB = status",
        "values_en": {
          "0": "CO2_STAT_OK — CO2 status OK",
          "1": "CO2_STAT_L1 — CO2 level threshold 1",
          "2": "CO2_STAT_L2 — CO2 level threshold 2"
        },
        "description_en": "CO2 status written by T-box to the device. 16-bit register: MSB ignored, LSB = status"
      },
      {
        "offset": 20,
        "name": "CO2_source",
        "values": {
          "0": "CO2_SOURCE_LOCAL — lokalny czujnik CO2 w CUBE",
          "1": "CO2_SOURCE_TBOX — źródło CO2 z T-box"
        },
        "description": "Wybór źródła danych CO2. Rejestr 16-bit: MSB ignorowany, LSB = źródło",
        "values_en": {
          "0": "CO2_SOURCE_LOCAL — local CO2 sensor in CUBE",
          "1": "CO2_SOURCE_TBOX — CO2 source from T-box"
        },
        "description_en": "CO2 data source selection. 16-bit register: MSB ignored, LSB = source"
      }
    ],
    "holding_registers_group": [
      {
        "offset": 4,
        "name": "WorkMode",
        "values": {
          "1": "WM_OFF — urządzenie wyłączone",
          "2": "WM_ON — urządzenie włączone",
          "3": "WM_THERM — tryb termostatyczny"
        },
        "description": "Rejestr 16-bit: MSB ignorowany, LSB = tryb pracy",
        "values_en": {
          "1": "WM_OFF — device off",
          "2": "WM_ON — device on",
          "3": "WM_THERM — thermostat mode"
        },
        "description_en": "16-bit register: MSB ignored, LSB = operating mode"
      },
      {
        "offset": 5,
        "name": "fan_eff",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Nastawa wydajności wentylatora EC, płynna regulacja 0–100%",
        "description_en": "EC fan capacity setpoint, continuous regulation 0–100%"
      },
      {
        "offset": 6,
        "name": "fan_eff_CO2_I",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Nastawa wydajności wentylatora EC dla 1. progu czujnika CO2",
        "description_en": "EC fan capacity setpoint for CO2 sensor threshold 1"
      },
      {
        "offset": 7,
        "name": "fan_eff_CO2_II",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Nastawa wydajności wentylatora EC dla 2. progu czujnika CO2",
        "description_en": "EC fan capacity setpoint for CO2 sensor threshold 2"
      },
      {
        "offset": 8,
        "name": "recirculation_mode",
        "values": {
          "0": "RM_AUTO — tryb automatyczny",
          "1": "RM_MANUAL — tryb ręczny"
        },
        "description": "Rejestr 16-bit: MSB ignorowany, LSB = tryb recyrkulacji",
        "values_en": {
          "0": "RM_AUTO — automatic mode",
          "1": "RM_MANUAL — manual mode"
        },
        "description_en": "16-bit register: MSB ignored, LSB = recirculation mode"
      },
      {
        "offset": 9,
        "name": "recirculation_value",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wartość recyrkulacji, płynna regulacja 0–100%",
        "description_en": "Recirculation value, continuous regulation 0–100%"
      },
      {
        "offset": 10,
        "name": "recirculation_value_CO2_I",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wartość recyrkulacji dla 1. progu czujnika CO2",
        "description_en": "Recirculation value for CO2 sensor threshold 1"
      },
      {
        "offset": 11,
        "name": "recirculation_value_CO2_II",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wartość recyrkulacji dla 2. progu czujnika CO2",
        "description_en": "Recirculation value for CO2 sensor threshold 2"
      },
      {
        "offset": 12,
        "name": "work_mode_NW",
        "values": {
          "0": "WM_NW_AUTO — tryb automatyczny dyfuzora",
          "1": "WM_NW_MANUAL — tryb ręczny dyfuzora"
        },
        "description": "Tryb pracy dyfuzora wirowego (NW). Rejestr 16-bit: MSB ignorowany, LSB = tryb",
        "values_en": {
          "0": "WM_NW_AUTO — automatic diffuser mode",
          "1": "WM_NW_MANUAL — manual diffuser mode"
        },
        "description_en": "Swirl diffuser (NW) operating mode. 16-bit register: MSB ignored, LSB = mode"
      },
      {
        "offset": 13,
        "name": "swirl_diffuser_level",
        "min": 30,
        "max": 100,
        "unit": "%",
        "description": "Poziom otwarcia dyfuzora wirowego",
        "description_en": "Swirl diffuser opening level"
      },
      {
        "offset": 14,
        "name": "Htg_swirl_diffuser_level",
        "min": 30,
        "max": 100,
        "unit": "%",
        "description": "Poziom otwarcia dyfuzora wirowego w trybie grzania",
        "description_en": "Swirl diffuser opening level in heating mode"
      },
      {
        "offset": 15,
        "name": "Clg_swirl_diffuser_level",
        "min": 30,
        "max": 100,
        "unit": "%",
        "description": "Poziom otwarcia dyfuzora wirowego w trybie chłodzenia",
        "description_en": "Swirl diffuser opening level in cooling mode"
      }
    ],
    "description_en": "CUBE ventilation unit with swirl diffuser and CO2 sensor",
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy centrali dachowej.",
        "description_en": "Work mode.",
        "values": {
          "1": "WM_OFF — wyłączone",
          "2": "WM_ON — włączone",
          "3": "WM_THERM — tryb THERM"
        },
        "values_en": {
          "1": "WM_OFF — off",
          "2": "WM_ON — on",
          "3": "WM_THERM — therm mode"
        }
      },
      {
        "offset": 5,
        "name": "fan_eff",
        "description": "Wydajność wentylatora [%].",
        "description_en": "Fan efficiency setting [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 6,
        "name": "fan_eff_CO2_I",
        "description": "Wydajność wentylatora dla czujnika CO2 — próg 1 [%].",
        "description_en": "Fan efficiency for CO2 sensor stage 1 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 7,
        "name": "fan_eff_CO2_II",
        "description": "Wydajność wentylatora dla czujnika CO2 — próg 2 [%].",
        "description_en": "Fan efficiency for CO2 sensor stage 2 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 8,
        "name": "recirculation_mode",
        "description": "Tryb recyrkulacji.",
        "description_en": "Recirculation mode.",
        "values": {
          "0": "RM_AUTO — tryb automatyczny",
          "1": "RM_MANUAL — tryb ręczny"
        },
        "values_en": {
          "0": "RM_AUTO — auto mode",
          "1": "RM_MANUAL — manual mode"
        }
      },
      {
        "offset": 9,
        "name": "recirculation_value",
        "description": "Stopień recyrkulacji [%].",
        "description_en": "Recirculation value [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 10,
        "name": "recirculation_value_CO2_I",
        "description": "Stopień recyrkulacji dla CO2 próg 1 [%].",
        "description_en": "Recirculation value for CO2 stage 1 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 11,
        "name": "recirculation_value_CO2_II",
        "description": "Stopień recyrkulacji dla CO2 próg 2 [%].",
        "description_en": "Recirculation value for CO2 stage 2 [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 12,
        "name": "work_mode_NW",
        "description": "Tryb pracy NW (dysze wirowe).",
        "description_en": "Work mode NW (swirl diffuser).",
        "min": 0,
        "max": 65535
      },
      {
        "offset": 13,
        "name": "swirl_diffuser_level",
        "description": "Pozycja dyszy wirowej [%].",
        "description_en": "Swirl diffuser level [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 14,
        "name": "Clg_swirl_diffuser_level",
        "description": "Pozycja dyszy wirowej w trybie chłodzenia [%].",
        "description_en": "Swirl diffuser level in cooling mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 15,
        "name": "Htg_swirl_diffuser_level",
        "description": "Pozycja dyszy wirowej w trybie grzania [%].",
        "description_en": "Swirl diffuser level in heating mode [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      }
    ]
  },
  "LUNA (DRV LUNA)": {
    "name": "LUNA (DRV LUNA)",
    "description": "Nagrzewnica LUNA",
    "group_priority": 14,
    "tbox_zone_only": true,
    "input_registers": [
      {
        "offset": 5,
        "name": "RoomTemperatureValue",
        "description": "Temperatura zmierzona przez czujnik T4 (temperatura w pomieszczeniu).",
        "description_en": "Temperature measured by T4 sensor (room temperature).",
        "min": -150,
        "max": 950,
        "unit": "x0.1 °C"
      },
      {
        "offset": 6,
        "name": "LeadTemperatureValue",
        "description": "Temperatura z czujnika wiodącego (MODBUS, ROOM, SUPPLY lub INTAKE — zależnie od ustawień).",
        "description_en": "Temperature from lead sensor (MODBUS, ROOM, SUPPLY or INTAKE — depends on settings).",
        "min": -150,
        "max": 950,
        "unit": "x0.1 °C"
      },
      {
        "offset": 7,
        "name": "IntakeTemperatureValue",
        "description": "Temperatura zmierzona przez czujnik Ti3 (powietrze wlotowe).",
        "description_en": "Temperature measured by Ti3 sensor (intake air).",
        "min": -150,
        "max": 950,
        "unit": "x0.1 °C"
      },
      {
        "offset": 8,
        "name": "SupplyTemperatureValue",
        "description": "Temperatura zmierzona przez czujnik T1 (powietrze wylotowe).",
        "description_en": "Temperature measured by T1 sensor (supply air).",
        "min": -150,
        "max": 950,
        "unit": "x0.1 °C"
      },
      {
        "offset": 9,
        "name": "HeaterTemperatureValue",
        "description": "Temperatura zmierzona przez czujnik T2 (wymiennik wodny).",
        "description_en": "Temperature measured by T2 sensor (water heat exchanger).",
        "min": -150,
        "max": 950,
        "unit": "x0.1 °C"
      },
      {
        "offset": 10,
        "name": "FanEfficiencyValue",
        "description": "Aktualna wydajność wentylatora.",
        "description_en": "Current fan efficiency.",
        "min": 0,
        "max": 1000,
        "unit": "x0.1 %"
      },
      {
        "offset": 11,
        "name": "DrainPumpAlarm",
        "description": "Stan alarmu pompy skroplin.",
        "description_en": "Drain pump alarm state.",
        "values": {
          "0": "Brak alarmu",
          "1": "Alarm aktywny (ALARM)"
        },
        "values_en": {
          "0": "Alarm off",
          "1": "Alarm active (ALARM)"
        }
      },
      {
        "offset": 12,
        "name": "FilterWorkTime",
        "description": "Czas pracy filtra. Czas rzeczywisty = 5 × wartość [min].",
        "description_en": "Filter operating time. Actual value = 5 × register value [min].",
        "min": 0,
        "max": 32767,
        "unit": "x5 min"
      },
      {
        "offset": 13,
        "name": "ValveHTValue",
        "description": "Aktualny stan zaworu grzewczego (HT).",
        "description_en": "Current heating valve (HT) state.",
        "min": 0,
        "max": 1000,
        "unit": "x0.1 %"
      },
      {
        "offset": 14,
        "name": "ValveCLValue",
        "description": "Aktualny stan zaworu chłodniczego (CL).",
        "description_en": "Current cooling valve (CL) state.",
        "min": 0,
        "max": 1000,
        "unit": "x0.1 %"
      },
      {
        "offset": 15,
        "name": "Smart1State",
        "description": "Stan trybu SMART I — informacja czy tryb jest aktywny.",
        "description_en": "SMART MODE I state — indicates whether mode is active.",
        "values": {
          "0": "Nieaktywny",
          "1": "Aktywny"
        },
        "values_en": {
          "0": "Off",
          "1": "Active"
        }
      },
      {
        "offset": 16,
        "name": "Smart2State",
        "description": "Stan trybu SMART II — informacja czy tryb jest aktywny.",
        "description_en": "SMART MODE II state — indicates whether mode is active.",
        "values": {
          "0": "Nieaktywny",
          "1": "Aktywny"
        },
        "values_en": {
          "0": "Off",
          "1": "Active"
        }
      },
      {
        "offset": 17,
        "name": "Smart3State",
        "description": "Stan trybu SMART III — informacja czy tryb jest aktywny.",
        "description_en": "SMART MODE III state — indicates whether mode is active.",
        "values": {
          "0": "Nieaktywny",
          "1": "Aktywny"
        },
        "values_en": {
          "0": "Off",
          "1": "Active"
        }
      },
      {
        "offset": 18,
        "name": "TechnologicalHeatAlarm",
        "description": "Brak ciepła ze źródła zasilania.",
        "description_en": "No heat from power source.",
        "values": {
          "0": "Brak alarmu",
          "1": "Alarm aktywny — brak ciepła ze źródła (ALARM)"
        },
        "values_en": {
          "0": "Alarm off",
          "1": "Alarm active — no heat from source (ALARM)"
        }
      },
      {
        "offset": 19,
        "name": "Smart2LowTempAlarm",
        "description": "Alarm niskiej temperatury nawiewu — II stan.",
        "description_en": "Low supply temperature alarm — state II.",
        "values": {
          "0": "Brak alarmu",
          "1": "Alarm aktywny"
        },
        "values_en": {
          "0": "Alarm off",
          "1": "Alarm active"
        }
      },
      {
        "offset": 20,
        "name": "SupplyTemperatureValue2",
        "description": "Temperatura powietrza wylotowego — dodatkowy odczyt (czujnik T1).",
        "description_en": "Supply air temperature — additional reading (T1 sensor).",
        "min": -150,
        "max": 950,
        "unit": "x0.1 °C"
      },
      {
        "offset": 21,
        "name": "HeaterTemperatureValue2",
        "description": "Temperatura wymiennika wodnego — dodatkowy odczyt (czujnik T2).",
        "description_en": "Heat exchanger temperature — additional reading (T2 sensor).",
        "min": -150,
        "max": 950,
        "unit": "x0.1 °C"
      },
      {
        "offset": 22,
        "name": "IntakeTemperatureValue2",
        "description": "Temperatura powietrza wlotowego — dodatkowy odczyt (czujnik T3).",
        "description_en": "Intake air temperature — additional reading (T3 sensor).",
        "min": -150,
        "max": 950,
        "unit": "x0.1 °C"
      },
      {
        "offset": 23,
        "name": "RoomTemperatureValue2",
        "description": "Temperatura powietrza w pomieszczeniu — dodatkowy odczyt (czujnik T4).",
        "description_en": "Room air temperature — additional reading (T4 sensor).",
        "min": -150,
        "max": 950,
        "unit": "x0.1 °C"
      },
      {
        "offset": 24,
        "name": "InputDIState",
        "description": "Stan wejścia cyfrowego DI.",
        "description_en": "Digital input DI state.",
        "values": {
          "0": "Nieaktywny",
          "1": "Aktywny"
        },
        "values_en": {
          "0": "Off",
          "1": "Active"
        }
      },
      {
        "offset": 25,
        "name": "FanWorkTime",
        "description": "Czas pracy wentylatora.",
        "description_en": "Fan operating time.",
        "min": 0,
        "max": 32767,
        "unit": "h"
      },
      {
        "offset": 26,
        "name": "PreheatState",
        "description": "Stan funkcji podgrzewania wstępnego.",
        "description_en": "Preheat function state.",
        "values": {
          "0": "Nieaktywny",
          "1": "Maksymalna temperatura osiągnięta"
        },
        "values_en": {
          "0": "Off",
          "1": "Maximum temperature reached"
        }
      }
    ],
    "holding_registers_single": [
      {
        "offset": 5,
        "name": "OnOff",
        "values": {
          "0": "OFF — wyłączone",
          "1": "ON — włączone"
        },
        "description": "Włącz/wyłącz urządzenie. Domyślnie OFF.",
        "values_en": {
          "0": "OFF — off",
          "1": "ON — on"
        },
        "description_en": "Turn device on/off. Default: OFF."
      },
      {
        "offset": 6,
        "name": "ManualWorkMode",
        "values": {
          "0": "AUTO",
          "1": "MANUAL"
        },
        "description": "Tryb pracy wentylatora. Domyślnie MANUAL.",
        "description_en": "Fan operating mode. Default: MANUAL."
      },
      {
        "offset": 7,
        "name": "DestratificationMode",
        "values": {
          "0": "OFF",
          "1": "ON"
        },
        "description": "Włącz/wyłącz tryb destratyfikacji. Aktywne gdy LowCeilingMode=OFF.",
        "description_en": "Enable/disable destratification mode. Active when LowCeilingMode=OFF."
      },
      {
        "offset": 8,
        "name": "LowCeilingMode",
        "values": {
          "0": "OFF",
          "1": "ON"
        },
        "description": "Włącz/wyłącz tryb niskiego sufitu.",
        "description_en": "Enable/disable low ceiling mode."
      },
      {
        "offset": 9,
        "name": "NozzleLvl",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Ustawienie dyszy (5 kroków). Aktywne gdy ManualWorkMode=ON. Domyślnie 0%.",
        "description_en": "Nozzle setting (5 steps). Active when ManualWorkMode=ON. Default: 0%."
      },
      {
        "offset": 10,
        "name": "SmartMode",
        "values": {
          "0": "OFF",
          "1": "ON"
        },
        "description": "Włącz/wyłącz tryb SMART. Aktywne gdy InputDIConfiguration=1 lub 2.",
        "description_en": "Enable/disable SMART mode. Active when InputDIConfiguration=1 or 2."
      },
      {
        "offset": 11,
        "name": "PreheatMode",
        "values": {
          "0": "OFF",
          "1": "ON"
        },
        "description": "Włącz/wyłącz podgrzewanie wstępne. Aktywne gdy ExchangerTypeConfiguration=0 lub 2.",
        "description_en": "Enable/disable preheat. Active when ExchangerTypeConfiguration=0 or 2."
      },
      {
        "offset": 12,
        "name": "FanManualLvl",
        "min": 0,
        "max": 1000,
        "unit": "×0.1%",
        "description": "Ręczna wydajność wentylatora. Aktywne gdy ManualWorkMode=1. Domyślnie 200 = 20%.",
        "description_en": "Manual fan capacity. Active when ManualWorkMode=1. Default: 200 = 20%."
      },
      {
        "offset": 13,
        "name": "DestratificationTempRef",
        "min": 0,
        "max": 999,
        "unit": "×0.1°C",
        "description": "Różnica temperatur aktywująca destratyfikację: IntakeTemp − RoomTemp > wartość. Domyślnie 50 = 5.0°C.",
        "description_en": "Temperature difference to activate destratification: IntakeTemp − RoomTemp > value. Default: 50 = 5.0°C."
      },
      {
        "offset": 14,
        "name": "PreheatTempRef",
        "min": 0,
        "max": 999,
        "unit": "×0.1°C",
        "description": "Temperatura wymiennika po której włącza się wentylator (tryb grzania). Domyślnie 280 = 28.0°C.",
        "description_en": "Heat exchanger temperature threshold to start fan (heating mode). Default: 280 = 28.0°C."
      },
      {
        "offset": 15,
        "name": "SmartMode1TimeRef",
        "min": 0,
        "max": 99999,
        "unit": "s",
        "description": "Czas aktywacji warunku SMART MODE I. Domyślnie 1800s.",
        "description_en": "SMART MODE I activation time. Default: 1800s."
      },
      {
        "offset": 16,
        "name": "SmartMode2TimeRef",
        "min": 0,
        "max": 99999,
        "unit": "s",
        "description": "Czas aktywacji warunku SMART MODE II. Domyślnie 3600s.",
        "description_en": "SMART MODE II activation time. Default: 3600s."
      },
      {
        "offset": 17,
        "name": "SmartMode3TimeRef",
        "min": 0,
        "max": 99999,
        "unit": "s",
        "description": "Czas aktywacji warunku SMART MODE III. Domyślnie 7200s.",
        "description_en": "SMART MODE III activation time. Default: 7200s."
      },
      {
        "offset": 18,
        "name": "SmartMode2HysteresisHeat",
        "min": 0,
        "max": 999,
        "unit": "×0.1°C",
        "description": "Histereza temperatury dla grzania w SMART MODE II. Domyślnie 20 = 2.0°C.",
        "description_en": "Temperature hysteresis for heating in SMART MODE II. Default: 20 = 2.0°C."
      },
      {
        "offset": 19,
        "name": "SmartMode2HysteresisCool",
        "min": 0,
        "max": 999,
        "unit": "×0.1°C",
        "description": "Histereza temperatury dla chłodzenia w SMART MODE II. Domyślnie 20 = 2.0°C.",
        "description_en": "Temperature hysteresis for cooling in SMART MODE II. Default: 20 = 2.0°C."
      },
      {
        "offset": 20,
        "name": "SmartMode3TempMin",
        "min": 0,
        "max": 999,
        "unit": "×0.1°C",
        "description": "Minimalna temperatura dla SMART MODE III. Domyślnie 180 = 18.0°C.",
        "description_en": "Minimum temperature for SMART MODE III. Default: 180 = 18.0°C."
      },
      {
        "offset": 21,
        "name": "InputDiForce",
        "description": "Nadpisanie wejścia DI przez MODBUS. Aktywne gdy InputDIConfiguration=1 lub 2 i IR[0x0E]=1. Domyślnie 0.",
        "description_en": "Override DI input via MODBUS. Active when InputDIConfiguration=1 or 2 and IR[0x0E]=1. Default: 0."
      },
      {
        "offset": 22,
        "name": "DestratificationFanRef",
        "min": 0,
        "max": 1000,
        "unit": "×0.1%",
        "description": "Wydajność wentylatora w trybie destratyfikacji. Domyślnie 600 = 60%.",
        "description_en": "Fan capacity in destratification mode. Default: 600 = 60%."
      },
      {
        "offset": 23,
        "name": "LowCeilingFanRef",
        "min": 0,
        "max": 1000,
        "unit": "×0.1%",
        "description": "Wydajność wentylatora w trybie niskiego sufitu. Domyślnie 600 = 60%.",
        "description_en": "Fan capacity in low ceiling mode. Default: 600 = 60%."
      },
      {
        "offset": 24,
        "name": "LowCeilingLowLimit",
        "min": 0,
        "max": 1000,
        "unit": "×0.1%",
        "description": "Dolny limit wydajności wentylatora w trybie Low Ceiling. Domyślnie 0%.",
        "description_en": "Lower fan capacity limit in Low Ceiling mode. Default: 0%."
      },
      {
        "offset": 25,
        "name": "LowCeilingHighLimit",
        "min": 0,
        "max": 1000,
        "unit": "×0.1%",
        "description": "Górny limit wydajności wentylatora w trybie Low Ceiling. Domyślnie 600 = 60%.",
        "description_en": "Upper fan capacity limit in Low Ceiling mode. Default: 600 = 60%."
      },
      {
        "offset": 26,
        "name": "InputDIConfiguration",
        "description": "Aktywacja i wybór polaryzacji wejścia DI.",
        "description_en": "DI input activation and polarity selection."
      },
      {
        "offset": 27,
        "name": "ActuatorsTimeConfiguration",
        "unit": "s",
        "description": "Czas otwarcia siłownika 3-drogowego — zgodnie z danymi producenta. Domyślnie 150s.",
        "description_en": "3-way actuator opening time — per manufacturer data. Default: 150s."
      },
      {
        "offset": 28,
        "name": "ExchangerTypeConfiguration",
        "description": "Typ wymiennika ciepła. Domyślnie 2.",
        "description_en": "Heat exchanger type. Default: 2."
      },
      {
        "offset": 29,
        "name": "ValveTypeConfiguration",
        "description": "Typ siłownika zaworu. Domyślnie 0.",
        "description_en": "Valve actuator type. Default: 0."
      },
      {
        "offset": 30,
        "name": "DrainPumpAlarmConfiguration",
        "description": "Polaryzacja styku alarmu pompy skroplin. Domyślnie 0.",
        "description_en": "Drain pump alarm contact polarity. Default: 0."
      },
      {
        "offset": 31,
        "name": "FilterMaxWorkTime",
        "description": "Maksymalny czas pracy filtra. Domyślnie 4000h.",
        "description_en": "Maximum filter operating time. Default: 4000h."
      },
      {
        "offset": 32,
        "name": "GroupTLeadSensorSelect",
        "description": "Wybór czujnika wiodącego grupy.",
        "description_en": "Group lead sensor selection."
      }
    ],
    "holding_registers_group": [],
    "description_en": "LUNA heater"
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
        "description_de": "Zulufttemperatur nach dem Wasserwärmetauscher (T3-Sensor)."
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura powietrza przed wymiennikiem wodnym (czujnik T4).",
        "description_en": "Air temperature before water heat exchanger (T4 sensor).",
        "min": -350,
        "max": 350,
        "unit": "x0.1 °C",
        "description_de": "Lufttemperatur vor dem Wasserwärmetauscher (T4-Sensor)."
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
        "description_de": "Vorhang-Lüftergeschwindigkeit (3-stufiger AC-Lüfter: 0=Stop, 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3).",
        "values_de": {
          "0": "Aus (FAN_SPEED0)",
          "1..33": "Stufe 1 (FAN_SPEED1)",
          "34..66": "Stufe 2 (FAN_SPEED2)",
          "67..100": "Stufe 3 (FAN_SPEED3)"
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
        "description_de": "Status des Wasserventils.",
        "values_de": {
          "0": "IDLE — Bereitschaft",
          "1": "OPEN — öffnet",
          "2": "CLOSE — schließt"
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
        "description_de": "Heizgerät-Lüftergeschwindigkeit (3-stufiger AC-Lüfter).",
        "values_de": {
          "0": "IDLE — Bereitschaft",
          "1": "OPEN — öffnet",
          "2": "CLOSE — schließt"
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
        "description_de": "Status des Türkontakts.",
        "values_de": {
          "1": "DOOR_OPEN — offen",
          "2": "DOOR_CLOSE — geschlossen"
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
        "description_de": "Heizgerät-Erkennungsverfahren (ELIS-DUO).",
        "values_de": {
          "0": "Erkennung nicht gestartet",
          "1": "Heizgerät nicht erkannt",
          "2": "Heizgerät erkannt"
        }
      },
      {
        "offset": 11,
        "name": "AntifreezeState",
        "description": "Stan ochrony przeciwzamrożeniowej — 8 bitów dla poszczególnych trybów.",
        "description_en": "Antifreeze protection state — 8 bits for individual modes.",
        "description_de": "Status der Frostschutzfunktion — 8 Bits für einzelne Modi."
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
        "description_de": "Status der Lüftersicherung (Bits 8–11). Beispiel: 0x100 = OK, 0x200 = durchgebrannt.",
        "values_de": {
          "0": "(nur Lesen)",
          "1": "In Betrieb",
          "2": "Durchgebrannt (ALARM)"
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
        "description_de": "Elektrische Heizleistung des Vorhangs (L1/L2-Ausgänge am VALVE-Anschluss).",
        "values_de": {
          "0": "Aus (L1=AUS, L2=AUS)",
          "1": "Ein (L1=EIN)"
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
        "description_de": "Betriebsmodus des Geräts — vom BMS gesteuert.",
        "values_de": {
          "0": "WM_NS — nur Lesen",
          "1": "WM_OFF — Gerät aus",
          "2": "WM_HEAT — Heizbetrieb",
          "3": "WM_VENT — Lüftung"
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
        "description_de": "Vorhang-Lüfter AC 3-stufig: 0=aus (FAN_SPEED0), 1–33=Stufe 1 (FAN_SPEED1), 34–66=Stufe 2 (FAN_SPEED2), 67–100=Stufe 3 (FAN_SPEED3)"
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
        "description_de": "Heizungssteuerung des Luftvorhangs — ein/aus/nur Lesen.",
        "values_de": {
          "0": "HEAT_NS — nur Lesen",
          "1": "HEAT_ON — Heizung ein",
          "2": "HEAT_OFF — Heizung aus"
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
        "description_de": "Heizgerät-Lüfter AC 3-stufig: 0=aus (FAN_SPEED0), 1–33=Stufe 1 (FAN_SPEED1), 34–66=Stufe 2 (FAN_SPEED2), 67–100=Stufe 3 (FAN_SPEED3)"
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
        "description_de": "Heizungssteuerung des Heizgeräts — ein/aus/nur Lesen.",
        "values_de": {
          "0": "HEAT_NS — nur Lesen",
          "1": "HEAT_ON — Heizung ein",
          "2": "HEAT_OFF — Heizung aus"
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
        "description_de": "Temperatursollwert des Geräts (×0,1 °C). Im automatischen Modus versucht der Regler, diese Temperatur zu halten."
      },
      {
        "offset": 11,
        "name": "TLeadVal",
        "min": -600,
        "max": 600,
        "unit": "°C×0.1",
        "description": "Wartość temperatury wiodącej podawana przez BMS przez Modbus (x0,1 degC). Aktywna gdy TLeadSensorSelect = TSL_TLEAD.",
        "description_en": "Lead temperature value provided by BMS via Modbus (x0.1 degC). Active when TLeadSensorSelect = TSL_TLEAD.",
        "description_de": "Leittemperaturwert vom BMS über Modbus übermittelt (×0,1 °C). Aktiv wenn TLeadSensorSelect = TSL_TLEAD."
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
        "description_de": "Auswahl der Leittemperaturquelle für den Regelungsalgorithmus.",
        "values_de": {
          "1": "TSL_TLEAD — Wert über Modbus (TLeadVal)",
          "3": "TSL_T4 — T4-Sensor (DRV-Anschluss)"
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
        "description_de": "Betriebsprogramm des Vorhangs — wählt den erzwungenen Zustand des Schalters SW3.",
        "values_de": {
          "0": "CURT_PRG_NS — keine Überschreibung",
          "1": "CURT_PRG_K1 — SW3 auf K1 erzwingen",
          "2": "CURT_PRG_K2 — SW3 auf K2 erzwingen"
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
        "description_de": "Vorhang-Lüfter AC 3-stufig (Bereitschaft): 0=aus (FAN_SPEED0), 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3"
      },
      {
        "offset": 15,
        "name": "HeaterFanIdleRef",
        "min": 0,
        "max": 100,
        "unit": "%",
        "description": "Wentylator nagrzewnicy AC 3-biegowy (stand-by): 0=wyłączony (FAN_SPEED0), 1–33=bieg 1 (FAN_SPEED1), 34–66=bieg 2 (FAN_SPEED2), 67–100=bieg 3 (FAN_SPEED3)",
        "description_en": "Heater fan AC 3-speed (stand-by): 0=off (FAN_SPEED0), 1–33=speed 1 (FAN_SPEED1), 34–66=speed 2 (FAN_SPEED2), 67–100=speed 3 (FAN_SPEED3)",
        "description_de": "Heizgerät-Lüfter AC 3-stufig (Bereitschaft): 0=aus (FAN_SPEED0), 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3"
      },
      {
        "offset": 16,
        "name": "FanIdleDelay",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description": "Opóźnienie stand-by wentylatora w sekundach; 65535 = nieskończone",
        "description_en": "Fan stand-by delay in seconds; 65535 = infinite",
        "description_de": "Lüfter-Bereitschaftsverzögerung in Sekunden; 65535 = unendlich."
      },
      {
        "offset": 17,
        "name": "ValveIdleDelay",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description": "Opóźnienie zaworu w trybie stand-by w sekundach; 65535 = nieskończone. Warunek: ValveIdleDelay < FanIdleDelay",
        "description_en": "Valve stand-by delay in seconds; 65535 = infinite. Constraint: ValveIdleDelay < FanIdleDelay",
        "description_de": "Ventil-Bereitschaftsverzögerung in Sekunden; 65535 = unendlich. Bedingung: ValveIdleDelay < FanIdleDelay."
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
        "description_de": "Lager-Frostschutz aktivieren/deaktivieren. Bei aktiver Funktion hält das Gerät die Temperatur über dem AntifreezeWareHouseTempRef-Schwellwert.",
        "values_de": {
          "1": "WM_ON — aktiviert",
          "2": "WM_OFF — deaktiviert"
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
        "description_de": "Temperatur-Schwellwert für den Lager-Frostschutz (×0,1 °C). Unterhalb dieses Wertes wird die Schutzheizung aktiviert."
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
        "description_de": "Betriebsmodus des Geräts — vom BMS gesteuert.",
        "values_de": {
          "0": "WM_NS — nur Lesen",
          "1": "WM_OFF — Gerät aus",
          "2": "WM_HEAT — Heizbetrieb",
          "3": "WM_VENT — Lüftung"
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
        "description_de": "Vorhang-Lüfter AC 3-stufig: 0=aus (FAN_SPEED0), 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3"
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
        "description_de": "Heizungssteuerung des Luftvorhangs — ein/aus/nur Lesen.",
        "values_de": {
          "0": "HEAT_NS — nur Lesen",
          "1": "HEAT_ON — Heizung ein",
          "2": "HEAT_OFF — Heizung aus"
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
        "description_de": "Status des Türkontakts des Luftvorhangs. Definiert ob die Tür offen oder geschlossen ist.",
        "values_de": {
          "1": "DOOR_OPEN — Tür offen",
          "2": "DOOR_CLOSE — Tür geschlossen"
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
        "description_de": "Betriebsprogramm des Vorhangs — wählt den erzwungenen Zustand des Schalters SW3.",
        "values_de": {
          "0": "CURT_PRG_NS — keine Überschreibung",
          "1": "CURT_PRG_K1 — SW3 auf K1 erzwingen",
          "2": "CURT_PRG_K2 — SW3 auf K2 erzwingen"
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
        "description_de": "Vorhang-Lüfter AC 3-stufig (Bereitschaft): 0=aus (FAN_SPEED0), 1–33=Stufe 1, 34–66=Stufe 2, 67–100=Stufe 3"
      },
      {
        "offset": 10,
        "name": "FanIdleDelay",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description": "Opóźnienie stand-by wentylatora w sekundach; 65535 = nieskończone",
        "description_en": "Fan stand-by delay in seconds; 65535 = infinite",
        "description_de": "Lüfter-Bereitschaftsverzögerung in Sekunden; 65535 = unendlich."
      },
      {
        "offset": 11,
        "name": "ValveIdleDelay",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description": "Opóźnienie zaworu w trybie stand-by w sekundach; 65535 = nieskończone. Warunek: ValveIdleDelay < FanIdleDelay",
        "description_en": "Valve stand-by delay in seconds; 65535 = infinite. Constraint: ValveIdleDelay < FanIdleDelay",
        "description_de": "Ventil-Bereitschaftsverzögerung in Sekunden; 65535 = unendlich. Bedingung: ValveIdleDelay < FanIdleDelay."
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
        "description_de": "Betriebsmodus.",
        "values_de": {
          "0": "WM_TS — lokaler TS-Regler",
          "1": "WM_OFF — Gerät aus",
          "2": "WM_HEAT — Heizbetrieb",
          "3": "WM_VENT — Lüftungsbetrieb"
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
        "description_de": "Lüftergeschwindigkeit erzwingen (S1, S2, S3). AC-Lüfter — 3 Stufen."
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
        "description_de": "Einstellung des Vorhangprogramms.",
        "values_de": {
          "0": "CURT_PRG_NS — keine Erzwingung",
          "1": "CURT_PRG_K1 — SW3 auf K1 erzwingen",
          "2": "CURT_PRG_K2 — SW3 auf K2 erzwingen"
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
        "description_de": "Bereitschafts-Lüftergeschwindigkeit."
      },
      {
        "offset": 10,
        "name": "FanIdleDelay",
        "description": "Opóźnienie włączenia wentylatora w trybie czuwania [s]. 65535 = bez końca.",
        "description_en": "Time delay of stand-by fan operation [s]. 65535 = infinite.",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description_de": "Zeitverzögerung des Bereitschafts-Lüfterbetriebs [s]. 65535 = unendlich."
      },
      {
        "offset": 11,
        "name": "ValveIdleDelay",
        "description": "Opóźnienie zamknięcia zaworu w trybie czuwania [s]. Warunek: ValveIdleDelay < FanIdleDelay.",
        "description_en": "Time delay of valve in stand-by fan operation [s]. Condition: ValveIdleDelay < FanIdleDelay.",
        "min": 0,
        "max": 65535,
        "unit": "s",
        "description_de": "Zeitverzögerung des Ventils im Bereitschafts-Lüfterbetrieb [s]. Bedingung: ValveIdleDelay < FanIdleDelay."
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
        "description_de": "Frostschutzstatus des Wasserwärmetauschers.",
        "values_de": {
          "0": "NOT_SET",
          "1": "ON_1 — aktiviert",
          "2": "OFF_2 — deaktiviert"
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
        "description_de": "Solltemperatur zum Aktivieren des Wärmetauscher-Frostschutzes [°C×0,1]."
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
        "description_de": "Zulufttemperatur nach dem Wärmetauscher (T3-Sensor) [°C×0,1].",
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
          "28672": "KURZSCHLUSS",
          "32767": "PT1000_NC — nicht angeschlossen"
        }
      },
      {
        "offset": 5,
        "name": "T4",
        "description": "Temperatura w pomieszczeniu (czujnik T4) [°C×0,1].",
        "description_en": "Room temperature (T4 sensor) [°C×0.1].",
        "description_de": "Raumtemperatur (T4-Sensor) [°C×0,1].",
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
          "28672": "KURZSCHLUSS",
          "32767": "PT1000_NC — nicht angeschlossen"
        }
      },
      {
        "offset": 6,
        "name": "FanEff",
        "description": "Aktualna wydajność wentylatora EC [rpm].",
        "description_en": "Current EC fan efficiency [rpm].",
        "description_de": "Aktuelle EC-Lüftereffizienz [U/min].",
        "min": 0,
        "max": 65535,
        "unit": "RPM"
      },
      {
        "offset": 7,
        "name": "AntifreezeWarehouseState",
        "description": "Stan ochrony przeciwzamrożeniowej.",
        "description_en": "Antifreeze warehouse status.",
        "description_de": "Frostschutz-Lagerstatus.",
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
          "1": "OFF_1 — deaktiviert",
          "2": "ON_2 — aktiviert"
        }
      },
      {
        "offset": 8,
        "name": "DestStatus",
        "description": "Stan destratyfikacji.",
        "description_en": "Destratification status.",
        "description_de": "Status der Destratifikation.",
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
          "1": "OFF_1 — deaktiviert",
          "2": "ON_2 — aktiviert"
        }
      },
      {
        "offset": 9,
        "name": "FanEcConnect",
        "description": "Status połączenia wentylatora EC.",
        "description_en": "EC fan connection status.",
        "description_de": "Verbindungsstatus des EC-Lüfters.",
        "values": {
          "1": "NOT_CONNECTED_1 — niepodłączony",
          "2": "CONNECTED_2 — podłączony"
        },
        "values_en": {
          "1": "NOT_CONNECTED_1 — not connected",
          "2": "CONNECTED_2 — connected"
        },
        "values_de": {
          "1": "NOT_CONNECTED_1 — nicht verbunden",
          "2": "CONNECTED_2 — verbunden"
        }
      },
      {
        "offset": 10,
        "name": "FuseStateEC",
        "description": "Stan bezpiecznika wentylatora EC (bity 4–7 = stan bezpiecznika).",
        "description_en": "Fuse state for EC fan (bits 4–7 = fuse condition).",
        "description_de": "Sicherungsstatus für EC-Lüfter (Bits 4–7 = Sicherungszustand).",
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
          "1": "FUSE_OK — Sicherung OK",
          "2": "FUSE_BLOWN — Sicherung durchgebrannt"
        }
      },
      {
        "offset": 11,
        "name": "ValveState",
        "description": "Stan zaworu.",
        "description_en": "Valve state.",
        "description_de": "Ventilzustand.",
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
          "1": "ON_1 — offen",
          "2": "OFF_2 — geschlossen"
        }
      },
      {
        "offset": 12,
        "name": "PumpcAlarmState",
        "description": "Stan alarmu pompy kondensatu.",
        "description_en": "Drain pump alarm state.",
        "description_de": "Alarmstatus der Kondensatpumpe.",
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
          "1": "OFF_1 — deaktiviert",
          "2": "WARNUNG",
          "3": "GEFAHR"
        }
      },
      {
        "offset": 13,
        "name": "PumpcDetect",
        "description": "Detekcja pompy kondensatu.",
        "description_en": "Drain pump detect.",
        "description_de": "Erkennung der Kondensatpumpe.",
        "values": {
          "0": "OFF_0 — niewykryta",
          "1": "ON_1 — wykryta"
        },
        "values_en": {
          "0": "OFF_0 — not detected",
          "1": "ON_1 — detected"
        },
        "values_de": {
          "0": "OFF_0 — nicht erkannt",
          "1": "ON_1 — erkannt"
        }
      },
      {
        "offset": 14,
        "name": "PumpcAlarmDuration",
        "description": "Czas trwania alarmu pompy kondensatu [s]. 65535 = nieskończony.",
        "description_en": "Pump drain alarm duration [s]. 65535 = infinite.",
        "description_de": "Alarmdauer der Kondensatpumpe [s]. 65535 = unendlich.",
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
          "65535": "DELAY_INFINITE — unendlich"
        }
      },
      {
        "offset": 15,
        "name": "PumpcInputState",
        "description": "Stan wejścia VNTLCD_NO pompy kondensatu.",
        "description_en": "Drain pump VNTLCD_NO input state.",
        "description_de": "Eingangsstatus VNTLCD_NO der Kondensatpumpe.",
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
          "1": "CLOSE_1 — geschlossen",
          "2": "OPEN_2 — offen"
        }
      },
      {
        "offset": 16,
        "name": "PumpcAI_value",
        "description": "Napięcie wejścia analogowego pompy kondensatu [V×0,1].",
        "description_en": "Drain pump VNTLCD_AI voltage [V×0.1]. Range 0–10V.",
        "description_de": "Spannung am VNTLCD_AI-Eingang der Kondensatpumpe [V×0,1]. Bereich 0–10 V.",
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
        "description_de": "Betriebsmodus des Geräts — vom BMS gesteuert.",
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
          "1": "WM_OFF — Gerät aus",
          "2": "WM_HEAT_AUTO — automatisches Heizen",
          "3": "WM_HEAT_MANUAL — manuelles Heizen",
          "4": "WM_COOL_AUTO — automatisches Kühlen",
          "5": "WM_COOL_MANUAL — manuelles Kühlen",
          "6": "WM_VENTILATION — Lüftung"
        }
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "description": "Nastawa wydajności wentylatora EC [%].",
        "description_en": "Fan efficiency setpoint [%].",
        "description_de": "Lüfterleistungs-Sollwert [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 6,
        "name": "DestEnable",
        "description": "Wymuszenie trybu destratyfikacji.",
        "description_en": "Forcing destratification mode.",
        "description_de": "Erzwingung des Destratifikationsmodus.",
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
          "1": "OFF_1 — deaktiviert",
          "2": "ON_2 — aktiviert"
        }
      },
      {
        "offset": 7,
        "name": "DestTempRef",
        "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1].",
        "description_en": "Target value for destratification mode [K×0.1].",
        "description_de": "Sollwert für den Destratifikationsmodus [K×0,1].",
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
        "description_de": "Minimale Lüftereffizienz im AUTO-Modus [%].",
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
        "description_de": "Maximale Lüftereffizienz im AUTO-Modus [%].",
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
        "description_de": "Lüftereffizienz nach Erreichen der Solltemperatur im MANUELL-Modus [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 12,
        "name": "PumpcFanEffRef",
        "description": "Wydajność wentylatora po alarmie pompy kondensatu [%].",
        "description_en": "Fan efficiency after pump condensate alarm [%].",
        "description_de": "Lüftereffizienz nach Kondensatpumpen-Alarm [%].",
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
        "description_de": "Alarmdauer X der Kondensatpumpe [s]. Schritt 5.",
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
        "description_de": "Alarmdauer Y der Kondensatpumpe [s]. Schritt 15.",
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
        "description_de": "Betriebsmodus des Geräts — vom BMS gesteuert.",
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
          "1": "WM_OFF — Gerät aus",
          "2": "WM_HEAT_AUTO — automatisches Heizen",
          "3": "WM_HEAT_MANUAL — manuelles Heizen",
          "4": "WM_COOL_AUTO — automatisches Kühlen",
          "5": "WM_COOL_MANUAL — manuelles Kühlen",
          "6": "WM_VENTILATION — Lüftung"
        }
      },
      {
        "offset": 5,
        "name": "AntifreezeWarehouseON",
        "description": "Włączenie/wyłączenie ochrony przeciwzamrożeniowej.",
        "description_en": "Antifreeze work mode enable/disable.",
        "description_de": "Frostschutz-Betriebsmodus aktivieren/deaktivieren.",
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
          "1": "ON_1 — aktiviert",
          "2": "OFF_2 — deaktiviert"
        }
      },
      {
        "offset": 6,
        "name": "AntifreezeWarehouseTempRef",
        "description": "Temperatura progowa aktywacji ochrony przeciwzamrożeniowej [°C×0,1].",
        "description_en": "Target temperature to enable antifreeze [°C×0.1].",
        "description_de": "Solltemperatur zum Aktivieren des Frostschutzes [°C×0,1].",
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
        "description_de": "Lüfterleistungs-Sollwert [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 8,
        "name": "TRef",
        "description": "Temperatura zadana [°C×0,1].",
        "description_en": "Target temperature [°C×0.1].",
        "description_de": "Solltemperatur [°C×0,1].",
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
        "description_de": "Leittemperatur-Sensorwert über Modbus übermittelt [°C×0,1].",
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
        "description_de": "Auswahl des Leitsensors.",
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
          "1": "TLST_LEAD — Wert über Modbus (TLeadVal)",
          "2": "TLST_T3 — nur Lesen",
          "3": "TLST_T4 — T4-Sensor (Raumtemperatur)"
        }
      },
      {
        "offset": 11,
        "name": "DestModeForce",
        "description": "Wymuszenie trybu destratyfikacji.",
        "description_en": "Forcing destratification mode.",
        "description_de": "Erzwingung des Destratifikationsmodus.",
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
          "1": "OFF_1 — Erzwingung aus",
          "2": "ON_2 — Erzwingung ein"
        }
      },
      {
        "offset": 12,
        "name": "DestMode",
        "description": "Tryb pracy destratyfikacji.",
        "description_en": "Destratification work mode.",
        "description_de": "Betriebsmodus der Destratifikation.",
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
          "1": "OFF_1 — deaktiviert",
          "2": "DEST_MD_AUTO_DEPEND — AUTO abhängiger Modus",
          "3": "DEST_MD_AUTO_INDEPEND — AUTO unabhängiger Modus",
          "4": "DEST_MD_THERMO — thermostatischer Modus"
        }
      },
      {
        "offset": 13,
        "name": "DestTempRef",
        "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1].",
        "description_en": "Target value for destratification mode [K×0.1].",
        "description_de": "Sollwert für den Destratifikationsmodus [K×0,1].",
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
        "description_de": "Minimale Lüftereffizienz im AUTO-Modus [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 16,
        "name": "ModeAutoFanEffRefMax",
        "description": "Maksymalna wydajność wentylatora w trybie AUTO [%].",
        "description_en": "Maximal fan efficiency in AUTO mode [%].",
        "description_de": "Maximale Lüftereffizienz im AUTO-Modus [%].",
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
        "description_de": "Lüftereffizienz nach Erreichen der Solltemperatur im MANUELL-Modus [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 18,
        "name": "PumpcFanEffRef",
        "description": "Wydajność wentylatora po alarmie pompy kondensatu [%].",
        "description_en": "Fan efficiency after pump condensate alarm [%].",
        "description_de": "Lüftereffizienz nach Kondensatpumpen-Alarm [%].",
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
        "description_de": "Alarmdauer X der Kondensatpumpe [s]. Schritt 5.",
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
        "description_de": "Alarmdauer Y der Kondensatpumpe [s]. Schritt 15.",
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
        "description_de": "Alarm-Reset der Kondensatpumpe.",
        "values": {
          "0": "OFF_0 — wyłączony",
          "1": "ON_1 — reset aktywny"
        },
        "values_en": {
          "0": "OFF_0 — disabled",
          "1": "ON_1 — reset active"
        },
        "values_de": {
          "0": "OFF_0 — deaktiviert",
          "1": "ON_1 — Reset aktiv"
        }
      }
    ],
    "holding_registers_zone": [
      {
        "offset": 4,
        "name": "WorkMode",
        "description": "Tryb pracy urządzenia w trybie Zone.",
        "description_en": "Device work mode in Zone mode.",
        "description_de": "Betriebsmodus des Geräts im Zonenbetrieb.",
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
          "1": "WM_OFF — Gerät aus",
          "2": "WM_HEAT_AUTO — automatisches Heizen",
          "3": "WM_HEAT_MANUAL — manuelles Heizen",
          "4": "WM_COOL_AUTO — automatisches Kühlen",
          "5": "WM_COOL_MANUAL — manuelles Kühlen",
          "6": "WM_VENTILATION — Lüftung"
        }
      },
      {
        "offset": 5,
        "name": "FanEffRef",
        "description": "Nastawa wydajności wentylatora EC [%].",
        "description_en": "Fan efficiency setpoint [%].",
        "description_de": "Lüfterleistungs-Sollwert [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 6,
        "name": "DestEnable",
        "description": "Wymuszenie trybu destratyfikacji.",
        "description_en": "Forcing destratification mode.",
        "description_de": "Erzwingung des Destratifikationsmodus.",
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
          "1": "OFF_1 — deaktiviert",
          "2": "ON_2 — aktiviert"
        }
      },
      {
        "offset": 7,
        "name": "DestTempRef",
        "description": "Próg różnicy temperatury aktywujący destratyfikację [K×0,1].",
        "description_en": "Target value for destratification mode [K×0.1].",
        "description_de": "Sollwert für den Destratifikationsmodus [K×0,1].",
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
        "description_de": "Minimale Lüftereffizienz im AUTO-Modus [%].",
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
        "description_de": "Maximale Lüftereffizienz im AUTO-Modus [%].",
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
        "description_de": "Lüftereffizienz nach Erreichen der Solltemperatur im MANUELL-Modus [%].",
        "min": 0,
        "max": 100,
        "unit": "%"
      },
      {
        "offset": 12,
        "name": "PumpcFanEffRef",
        "description": "Wydajność wentylatora po alarmie pompy kondensatu [%].",
        "description_en": "Fan efficiency after pump condensate alarm [%].",
        "description_de": "Lüftereffizienz nach Kondensatpumpen-Alarm [%].",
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
        "description_de": "Alarmdauer X der Kondensatpumpe [s]. Schritt 5.",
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
        "description_de": "Alarmdauer Y der Kondensatpumpe [s]. Schritt 15.",
        "min": 15,
        "max": 2100,
        "default": 480,
        "unit": "s"
      }
    ]
  }
};
