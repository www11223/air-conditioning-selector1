export interface Room {
  id: string;
  name: string;
  area: number;
  orientation: 'north' | 'south' | 'east' | 'west' | 'northeast' | 'northwest' | 'southeast' | 'southwest';
  hasWestSun: boolean;
  westSunArea: number;
}

export interface House {
  id: string;
  name: string;
  totalArea: number;
  floorHeight: number;
  insulation: 'excellent' | 'good' | 'average' | 'poor';
  city: string;
  climateZone: string;
}

export interface Family {
  members: number;
  dailyUsageHours: number;
  tempPreference: 'cool' | 'comfortable' | 'warm';
}

export interface CityData {
  cityId: string;
  cityName: string;
  provinceName: string;
  provinceId: string;
  divisionCode: string;
  isCapital: boolean;
  isMunicipality: boolean;
  isSpecialZone: boolean;
  climateZone: string;
  designTemp: number;
  humidity: number;
  coolingDays: number;
}

export interface ProvinceData {
  provinceId: string;
  provinceName: string;
  capitalCity: string;
  capitalCityId: string;
  divisionCode: string;
  isMunicipality: boolean;
  isSpecialZone: boolean;
  cityCount: number;
}

export interface ClimateData {
  city: string;
  province: string;
  climateZone: string;
  designTemp: number;
  humidity: number;
  coolingDays: number;
}

export interface RoomLoad {
  roomId: string;
  roomName: string;
  area: number;
  coolingLoad: number;
  heatingLoad: number;
  recommendedPcapacity: number;
  recommendedModel: 'wall' | 'floor' | 'central';
}

export interface Recommendation {
  roomId: string;
  roomName: string;
  pcapacity: string;
  coolingCapacity: number;
  heatingCapacity: number;
  modelType: string;
  energyEfficiency: string;
  estimatedPrice: {
    min: number;
    max: number;
  };
  estimatedAnnualPower: number;
}

export interface CalculationResult {
  id: string;
  houseId: string;
  houseName: string;
  houseTotalArea: number;
  houseCity: string;
  createdAt: Date;
  totalCoolingLoad: number;
  totalHeatingLoad: number;
  roomLoads: RoomLoad[];
  recommendations: Recommendation[];
  estimatedTotalCost: {
    min: number;
    max: number;
  };
  estimatedTotalAnnualPower: number;
}

export interface HistoryItem {
  id: string;
  houseName: string;
  totalArea: number;
  city: string;
  createdAt: string;
  totalCoolingLoad: number;
  totalHeatingLoad: number;
}

export type InsulationLevel = 'excellent' | 'good' | 'average' | 'poor';

export type TempPreference = 'cool' | 'comfortable' | 'warm';

export type ACModelType = 'wall' | 'floor' | 'central';

export type ACEnergyEfficiency = '1' | '2' | '3';

export interface AirConditionerBrand {
  id: string;
  name: string;
  nameEn: string;
  origin: string;
  foundedYear: number;
  parentCompany: string;
  brandDescription: string;
  marketPosition: string;
  targetAudience: string;
  coreAdvantages: string[];
  mainDisadvantages: string[];
  logoUrl?: string;
  reputationScore: number;
  afterSalesScore: number;
  userRating: number;
  serviceNetwork: number;
  warrantyYears: number;
}

export interface SubBrand {
  id: string;
  parentBrandId: string;
  subBrandName: string;
  subBrandNameEn?: string;
  priceRange: {
    min: number;
    max: number;
  };
  productCategory: string;
  series: string[];
  marketSegment: 'low-end' | 'mid-range' | 'mid-high' | 'high-end' | 'premium';
  description?: string;
  features?: string[];
}

export type FrequencyType = 'inverter' | 'fixed';

export interface AirConditionerModel {
  id: string;
  brandId: string;
  brandName: string;
  series: string;
  modelName: string;
  modelCode: string;
  modelType: ACModelType;
  pcapacity: number;
  coolingCapacity: number;
  heatingCapacity: number;
  energyEfficiency: ACEnergyEfficiency;
  seer: number;
  cop: number;
  apf?: number;
  powerInputCooling: number;
  powerInputHeating: number;
  noiseLevelIndoor: number;
  noiseLevelOutdoor: number;
  frequencyType: FrequencyType;
  smartControl: boolean;
  wifiEnabled: boolean;
  voiceControl: boolean;
  appControl: boolean;
  energySavingMode: boolean;
  sleepMode: boolean;
  autoClean: boolean;
  dehumidification: boolean;
  quickCool: boolean;
  quickHeat: boolean;
  dimensionsIndoor: {
    width: number;
    height: number;
    depth: number;
  };
  dimensionsOutdoor: {
    width: number;
    height: number;
    depth: number;
  };
  weightIndoor: number;
  weightOutdoor: number;
  applicableArea: {
    min: number;
    max: number;
  };
  specialFeatures: string[];
  priceRange: {
    min: number;
    max: number;
  };
  releaseYear: number;
}

export interface BrandRecommendation {
  roomId: string;
  roomName: string;
  pcapacity: number;
  modelType: ACModelType;
  models: AirConditionerModel[];
}

export type ComparisonTableRow = {
  brand: string;
  series: string;
  modelCode: string;
  pcapacity: string;
  coolingCapacity: number;
  heatingCapacity: number;
  energyEfficiency: string;
  seer: number;
  cop: number;
  noiseLevel: string;
  priceRange: string;
  applicableArea: string;
  specialFeatures: string;
};

export type UserPriority = 'efficiency' | 'price' | 'comfort' | 'brand' | 'quiet';

export type UsageScenario = 'home' | 'office' | 'bedroom' | 'livingroom' | 'commercial';

export interface UserPreferences {
  budgetMin: number;
  budgetMax: number;
  minEnergyEfficiency: ACEnergyEfficiency;
  priority: UserPriority;
  scenarios: UsageScenario[];
  preferredBrands: string[];
  excludeBrands: string[];
  maxNoiseIndoor: number;
  maxNoiseOutdoor: number;
}

export interface RecommendationScore {
  total: number;
  brandScore: number;
  efficiencyScore: number;
  priceScore: number;
  comfortScore: number;
  scenarioMatch: number;
}

export interface SmartRecommendation {
  model: AirConditionerModel;
  score: RecommendationScore;
  rank: number;
  reasons: string[];
  pricePerfRatio: number;
}

export interface RoomSmartRecommendation {
  roomId: string;
  roomName: string;
  pcapacity: number;
  modelType: ACModelType;
  recommendations: SmartRecommendation[];
}
