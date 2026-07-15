import { AirConditionerModel } from '@/types';

export const acModels: AirConditionerModel[] = [
  {
    id: 'daikin-ftxp25',
    brandId: 'daikin',
    brandName: '大金',
    series: 'ATXS系列',
    modelName: '变频壁挂式空调',
    modelCode: 'FTXP25JV2CW',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2500,
    heatingCapacity: 3200,
    energyEfficiency: '1',
    seer: 5.2,
    cop: 4.2,
    powerInputCooling: 480,
    powerInputHeating: 760,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 770,
      height: 283,
      depth: 225
    },
    dimensionsOutdoor: {
      width: 658,
      height: 550,
      depth: 275
    },
    weightIndoor: 8,
    weightOutdoor: 24,
    applicableArea: {
      min: 10,
      max: 15
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "精准控温",
      "防霉滤网"
    ],
    priceRange: {
      min: 4500,
      max: 5500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'daikin-ftxp35',
    brandId: 'daikin',
    brandName: '大金',
    series: 'ATXS系列',
    modelName: '变频壁挂式空调',
    modelCode: 'FTXP35JV2CW',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 700,
    powerInputHeating: 1125,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 870,
      height: 283,
      depth: 225
    },
    dimensionsOutdoor: {
      width: 765,
      height: 550,
      depth: 285
    },
    weightIndoor: 9,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "精准控温",
      "防霉滤网"
    ],
    priceRange: {
      min: 5500,
      max: 6500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'daikin-fvxb71',
    brandId: 'daikin',
    brandName: '大金',
    series: 'FVXB系列',
    modelName: '变频立式柜机',
    modelCode: 'FVXB71JV2CW',
    modelType: 'floor',
    pcapacity: 3,
    coolingCapacity: 7100,
    heatingCapacity: 8500,
    energyEfficiency: '1',
    seer: 4.8,
    cop: 3.8,
    powerInputCooling: 1480,
    powerInputHeating: 2240,
    noiseLevelIndoor: 38,
    noiseLevelOutdoor: 56,
    dimensionsIndoor: {
      width: 530,
      height: 1800,
      depth: 330
    },
    dimensionsOutdoor: {
      width: 950,
      height: 765,
      depth: 360
    },
    weightIndoor: 48,
    weightOutdoor: 68,
    applicableArea: {
      min: 30,
      max: 45
    },
    specialFeatures: [
      "变频节能",
      "强劲风量",
      "智能控风",
      "静音设计"
    ],
    priceRange: {
      min: 12000,
      max: 15000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'mitsubishi-msz-hj12',
    brandId: 'mitsubishi',
    brandName: '三菱电机',
    series: 'HJ系列',
    modelName: '变频壁挂式空调',
    modelCode: 'MSZ-HJ12VA',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2500,
    heatingCapacity: 3400,
    energyEfficiency: '1',
    seer: 5.3,
    cop: 4.3,
    powerInputCooling: 470,
    powerInputHeating: 790,
    noiseLevelIndoor: 21,
    noiseLevelOutdoor: 47,
    dimensionsIndoor: {
      width: 780,
      height: 295,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 665,
      height: 555,
      depth: 285
    },
    weightIndoor: 8.5,
    weightOutdoor: 25,
    applicableArea: {
      min: 10,
      max: 15
    },
    specialFeatures: [
      "变频节能",
      "超静音",
      "人体感应",
      "自清洁"
    ],
    priceRange: {
      min: 4800,
      max: 5800
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'mitsubishi-msz-hj18',
    brandId: 'mitsubishi',
    brandName: '三菱电机',
    series: 'HJ系列',
    modelName: '变频壁挂式空调',
    modelCode: 'MSZ-HJ18VA',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 5000,
    energyEfficiency: '1',
    seer: 5.1,
    cop: 4.1,
    powerInputCooling: 686,
    powerInputHeating: 1220,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 49,
    dimensionsIndoor: {
      width: 880,
      height: 295,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 780,
      height: 555,
      depth: 290
    },
    weightIndoor: 9.5,
    weightOutdoor: 32,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "超静音",
      "人体感应",
      "自清洁"
    ],
    priceRange: {
      min: 5800,
      max: 6800
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'mitsubishi-mxz-fj60',
    brandId: 'mitsubishi',
    brandName: '三菱电机',
    series: 'FJ系列',
    modelName: '多联机中央空调',
    modelCode: 'MXZ-FJ60VA',
    modelType: 'central',
    pcapacity: 2.5,
    coolingCapacity: 6000,
    heatingCapacity: 7000,
    energyEfficiency: '1',
    seer: 5.5,
    cop: 4.5,
    powerInputCooling: 1090,
    powerInputHeating: 1555,
    noiseLevelIndoor: 20,
    noiseLevelOutdoor: 52,
    dimensionsIndoor: {
      width: 900,
      height: 200,
      depth: 600
    },
    dimensionsOutdoor: {
      width: 1100,
      height: 800,
      depth: 380
    },
    weightIndoor: 15,
    weightOutdoor: 85,
    applicableArea: {
      min: 50,
      max: 80
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "多房间控制",
      "智能联网"
    ],
    priceRange: {
      min: 25000,
      max: 35000
    },
    releaseYear: 2023,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'panasonic-kfr-26',
    brandId: 'panasonic',
    brandName: '松下',
    series: '尊铂系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/BpSK1',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3500,
    energyEfficiency: '1',
    seer: 5.1,
    cop: 4.2,
    powerInputCooling: 510,
    powerInputHeating: 830,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 780,
      height: 290,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 658,
      height: 540,
      depth: 270
    },
    weightIndoor: 8.2,
    weightOutdoor: 24,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "纳米水离子",
      "静音设计",
      "智能控温"
    ],
    priceRange: {
      min: 4200,
      max: 5200
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'panasonic-kfr-35',
    brandId: 'panasonic',
    brandName: '松下',
    series: '尊铂系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/BpSK1',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 700,
    powerInputHeating: 1125,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 870,
      height: 290,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 765,
      height: 540,
      depth: 280
    },
    weightIndoor: 9.2,
    weightOutdoor: 30,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "纳米水离子",
      "静音设计",
      "智能控温"
    ],
    priceRange: {
      min: 5200,
      max: 6200
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'panasonic-kfr-51',
    brandId: 'panasonic',
    brandName: '松下',
    series: '尊致系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-51LW/BpSK1',
    modelType: 'floor',
    pcapacity: 2,
    coolingCapacity: 5100,
    heatingCapacity: 6500,
    energyEfficiency: '1',
    seer: 4.8,
    cop: 3.8,
    powerInputCooling: 1060,
    powerInputHeating: 1710,
    noiseLevelIndoor: 36,
    noiseLevelOutdoor: 54,
    dimensionsIndoor: {
      width: 500,
      height: 1780,
      depth: 320
    },
    dimensionsOutdoor: {
      width: 850,
      height: 650,
      depth: 330
    },
    weightIndoor: 42,
    weightOutdoor: 55,
    applicableArea: {
      min: 23,
      max: 35
    },
    specialFeatures: [
      "变频节能",
      "强劲风量",
      "纳米水离子",
      "智能控风"
    ],
    priceRange: {
      min: 8500,
      max: 10500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: false,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'hitachi-ras-c10',
    brandId: 'hitachi',
    brandName: '日立',
    series: 'VAM mini系列',
    modelName: '变频壁挂式空调',
    modelCode: 'RAS-C10KVZ',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2500,
    heatingCapacity: 3200,
    energyEfficiency: '1',
    seer: 5.2,
    cop: 4.2,
    powerInputCooling: 480,
    powerInputHeating: 760,
    noiseLevelIndoor: 21,
    noiseLevelOutdoor: 47,
    dimensionsIndoor: {
      width: 775,
      height: 285,
      depth: 228
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.3,
    weightOutdoor: 24,
    applicableArea: {
      min: 10,
      max: 15
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "涡旋压缩机",
      "智能控温"
    ],
    priceRange: {
      min: 4300,
      max: 5300
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'hitachi-ras-c15',
    brandId: 'hitachi',
    brandName: '日立',
    series: 'VAM mini系列',
    modelName: '变频壁挂式空调',
    modelCode: 'RAS-C15KVZ',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 700,
    powerInputHeating: 1125,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 49,
    dimensionsIndoor: {
      width: 875,
      height: 285,
      depth: 228
    },
    dimensionsOutdoor: {
      width: 770,
      height: 550,
      depth: 285
    },
    weightIndoor: 9.3,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "涡旋压缩机",
      "智能控温"
    ],
    priceRange: {
      min: 5300,
      max: 6300
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'hitachi-vam-120',
    brandId: 'hitachi',
    brandName: '日立',
    series: 'VAM系列',
    modelName: '多联机中央空调',
    modelCode: 'VAM-120H',
    modelType: 'central',
    pcapacity: 5,
    coolingCapacity: 12000,
    heatingCapacity: 14000,
    energyEfficiency: '1',
    seer: 5.8,
    cop: 4.8,
    powerInputCooling: 2070,
    powerInputHeating: 2920,
    noiseLevelIndoor: 19,
    noiseLevelOutdoor: 54,
    dimensionsIndoor: {
      width: 1100,
      height: 250,
      depth: 650
    },
    dimensionsOutdoor: {
      width: 1300,
      height: 850,
      depth: 400
    },
    weightIndoor: 25,
    weightOutdoor: 150,
    applicableArea: {
      min: 100,
      max: 150
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "涡旋压缩机",
      "多房间控制",
      "智能联网"
    ],
    priceRange: {
      min: 50000,
      max: 70000
    },
    releaseYear: 2023,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'gree-kfr-26',
    brandId: 'gree',
    brandName: '格力',
    series: '云锦Ⅱ系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/NhAa1BAj',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 5.2,
    cop: 4.2,
    powerInputCooling: 500,
    powerInputHeating: 860,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 785,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.5,
    weightOutdoor: 25,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 2800,
      max: 3500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'gree-kfr-35',
    brandId: 'gree',
    brandName: '格力',
    series: '云锦Ⅱ系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/NhAa1BAj',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 700,
    powerInputHeating: 1125,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 875,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 770,
      height: 550,
      depth: 285
    },
    weightIndoor: 9.5,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 3500,
      max: 4500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'gree-kfr-50',
    brandId: 'gree',
    brandName: '格力',
    series: '云逸Ⅱ系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-50LW/NhGm1BAj',
    modelType: 'floor',
    pcapacity: 2,
    coolingCapacity: 5000,
    heatingCapacity: 6500,
    energyEfficiency: '1',
    seer: 4.8,
    cop: 3.8,
    powerInputCooling: 1040,
    powerInputHeating: 1710,
    noiseLevelIndoor: 37,
    noiseLevelOutdoor: 54,
    dimensionsIndoor: {
      width: 500,
      height: 1780,
      depth: 320
    },
    dimensionsOutdoor: {
      width: 850,
      height: 650,
      depth: 330
    },
    weightIndoor: 42,
    weightOutdoor: 55,
    applicableArea: {
      min: 23,
      max: 35
    },
    specialFeatures: [
      "变频节能",
      "强劲风量",
      "智能WIFI",
      "静音设计"
    ],
    priceRange: {
      min: 5500,
      max: 7000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'gree-kfr-72',
    brandId: 'gree',
    brandName: '格力',
    series: '云逸Ⅱ系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-72LW/NhGm1BAj',
    modelType: 'floor',
    pcapacity: 3,
    coolingCapacity: 7200,
    heatingCapacity: 8500,
    energyEfficiency: '1',
    seer: 4.7,
    cop: 3.7,
    powerInputCooling: 1530,
    powerInputHeating: 2300,
    noiseLevelIndoor: 38,
    noiseLevelOutdoor: 56,
    dimensionsIndoor: {
      width: 530,
      height: 1800,
      depth: 330
    },
    dimensionsOutdoor: {
      width: 950,
      height: 765,
      depth: 360
    },
    weightIndoor: 48,
    weightOutdoor: 68,
    applicableArea: {
      min: 30,
      max: 45
    },
    specialFeatures: [
      "变频节能",
      "强劲风量",
      "智能WIFI",
      "静音设计"
    ],
    priceRange: {
      min: 7500,
      max: 9500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'gree-hvr-120',
    brandId: 'gree',
    brandName: '格力',
    series: 'STAR系列',
    modelName: '多联机中央空调',
    modelCode: 'HVR-120WL/E1',
    modelType: 'central',
    pcapacity: 5,
    coolingCapacity: 12000,
    heatingCapacity: 14000,
    energyEfficiency: '1',
    seer: 5.6,
    cop: 4.6,
    powerInputCooling: 2140,
    powerInputHeating: 3040,
    noiseLevelIndoor: 20,
    noiseLevelOutdoor: 55,
    dimensionsIndoor: {
      width: 1100,
      height: 250,
      depth: 650
    },
    dimensionsOutdoor: {
      width: 1300,
      height: 850,
      depth: 400
    },
    weightIndoor: 25,
    weightOutdoor: 150,
    applicableArea: {
      min: 100,
      max: 150
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "多房间控制",
      "智能WIFI",
      "自清洁"
    ],
    priceRange: {
      min: 45000,
      max: 65000
    },
    releaseYear: 2023,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'midea-kfr-26',
    brandId: 'midea',
    brandName: '美的',
    series: '酷金系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/N8ZHA1',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 5.2,
    cop: 4.2,
    powerInputCooling: 500,
    powerInputHeating: 860,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 785,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.5,
    weightOutdoor: 25,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "自清洁",
      "智能WIFI",
      "无风感"
    ],
    priceRange: {
      min: 2500,
      max: 3200
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'midea-kfr-35',
    brandId: 'midea',
    brandName: '美的',
    series: '酷金系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/N8ZHA1',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 700,
    powerInputHeating: 1125,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 875,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 770,
      height: 550,
      depth: 285
    },
    weightIndoor: 9.5,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "自清洁",
      "智能WIFI",
      "无风感"
    ],
    priceRange: {
      min: 3200,
      max: 4200
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'midea-kfr-51',
    brandId: 'midea',
    brandName: '美的',
    series: '锐云系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-51LW/N8XHA1',
    modelType: 'floor',
    pcapacity: 2,
    coolingCapacity: 5100,
    heatingCapacity: 6500,
    energyEfficiency: '1',
    seer: 4.8,
    cop: 3.8,
    powerInputCooling: 1060,
    powerInputHeating: 1710,
    noiseLevelIndoor: 36,
    noiseLevelOutdoor: 54,
    dimensionsIndoor: {
      width: 500,
      height: 1780,
      depth: 320
    },
    dimensionsOutdoor: {
      width: 850,
      height: 650,
      depth: 330
    },
    weightIndoor: 42,
    weightOutdoor: 55,
    applicableArea: {
      min: 23,
      max: 35
    },
    specialFeatures: [
      "变频节能",
      "强劲风量",
      "智能WIFI",
      "无风感",
      "静音设计"
    ],
    priceRange: {
      min: 5000,
      max: 6500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'midea-kfr-72',
    brandId: 'midea',
    brandName: '美的',
    series: '锐云系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-72LW/N8XHA1',
    modelType: 'floor',
    pcapacity: 3,
    coolingCapacity: 7200,
    heatingCapacity: 8500,
    energyEfficiency: '1',
    seer: 4.7,
    cop: 3.7,
    powerInputCooling: 1530,
    powerInputHeating: 2300,
    noiseLevelIndoor: 38,
    noiseLevelOutdoor: 56,
    dimensionsIndoor: {
      width: 530,
      height: 1800,
      depth: 330
    },
    dimensionsOutdoor: {
      width: 950,
      height: 765,
      depth: 360
    },
    weightIndoor: 48,
    weightOutdoor: 68,
    applicableArea: {
      min: 30,
      max: 45
    },
    specialFeatures: [
      "变频节能",
      "强劲风量",
      "智能WIFI",
      "无风感",
      "静音设计"
    ],
    priceRange: {
      min: 7000,
      max: 8500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'midea-mdv-120',
    brandId: 'midea',
    brandName: '美的',
    series: '理想家Ⅱ系列',
    modelName: '多联机中央空调',
    modelCode: 'MDV-V120W/N1-610P(E1)',
    modelType: 'central',
    pcapacity: 5,
    coolingCapacity: 12000,
    heatingCapacity: 14000,
    energyEfficiency: '1',
    seer: 5.7,
    cop: 4.7,
    powerInputCooling: 2100,
    powerInputHeating: 2980,
    noiseLevelIndoor: 20,
    noiseLevelOutdoor: 55,
    dimensionsIndoor: {
      width: 1100,
      height: 250,
      depth: 650
    },
    dimensionsOutdoor: {
      width: 1300,
      height: 850,
      depth: 400
    },
    weightIndoor: 25,
    weightOutdoor: 150,
    applicableArea: {
      min: 100,
      max: 150
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "多房间控制",
      "智能WIFI",
      "无风感"
    ],
    priceRange: {
      min: 42000,
      max: 60000
    },
    releaseYear: 2023,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'haier-kfr-26',
    brandId: 'haier',
    brandName: '海尔',
    series: '净畅系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/B1KPB81U1',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 5.1,
    cop: 4.1,
    powerInputCooling: 510,
    powerInputHeating: 880,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 780,
      height: 285,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 658,
      height: 545,
      depth: 270
    },
    weightIndoor: 8.3,
    weightOutdoor: 24,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "自清洁",
      "智能WIFI",
      "语音控制"
    ],
    priceRange: {
      min: 2600,
      max: 3300
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: true,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'haier-kfr-35',
    brandId: 'haier',
    brandName: '海尔',
    series: '净畅系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/B1KPB81U1',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 700,
    powerInputHeating: 1125,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 870,
      height: 285,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 765,
      height: 545,
      depth: 280
    },
    weightIndoor: 9.3,
    weightOutdoor: 30,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "自清洁",
      "智能WIFI",
      "语音控制"
    ],
    priceRange: {
      min: 3300,
      max: 4300
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: true,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'haier-kfr-50',
    brandId: 'haier',
    brandName: '海尔',
    series: '雷神者Ⅱ系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-50LW/B1KLA81U1',
    modelType: 'floor',
    pcapacity: 2,
    coolingCapacity: 5000,
    heatingCapacity: 6500,
    energyEfficiency: '1',
    seer: 4.8,
    cop: 3.8,
    powerInputCooling: 1040,
    powerInputHeating: 1710,
    noiseLevelIndoor: 36,
    noiseLevelOutdoor: 54,
    dimensionsIndoor: {
      width: 500,
      height: 1780,
      depth: 320
    },
    dimensionsOutdoor: {
      width: 850,
      height: 650,
      depth: 330
    },
    weightIndoor: 42,
    weightOutdoor: 55,
    applicableArea: {
      min: 23,
      max: 35
    },
    specialFeatures: [
      "变频节能",
      "强劲风量",
      "智能WIFI",
      "语音控制",
      "自清洁"
    ],
    priceRange: {
      min: 5200,
      max: 6800
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: true,
    appControl: false,
    energySavingMode: true,
    sleepMode: false,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'hisense-kfr-26',
    brandId: 'hisense',
    brandName: '海信',
    series: '深呼吸系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/E500-A1',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 520,
    powerInputHeating: 900,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 780,
      height: 285,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 658,
      height: 545,
      depth: 270
    },
    weightIndoor: 8.2,
    weightOutdoor: 24,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "新风系统",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 2400,
      max: 3100
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'hisense-kfr-35',
    brandId: 'hisense',
    brandName: '海信',
    series: '深呼吸系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/E500-A1',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 4.9,
    cop: 3.9,
    powerInputCooling: 715,
    powerInputHeating: 1150,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 870,
      height: 285,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 765,
      height: 545,
      depth: 280
    },
    weightIndoor: 9.2,
    weightOutdoor: 30,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "新风系统",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 3100,
      max: 4000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'hisense-kfr-72',
    brandId: 'hisense',
    brandName: '海信',
    series: '天玑系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-72LW/E500-A1',
    modelType: 'floor',
    pcapacity: 3,
    coolingCapacity: 7200,
    heatingCapacity: 8500,
    energyEfficiency: '1',
    seer: 4.6,
    cop: 3.6,
    powerInputCooling: 1565,
    powerInputHeating: 2360,
    noiseLevelIndoor: 38,
    noiseLevelOutdoor: 56,
    dimensionsIndoor: {
      width: 530,
      height: 1800,
      depth: 330
    },
    dimensionsOutdoor: {
      width: 950,
      height: 765,
      depth: 360
    },
    weightIndoor: 48,
    weightOutdoor: 68,
    applicableArea: {
      min: 30,
      max: 45
    },
    specialFeatures: [
      "变频节能",
      "强劲风量",
      "新风系统",
      "智能WIFI",
      "静音设计"
    ],
    priceRange: {
      min: 6500,
      max: 8000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'tcl-kfr-26',
    brandId: 'tcl',
    brandName: 'TCL',
    series: '小蓝翼Ⅱ系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/D-XA81Bp(B1)',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 520,
    powerInputHeating: 900,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 780,
      height: 285,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 658,
      height: 545,
      depth: 270
    },
    weightIndoor: 8.2,
    weightOutdoor: 24,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "新风系统",
      "钛金蒸发器",
      "智能WIFI"
    ],
    priceRange: {
      min: 2200,
      max: 2800
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'tcl-kfr-35',
    brandId: 'tcl',
    brandName: 'TCL',
    series: '小蓝翼Ⅱ系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/D-XA81Bp(B1)',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 4.9,
    cop: 3.9,
    powerInputCooling: 715,
    powerInputHeating: 1150,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 870,
      height: 285,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 765,
      height: 545,
      depth: 280
    },
    weightIndoor: 9.2,
    weightOutdoor: 30,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "新风系统",
      "钛金蒸发器",
      "智能WIFI"
    ],
    priceRange: {
      min: 2800,
      max: 3600
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'aux-kfr-26',
    brandId: 'aux',
    brandName: '奥克斯',
    series: '净享风系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/BpR3AQE1(B1)',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 520,
    powerInputHeating: 900,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 780,
      height: 285,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 658,
      height: 545,
      depth: 270
    },
    weightIndoor: 8.2,
    weightOutdoor: 24,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "快速制冷制热",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 2000,
      max: 2600
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: true,
    quickHeat: true
  },
  {
    id: 'aux-kfr-35',
    brandId: 'aux',
    brandName: '奥克斯',
    series: '净享风系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/BpR3AQE1(B1)',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 4.9,
    cop: 3.9,
    powerInputCooling: 715,
    powerInputHeating: 1150,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 870,
      height: 285,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 765,
      height: 545,
      depth: 280
    },
    weightIndoor: 9.2,
    weightOutdoor: 30,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "快速制冷制热",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 2600,
      max: 3300
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: true,
    quickHeat: true
  },
  {
    id: 'lg-ls-j26',
    brandId: 'lg',
    brandName: 'LG',
    series: '睿雅系列',
    modelName: '变频壁挂式空调',
    modelCode: 'LS-J2671BE',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 5.1,
    cop: 4.1,
    powerInputCooling: 510,
    powerInputHeating: 880,
    noiseLevelIndoor: 21,
    noiseLevelOutdoor: 47,
    dimensionsIndoor: {
      width: 785,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 665,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.5,
    weightOutdoor: 25,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "超静音",
      "双旋转压缩机",
      "人工智能控制",
      "智能WIFI"
    ],
    priceRange: {
      min: 3500,
      max: 4500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: true,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'lg-ls-j35',
    brandId: 'lg',
    brandName: 'LG',
    series: '睿雅系列',
    modelName: '变频壁挂式空调',
    modelCode: 'LS-J3571BE',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 700,
    powerInputHeating: 1125,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 49,
    dimensionsIndoor: {
      width: 875,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 770,
      height: 550,
      depth: 285
    },
    weightIndoor: 9.5,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "超静音",
      "双旋转压缩机",
      "人工智能控制",
      "智能WIFI"
    ],
    priceRange: {
      min: 4500,
      max: 5500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: true,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'samsung-ar10',
    brandId: 'samsung',
    brandName: '三星',
    series: 'Wind-Free系列',
    modelName: '变频壁挂式空调',
    modelCode: 'AR10TXFYAWKNSC',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2500,
    heatingCapacity: 3200,
    energyEfficiency: '1',
    seer: 5.2,
    cop: 4.2,
    powerInputCooling: 480,
    powerInputHeating: 760,
    noiseLevelIndoor: 20,
    noiseLevelOutdoor: 47,
    dimensionsIndoor: {
      width: 775,
      height: 285,
      depth: 228
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.3,
    weightOutdoor: 24,
    applicableArea: {
      min: 10,
      max: 15
    },
    specialFeatures: [
      "变频节能",
      "Wind-Free送风",
      "静音设计",
      "智能WIFI",
      "空气净化"
    ],
    priceRange: {
      min: 4000,
      max: 5000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'samsung-ar12',
    brandId: 'samsung',
    brandName: '三星',
    series: 'Wind-Free系列',
    modelName: '变频壁挂式空调',
    modelCode: 'AR12TXFYAWKNSC',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 700,
    powerInputHeating: 1125,
    noiseLevelIndoor: 21,
    noiseLevelOutdoor: 49,
    dimensionsIndoor: {
      width: 875,
      height: 285,
      depth: 228
    },
    dimensionsOutdoor: {
      width: 770,
      height: 550,
      depth: 285
    },
    weightIndoor: 9.3,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "Wind-Free送风",
      "静音设计",
      "智能WIFI",
      "空气净化"
    ],
    priceRange: {
      min: 5000,
      max: 6000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'toshiba-ras-b10',
    brandId: 'toshiba',
    brandName: '东芝',
    series: '小白梨系列',
    modelName: '变频壁挂式空调',
    modelCode: 'RAS-B10G3CVB',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2500,
    heatingCapacity: 3200,
    energyEfficiency: '1',
    seer: 5.2,
    cop: 4.2,
    powerInputCooling: 480,
    powerInputHeating: 760,
    noiseLevelIndoor: 21,
    noiseLevelOutdoor: 47,
    dimensionsIndoor: {
      width: 775,
      height: 285,
      depth: 228
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.3,
    weightOutdoor: 24,
    applicableArea: {
      min: 10,
      max: 15
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "双转子压缩机",
      "智能控温",
      "自清洁"
    ],
    priceRange: {
      min: 4200,
      max: 5200
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'toshiba-ras-b15',
    brandId: 'toshiba',
    brandName: '东芝',
    series: '小白梨系列',
    modelName: '变频壁挂式空调',
    modelCode: 'RAS-B15G3CVB',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 700,
    powerInputHeating: 1125,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 49,
    dimensionsIndoor: {
      width: 875,
      height: 285,
      depth: 228
    },
    dimensionsOutdoor: {
      width: 770,
      height: 550,
      depth: 285
    },
    weightIndoor: 9.3,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "双转子压缩机",
      "智能控温",
      "自清洁"
    ],
    priceRange: {
      min: 5200,
      max: 6200
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'chigo-kfr-26',
    brandId: 'chigo',
    brandName: '志高',
    series: 'NEW-LD系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/NEW-LD18+A1',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 4.9,
    cop: 3.9,
    powerInputCooling: 530,
    powerInputHeating: 920,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 49,
    dimensionsIndoor: {
      width: 780,
      height: 285,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 658,
      height: 545,
      depth: 270
    },
    weightIndoor: 8.2,
    weightOutdoor: 24,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "三缸双转子压缩机",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 1800,
      max: 2400
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'chigo-kfr-35',
    brandId: 'chigo',
    brandName: '志高',
    series: 'NEW-LD系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/NEW-LD18+A1',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 4.8,
    cop: 3.8,
    powerInputCooling: 729,
    powerInputHeating: 1180,
    noiseLevelIndoor: 24,
    noiseLevelOutdoor: 51,
    dimensionsIndoor: {
      width: 870,
      height: 285,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 765,
      height: 545,
      depth: 280
    },
    weightIndoor: 9.2,
    weightOutdoor: 30,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "三缸双转子压缩机",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 2400,
      max: 3100
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'carrier-42qhc',
    brandId: 'carrier',
    brandName: '开利',
    series: '42QHC系列',
    modelName: '变频壁挂式空调',
    modelCode: '42QHC024',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2400,
    heatingCapacity: 3000,
    energyEfficiency: '1',
    seer: 5.3,
    cop: 4.3,
    powerInputCooling: 450,
    powerInputHeating: 690,
    noiseLevelIndoor: 20,
    noiseLevelOutdoor: 46,
    dimensionsIndoor: {
      width: 780,
      height: 285,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.5,
    weightOutdoor: 25,
    applicableArea: {
      min: 10,
      max: 15
    },
    specialFeatures: [
      "变频节能",
      "超静音",
      "高效压缩机",
      "智能控温",
      "自清洁"
    ],
    priceRange: {
      min: 5000,
      max: 6500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'carrier-38muc',
    brandId: 'carrier',
    brandName: '开利',
    series: '38MUC系列',
    modelName: '多联机中央空调',
    modelCode: '38MUC120',
    modelType: 'central',
    pcapacity: 5,
    coolingCapacity: 12000,
    heatingCapacity: 14000,
    energyEfficiency: '1',
    seer: 5.8,
    cop: 4.8,
    powerInputCooling: 2070,
    powerInputHeating: 2920,
    noiseLevelIndoor: 19,
    noiseLevelOutdoor: 54,
    dimensionsIndoor: {
      width: 1100,
      height: 250,
      depth: 650
    },
    dimensionsOutdoor: {
      width: 1300,
      height: 850,
      depth: 400
    },
    weightIndoor: 25,
    weightOutdoor: 150,
    applicableArea: {
      min: 100,
      max: 150
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "多房间控制",
      "智能联网",
      "高效压缩机"
    ],
    priceRange: {
      min: 55000,
      max: 80000
    },
    releaseYear: 2023,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'trane-4ttr',
    brandId: 'trane',
    brandName: '特灵',
    series: '4TTR系列',
    modelName: '变频壁挂式空调',
    modelCode: '4TTR024A',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2400,
    heatingCapacity: 3000,
    energyEfficiency: '1',
    seer: 5.3,
    cop: 4.3,
    powerInputCooling: 450,
    powerInputHeating: 690,
    noiseLevelIndoor: 20,
    noiseLevelOutdoor: 46,
    dimensionsIndoor: {
      width: 780,
      height: 285,
      depth: 230
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.5,
    weightOutdoor: 25,
    applicableArea: {
      min: 10,
      max: 15
    },
    specialFeatures: [
      "变频节能",
      "超静音",
      "涡旋压缩机",
      "智能控温",
      "自清洁"
    ],
    priceRange: {
      min: 5500,
      max: 7000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'trane-vrv',
    brandId: 'trane',
    brandName: '特灵',
    series: 'VRV系列',
    modelName: '多联机中央空调',
    modelCode: 'CGAM120',
    modelType: 'central',
    pcapacity: 5,
    coolingCapacity: 12000,
    heatingCapacity: 14000,
    energyEfficiency: '1',
    seer: 5.9,
    cop: 4.9,
    powerInputCooling: 2030,
    powerInputHeating: 2860,
    noiseLevelIndoor: 19,
    noiseLevelOutdoor: 54,
    dimensionsIndoor: {
      width: 1100,
      height: 250,
      depth: 650
    },
    dimensionsOutdoor: {
      width: 1300,
      height: 850,
      depth: 400
    },
    weightIndoor: 25,
    weightOutdoor: 150,
    applicableArea: {
      min: 100,
      max: 150
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "多房间控制",
      "智能联网",
      "涡旋压缩机"
    ],
    priceRange: {
      min: 60000,
      max: 85000
    },
    releaseYear: 2023,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'fujitsu-aspg25',
    brandId: 'fujitsu',
    brandName: '富士通将军',
    series: 'ASPG系列',
    modelName: '变频壁挂式空调',
    modelCode: 'ASPG25KLCB',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2500,
    heatingCapacity: 3200,
    energyEfficiency: '1',
    seer: 5.3,
    cop: 4.3,
    powerInputCooling: 470,
    powerInputHeating: 740,
    noiseLevelIndoor: 20,
    noiseLevelOutdoor: 46,
    dimensionsIndoor: {
      width: 780,
      height: 285,
      depth: 228
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.3,
    weightOutdoor: 24,
    applicableArea: {
      min: 10,
      max: 15
    },
    specialFeatures: [
      "变频节能",
      "超静音",
      "ASPG压缩机",
      "智能控温",
      "自清洁"
    ],
    priceRange: {
      min: 4500,
      max: 5500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'fujitsu-aspg35',
    brandId: 'fujitsu',
    brandName: '富士通将军',
    series: 'ASPG系列',
    modelName: '变频壁挂式空调',
    modelCode: 'ASPG35KLCB',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5.1,
    cop: 4.1,
    powerInputCooling: 686,
    powerInputHeating: 1100,
    noiseLevelIndoor: 21,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 880,
      height: 285,
      depth: 228
    },
    dimensionsOutdoor: {
      width: 770,
      height: 550,
      depth: 285
    },
    weightIndoor: 9.3,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "超静音",
      "ASPG压缩机",
      "智能控温",
      "自清洁"
    ],
    priceRange: {
      min: 5500,
      max: 6500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'fujitsu-aoag71',
    brandId: 'fujitsu',
    brandName: '富士通将军',
    series: 'AOAG系列',
    modelName: '变频立式柜机',
    modelCode: 'AOAG71KLCB',
    modelType: 'floor',
    pcapacity: 3,
    coolingCapacity: 7100,
    heatingCapacity: 8500,
    energyEfficiency: '1',
    seer: 4.7,
    cop: 3.7,
    powerInputCooling: 1510,
    powerInputHeating: 2300,
    noiseLevelIndoor: 37,
    noiseLevelOutdoor: 55,
    dimensionsIndoor: {
      width: 530,
      height: 1800,
      depth: 330
    },
    dimensionsOutdoor: {
      width: 950,
      height: 765,
      depth: 360
    },
    weightIndoor: 48,
    weightOutdoor: 68,
    applicableArea: {
      min: 30,
      max: 45
    },
    specialFeatures: [
      "变频节能",
      "强劲风量",
      "静音设计",
      "智能控风"
    ],
    priceRange: {
      min: 11000,
      max: 14000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'mitsubishi-heavy-srkb25',
    brandId: 'mitsubishi-heavy',
    brandName: '三菱重工',
    series: 'SRKB系列',
    modelName: '变频壁挂式空调',
    modelCode: 'SRKB25H1VB',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2500,
    heatingCapacity: 3200,
    energyEfficiency: '1',
    seer: 5.4,
    cop: 4.4,
    powerInputCooling: 460,
    powerInputHeating: 730,
    noiseLevelIndoor: 19,
    noiseLevelOutdoor: 45,
    dimensionsIndoor: {
      width: 785,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 665,
      height: 555,
      depth: 280
    },
    weightIndoor: 8.5,
    weightOutdoor: 25,
    applicableArea: {
      min: 10,
      max: 15
    },
    specialFeatures: [
      "变频节能",
      "超静音",
      "DC变频压缩机",
      "航天级品质",
      "智能控温"
    ],
    priceRange: {
      min: 5000,
      max: 6000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'mitsubishi-heavy-srkb35',
    brandId: 'mitsubishi-heavy',
    brandName: '三菱重工',
    series: 'SRKB系列',
    modelName: '变频壁挂式空调',
    modelCode: 'SRKB35H1VB',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5.2,
    cop: 4.2,
    powerInputCooling: 673,
    powerInputHeating: 1070,
    noiseLevelIndoor: 20,
    noiseLevelOutdoor: 47,
    dimensionsIndoor: {
      width: 885,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 775,
      height: 555,
      depth: 285
    },
    weightIndoor: 9.5,
    weightOutdoor: 32,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "超静音",
      "DC变频压缩机",
      "航天级品质",
      "智能控温"
    ],
    priceRange: {
      min: 6000,
      max: 7000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'casarte-cas26',
    brandId: 'casarte',
    brandName: '卡萨帝',
    series: '银河系列',
    modelName: '变频壁挂式空调',
    modelCode: 'CAS268GAB(81)U1',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3800,
    energyEfficiency: '1',
    seer: 5.3,
    cop: 4.3,
    powerInputCooling: 490,
    powerInputHeating: 880,
    noiseLevelIndoor: 18,
    noiseLevelOutdoor: 45,
    dimensionsIndoor: {
      width: 790,
      height: 295,
      depth: 240
    },
    dimensionsOutdoor: {
      width: 670,
      height: 560,
      depth: 285
    },
    weightIndoor: 9,
    weightOutdoor: 26,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "艺术化设计",
      "AI语音控制",
      "新风系统",
      "自清洁"
    ],
    priceRange: {
      min: 6500,
      max: 8000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: true,
    appControl: false,
    energySavingMode: true,
    sleepMode: false,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'casarte-cas35',
    brandId: 'casarte',
    brandName: '卡萨帝',
    series: '银河系列',
    modelName: '变频壁挂式空调',
    modelCode: 'CAS358GAB(81)U1',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 5000,
    energyEfficiency: '1',
    seer: 5.1,
    cop: 4.1,
    powerInputCooling: 686,
    powerInputHeating: 1220,
    noiseLevelIndoor: 19,
    noiseLevelOutdoor: 47,
    dimensionsIndoor: {
      width: 890,
      height: 295,
      depth: 240
    },
    dimensionsOutdoor: {
      width: 780,
      height: 560,
      depth: 290
    },
    weightIndoor: 10,
    weightOutdoor: 33,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "艺术化设计",
      "AI语音控制",
      "新风系统",
      "自清洁"
    ],
    priceRange: {
      min: 8000,
      max: 9500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: true,
    appControl: false,
    energySavingMode: true,
    sleepMode: false,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'casarte-cas72',
    brandId: 'casarte',
    brandName: '卡萨帝',
    series: '原石系列',
    modelName: '变频立式柜机',
    modelCode: 'CAS728GAB(81)U1',
    modelType: 'floor',
    pcapacity: 3,
    coolingCapacity: 7200,
    heatingCapacity: 9000,
    energyEfficiency: '1',
    seer: 4.8,
    cop: 3.8,
    powerInputCooling: 1500,
    powerInputHeating: 2370,
    noiseLevelIndoor: 35,
    noiseLevelOutdoor: 54,
    dimensionsIndoor: {
      width: 520,
      height: 1780,
      depth: 310
    },
    dimensionsOutdoor: {
      width: 940,
      height: 755,
      depth: 350
    },
    weightIndoor: 52,
    weightOutdoor: 72,
    applicableArea: {
      min: 30,
      max: 45
    },
    specialFeatures: [
      "变频节能",
      "艺术化设计",
      "AI语音控制",
      "新风系统",
      "智能控风"
    ],
    priceRange: {
      min: 18000,
      max: 22000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: true,
    appControl: false,
    energySavingMode: true,
    sleepMode: false,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'colmo-kfr-26',
    brandId: 'colmo',
    brandName: 'COLMO',
    series: 'EVO系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/CA1J-6(1)',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3800,
    energyEfficiency: '1',
    seer: 5.4,
    cop: 4.4,
    powerInputCooling: 480,
    powerInputHeating: 860,
    noiseLevelIndoor: 18,
    noiseLevelOutdoor: 45,
    dimensionsIndoor: {
      width: 790,
      height: 295,
      depth: 240
    },
    dimensionsOutdoor: {
      width: 670,
      height: 560,
      depth: 285
    },
    weightIndoor: 9,
    weightOutdoor: 26,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "AI智能",
      "高端设计",
      "新风系统",
      "语音控制"
    ],
    priceRange: {
      min: 7000,
      max: 8500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: true,
    wifiEnabled: false,
    voiceControl: true,
    appControl: false,
    energySavingMode: true,
    sleepMode: false,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'colmo-kfr-35',
    brandId: 'colmo',
    brandName: 'COLMO',
    series: 'EVO系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/CA1J-6(1)',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 5000,
    energyEfficiency: '1',
    seer: 5.2,
    cop: 4.2,
    powerInputCooling: 673,
    powerInputHeating: 1190,
    noiseLevelIndoor: 19,
    noiseLevelOutdoor: 47,
    dimensionsIndoor: {
      width: 890,
      height: 295,
      depth: 240
    },
    dimensionsOutdoor: {
      width: 780,
      height: 560,
      depth: 290
    },
    weightIndoor: 10,
    weightOutdoor: 33,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "AI智能",
      "高端设计",
      "新风系统",
      "语音控制"
    ],
    priceRange: {
      min: 8500,
      max: 10000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: true,
    wifiEnabled: false,
    voiceControl: true,
    appControl: false,
    energySavingMode: true,
    sleepMode: false,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'mi-kfr-26',
    brandId: 'mi',
    brandName: '小米',
    series: '巨省电系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/N1A1',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 5.2,
    cop: 4.2,
    powerInputCooling: 500,
    powerInputHeating: 860,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 785,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.5,
    weightOutdoor: 25,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "智能WIFI",
      "米家生态",
      "语音控制",
      "自清洁"
    ],
    priceRange: {
      min: 2200,
      max: 2800
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: true,
    appControl: true,
    energySavingMode: true,
    sleepMode: false,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'mi-kfr-35',
    brandId: 'mi',
    brandName: '小米',
    series: '巨省电系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/N1A1',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 700,
    powerInputHeating: 1125,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 875,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 770,
      height: 550,
      depth: 285
    },
    weightIndoor: 9.5,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "智能WIFI",
      "米家生态",
      "语音控制",
      "自清洁"
    ],
    priceRange: {
      min: 2800,
      max: 3500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: true,
    appControl: true,
    energySavingMode: true,
    sleepMode: false,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'mi-kfr-50',
    brandId: 'mi',
    brandName: '小米',
    series: '巨省电系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-50LW/N1A1',
    modelType: 'floor',
    pcapacity: 2,
    coolingCapacity: 5000,
    heatingCapacity: 6500,
    energyEfficiency: '1',
    seer: 4.8,
    cop: 3.8,
    powerInputCooling: 1040,
    powerInputHeating: 1710,
    noiseLevelIndoor: 36,
    noiseLevelOutdoor: 54,
    dimensionsIndoor: {
      width: 500,
      height: 1780,
      depth: 320
    },
    dimensionsOutdoor: {
      width: 850,
      height: 650,
      depth: 330
    },
    weightIndoor: 42,
    weightOutdoor: 55,
    applicableArea: {
      min: 23,
      max: 35
    },
    specialFeatures: [
      "变频节能",
      "智能WIFI",
      "米家生态",
      "语音控制",
      "强劲风量"
    ],
    priceRange: {
      min: 4500,
      max: 5500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: true,
    appControl: true,
    energySavingMode: true,
    sleepMode: false,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'viomi-kfr-26',
    brandId: 'viomi',
    brandName: '云米',
    series: 'AI全域风系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/Y4PF1-A1',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 5.1,
    cop: 4.1,
    powerInputCooling: 510,
    powerInputHeating: 880,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 785,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.5,
    weightOutdoor: 25,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "AI智能",
      "全域风",
      "米家生态",
      "语音控制"
    ],
    priceRange: {
      min: 2500,
      max: 3200
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: true,
    wifiEnabled: false,
    voiceControl: true,
    appControl: true,
    energySavingMode: true,
    sleepMode: false,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'viomi-kfr-35',
    brandId: 'viomi',
    brandName: '云米',
    series: 'AI全域风系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/Y4PF1-A1',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 700,
    powerInputHeating: 1125,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 875,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 770,
      height: 550,
      depth: 285
    },
    weightIndoor: 9.5,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "AI智能",
      "全域风",
      "米家生态",
      "语音控制"
    ],
    priceRange: {
      min: 3200,
      max: 4000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: true,
    wifiEnabled: false,
    voiceControl: true,
    appControl: true,
    energySavingMode: true,
    sleepMode: false,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'huabing-kfr-26',
    brandId: 'huabing',
    brandName: '华凌',
    series: '新能效系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/N8HA1',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 5.2,
    cop: 4.2,
    powerInputCooling: 500,
    powerInputHeating: 860,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 785,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.5,
    weightOutdoor: 25,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "智能WIFI",
      "美的品质",
      "自清洁",
      "静音设计"
    ],
    priceRange: {
      min: 2000,
      max: 2600
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'huabing-kfr-35',
    brandId: 'huabing',
    brandName: '华凌',
    series: '新能效系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/N8HA1',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 700,
    powerInputHeating: 1125,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 875,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 770,
      height: 550,
      depth: 285
    },
    weightIndoor: 9.5,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "智能WIFI",
      "美的品质",
      "自清洁",
      "静音设计"
    ],
    priceRange: {
      min: 2600,
      max: 3300
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'kelon-kfr-26',
    brandId: 'kelon',
    brandName: '科龙',
    series: '静美人系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/QQA1(1P39)',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 5.1,
    cop: 4.1,
    powerInputCooling: 510,
    powerInputHeating: 880,
    noiseLevelIndoor: 21,
    noiseLevelOutdoor: 47,
    dimensionsIndoor: {
      width: 785,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.5,
    weightOutdoor: 25,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "双高效",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 2400,
      max: 3100
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'kelon-kfr-35',
    brandId: 'kelon',
    brandName: '科龙',
    series: '静美人系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/QQA1(1P39)',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 700,
    powerInputHeating: 1125,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 49,
    dimensionsIndoor: {
      width: 875,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 770,
      height: 550,
      depth: 285
    },
    weightIndoor: 9.5,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "双高效",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 3100,
      max: 4000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'changhong-kfr-26',
    brandId: 'changhong',
    brandName: '长虹',
    series: '京典系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/ZDKTW1+R1',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 520,
    powerInputHeating: 900,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 785,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.5,
    weightOutdoor: 25,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "军工品质",
      "三高效",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 2200,
      max: 2800
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: false,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'changhong-kfr-35',
    brandId: 'changhong',
    brandName: '长虹',
    series: '京典系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/ZDKTW1+R1',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 4.9,
    cop: 3.9,
    powerInputCooling: 715,
    powerInputHeating: 1150,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 875,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 770,
      height: 550,
      depth: 285
    },
    weightIndoor: 9.5,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "军工品质",
      "三高效",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 2800,
      max: 3600
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: false,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'skyworth-kfr-26',
    brandId: 'skyworth',
    brandName: '创维',
    series: '健康风系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-26GW/V3GB1A-N1',
    modelType: 'wall',
    pcapacity: 1,
    coolingCapacity: 2600,
    heatingCapacity: 3600,
    energyEfficiency: '1',
    seer: 5,
    cop: 4,
    powerInputCooling: 520,
    powerInputHeating: 900,
    noiseLevelIndoor: 22,
    noiseLevelOutdoor: 48,
    dimensionsIndoor: {
      width: 785,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 660,
      height: 550,
      depth: 275
    },
    weightIndoor: 8.5,
    weightOutdoor: 25,
    applicableArea: {
      min: 10,
      max: 16
    },
    specialFeatures: [
      "变频节能",
      "健康净化",
      "AI语音",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 2300,
      max: 2900
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: true,
    appControl: false,
    energySavingMode: true,
    sleepMode: false,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'skyworth-kfr-35',
    brandId: 'skyworth',
    brandName: '创维',
    series: '健康风系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-35GW/V3GB1A-N1',
    modelType: 'wall',
    pcapacity: 1.5,
    coolingCapacity: 3500,
    heatingCapacity: 4500,
    energyEfficiency: '1',
    seer: 4.9,
    cop: 3.9,
    powerInputCooling: 715,
    powerInputHeating: 1150,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 875,
      height: 290,
      depth: 235
    },
    dimensionsOutdoor: {
      width: 770,
      height: 550,
      depth: 285
    },
    weightIndoor: 9.5,
    weightOutdoor: 31,
    applicableArea: {
      min: 15,
      max: 23
    },
    specialFeatures: [
      "变频节能",
      "健康净化",
      "AI语音",
      "自清洁",
      "智能WIFI"
    ],
    priceRange: {
      min: 2900,
      max: 3700
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: true,
    appControl: false,
    energySavingMode: true,
    sleepMode: false,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'daikin-fvq125',
    brandId: 'daikin',
    brandName: '大金',
    series: 'VRV系列',
    modelName: '多联机中央空调',
    modelCode: 'FVQ125B',
    modelType: 'central',
    pcapacity: 5,
    coolingCapacity: 12500,
    heatingCapacity: 14500,
    energyEfficiency: '1',
    seer: 5.7,
    cop: 4.7,
    powerInputCooling: 2190,
    powerInputHeating: 3080,
    noiseLevelIndoor: 19,
    noiseLevelOutdoor: 55,
    dimensionsIndoor: {
      width: 1100,
      height: 250,
      depth: 650
    },
    dimensionsOutdoor: {
      width: 1300,
      height: 850,
      depth: 400
    },
    weightIndoor: 25,
    weightOutdoor: 150,
    applicableArea: {
      min: 100,
      max: 160
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "多房间控制",
      "智能联网",
      "变频技术"
    ],
    priceRange: {
      min: 55000,
      max: 80000
    },
    releaseYear: 2023,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'lg-lp-s72',
    brandId: 'lg',
    brandName: 'LG',
    series: '立式系列',
    modelName: '变频立式柜机',
    modelCode: 'LP-S7218AG',
    modelType: 'floor',
    pcapacity: 3,
    coolingCapacity: 7200,
    heatingCapacity: 8500,
    energyEfficiency: '1',
    seer: 4.7,
    cop: 3.7,
    powerInputCooling: 1530,
    powerInputHeating: 2300,
    noiseLevelIndoor: 37,
    noiseLevelOutdoor: 55,
    dimensionsIndoor: {
      width: 530,
      height: 1800,
      depth: 330
    },
    dimensionsOutdoor: {
      width: 950,
      height: 765,
      depth: 360
    },
    weightIndoor: 48,
    weightOutdoor: 68,
    applicableArea: {
      min: 30,
      max: 45
    },
    specialFeatures: [
      "变频节能",
      "强劲风量",
      "双旋转压缩机",
      "智能控风",
      "静音设计"
    ],
    priceRange: {
      min: 9000,
      max: 11000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'samsung-ar24',
    brandId: 'samsung',
    brandName: '三星',
    series: 'Wind-Free系列',
    modelName: '变频立式柜机',
    modelCode: 'AR24TYFYAWKNSC',
    modelType: 'floor',
    pcapacity: 3,
    coolingCapacity: 7200,
    heatingCapacity: 8500,
    energyEfficiency: '1',
    seer: 4.7,
    cop: 3.7,
    powerInputCooling: 1530,
    powerInputHeating: 2300,
    noiseLevelIndoor: 36,
    noiseLevelOutdoor: 55,
    dimensionsIndoor: {
      width: 530,
      height: 1800,
      depth: 330
    },
    dimensionsOutdoor: {
      width: 950,
      height: 765,
      depth: 360
    },
    weightIndoor: 48,
    weightOutdoor: 68,
    applicableArea: {
      min: 30,
      max: 45
    },
    specialFeatures: [
      "变频节能",
      "Wind-Free送风",
      "空气净化",
      "智能控风",
      "静音设计"
    ],
    priceRange: {
      min: 10000,
      max: 13000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'toshiba-ras-h18',
    brandId: 'toshiba',
    brandName: '东芝',
    series: '小白梨系列',
    modelName: '变频立式柜机',
    modelCode: 'RAS-H18G3CVB',
    modelType: 'floor',
    pcapacity: 2,
    coolingCapacity: 5000,
    heatingCapacity: 6500,
    energyEfficiency: '1',
    seer: 4.8,
    cop: 3.8,
    powerInputCooling: 1040,
    powerInputHeating: 1710,
    noiseLevelIndoor: 36,
    noiseLevelOutdoor: 54,
    dimensionsIndoor: {
      width: 500,
      height: 1780,
      depth: 320
    },
    dimensionsOutdoor: {
      width: 850,
      height: 650,
      depth: 330
    },
    weightIndoor: 42,
    weightOutdoor: 55,
    applicableArea: {
      min: 23,
      max: 35
    },
    specialFeatures: [
      "变频节能",
      "静音设计",
      "双转子压缩机",
      "智能控风",
      "自清洁"
    ],
    priceRange: {
      min: 8000,
      max: 10000
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'aux-kfr-51',
    brandId: 'aux',
    brandName: '奥克斯',
    series: '净享风系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-51LW/BpR3AQE1(B1)',
    modelType: 'floor',
    pcapacity: 2,
    coolingCapacity: 5000,
    heatingCapacity: 6500,
    energyEfficiency: '1',
    seer: 4.8,
    cop: 3.8,
    powerInputCooling: 1040,
    powerInputHeating: 1710,
    noiseLevelIndoor: 36,
    noiseLevelOutdoor: 54,
    dimensionsIndoor: {
      width: 500,
      height: 1780,
      depth: 320
    },
    dimensionsOutdoor: {
      width: 850,
      height: 650,
      depth: 330
    },
    weightIndoor: 42,
    weightOutdoor: 55,
    applicableArea: {
      min: 23,
      max: 35
    },
    specialFeatures: [
      "变频节能",
      "快速制冷制热",
      "自清洁",
      "智能WIFI",
      "静音设计"
    ],
    priceRange: {
      min: 4500,
      max: 5500
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: true,
    quickHeat: true
  },
  {
    id: 'tcl-kfr-51',
    brandId: 'tcl',
    brandName: 'TCL',
    series: '小蓝翼Ⅱ系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-51LW/D-XA81Bp(B1)',
    modelType: 'floor',
    pcapacity: 2,
    coolingCapacity: 5000,
    heatingCapacity: 6500,
    energyEfficiency: '1',
    seer: 4.8,
    cop: 3.8,
    powerInputCooling: 1040,
    powerInputHeating: 1710,
    noiseLevelIndoor: 36,
    noiseLevelOutdoor: 54,
    dimensionsIndoor: {
      width: 500,
      height: 1780,
      depth: 320
    },
    dimensionsOutdoor: {
      width: 850,
      height: 650,
      depth: 330
    },
    weightIndoor: 42,
    weightOutdoor: 55,
    applicableArea: {
      min: 23,
      max: 35
    },
    specialFeatures: [
      "变频节能",
      "新风系统",
      "钛金蒸发器",
      "智能WIFI",
      "静音设计"
    ],
    priceRange: {
      min: 4800,
      max: 5800
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'chigo-kfr-51',
    brandId: 'chigo',
    brandName: '志高',
    series: 'NEW-LD系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-51LW/NEW-LD18+A1',
    modelType: 'floor',
    pcapacity: 2,
    coolingCapacity: 5000,
    heatingCapacity: 6500,
    energyEfficiency: '1',
    seer: 4.8,
    cop: 3.8,
    powerInputCooling: 1040,
    powerInputHeating: 1710,
    noiseLevelIndoor: 36,
    noiseLevelOutdoor: 54,
    dimensionsIndoor: {
      width: 500,
      height: 1780,
      depth: 320
    },
    dimensionsOutdoor: {
      width: 850,
      height: 650,
      depth: 330
    },
    weightIndoor: 42,
    weightOutdoor: 55,
    applicableArea: {
      min: 23,
      max: 35
    },
    specialFeatures: [
      "变频节能",
      "三缸双转子压缩机",
      "自清洁",
      "智能WIFI",
      "静音设计"
    ],
    priceRange: {
      min: 4200,
      max: 5200
    },
    releaseYear: 2023,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: true,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'gree-kfr-23',
    brandId: 'gree',
    brandName: '格力',
    series: 'Q畅系列',
    modelName: '变频壁挂式空调',
    modelCode: 'KFR-23GW/(23570)Aa-3',
    modelType: 'wall',
    pcapacity: 0.9,
    coolingCapacity: 2300,
    heatingCapacity: 2600,
    energyEfficiency: '3',
    seer: 3.2,
    cop: 3.2,
    powerInputCooling: 720,
    powerInputHeating: 810,
    noiseLevelIndoor: 24,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 777,
      height: 283,
      depth: 201
    },
    dimensionsOutdoor: {
      width: 776,
      height: 540,
      depth: 320
    },
    weightIndoor: 8,
    weightOutdoor: 23,
    applicableArea: {
      min: 8,
      max: 12
    },
    specialFeatures: [
      "定频节能",
      "静音设计",
      "独立除湿",
      "快速制冷"
    ],
    priceRange: {
      min: 1800,
      max: 2300
    },
    releaseYear: 2022,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: true,
    quickHeat: false
  },
  {
    id: 'gree-kfr-50-2',
    brandId: 'gree',
    brandName: '格力',
    series: '悦雅系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-50LW/(50591)NhAa-2',
    modelType: 'floor',
    pcapacity: 2,
    coolingCapacity: 5000,
    heatingCapacity: 6000,
    energyEfficiency: '2',
    seer: 4,
    cop: 3.4,
    powerInputCooling: 1250,
    powerInputHeating: 1760,
    noiseLevelIndoor: 38,
    noiseLevelOutdoor: 56,
    dimensionsIndoor: {
      width: 480,
      height: 1680,
      depth: 271
    },
    dimensionsOutdoor: {
      width: 955,
      height: 700,
      depth: 396
    },
    weightIndoor: 38,
    weightOutdoor: 54,
    applicableArea: {
      min: 23,
      max: 35
    },
    specialFeatures: [
      "变频节能",
      "强劲风量",
      "独立除湿",
      "静音设计"
    ],
    priceRange: {
      min: 4500,
      max: 5500
    },
    releaseYear: 2022,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'midea-kfr-23',
    brandId: 'midea',
    brandName: '美的',
    series: '省电星系列',
    modelName: '定频壁挂式空调',
    modelCode: 'KFR-23GW/DY-DH400(D3)',
    modelType: 'wall',
    pcapacity: 0.9,
    coolingCapacity: 2300,
    heatingCapacity: 2600,
    energyEfficiency: '3',
    seer: 3.2,
    cop: 3.2,
    powerInputCooling: 720,
    powerInputHeating: 810,
    noiseLevelIndoor: 24,
    noiseLevelOutdoor: 50,
    dimensionsIndoor: {
      width: 775,
      height: 280,
      depth: 200
    },
    dimensionsOutdoor: {
      width: 770,
      height: 535,
      depth: 315
    },
    weightIndoor: 7.5,
    weightOutdoor: 22,
    applicableArea: {
      min: 8,
      max: 12
    },
    specialFeatures: [
      "定频节能",
      "静音设计",
      "独立除湿",
      "快速制冷"
    ],
    priceRange: {
      min: 1600,
      max: 2100
    },
    releaseYear: 2022,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: true,
    quickHeat: false
  },
  {
    id: 'midea-kfr-72-2',
    brandId: 'midea',
    brandName: '美的',
    series: '智行系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-72LW/DY-YA400(D2)',
    modelType: 'floor',
    pcapacity: 3,
    coolingCapacity: 7200,
    heatingCapacity: 8900,
    energyEfficiency: '2',
    seer: 3.9,
    cop: 3.3,
    powerInputCooling: 1850,
    powerInputHeating: 2690,
    noiseLevelIndoor: 40,
    noiseLevelOutdoor: 58,
    dimensionsIndoor: {
      width: 510,
      height: 1780,
      depth: 305
    },
    dimensionsOutdoor: {
      width: 980,
      height: 760,
      depth: 390
    },
    weightIndoor: 46,
    weightOutdoor: 66,
    applicableArea: {
      min: 30,
      max: 45
    },
    specialFeatures: [
      "变频节能",
      "强劲风量",
      "智能WIFI",
      "静音设计"
    ],
    priceRange: {
      min: 5500,
      max: 6800
    },
    releaseYear: 2022,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: false,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'haier-kfr-23',
    brandId: 'haier',
    brandName: '海尔',
    series: '小超人系列',
    modelName: '定频壁挂式空调',
    modelCode: 'KFR-23GW/03GFC12',
    modelType: 'wall',
    pcapacity: 0.9,
    coolingCapacity: 2300,
    heatingCapacity: 2600,
    energyEfficiency: '2',
    seer: 3.5,
    cop: 3.3,
    powerInputCooling: 660,
    powerInputHeating: 790,
    noiseLevelIndoor: 23,
    noiseLevelOutdoor: 49,
    dimensionsIndoor: {
      width: 775,
      height: 280,
      depth: 200
    },
    dimensionsOutdoor: {
      width: 770,
      height: 535,
      depth: 315
    },
    weightIndoor: 7.5,
    weightOutdoor: 22,
    applicableArea: {
      min: 8,
      max: 12
    },
    specialFeatures: [
      "定频节能",
      "静音设计",
      "独立除湿",
      "快速制冷"
    ],
    priceRange: {
      min: 1700,
      max: 2200
    },
    releaseYear: 2022,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: true,
    quickHeat: false
  },
  {
    id: 'hisense-kfr-50',
    brandId: 'hisense',
    brandName: '海信',
    series: '爱尚+系列',
    modelName: '变频立式柜机',
    modelCode: 'KFR-50LW/A8K850H-A2',
    modelType: 'floor',
    pcapacity: 2,
    coolingCapacity: 5000,
    heatingCapacity: 6000,
    energyEfficiency: '2',
    seer: 4,
    cop: 3.4,
    powerInputCooling: 1250,
    powerInputHeating: 1760,
    noiseLevelIndoor: 37,
    noiseLevelOutdoor: 55,
    dimensionsIndoor: {
      width: 480,
      height: 1680,
      depth: 271
    },
    dimensionsOutdoor: {
      width: 955,
      height: 700,
      depth: 396
    },
    weightIndoor: 38,
    weightOutdoor: 54,
    applicableArea: {
      min: 23,
      max: 35
    },
    specialFeatures: [
      "变频节能",
      "强劲风量",
      "独立除湿",
      "静音设计"
    ],
    priceRange: {
      min: 4200,
      max: 5200
    },
    releaseYear: 2022,
    frequencyType: 'inverter',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'tcl-kfr-23',
    brandId: 'tcl',
    brandName: 'TCL',
    series: '正1匹系列',
    modelName: '定频壁挂式空调',
    modelCode: 'KFRd-23GW/FC23',
    modelType: 'wall',
    pcapacity: 0.9,
    coolingCapacity: 2300,
    heatingCapacity: 2600,
    energyEfficiency: '3',
    seer: 3.2,
    cop: 3.2,
    powerInputCooling: 720,
    powerInputHeating: 810,
    noiseLevelIndoor: 25,
    noiseLevelOutdoor: 51,
    dimensionsIndoor: {
      width: 775,
      height: 280,
      depth: 200
    },
    dimensionsOutdoor: {
      width: 770,
      height: 535,
      depth: 315
    },
    weightIndoor: 7.5,
    weightOutdoor: 22,
    applicableArea: {
      min: 8,
      max: 12
    },
    specialFeatures: [
      "定频节能",
      "静音设计",
      "独立除湿",
      "快速制冷"
    ],
    priceRange: {
      min: 1500,
      max: 1900
    },
    releaseYear: 2022,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: true,
    quickHeat: false
  },
  {
    id: 'aux-kfr-23',
    brandId: 'aux',
    brandName: '奥克斯',
    series: '极速侠系列',
    modelName: '定频壁挂式空调',
    modelCode: 'KFR-23GW/TYD02+3',
    modelType: 'wall',
    pcapacity: 0.9,
    coolingCapacity: 2300,
    heatingCapacity: 2600,
    energyEfficiency: '3',
    seer: 3.2,
    cop: 3.2,
    powerInputCooling: 720,
    powerInputHeating: 810,
    noiseLevelIndoor: 25,
    noiseLevelOutdoor: 51,
    dimensionsIndoor: {
      width: 775,
      height: 280,
      depth: 200
    },
    dimensionsOutdoor: {
      width: 770,
      height: 535,
      depth: 315
    },
    weightIndoor: 7.5,
    weightOutdoor: 22,
    applicableArea: {
      min: 8,
      max: 12
    },
    specialFeatures: [
      "定频节能",
      "静音设计",
      "独立除湿",
      "快速制冷"
    ],
    priceRange: {
      min: 1400,
      max: 1800
    },
    releaseYear: 2022,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: true,
    quickHeat: false
  },
  {
    id: 'chigo-kfr-23',
    brandId: 'chigo',
    brandName: '志高',
    series: 'NEW-GD系列',
    modelName: '定频壁挂式空调',
    modelCode: 'KFR-23GW/NEW-GD96+N3',
    modelType: 'wall',
    pcapacity: 0.9,
    coolingCapacity: 2300,
    heatingCapacity: 2600,
    energyEfficiency: '3',
    seer: 3.2,
    cop: 3.2,
    powerInputCooling: 720,
    powerInputHeating: 810,
    noiseLevelIndoor: 25,
    noiseLevelOutdoor: 51,
    dimensionsIndoor: {
      width: 775,
      height: 280,
      depth: 200
    },
    dimensionsOutdoor: {
      width: 770,
      height: 535,
      depth: 315
    },
    weightIndoor: 7.5,
    weightOutdoor: 22,
    applicableArea: {
      min: 8,
      max: 12
    },
    specialFeatures: [
      "定频节能",
      "静音设计",
      "独立除湿",
      "快速制冷"
    ],
    priceRange: {
      min: 1300,
      max: 1700
    },
    releaseYear: 2022,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: true,
    quickHeat: false
  },
  {
    id: 'mi-kfr-23',
    brandId: 'mi',
    brandName: '小米',
    series: '基础款系列',
    modelName: '定频壁挂式空调',
    modelCode: 'KFR-23GW/F1A1',
    modelType: 'wall',
    pcapacity: 0.9,
    coolingCapacity: 2300,
    heatingCapacity: 2600,
    energyEfficiency: '3',
    seer: 3.2,
    cop: 3.2,
    powerInputCooling: 720,
    powerInputHeating: 810,
    noiseLevelIndoor: 25,
    noiseLevelOutdoor: 51,
    dimensionsIndoor: {
      width: 775,
      height: 280,
      depth: 200
    },
    dimensionsOutdoor: {
      width: 770,
      height: 535,
      depth: 315
    },
    weightIndoor: 7.5,
    weightOutdoor: 22,
    applicableArea: {
      min: 8,
      max: 12
    },
    specialFeatures: [
      "定频节能",
      "静音设计",
      "智能WIFI",
      "独立除湿"
    ],
    priceRange: {
      min: 1600,
      max: 2000
    },
    releaseYear: 2022,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'huabing-kfr-23',
    brandId: 'huabing',
    brandName: '华凌',
    series: '基础款系列',
    modelName: '定频壁挂式空调',
    modelCode: 'KFR-23GW/N8HF3',
    modelType: 'wall',
    pcapacity: 0.9,
    coolingCapacity: 2300,
    heatingCapacity: 2600,
    energyEfficiency: '3',
    seer: 3.2,
    cop: 3.2,
    powerInputCooling: 720,
    powerInputHeating: 810,
    noiseLevelIndoor: 25,
    noiseLevelOutdoor: 51,
    dimensionsIndoor: {
      width: 775,
      height: 280,
      depth: 200
    },
    dimensionsOutdoor: {
      width: 770,
      height: 535,
      depth: 315
    },
    weightIndoor: 7.5,
    weightOutdoor: 22,
    applicableArea: {
      min: 8,
      max: 12
    },
    specialFeatures: [
      "定频节能",
      "静音设计",
      "独立除湿",
      "快速制冷"
    ],
    priceRange: {
      min: 1400,
      max: 1800
    },
    releaseYear: 2022,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: true,
    quickHeat: false
  },
  {
    id: 'kelon-kfr-23',
    brandId: 'kelon',
    brandName: '科龙',
    series: 'QFA系列',
    modelName: '定频壁挂式空调',
    modelCode: 'KFR-23GW/ERQFA3',
    modelType: 'wall',
    pcapacity: 0.9,
    coolingCapacity: 2300,
    heatingCapacity: 2600,
    energyEfficiency: '3',
    seer: 3.2,
    cop: 3.2,
    powerInputCooling: 720,
    powerInputHeating: 810,
    noiseLevelIndoor: 25,
    noiseLevelOutdoor: 51,
    dimensionsIndoor: {
      width: 775,
      height: 280,
      depth: 200
    },
    dimensionsOutdoor: {
      width: 770,
      height: 535,
      depth: 315
    },
    weightIndoor: 7.5,
    weightOutdoor: 22,
    applicableArea: {
      min: 8,
      max: 12
    },
    specialFeatures: [
      "定频节能",
      "静音设计",
      "独立除湿",
      "快速制冷"
    ],
    priceRange: {
      min: 1500,
      max: 1900
    },
    releaseYear: 2022,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: true,
    quickHeat: false
  },
  {
    id: 'changhong-kfr-23',
    brandId: 'changhong',
    brandName: '长虹',
    series: 'KFR系列',
    modelName: '定频壁挂式空调',
    modelCode: 'KFR-23GW/DHR(W1-H)+3',
    modelType: 'wall',
    pcapacity: 0.9,
    coolingCapacity: 2300,
    heatingCapacity: 2600,
    energyEfficiency: '3',
    seer: 3.2,
    cop: 3.2,
    powerInputCooling: 720,
    powerInputHeating: 810,
    noiseLevelIndoor: 25,
    noiseLevelOutdoor: 51,
    dimensionsIndoor: {
      width: 775,
      height: 280,
      depth: 200
    },
    dimensionsOutdoor: {
      width: 770,
      height: 535,
      depth: 315
    },
    weightIndoor: 7.5,
    weightOutdoor: 22,
    applicableArea: {
      min: 8,
      max: 12
    },
    specialFeatures: [
      "定频节能",
      "静音设计",
      "独立除湿",
      "快速制冷"
    ],
    priceRange: {
      min: 1400,
      max: 1800
    },
    releaseYear: 2022,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: true,
    quickHeat: false
  },
  {
    id: 'skyworth-kfr-23',
    brandId: 'skyworth',
    brandName: '创维',
    series: '健康风系列',
    modelName: '定频壁挂式空调',
    modelCode: 'KFR-23GW/V1AA1-N3',
    modelType: 'wall',
    pcapacity: 0.9,
    coolingCapacity: 2300,
    heatingCapacity: 2600,
    energyEfficiency: '3',
    seer: 3.2,
    cop: 3.2,
    powerInputCooling: 720,
    powerInputHeating: 810,
    noiseLevelIndoor: 25,
    noiseLevelOutdoor: 51,
    dimensionsIndoor: {
      width: 775,
      height: 280,
      depth: 200
    },
    dimensionsOutdoor: {
      width: 770,
      height: 535,
      depth: 315
    },
    weightIndoor: 7.5,
    weightOutdoor: 22,
    applicableArea: {
      min: 8,
      max: 12
    },
    specialFeatures: [
      "定频节能",
      "静音设计",
      "健康净化",
      "独立除湿"
    ],
    priceRange: {
      min: 1500,
      max: 1900
    },
    releaseYear: 2022,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'viomi-kfr-23',
    brandId: 'viomi',
    brandName: '云米',
    series: '基础款系列',
    modelName: '定频壁挂式空调',
    modelCode: 'KFR-23GW/Y1PF3-A3',
    modelType: 'wall',
    pcapacity: 0.9,
    coolingCapacity: 2300,
    heatingCapacity: 2600,
    energyEfficiency: '3',
    seer: 3.2,
    cop: 3.2,
    powerInputCooling: 720,
    powerInputHeating: 810,
    noiseLevelIndoor: 25,
    noiseLevelOutdoor: 51,
    dimensionsIndoor: {
      width: 775,
      height: 280,
      depth: 200
    },
    dimensionsOutdoor: {
      width: 770,
      height: 535,
      depth: 315
    },
    weightIndoor: 7.5,
    weightOutdoor: 22,
    applicableArea: {
      min: 8,
      max: 12
    },
    specialFeatures: [
      "定频节能",
      "静音设计",
      "智能WIFI",
      "独立除湿"
    ],
    priceRange: {
      min: 1600,
      max: 2000
    },
    releaseYear: 2022,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: true,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'gree-kfr-72-3',
    brandId: 'gree',
    brandName: '格力',
    series: '悦风系列',
    modelName: '定频立式柜机',
    modelCode: 'KFR-72LW/(72566)Aa-3',
    modelType: 'floor',
    pcapacity: 3,
    coolingCapacity: 7200,
    heatingCapacity: 8500,
    energyEfficiency: '3',
    seer: 3.3,
    cop: 3,
    powerInputCooling: 2180,
    powerInputHeating: 2830,
    noiseLevelIndoor: 42,
    noiseLevelOutdoor: 60,
    dimensionsIndoor: {
      width: 500,
      height: 1780,
      depth: 320
    },
    dimensionsOutdoor: {
      width: 950,
      height: 765,
      depth: 360
    },
    weightIndoor: 48,
    weightOutdoor: 68,
    applicableArea: {
      min: 30,
      max: 45
    },
    specialFeatures: [
      "定频节能",
      "强劲风量",
      "独立除湿",
      "静音设计"
    ],
    priceRange: {
      min: 4000,
      max: 5000
    },
    releaseYear: 2021,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: false,
    quickHeat: false
  },
  {
    id: 'midea-kfr-72-3',
    brandId: 'midea',
    brandName: '美的',
    series: '风淳系列',
    modelName: '定频立式柜机',
    modelCode: 'KFR-72LW/DY-PA400(D3)',
    modelType: 'floor',
    pcapacity: 3,
    coolingCapacity: 7200,
    heatingCapacity: 8500,
    energyEfficiency: '3',
    seer: 3.3,
    cop: 3,
    powerInputCooling: 2180,
    powerInputHeating: 2830,
    noiseLevelIndoor: 42,
    noiseLevelOutdoor: 60,
    dimensionsIndoor: {
      width: 500,
      height: 1780,
      depth: 320
    },
    dimensionsOutdoor: {
      width: 950,
      height: 765,
      depth: 360
    },
    weightIndoor: 48,
    weightOutdoor: 68,
    applicableArea: {
      min: 30,
      max: 45
    },
    specialFeatures: [
      "定频节能",
      "强劲风量",
      "独立除湿",
      "静音设计"
    ],
    priceRange: {
      min: 3800,
      max: 4800
    },
    releaseYear: 2021,
    frequencyType: 'fixed',
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    appControl: false,
    energySavingMode: true,
    sleepMode: true,
    autoClean: false,
    dehumidification: true,
    quickCool: false,
    quickHeat: false
  }
];

export function getModelsByPcapacity(pcapacity: number): AirConditionerModel[] {
  return acModels.filter(model => model.pcapacity === pcapacity);
}

export function getModelsByType(modelType: 'wall' | 'floor' | 'central'): AirConditionerModel[] {
  return acModels.filter(model => model.modelType === modelType);
}

export function getModelsByBrand(brandId: string): AirConditionerModel[] {
  return acModels.filter(model => model.brandId === brandId);
}

export function getModelById(id: string): AirConditionerModel | undefined {
  return acModels.find(model => model.id === id);
}

function findNearestPcapacity(target: number): number {
  const availablePcapacities = [...new Set(acModels.map(m => m.pcapacity))];
  let nearest = availablePcapacities[0];
  let minDiff = Math.abs(target - nearest);
  
  for (const p of availablePcapacities) {
    const diff = Math.abs(target - p);
    if (diff < minDiff) {
      minDiff = diff;
      nearest = p;
    }
  }
  
  return nearest;
}

export function searchModels(
  pcapacity?: number,
  modelType?: 'wall' | 'floor' | 'central',
  energyEfficiency?: string,
  brandId?: string
): AirConditionerModel[] {
  const targetPcapacity = pcapacity !== undefined ? findNearestPcapacity(pcapacity) : undefined;
  
  return acModels.filter(model => {
    if (targetPcapacity !== undefined && model.pcapacity !== targetPcapacity) return false;
    if (modelType && model.modelType !== modelType) return false;
    if (energyEfficiency && model.energyEfficiency !== energyEfficiency) return false;
    if (brandId && model.brandId !== brandId) return false;
    return true;
  });
}