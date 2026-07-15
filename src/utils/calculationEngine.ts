import { Room, House, Family, RoomLoad, Recommendation, CalculationResult, ClimateData } from '@/types';
import { getClimateData, getClimateZoneInfo } from './climateData';

const INDOOR_COOLING_TEMP = 26;
const INDOOR_HEATING_TEMP = 20;

const INSULATION_FACTORS: Record<string, { cooling: number; heating: number }> = {
  excellent: { cooling: 0.7, heating: 0.6 },
  good: { cooling: 0.85, heating: 0.8 },
  average: { cooling: 1.0, heating: 1.0 },
  poor: { cooling: 1.2, heating: 1.3 },
};

const ORIENTATION_FACTORS: Record<string, number> = {
  north: 0.9,
  northeast: 0.95,
  northwest: 0.95,
  east: 1.0,
  west: 1.3,
  southeast: 1.05,
  southwest: 1.2,
  south: 1.1,
};

const WEST_SUN_RADIATION = 200;
const PERSON_HEAT_LOAD = 100;
const LIGHT_HEAT_LOAD_PER_M2 = 15;
const APPLIANCE_HEAT_LOAD = 200;

const PCAPACITY_COOLING_MAP: Record<number, number> = {
  0.5: 1200,
  0.75: 1800,
  1: 2500,
  1.5: 3500,
  2: 5000,
  2.5: 6000,
  3: 7200,
  5: 12000,
  6: 14000,
};

const PCAPACITY_HEATING_MAP: Record<number, number> = {
  0.5: 1300,
  0.75: 2000,
  1: 2800,
  1.5: 4000,
  2: 5600,
  2.5: 6800,
  3: 8200,
  5: 14000,
  6: 16000,
};

function calculateEnvelopeLoad(
  roomArea: number,
  floorHeight: number,
  orientation: string,
  insulation: string,
  outdoorTemp: number,
  indoorTemp: number,
  isCooling: boolean
): number {
  const envelopeArea = roomArea * 2.5 + roomArea / floorHeight * 2;
  const insulationFactor = INSULATION_FACTORS[insulation]?.[isCooling ? 'cooling' : 'heating'] || 1.0;
  const orientationFactor = ORIENTATION_FACTORS[orientation] || 1.0;
  const deltaT = Math.abs(outdoorTemp - indoorTemp);
  const kValue = isCooling ? 1.2 : 1.5;
  
  return kValue * envelopeArea * deltaT * insulationFactor * orientationFactor;
}

function calculateSolarLoad(
  roomArea: number,
  hasWestSun: boolean,
  westSunArea: number,
  isCooling: boolean
): number {
  if (!isCooling || !hasWestSun) return 0;
  return WEST_SUN_RADIATION * (westSunArea || roomArea * 0.3);
}

function calculateInternalLoad(
  roomArea: number,
  familyMembers: number,
  isCooling: boolean
): number {
  const personLoad = familyMembers * PERSON_HEAT_LOAD;
  const lightLoad = roomArea * LIGHT_HEAT_LOAD_PER_M2;
  const applianceLoad = APPLIANCE_HEAT_LOAD;
  
  return isCooling ? personLoad + lightLoad + applianceLoad : 0;
}

function selectPcapacity(coolingLoad: number): number {
  const capacities = [0.5, 0.75, 1, 1.5, 2, 2.5, 3, 5, 6];
  
  for (let i = 0; i < capacities.length; i++) {
    if (PCAPACITY_COOLING_MAP[capacities[i]] >= coolingLoad * 1.1) {
      return capacities[i];
    }
  }
  
  return 6;
}

function selectModel(coolingLoad: number): 'wall' | 'floor' | 'central' {
  if (coolingLoad <= 4000) return 'wall';
  if (coolingLoad <= 8000) return 'floor';
  return 'central';
}

function estimatePrice(pcapacity: number): { min: number; max: number } {
  const priceMap: Record<number, { min: number; max: number }> = {
    0.5: { min: 1500, max: 2500 },
    0.75: { min: 2000, max: 3500 },
    1: { min: 2500, max: 4500 },
    1.5: { min: 3500, max: 6000 },
    2: { min: 5000, max: 8000 },
    2.5: { min: 6000, max: 10000 },
    3: { min: 8000, max: 12000 },
    5: { min: 15000, max: 25000 },
    6: { min: 18000, max: 30000 },
  };
  return priceMap[pcapacity] || { min: 30000, max: 50000 };
}

function estimateAnnualPower(
  coolingLoad: number,
  dailyUsageHours: number,
  coolingDays: number
): number {
  const cop = 3.2;
  const powerInput = coolingLoad / cop;
  const dailyEnergy = powerInput * dailyUsageHours / 1000;
  return Math.round(dailyEnergy * coolingDays);
}

export function calculateRoomLoad(
  room: Room,
  house: House,
  family: Family,
  climateData: ClimateData
): RoomLoad {
  const climateFactor = getClimateZoneInfo(climateData.climateZone).factor;
  
  const coolingLoad = calculateEnvelopeLoad(
    room.area,
    house.floorHeight,
    room.orientation,
    house.insulation,
    climateData.designTemp,
    INDOOR_COOLING_TEMP,
    true
  );
  
  const solarLoad = calculateSolarLoad(
    room.area,
    room.hasWestSun,
    room.westSunArea,
    true
  );
  
  const internalLoad = calculateInternalLoad(
    room.area,
    family.members,
    true
  );
  
  const totalCoolingLoad = Math.round((coolingLoad + solarLoad + internalLoad) * climateFactor);
  
  const heatingLoad = calculateEnvelopeLoad(
    room.area,
    house.floorHeight,
    room.orientation,
    house.insulation,
    0,
    INDOOR_HEATING_TEMP,
    false
  );
  
  const totalHeatingLoad = Math.round(heatingLoad * 1.1);
  
  const recommendedPcapacity = selectPcapacity(totalCoolingLoad);
  const recommendedModel = selectModel(totalCoolingLoad);
  
  return {
    roomId: room.id,
    roomName: room.name,
    area: room.area,
    coolingLoad: totalCoolingLoad,
    heatingLoad: totalHeatingLoad,
    recommendedPcapacity,
    recommendedModel,
  };
}

export function generateRecommendation(
  roomLoad: RoomLoad,
  dailyUsageHours: number,
  coolingDays: number
): Recommendation {
  const pcapacityStr = roomLoad.recommendedPcapacity.toString();
  const coolingCapacity = PCAPACITY_COOLING_MAP[roomLoad.recommendedPcapacity];
  const heatingCapacity = PCAPACITY_HEATING_MAP[roomLoad.recommendedPcapacity];
  
  const modelTypeMap: Record<string, string> = {
    wall: '挂机',
    floor: '柜机',
    central: '中央空调',
  };
  
  const modelType = modelTypeMap[roomLoad.recommendedModel];
  const energyEfficiency = '一级能效（推荐）';
  const estimatedPrice = estimatePrice(roomLoad.recommendedPcapacity);
  const estimatedAnnualPower = estimateAnnualPower(
    roomLoad.coolingLoad,
    dailyUsageHours,
    coolingDays
  );
  
  return {
    roomId: roomLoad.roomId,
    roomName: roomLoad.roomName,
    pcapacity: pcapacityStr,
    coolingCapacity,
    heatingCapacity,
    modelType,
    energyEfficiency,
    estimatedPrice,
    estimatedAnnualPower,
  };
}

export function calculateAll(
  rooms: Room[],
  house: House,
  family: Family
): CalculationResult {
  const climateData = getClimateData(house.city) || {
    city: house.city,
    province: '',
    climateZone: '未知',
    designTemp: 33,
    humidity: 70,
    coolingDays: 100,
  };
  
  const roomLoads = rooms.map(room => calculateRoomLoad(room, house, family, climateData));
  
  const totalCoolingLoad = roomLoads.reduce((sum, rl) => sum + rl.coolingLoad, 0);
  const totalHeatingLoad = roomLoads.reduce((sum, rl) => sum + rl.heatingLoad, 0);
  
  const recommendations = roomLoads.map(roomLoad => 
    generateRecommendation(roomLoad, family.dailyUsageHours, climateData.coolingDays)
  );
  
  const estimatedTotalCost = recommendations.reduce(
    (acc, rec) => ({
      min: acc.min + rec.estimatedPrice.min,
      max: acc.max + rec.estimatedPrice.max,
    }),
    { min: 0, max: 0 }
  );
  
  const estimatedTotalAnnualPower = recommendations.reduce(
    (sum, rec) => sum + rec.estimatedAnnualPower,
    0
  );
  
  return {
    id: `result-${Date.now()}`,
    houseId: house.id,
    houseName: house.name || '未命名房屋',
    houseTotalArea: house.totalArea,
    houseCity: house.city,
    createdAt: new Date(),
    totalCoolingLoad,
    totalHeatingLoad,
    roomLoads,
    recommendations,
    estimatedTotalCost,
    estimatedTotalAnnualPower,
  };
}
