import { acBrands } from '@/data/brands';
import { acModels } from '@/data/models';

export interface ValidationResult {
  passed: boolean;
  errors: ValidationError[];
  warnings: ValidationError[];
  statistics: ValidationStatistics;
}

export interface ValidationError {
  level: 'error' | 'warning';
  category: string;
  message: string;
  field?: string;
  itemId?: string;
  itemName?: string;
}

export interface ValidationStatistics {
  totalBrands: number;
  totalModels: number;
  validBrands: number;
  validModels: number;
  errorCount: number;
  warningCount: number;
  brandCoverage: Record<string, number>;
  pcapacityDistribution: Record<number, number>;
  typeDistribution: Record<string, number>;
}

export function validateData(): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  const validateBrands = () => {
    acBrands.forEach((brand) => {
      if (!brand.id || !brand.id.trim()) {
        errors.push({
          level: 'error',
          category: '品牌数据',
          message: '品牌ID不能为空',
          itemName: brand.name || '未知品牌',
        });
      }

      if (!brand.name || !brand.name.trim()) {
        errors.push({
          level: 'error',
          category: '品牌数据',
          message: '品牌名称不能为空',
          itemId: brand.id,
        });
      }

      if (brand.reputationScore < 0 || brand.reputationScore > 100) {
        errors.push({
          level: 'error',
          category: '品牌数据',
          message: `品牌口碑分数必须在0-100之间，当前值: ${brand.reputationScore}`,
          itemId: brand.id,
          itemName: brand.name,
        });
      }

      if (brand.userRating < 0 || brand.userRating > 5) {
        errors.push({
          level: 'error',
          category: '品牌数据',
          message: `用户评分必须在0-5之间，当前值: ${brand.userRating}`,
          itemId: brand.id,
          itemName: brand.name,
        });
      }

      if (brand.warrantyYears < 0) {
        errors.push({
          level: 'error',
          category: '品牌数据',
          message: `保修年限不能为负数，当前值: ${brand.warrantyYears}`,
          itemId: brand.id,
          itemName: brand.name,
        });
      }
    });
  };

  const validateModels = () => {
    const brandIds = new Set(acBrands.map((b) => b.id));

    acModels.forEach((model) => {
      if (!model.id || !model.id.trim()) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: '型号ID不能为空',
          itemName: model.modelCode || '未知型号',
        });
      }

      if (!model.brandId || !model.brandId.trim()) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: '品牌ID不能为空',
          itemId: model.id,
          itemName: model.modelCode,
        });
      } else if (!brandIds.has(model.brandId)) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: `品牌ID不存在于品牌列表中: ${model.brandId}`,
          itemId: model.id,
          itemName: model.modelCode,
        });
      }

      if (!model.modelCode || !model.modelCode.trim()) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: '型号代码不能为空',
          itemId: model.id,
          itemName: model.brandName,
        });
      }

      if (model.coolingCapacity <= 0) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: `制冷量必须大于0，当前值: ${model.coolingCapacity}`,
          itemId: model.id,
          itemName: model.modelCode,
        });
      }

      if (model.heatingCapacity <= 0) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: `制热量必须大于0，当前值: ${model.heatingCapacity}`,
          itemId: model.id,
          itemName: model.modelCode,
        });
      }

      if (!['1', '2', '3'].includes(model.energyEfficiency)) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: `能效等级必须为1、2或3，当前值: ${model.energyEfficiency}`,
          itemId: model.id,
          itemName: model.modelCode,
        });
      }

      if (model.seer <= 0) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: `SEER值必须大于0，当前值: ${model.seer}`,
          itemId: model.id,
          itemName: model.modelCode,
        });
      }

      if (model.cop <= 0) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: `COP值必须大于0，当前值: ${model.cop}`,
          itemId: model.id,
          itemName: model.modelCode,
        });
      }

      if (model.priceRange.min < 0 || model.priceRange.max < 0) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: `价格不能为负数，当前值: ¥${model.priceRange.min} - ¥${model.priceRange.max}`,
          itemId: model.id,
          itemName: model.modelCode,
        });
      }

      if (model.priceRange.min > model.priceRange.max) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: `最低价格不能高于最高价格，当前值: ¥${model.priceRange.min} - ¥${model.priceRange.max}`,
          itemId: model.id,
          itemName: model.modelCode,
        });
      }

      if (model.applicableArea.min < 0 || model.applicableArea.max < 0) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: `适用面积不能为负数，当前值: ${model.applicableArea.min}-${model.applicableArea.max}m²`,
          itemId: model.id,
          itemName: model.modelCode,
        });
      }

      if (model.applicableArea.min > model.applicableArea.max) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: `最小适用面积不能大于最大适用面积，当前值: ${model.applicableArea.min}-${model.applicableArea.max}m²`,
          itemId: model.id,
          itemName: model.modelCode,
        });
      }

      if (model.noiseLevelIndoor < 0 || model.noiseLevelOutdoor < 0) {
        errors.push({
          level: 'error',
          category: '型号数据',
          message: `噪音值不能为负数，当前值: ${model.noiseLevelIndoor}-${model.noiseLevelOutdoor}dB`,
          itemId: model.id,
          itemName: model.modelCode,
        });
      }

      if (!model.specialFeatures || model.specialFeatures.length === 0) {
        warnings.push({
          level: 'warning',
          category: '型号数据',
          message: '型号未设置特殊功能',
          itemId: model.id,
          itemName: model.modelCode,
        });
      }

      if (model.releaseYear < 2000 || model.releaseYear > new Date().getFullYear() + 1) {
        warnings.push({
          level: 'warning',
          category: '型号数据',
          message: `发布年份异常，当前值: ${model.releaseYear}`,
          itemId: model.id,
          itemName: model.modelCode,
        });
      }
    });
  };

  const validateDataConsistency = () => {
    const brandModelCounts: Record<string, number> = {};
    acBrands.forEach((b) => {
      brandModelCounts[b.id] = 0;
    });

    acModels.forEach((m) => {
      if (brandModelCounts[m.brandId] !== undefined) {
        brandModelCounts[m.brandId]++;
      }
    });

    Object.entries(brandModelCounts).forEach(([brandId, count]) => {
      if (count === 0) {
        const brand = acBrands.find((b) => b.id === brandId);
        warnings.push({
          level: 'warning',
          category: '数据一致性',
          message: `品牌没有对应的型号数据`,
          itemId: brandId,
          itemName: brand?.name,
        });
      }
    });
  };

  validateBrands();
  validateModels();
  validateDataConsistency();

  const brandCoverage: Record<string, number> = {};
  const pcapacityDistribution: Record<number, number> = {};
  const typeDistribution: Record<string, number> = {};

  acBrands.forEach((b) => {
    brandCoverage[b.origin] = (brandCoverage[b.origin] || 0) + 1;
  });

  acModels.forEach((m) => {
    pcapacityDistribution[m.pcapacity] = (pcapacityDistribution[m.pcapacity] || 0) + 1;
    typeDistribution[m.modelType] = (typeDistribution[m.modelType] || 0) + 1;
  });

  return {
    passed: errors.length === 0,
    errors,
    warnings,
    statistics: {
      totalBrands: acBrands.length,
      totalModels: acModels.length,
      validBrands: acBrands.length - errors.filter((e) => e.category === '品牌数据').length,
      validModels: acModels.length - errors.filter((e) => e.category === '型号数据').length,
      errorCount: errors.length,
      warningCount: warnings.length,
      brandCoverage,
      pcapacityDistribution,
      typeDistribution,
    },
  };
}

export function generateValidationReport(): string {
  const result = validateData();
  let report = '空调数据质量验证报告\n';
  report += '='.repeat(60) + '\n\n';

  report += `验证时间: ${new Date().toLocaleString('zh-CN')}\n\n`;

  report += '【数据统计】\n';
  report += `品牌总数: ${result.statistics.totalBrands}\n`;
  report += `型号总数: ${result.statistics.totalModels}\n`;
  report += `有效品牌: ${result.statistics.validBrands}\n`;
  report += `有效型号: ${result.statistics.validModels}\n\n`;

  report += '【验证结果】\n';
  if (result.passed) {
    report += '✓ 所有数据验证通过\n';
  } else {
    report += `✗ 发现 ${result.errors.length} 个错误\n`;
  }
  report += `⚠️ 发现 ${result.warnings.length} 个警告\n\n`;

  report += '【品牌分布】\n';
  Object.entries(result.statistics.brandCoverage).forEach(([origin, count]) => {
    report += `  ${origin}: ${count} 个品牌\n`;
  });
  report += '\n';

  report += '【匹数分布】\n';
  Object.entries(result.statistics.pcapacityDistribution)
    .sort((a, b) => Number(a[0]) - Number(b[0]))
    .forEach(([pcapacity, count]) => {
      report += `  ${pcapacity}匹: ${count} 个型号\n`;
    });
  report += '\n';

  report += '【类型分布】\n';
  const typeNames: Record<string, string> = {
    wall: '挂机',
    floor: '柜机',
    central: '中央空调',
  };
  Object.entries(result.statistics.typeDistribution).forEach(([type, count]) => {
    report += `  ${typeNames[type] || type}: ${count} 个型号\n`;
  });
  report += '\n';

  if (result.errors.length > 0) {
    report += '【错误列表】\n';
    result.errors.forEach((error, index) => {
      report += `${index + 1}. [${error.category}] ${error.message}`;
      if (error.itemName) report += ` (${error.itemName})`;
      report += '\n';
    });
    report += '\n';
  }

  if (result.warnings.length > 0) {
    report += '【警告列表】\n';
    result.warnings.forEach((warning, index) => {
      report += `${index + 1}. [${warning.category}] ${warning.message}`;
      if (warning.itemName) report += ` (${warning.itemName})`;
      report += '\n';
    });
    report += '\n';
  }

  report += '='.repeat(60) + '\n';
  report += `验证结论: ${result.passed ? '数据质量良好' : '存在数据质量问题，需修复'}`;

  return report;
}