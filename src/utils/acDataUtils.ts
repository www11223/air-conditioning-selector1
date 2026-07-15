import { AirConditionerModel, AirConditionerBrand, RoomLoad, ComparisonTableRow } from '@/types';
import { acModels, searchModels } from '@/data/models';
import { acBrands, getBrandById } from '@/data/brands';

export function getRecommendedModels(roomLoad: RoomLoad): AirConditionerModel[] {
  return searchModels(roomLoad.recommendedPcapacity, roomLoad.recommendedModel);
}

export function getTopModelsByPcapacity(pcapacity: number, modelType: 'wall' | 'floor' | 'central', limit: number = 5): AirConditionerModel[] {
  const models = searchModels(pcapacity, modelType);
  return models.sort((a, b) => {
    const seerDiff = b.seer - a.seer;
    if (seerDiff !== 0) return seerDiff;
    return a.priceRange.min - b.priceRange.min;
  }).slice(0, limit);
}

export function getModelsByPriceRange(minPrice: number, maxPrice: number): AirConditionerModel[] {
  return acModels.filter(model => {
    return model.priceRange.min <= maxPrice && model.priceRange.max >= minPrice;
  });
}

export function getModelsByEfficiency(efficiency: string): AirConditionerModel[] {
  return acModels.filter(model => model.energyEfficiency === efficiency);
}

export function getBrandsByOrigin(origin: string): AirConditionerBrand[] {
  return acBrands.filter(brand => brand.origin === origin);
}

export function getBrandModelsWithStats(brandId: string): {
  models: AirConditionerModel[];
  avgSeer: number;
  avgPrice: number;
  modelTypes: string[];
} {
  const models = getModelsByBrand(brandId);
  const avgSeer = models.length > 0 
    ? models.reduce((sum, m) => sum + m.seer, 0) / models.length 
    : 0;
  const avgPrice = models.length > 0
    ? models.reduce((sum, m) => sum + (m.priceRange.min + m.priceRange.max) / 2, 0) / models.length
    : 0;
  const modelTypes = [...new Set(models.map(m => m.modelType))];
  
  return { models, avgSeer: Math.round(avgSeer * 10) / 10, avgPrice: Math.round(avgPrice), modelTypes };
}

export function generateComparisonTable(models: AirConditionerModel[]): ComparisonTableRow[] {
  return models.map(model => ({
    brand: model.brandName,
    series: model.series,
    modelCode: model.modelCode,
    pcapacity: `${model.pcapacity}匹`,
    coolingCapacity: model.coolingCapacity,
    heatingCapacity: model.heatingCapacity,
    energyEfficiency: `${model.energyEfficiency}级能效`,
    seer: model.seer,
    cop: model.cop,
    noiseLevel: `${model.noiseLevelIndoor}-${model.noiseLevelOutdoor}dB`,
    priceRange: `¥${model.priceRange.min.toLocaleString()} - ¥${model.priceRange.max.toLocaleString()}`,
    applicableArea: `${model.applicableArea.min}-${model.applicableArea.max}m²`,
    specialFeatures: model.specialFeatures.join('、'),
  }));
}

export function calculatePriceStatistics(models: AirConditionerModel[]): {
  minPrice: number;
  maxPrice: number;
  avgPrice: number;
  medianPrice: number;
} {
  const prices = models.flatMap(m => [m.priceRange.min, m.priceRange.max]).sort((a, b) => a - b);
  
  if (prices.length === 0) {
    return { minPrice: 0, maxPrice: 0, avgPrice: 0, medianPrice: 0 };
  }
  
  const minPrice = prices[0];
  const maxPrice = prices[prices.length - 1];
  const avgPrice = Math.round(prices.reduce((sum, p) => sum + p, 0) / prices.length);
  
  const mid = Math.floor(prices.length / 2);
  const medianPrice = prices.length % 2 === 0 
    ? Math.round((prices[mid - 1] + prices[mid]) / 2)
    : prices[mid];
  
  return { minPrice, maxPrice, avgPrice, medianPrice };
}

export function getModelsByBrand(brandId: string): AirConditionerModel[] {
  return acModels.filter(model => model.brandId === brandId);
}

export function getPcapacityOptions(): number[] {
  return [...new Set(acModels.map(m => m.pcapacity))].sort((a, b) => a - b);
}

export function getModelTypeOptions(): ('wall' | 'floor' | 'central')[] {
  return ['wall', 'floor', 'central'];
}

export function getOriginOptions(): string[] {
  return [...new Set(acBrands.map(b => b.origin))];
}

export function getFullBrandInfo(brandId: string): AirConditionerBrand | undefined {
  return getBrandById(brandId);
}

export function getModelDetail(id: string): AirConditionerModel | undefined {
  return acModels.find(model => model.id === id);
}

export function searchByKeyword(keyword: string): AirConditionerModel[] {
  const lowerKeyword = keyword.toLowerCase();
  return acModels.filter(model => 
    model.brandName.toLowerCase().includes(lowerKeyword) ||
    model.series.toLowerCase().includes(lowerKeyword) ||
    model.modelName.toLowerCase().includes(lowerKeyword) ||
    model.modelCode.toLowerCase().includes(lowerKeyword)
  );
}