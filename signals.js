// MIT: derived from S3XYCommander VehicleSignal.swift, VehicleData.swift and Schema.swift; Android TEO port.
(function(g){g.TeoSignals={
  "1": {
    "name": "navCarLatitude",
    "wire": 5,
    "kind": "FLOAT"
  },
  "2": {
    "name": "navCarLongitude",
    "wire": 5,
    "kind": "FLOAT"
  },
  "3": {
    "name": "navCarLocationName",
    "wire": 2,
    "kind": "TEXT"
  },
  "4": {
    "name": "navDestinationLatitude",
    "wire": 5,
    "kind": "FLOAT"
  },
  "5": {
    "name": "navDestinationLongitude",
    "wire": 5,
    "kind": "FLOAT"
  },
  "6": {
    "name": "navDestinationLocationName",
    "wire": 2,
    "kind": "TEXT"
  },
  "7": {
    "name": "navDistanceInMiles",
    "wire": 5,
    "kind": "FLOAT"
  },
  "8": {
    "name": "navMinutesToArrival",
    "wire": 5,
    "kind": "FLOAT"
  },
  "9": {
    "name": "navEnergyAtArrival",
    "wire": 5,
    "kind": "FLOAT"
  },
  "10": {
    "name": "navTrafficMinutesDelay",
    "wire": 5,
    "kind": "FLOAT"
  },
  "11": {
    "name": "mediaPlaybackStatus",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "MPS_Stopped",
      "1": "MPS_Playing",
      "2": "MPS_Paused"
    }
  },
  "12": {
    "name": "mediaNowPlayingSource",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "MST_None",
      "1": "MST_AM",
      "2": "MST_FM",
      "3": "MST_XM",
      "5": "MST_Slacker",
      "6": "MST_LocalFiles",
      "7": "MST_iPod",
      "8": "MST_Bluetooth",
      "9": "MST_AuxIn",
      "10": "MST_DAB",
      "11": "MST_Rdio",
      "12": "MST_Spotify",
      "13": "MST_USRadio",
      "14": "MST_EURadio",
      "16": "MST_MediaFile",
      "17": "MST_TuneIn",
      "18": "MST_Stingray",
      "19": "MST_SiriusXM",
      "20": "MST_Tidal",
      "21": "MST_QQMusic",
      "22": "MST_QQMusic2",
      "23": "MST_Ximalaya",
      "24": "MST_OnlineRadio",
      "25": "MST_OnlineRadio2",
      "26": "MST_NetEaseMusic",
      "28": "MST_Browser",
      "29": "MST_Theater",
      "30": "MST_Game",
      "31": "MST_Tutorial",
      "32": "MST_Toybox",
      "33": "MST_RecentsFavorites",
      "34": "MST_HomeApps",
      "35": "MST_Search"
    }
  },
  "13": {
    "name": "mediaNowPlayingArtist",
    "wire": 2,
    "kind": "TEXT"
  },
  "14": {
    "name": "mediaNowPlayingTitle",
    "wire": 2,
    "kind": "TEXT"
  },
  "15": {
    "name": "mediaNowPlayingSourceString",
    "wire": 2,
    "kind": "TEXT"
  },
  "16": {
    "name": "mediaNowPlayingAlbum",
    "wire": 2,
    "kind": "TEXT"
  },
  "17": {
    "name": "mediaNowPlayingStation",
    "wire": 2,
    "kind": "TEXT"
  },
  "18": {
    "name": "mediaA2dpSourceName",
    "wire": 2,
    "kind": "TEXT"
  },
  "19": {
    "name": "mediaNowPlayingDuration",
    "wire": 0,
    "kind": "INT32"
  },
  "20": {
    "name": "mediaNowPlayingElapsed",
    "wire": 0,
    "kind": "INT32"
  },
  "21": {
    "name": "mediaAudioVolume",
    "wire": 0,
    "kind": "UINT32"
  },
  "22": {
    "name": "mediaAudioVolumeIncrement",
    "wire": 0,
    "kind": "UINT32"
  },
  "23": {
    "name": "mediaAudioVolumeMax",
    "wire": 0,
    "kind": "UINT32"
  },
  "24": {
    "name": "displayBrightness",
    "wire": 0,
    "kind": "UINT32"
  },
  "25": {
    "name": "displayState",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "Sleep",
      "1": "Awake"
    }
  },
  "26": {
    "name": "displayTheme",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "CDT_UNKNOWN",
      "1": "CDT_LIGHT",
      "2": "CDT_DARK"
    }
  },
  "27": {
    "name": "outsideTemperature",
    "wire": 0,
    "kind": "ZIG32",
    "scale": 1,
    "unit": "°C",
    "provisional": true
  },
  "28": {
    "name": "bmsBatteryVoltage",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.01,
    "unit": "V"
  },
  "29": {
    "name": "bmsBatteryCurrent",
    "wire": 0,
    "kind": "ZIG32",
    "scale": 0.1,
    "unit": "A"
  },
  "30": {
    "name": "bmsChargeStatus",
    "wire": 0,
    "kind": "UINT32"
  },
  "31": {
    "name": "bmsIdealEnergyRemaining",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.02,
    "unit": "kWh"
  },
  "32": {
    "name": "bmsMaxRegenPower",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.01,
    "unit": "kW",
    "provisional": true
  },
  "33": {
    "name": "bmsMaxDischargePower",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.01,
    "unit": "kW",
    "provisional": true
  },
  "34": {
    "name": "bmsNominalFullPackNew",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.1,
    "unit": "kWh"
  },
  "35": {
    "name": "bmsNominalFullPackNow",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.02,
    "unit": "kWh"
  },
  "36": {
    "name": "bmsNominalRemaining",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.02,
    "unit": "kWh"
  },
  "37": {
    "name": "bmsEnergyBuffer",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.01,
    "unit": "kWh"
  },
  "38": {
    "name": "bmsTempPtInlet",
    "wire": 0,
    "kind": "ZIG32"
  },
  "39": {
    "name": "bmsTempBatteryInlet",
    "wire": 0,
    "kind": "ZIG32"
  },
  "40": {
    "name": "bmsTempInletTarget",
    "wire": 0,
    "kind": "ZIG32"
  },
  "41": {
    "name": "bmsCellMaxTemp",
    "wire": 0,
    "kind": "ZIG32",
    "scale": 1,
    "unit": "°C",
    "provisional": true
  },
  "42": {
    "name": "bmsCellMinTemp",
    "wire": 0,
    "kind": "ZIG32",
    "scale": 1,
    "unit": "°C",
    "provisional": true
  },
  "43": {
    "name": "bmsCellMaxVoltage",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.002,
    "unit": "V"
  },
  "44": {
    "name": "bmsCellMinVoltage",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.002,
    "unit": "V"
  },
  "45": {
    "name": "bmsAcChargeTotal",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.001,
    "unit": "kWh",
    "provisional": true
  },
  "46": {
    "name": "bmsDcChargeTotal",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.001,
    "unit": "kWh",
    "provisional": true
  },
  "47": {
    "name": "bmsRegenTotal",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.001,
    "unit": "kWh",
    "provisional": true
  },
  "48": {
    "name": "bmsDischargeTotal",
    "wire": 0,
    "kind": "UINT32",
    "scale": 0.001,
    "unit": "kWh",
    "provisional": true
  },
  "49": {
    "name": "bmsBatteryHeatingState",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "BPS_Off",
      "1": "BPS_Active",
      "2": "BPS_RequestedButNotAvailable",
      "3": "BPS_RequestedAlreadyHot"
    }
  },
  "50": {
    "name": "drivetrainFrontTorque",
    "wire": 0,
    "kind": "ZIG32"
  },
  "51": {
    "name": "drivetrainFrontPower",
    "wire": 0,
    "kind": "ZIG32"
  },
  "52": {
    "name": "drivetrainRearTorque",
    "wire": 0,
    "kind": "ZIG32"
  },
  "53": {
    "name": "drivetrainRearPower",
    "wire": 0,
    "kind": "ZIG32"
  },
  "54": {
    "name": "drivetrainRearRightTorque",
    "wire": 0,
    "kind": "ZIG32"
  },
  "55": {
    "name": "drivetrainRearRightPower",
    "wire": 0,
    "kind": "ZIG32"
  },
  "56": {
    "name": "drivetrainTrackModeStability",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "DashTrackModeStability_Low_10",
      "1": "DashTrackModeStability_Low_9",
      "2": "DashTrackModeStability_Low_8",
      "3": "DashTrackModeStability_Low_7",
      "4": "DashTrackModeStability_Low_6",
      "5": "DashTrackModeStability_Low_5",
      "6": "DashTrackModeStability_Low_4",
      "7": "DashTrackModeStability_Low_3",
      "8": "DashTrackModeStability_Low_2",
      "9": "DashTrackModeStability_Low_1",
      "10": "DashTrackModeStability_0",
      "11": "DashTrackModeStability_High_1",
      "12": "DashTrackModeStability_High_2",
      "13": "DashTrackModeStability_High_3",
      "14": "DashTrackModeStability_High_4",
      "15": "DashTrackModeStability_High_5",
      "16": "DashTrackModeStability_High_6",
      "17": "DashTrackModeStability_High_7",
      "18": "DashTrackModeStability_High_8",
      "19": "DashTrackModeStability_High_9",
      "20": "DashTrackModeStability_High_10"
    }
  },
  "57": {
    "name": "drivetrainTrackModeHandling",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "DashTrackModeHandling_100_0",
      "1": "DashTrackModeHandling_95_5",
      "2": "DashTrackModeHandling_90_10",
      "3": "DashTrackModeHandling_85_15",
      "4": "DashTrackModeHandling_80_20",
      "5": "DashTrackModeHandling_75_25",
      "6": "DashTrackModeHandling_70_30",
      "7": "DashTrackModeHandling_65_35",
      "8": "DashTrackModeHandling_60_40",
      "9": "DashTrackModeHandling_55_45",
      "10": "DashTrackModeHandling_50_50",
      "11": "DashTrackModeHandling_45_55",
      "12": "DashTrackModeHandling_40_60",
      "13": "DashTrackModeHandling_35_65",
      "14": "DashTrackModeHandling_30_70",
      "15": "DashTrackModeHandling_25_75",
      "16": "DashTrackModeHandling_20_80",
      "17": "DashTrackModeHandling_15_85",
      "18": "DashTrackModeHandling_10_90",
      "19": "DashTrackModeHandling_5_95",
      "20": "DashTrackModeHandling_0_100"
    }
  },
  "58": {
    "name": "drivetrainTempFrontStator",
    "wire": 0,
    "kind": "ZIG32",
    "scale": 1,
    "unit": "°C",
    "provisional": true
  },
  "59": {
    "name": "drivetrainTempRearStator",
    "wire": 0,
    "kind": "ZIG32",
    "scale": 1,
    "unit": "°C",
    "provisional": true
  },
  "60": {
    "name": "drivetrainInvertersCount",
    "wire": 0,
    "kind": "UINT32"
  },
  "61": {
    "name": "drivingStateSpeed",
    "wire": 0,
    "kind": "UINT32"
  },
  "62": {
    "name": "drivingStateAccelPedalPos",
    "wire": 0,
    "kind": "UINT32"
  },
  "63": {
    "name": "drivingStateTurnSignalLeft",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "TSS_TURN_SIGNAL_OFF",
      "1": "TSS_TURN_SIGNAL_ACTIVE_LOW",
      "2": "TSS_TURN_SIGNAL_ACTIVE_HIGH"
    }
  },
  "64": {
    "name": "drivingStateTurnSignalRight",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "TSS_TURN_SIGNAL_OFF",
      "1": "TSS_TURN_SIGNAL_ACTIVE_LOW",
      "2": "TSS_TURN_SIGNAL_ACTIVE_HIGH"
    }
  },
  "65": {
    "name": "drivingStateBrakePressed",
    "wire": 0,
    "kind": "BOOL"
  },
  "66": {
    "name": "drivingStateGear",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "DI_GEAR_INVALID",
      "1": "PARK",
      "2": "REVERSE",
      "3": "NEUTRAL",
      "4": "DRIVE",
      "7": "DI_GEAR_SNA"
    }
  },
  "67": {
    "name": "drivingStateRegenLevel",
    "wire": 0,
    "kind": "UINT32"
  },
  "68": {
    "name": "drivingStateDriftModeState",
    "wire": 0,
    "kind": "UINT32"
  },
  "69": {
    "name": "drivingStateTrackModeState",
    "wire": 0,
    "kind": "UINT32"
  },
  "70": {
    "name": "drivingStateAccelerationMode",
    "wire": 0,
    "kind": "UINT32"
  },
  "71": {
    "name": "drivingStateMotorOnModeState",
    "wire": 0,
    "kind": "UINT32"
  },
  "72": {
    "name": "drivingStateTractionControl",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "DashTractionControl_Normal",
      "1": "DashTractionControl_SlipStart",
      "2": "DashTractionControl_Devmode1",
      "3": "DashTractionControl_Devmode2",
      "4": "DashTractionControl_RollsMode",
      "5": "DashTractionControl_DynoMode",
      "6": "DashTractionControl_OffroadAssist"
    }
  },
  "73": {
    "name": "drivingStateStoppingMode",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "DashStoppingMode_Roll",
      "1": "DashStoppingMode_Creep",
      "2": "DashStoppingMode_Hold"
    }
  },
  "74": {
    "name": "drivingStateWiperSpeed",
    "wire": 0,
    "kind": "UINT32"
  },
  "75": {
    "name": "chargingDcCurrent",
    "wire": 0,
    "kind": "ZIG32"
  },
  "76": {
    "name": "chargingDcVoltage",
    "wire": 0,
    "kind": "ZIG32"
  },
  "77": {
    "name": "chargingLowBusVoltage",
    "wire": 0,
    "kind": "ZIG32",
    "scale": 0.01,
    "unit": "V"
  },
  "78": {
    "name": "chargingLowBusCurrent",
    "wire": 0,
    "kind": "ZIG32",
    "scale": 0.1,
    "unit": "A",
    "provisional": true
  },
  "79": {
    "name": "chargingHighBusVoltage",
    "wire": 0,
    "kind": "ZIG32",
    "scale": 0.1,
    "unit": "V"
  },
  "80": {
    "name": "lightsDrl",
    "wire": 0,
    "kind": "UINT32"
  },
  "81": {
    "name": "lightsLowBeam",
    "wire": 0,
    "kind": "UINT32"
  },
  "82": {
    "name": "lightsHighBeam",
    "wire": 0,
    "kind": "UINT32"
  },
  "83": {
    "name": "lightsFogFront",
    "wire": 0,
    "kind": "UINT32"
  },
  "84": {
    "name": "lightsFogRear",
    "wire": 0,
    "kind": "UINT32"
  },
  "85": {
    "name": "lightsPark",
    "wire": 0,
    "kind": "UINT32"
  },
  "86": {
    "name": "lightsAutoHighBeamEnabled",
    "wire": 0,
    "kind": "UINT32"
  },
  "87": {
    "name": "lightsAutoLights",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "LSS_LIGHT_SWITCH_AUTO",
      "1": "LSS_LIGHT_SWITCH_ON",
      "2": "LSS_LIGHT_SWITCH_PARKING",
      "3": "LSS_LIGHT_SWITCH_OFF",
      "4": "LSS_LIGHT_SWITCH_SNA"
    }
  },
  "88": {
    "name": "climateFanSpeed",
    "wire": 0,
    "kind": "UINT32"
  },
  "89": {
    "name": "climateBioweaponDefence",
    "wire": 0,
    "kind": "UINT32"
  },
  "90": {
    "name": "climateKeeperMode",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "CKM_OFF",
      "1": "CKM_ON",
      "2": "CKM_DOG",
      "3": "CKM_CAMP"
    }
  },
  "91": {
    "name": "climateHvacOn",
    "wire": 0,
    "kind": "UINT32"
  },
  "92": {
    "name": "climateVentWindows",
    "wire": 0,
    "kind": "UINT32"
  },
  "93": {
    "name": "climateHeatedSeatsFl",
    "wire": 0,
    "kind": "UINT32"
  },
  "94": {
    "name": "climateHeatedSeatsFr",
    "wire": 0,
    "kind": "UINT32"
  },
  "95": {
    "name": "climateHeatedSeatsRl",
    "wire": 0,
    "kind": "UINT32"
  },
  "96": {
    "name": "climateHeatedSeatsRc",
    "wire": 0,
    "kind": "UINT32"
  },
  "97": {
    "name": "climateHeatedSeatsRr",
    "wire": 0,
    "kind": "UINT32"
  },
  "98": {
    "name": "climateDefogDefrost",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "DashDefogDefrost_NONE",
      "1": "DashDefogDefrost_DEFOG",
      "2": "DashDefogDefrost_DEFROST"
    }
  },
  "99": {
    "name": "climateSteeringWheelHeater",
    "wire": 0,
    "kind": "UINT32"
  },
  "100": {
    "name": "climateRearVentToggle",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "DashDefaultMode_OFF",
      "1": "DashDefaultMode_ON",
      "2": "DashDefaultMode_AUTO"
    }
  },
  "101": {
    "name": "climateRecirculationToggle",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "DashRecirc_AUTO",
      "1": "DashRecirc_RECIRC",
      "2": "DashRecirc_FRESH"
    }
  },
  "102": {
    "name": "climateAcToggle",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "DashDefaultMode_OFF",
      "1": "DashDefaultMode_ON",
      "2": "DashDefaultMode_AUTO"
    }
  },
  "103": {
    "name": "climateSeatCoolingFl",
    "wire": 0,
    "kind": "UINT32"
  },
  "104": {
    "name": "climateSeatCoolingFr",
    "wire": 0,
    "kind": "UINT32"
  },
  "105": {
    "name": "autopilotCurrentState",
    "wire": 0,
    "kind": "UINT32"
  },
  "106": {
    "name": "autopilotBlindSpotRearLeft",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "BSS_NoWarning",
      "1": "BSS_WarningLevel_1",
      "2": "BSS_WarningLevel_2",
      "3": "BSS_SNA"
    }
  },
  "107": {
    "name": "autopilotBlindSpotRearRight",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "BSS_NoWarning",
      "1": "BSS_WarningLevel_1",
      "2": "BSS_WarningLevel_2",
      "3": "BSS_SNA"
    }
  },
  "108": {
    "name": "autopilotHandsOnState",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "AHOS_LcHandsOnNotReqd",
      "1": "AHOS_LcHandsOnReqdDetected",
      "2": "AHOS_LcHandsOnReqdNotDetected",
      "3": "AHOS_LcHandsOnReqdVisual",
      "4": "AHOS_LcHandsOnReqdChime_1",
      "5": "AHOS_LcHandsOnReqdChime_2",
      "6": "AHOS_LcHandsOnReqdSlowing",
      "7": "AHOS_LcHandsOnReqdStruckOut",
      "8": "AHOS_LcHandsOnSuspended",
      "9": "AHOS_LcHandsOnReqdEscalatedChime_1",
      "10": "AHOS_LcHandsOnReqdEscalatedChime_2",
      "15": "AHOS_LcHandsOnSNA"
    }
  },
  "109": {
    "name": "autopilotFollowDistance",
    "wire": 0,
    "kind": "UINT32"
  },
  "110": {
    "name": "autopilotSpeedLimit",
    "wire": 0,
    "kind": "UINT32"
  },
  "111": {
    "name": "tripDataUsoe",
    "wire": 0,
    "kind": "UINT32",
    "scale": 1,
    "unit": "%"
  },
  "112": {
    "name": "tripDataRange",
    "wire": 0,
    "kind": "UINT32",
    "scale": 1.609344,
    "unit": "km"
  },
  "113": {
    "name": "latchFrontLeftDoor",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "LS_LATCH_SNA",
      "1": "LS_LATCH_OPENED",
      "2": "LS_LATCH_CLOSED",
      "3": "LS_LATCH_CLOSING",
      "4": "LS_LATCH_OPENING",
      "5": "LS_LATCH_AJAR",
      "6": "LS_LATCH_TIMEOUT",
      "7": "LS_LATCH_DEFAULT",
      "8": "LS_LATCH_FAULT"
    }
  },
  "114": {
    "name": "latchFrontRightDoor",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "LS_LATCH_SNA",
      "1": "LS_LATCH_OPENED",
      "2": "LS_LATCH_CLOSED",
      "3": "LS_LATCH_CLOSING",
      "4": "LS_LATCH_OPENING",
      "5": "LS_LATCH_AJAR",
      "6": "LS_LATCH_TIMEOUT",
      "7": "LS_LATCH_DEFAULT",
      "8": "LS_LATCH_FAULT"
    }
  },
  "115": {
    "name": "latchRearLeftDoor",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "LS_LATCH_SNA",
      "1": "LS_LATCH_OPENED",
      "2": "LS_LATCH_CLOSED",
      "3": "LS_LATCH_CLOSING",
      "4": "LS_LATCH_OPENING",
      "5": "LS_LATCH_AJAR",
      "6": "LS_LATCH_TIMEOUT",
      "7": "LS_LATCH_DEFAULT",
      "8": "LS_LATCH_FAULT"
    }
  },
  "116": {
    "name": "latchRearRightDoor",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "LS_LATCH_SNA",
      "1": "LS_LATCH_OPENED",
      "2": "LS_LATCH_CLOSED",
      "3": "LS_LATCH_CLOSING",
      "4": "LS_LATCH_OPENING",
      "5": "LS_LATCH_AJAR",
      "6": "LS_LATCH_TIMEOUT",
      "7": "LS_LATCH_DEFAULT",
      "8": "LS_LATCH_FAULT"
    }
  },
  "117": {
    "name": "latchFrunk",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "LS_LATCH_SNA",
      "1": "LS_LATCH_OPENED",
      "2": "LS_LATCH_CLOSED",
      "3": "LS_LATCH_CLOSING",
      "4": "LS_LATCH_OPENING",
      "5": "LS_LATCH_AJAR",
      "6": "LS_LATCH_TIMEOUT",
      "7": "LS_LATCH_DEFAULT",
      "8": "LS_LATCH_FAULT"
    }
  },
  "118": {
    "name": "latchTrunk",
    "wire": 0,
    "kind": "UINT32",
    "enum": {
      "0": "LS_LATCH_SNA",
      "1": "LS_LATCH_OPENED",
      "2": "LS_LATCH_CLOSED",
      "3": "LS_LATCH_CLOSING",
      "4": "LS_LATCH_OPENING",
      "5": "LS_LATCH_AJAR",
      "6": "LS_LATCH_TIMEOUT",
      "7": "LS_LATCH_DEFAULT",
      "8": "LS_LATCH_FAULT"
    }
  },
  "119": {
    "name": "latchCarLocked",
    "wire": 0,
    "kind": "UINT32"
  },
  "120": {
    "name": "latchChildUnlockLeft",
    "wire": 0,
    "kind": "UINT32"
  },
  "121": {
    "name": "latchChildUnlockRight",
    "wire": 0,
    "kind": "UINT32"
  },
  "122": {
    "name": "othersHandWashState",
    "wire": 0,
    "kind": "UINT32"
  },
  "123": {
    "name": "othersCurrentTimeInSeconds",
    "wire": 0,
    "kind": "ZIG64"
  },
  "124": {
    "name": "drivetrainRideAndHandling",
    "wire": 0,
    "kind": "UINT32"
  },
  "125": {
    "name": "sensorsFrontLeftBrakeTemp",
    "wire": 0,
    "kind": "ZIG32"
  },
  "126": {
    "name": "sensorsFrontRightBrakeTemp",
    "wire": 0,
    "kind": "ZIG32"
  },
  "127": {
    "name": "sensorsRearLeftBrakeTemp",
    "wire": 0,
    "kind": "ZIG32"
  },
  "128": {
    "name": "sensorsRearRightBrakeTemp",
    "wire": 0,
    "kind": "ZIG32"
  },
  "129": {
    "name": "driverOrPassengerPresent",
    "wire": 0,
    "kind": "BOOL"
  }
};}(typeof globalThis!=="undefined"?globalThis:window));
