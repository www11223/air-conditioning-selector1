import { SubBrand } from '@/types';
import subBrandData from './sub-brands.json';

export const subBrands: SubBrand[] = subBrandData as SubBrand[];

export function getSubBrandById(id: string): SubBrand | undefined {
  return subBrands.find(sb => sb.id === id);
}

export function getSubBrandsByParentBrand(parentBrandId: string): SubBrand[] {
  return subBrands.filter(sb => sb.parentBrandId === parentBrandId);
}

export function getSubBrandsByMarketSegment(segment: 'low-end' | 'mid-range' | 'mid-high' | 'high-end' | 'premium'): SubBrand[] {
  return subBrands.filter(sb => sb.marketSegment === segment);
}

export function getSubBrandsByCategory(category: string): SubBrand[] {
  return subBrands.filter(sb => sb.productCategory === category);
}

export function getSubBrandsByPriceRange(minPrice: number, maxPrice: number): SubBrand[] {
  return subBrands.filter(sb => sb.priceRange.max >= minPrice && sb.priceRange.min <= maxPrice);
}

export function getSubBrandsCount(): number {
  return subBrands.length;
}

export function getSubBrandsStats(): {
  total: number;
  bySegment: Record<string, number>;
  byCategory: Record<string, number>;
  byParentBrand: Record<string, number>;
} {
  const bySegment: Record<string, number> = {};
  const byCategory: Record<string, number> = {};
  const byParentBrand: Record<string, number> = {};

  subBrands.forEach(sb => {
    bySegment[sb.marketSegment] = (bySegment[sb.marketSegment] || 0) + 1;
    byCategory[sb.productCategory] = (byCategory[sb.productCategory] || 0) + 1;
    byParentBrand[sb.parentBrandId] = (byParentBrand[sb.parentBrandId] || 0) + 1;
  });

  return {
    total: subBrands.length,
    bySegment,
    byCategory,
    byParentBrand,
  };
}

export function validateSubBrandData(): { isValid: boolean; errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];

  const seenIds = new Set<string>();
  const parentBrandIds = new Set<string>(['aux', 'carrier', 'casarte', 'changhong', 'chigo', 'colmo', 'daikin', 'fujitsu', 'gree', 'haier', 'hisense', 'hitachi', 'huabing', 'kelon', 'lg', 'midea', 'mitsubishi', 'mitsubishi-heavy', 'mi', 'panasonic', 'skyworth', 'samsung', 'tcl', 'trane', 'toshiba', 'viomi', 'national', 'mitsubishi-heavy-haier', 'littleswan', 'kinghome', 'leader', 'rongsheng', 'rowa', 'sharp', 'lg-oks']);

  const marketSegments = ['low-end', 'mid-range', 'mid-high', 'high-end', 'premium'];
  const productCategories = ['壁挂式空调', '柜式空调', '中央空调', '移动空调', '窗式空调', '风管机', '多联机', '嵌入式空调', '变频空调', '定频空调'];

  subBrands.forEach(sub => {
    if (seenIds.has(sub.id)) {
      errors.push(`子品牌ID重复：${sub.id}`);
    }
    seenIds.add(sub.id);

    if (!parentBrandIds.has(sub.parentBrandId)) {
      errors.push(`子品牌${sub.subBrandName}的父品牌ID不存在：${sub.parentBrandId}`);
    }

    if (sub.priceRange.min <= 0 || sub.priceRange.max <= 0) {
      errors.push(`子品牌${sub.subBrandName}价格范围无效：${sub.priceRange.min}-${sub.priceRange.max}`);
    }

    if (sub.priceRange.min > sub.priceRange.max) {
      errors.push(`子品牌${sub.subBrandName}价格范围错误：最小值大于最大值`);
    }

    if (sub.priceRange.max > 100000) {
      warnings.push(`子品牌${sub.subBrandName}价格较高：${sub.priceRange.max}`);
    }

    if (!marketSegments.includes(sub.marketSegment)) {
      errors.push(`子品牌${sub.subBrandName}市场定位无效：${sub.marketSegment}`);
    }

    if (!productCategories.includes(sub.productCategory)) {
      warnings.push(`子品牌${sub.subBrandName}产品类别不标准：${sub.productCategory}`);
    }

    if (sub.series.length === 0) {
      errors.push(`子品牌${sub.subBrandName}缺少系列信息`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}