import { provinces, allCities, validateCityData } from '../src/data/cities';

console.log('省份数量:', provinces.length);
console.log('城市数量:', allCities.length);

const result = validateCityData();
console.log('验证结果:', JSON.stringify(result, null, 2));
