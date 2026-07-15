import { ClimateData } from '@/types';
import { allCities } from '@/data/cities';

export const climateDatabase: ClimateData[] = allCities.map(city => ({
  city: city.cityName,
  province: city.provinceName,
  climateZone: city.climateZone,
  designTemp: city.designTemp,
  humidity: city.humidity,
  coolingDays: city.coolingDays,
}));

export const provinces = [...new Set(allCities.map(item => item.provinceName))];

export const climateZones = [...new Set(allCities.map(item => item.climateZone))];

export function getClimateData(city: string): ClimateData | undefined {
  const cityData = allCities.find(c => c.cityName === city);
  if (!cityData) return undefined;
  return {
    city: cityData.cityName,
    province: cityData.provinceName,
    climateZone: cityData.climateZone,
    designTemp: cityData.designTemp,
    humidity: cityData.humidity,
    coolingDays: cityData.coolingDays,
  };
}

export function getCitiesByProvince(province: string): string[] {
  return allCities
    .filter(c => c.provinceName === province)
    .map(c => c.cityName);
}

export function getClimateZoneInfo(zone: string): { description: string; factor: number } {
  const zoneInfo: Record<string, { description: string; factor: number }> = {
    '严寒': { description: '冬季寒冷漫长，夏季凉爽短暂', factor: 1.1 },
    '寒冷': { description: '冬季寒冷，夏季炎热', factor: 1.0 },
    '夏热冬冷': { description: '夏季炎热潮湿，冬季阴冷', factor: 1.15 },
    '夏热冬暖': { description: '夏季炎热漫长，冬季温和', factor: 1.2 },
    '温和': { description: '气候温和，四季如春', factor: 0.9 },
  };
  return zoneInfo[zone] || { description: '未知气候区', factor: 1.0 };
}
