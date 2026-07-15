import { CityData, ProvinceData } from '@/types';
import cityFullData from './cities-full.json';

export const provinces: ProvinceData[] = cityFullData.provinces;

export const allCities: CityData[] = cityFullData.cities;

export const capitalCities = allCities.filter(c => c.isCapital);

export function getProvinceById(provinceId: string): ProvinceData | undefined {
  return provinces.find(p => p.provinceId === provinceId);
}

export function getProvinceByName(provinceName: string): ProvinceData | undefined {
  return provinces.find(p => p.provinceName === provinceName);
}

export function getCapitalCityByProvince(provinceId: string): CityData | undefined {
  return capitalCities.find(c => c.provinceId === provinceId);
}

export function getCityById(cityId: string): CityData | undefined {
  return allCities.find(c => c.cityId === cityId);
}

export function getCityByName(cityName: string): CityData | undefined {
  return allCities.find(c => c.cityName === cityName);
}

export function getCitiesByProvince(provinceName: string): CityData[] {
  return allCities.filter(c => c.provinceName === provinceName);
}

export function validateCityData(): { isValid: boolean; errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];

  const provinceCount = provinces.length;
  const capitalCount = capitalCities.length;

  if (provinceCount !== 34) {
    errors.push(`省份数量错误：期望34个省份（含港澳台），实际${provinceCount}个`);
  }

  if (capitalCount !== 34) {
    errors.push(`省会城市数量错误：期望34个省会（含港澳台），实际${capitalCount}个`);
  }

  const seenProvinceIds = new Set<string>();
  const seenCityIds = new Set<string>();
  const seenDivisionCodes = new Set<string>();
  const seenCityNames = new Set<string>();

  provinces.forEach(province => {
    if (seenProvinceIds.has(province.provinceId)) {
      errors.push(`省份ID重复：${province.provinceId} (${province.provinceName})`);
    }
    seenProvinceIds.add(province.provinceId);

    if (!province.divisionCode.match(/^\d{6}$/)) {
      errors.push(`行政区划代码格式错误：${province.provinceName} ${province.divisionCode}`);
    }
    if (seenDivisionCodes.has(province.divisionCode)) {
      errors.push(`行政区划代码重复：${province.divisionCode} (${province.provinceName})`);
    }
    seenDivisionCodes.add(province.divisionCode);
  });

  allCities.forEach(city => {
    if (seenCityIds.has(city.cityId)) {
      errors.push(`城市ID重复：${city.cityId} (${city.cityName})`);
    }
    seenCityIds.add(city.cityId);

    if (!city.divisionCode.match(/^\d{6}$/)) {
      errors.push(`行政区划代码格式错误：${city.cityName} ${city.divisionCode}`);
    }
    if (seenDivisionCodes.has(city.divisionCode)) {
      errors.push(`行政区划代码重复：${city.divisionCode} (${city.cityName})`);
    }
    seenDivisionCodes.add(city.divisionCode);

    if (seenCityNames.has(city.cityName)) {
      warnings.push(`城市名称重复：${city.cityName} (${city.provinceName})`);
    }
    seenCityNames.add(city.cityName);

    if (!provinces.find(p => p.provinceId === city.provinceId)) {
      errors.push(`城市${city.cityName}所属省份不存在：${city.provinceId}`);
    }

    const province = provinces.find(p => p.provinceId === city.provinceId);
    if (province && city.isCapital && province.capitalCity !== city.cityName) {
      errors.push(`省会城市不匹配：${province.provinceName}的省会应为${province.capitalCity}，但城市数据显示为${city.cityName}`);
    }

    if (city.isCapital && city.provinceName !== province?.provinceName) {
      errors.push(`省会城市所属省份不匹配：${city.cityName}标记为省会，但所属省份不一致`);
    }
  });

  const requiredProvinces = [
    '北京', '天津', '河北', '山西', '内蒙古', '辽宁', '吉林', '黑龙江',
    '上海', '江苏', '浙江', '安徽', '福建', '江西', '山东', '河南',
    '湖北', '湖南', '广东', '广西', '海南', '重庆', '四川', '贵州',
    '云南', '西藏', '陕西', '甘肃', '青海', '宁夏', '新疆', '香港', '澳门', '台湾'
  ];

  requiredProvinces.forEach(provinceName => {
    if (!provinces.find(p => p.provinceName === provinceName)) {
      errors.push(`缺失省份：${provinceName}`);
    }
  });

  const provinceCityCountMap = new Map<string, number>();
  allCities.forEach(city => {
    provinceCityCountMap.set(city.provinceId, (provinceCityCountMap.get(city.provinceId) || 0) + 1);
  });

  provinces.forEach(province => {
    const actualCount = provinceCityCountMap.get(province.provinceId) || 0;
    if (province.cityCount !== actualCount) {
      errors.push(`省份${province.provinceName}的城市数量不匹配：声明${province.cityCount}个，实际${actualCount}个`);
    }
  });

  const municipalityProvinces = provinces.filter(p => p.isMunicipality);
  municipalityProvinces.forEach(province => {
    if (province.cityCount !== 1) {
      errors.push(`直辖市${province.provinceName}的城市数量应为1，实际${province.cityCount}个`);
    }
    const city = allCities.find(c => c.provinceId === province.provinceId);
    if (city && !city.isCapital) {
      errors.push(`直辖市${province.provinceName}的城市应同时为省会`);
    }
    if (city && !city.isMunicipality) {
      errors.push(`直辖市${province.provinceName}的城市isMunicipality标记应为true`);
    }
  });

  const specialZones = provinces.filter(p => p.isSpecialZone);
  specialZones.forEach(province => {
    if (province.cityCount !== 1) {
      errors.push(`特别行政区${province.provinceName}的城市数量应为1，实际${province.cityCount}个`);
    }
    const city = allCities.find(c => c.provinceId === province.provinceId);
    if (city && !city.isCapital) {
      errors.push(`特别行政区${province.provinceName}的城市应同时为省会`);
    }
    if (city && !city.isSpecialZone) {
      errors.push(`特别行政区${province.provinceName}的城市isSpecialZone标记应为true`);
    }
  });

  const climateZones = ['严寒', '寒冷', '夏热冬冷', '夏热冬暖', '温和'];
  allCities.forEach(city => {
    if (!climateZones.includes(city.climateZone)) {
      errors.push(`城市${city.cityName}的气候分区无效：${city.climateZone}`);
    }
    if (city.designTemp < 0 || city.designTemp > 50) {
      errors.push(`城市${city.cityName}的设计温度值异常：${city.designTemp}`);
    }
    if (city.humidity < 0 || city.humidity > 100) {
      errors.push(`城市${city.cityName}的湿度值异常：${city.humidity}`);
    }
    if (city.coolingDays < 0 || city.coolingDays > 365) {
      errors.push(`城市${city.cityName}的制冷天数异常：${city.coolingDays}`);
    }
  });

  const provinceCodePrefixMap: Record<string, string> = {
    'bj': '11', 'tj': '12', 'he': '13', 'sx': '14', 'nm': '15',
    'ln': '21', 'jl': '22', 'hl': '23', 'sh': '31', 'js': '32',
    'zj': '33', 'ah': '34', 'fj': '35', 'jx': '36', 'sd': '37',
    'ha': '41', 'hb': '42', 'hn': '43', 'gd': '44', 'gx': '45',
    'hi': '46', 'cq': '50', 'sc': '51', 'gz': '52', 'yn': '53',
    'xz': '54', 'sn': '61', 'gs': '62', 'qh': '63', 'nx': '64',
    'xj': '65', 'hk': '81', 'mo': '82', 'tw': '71'
  };

  provinces.forEach(province => {
    const expectedPrefix = provinceCodePrefixMap[province.provinceId];
    if (expectedPrefix && !province.divisionCode.startsWith(expectedPrefix)) {
      errors.push(`省份${province.provinceName}的行政区划代码前缀不正确：期望以${expectedPrefix}开头，实际${province.divisionCode}`);
    }
  });

  allCities.forEach(city => {
    const province = provinces.find(p => p.provinceId === city.provinceId);
    if (province && !city.divisionCode.startsWith(province.divisionCode.substring(0, 2))) {
      errors.push(`城市${city.cityName}的行政区划代码前缀与省份不匹配：省份前缀${province.divisionCode.substring(0, 2)}，城市代码${city.divisionCode}`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

export const provinceNames = provinces.map(p => p.provinceName);
export const allCityNames = allCities.map(c => c.cityName);
export const capitalCityNames = capitalCities.map(c => c.cityName);