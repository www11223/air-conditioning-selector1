import { acBrands } from '@/data/brands';
import { acModels } from '@/data/models';
import { CURRENT_VERSION } from '@/data/dataVersion';

interface ExportConfig {
  includeHeader: boolean;
  delimiter: string;
  encoding: 'utf-8' | 'gbk';
}

const defaultConfig: ExportConfig = {
  includeHeader: true,
  delimiter: ',',
  encoding: 'utf-8',
};

function escapeCsv(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function exportBrandsToCsv(config: ExportConfig = defaultConfig): string {
  const { includeHeader, delimiter } = config;
  let csv = '';

  if (includeHeader) {
    csv += [
      '品牌ID',
      '品牌名称',
      '英文名称',
      '产地',
      '成立年份',
      '品牌描述',
      '市场定位',
      '口碑分数',
      '售后服务分数',
      '用户评分',
      '服务网络覆盖',
      '保修年限',
    ].join(delimiter) + '\n';
  }

  acBrands.forEach((brand) => {
    csv += [
      escapeCsv(brand.id),
      escapeCsv(brand.name),
      escapeCsv(brand.nameEn),
      escapeCsv(brand.origin),
      brand.foundedYear,
      escapeCsv(brand.brandDescription),
      escapeCsv(brand.marketPosition),
      brand.reputationScore,
      brand.afterSalesScore,
      brand.userRating,
      brand.serviceNetwork,
      brand.warrantyYears,
    ].join(delimiter) + '\n';
  });

  return csv;
}

export function exportModelsToCsv(config: ExportConfig = defaultConfig): string {
  const { includeHeader, delimiter } = config;
  let csv = '';

  if (includeHeader) {
    csv += [
      '型号ID',
      '品牌ID',
      '品牌名称',
      '系列',
      '型号名称',
      '型号代码',
      '机型类型',
      '匹数',
      '制冷量(W)',
      '制热量(W)',
      '能效等级',
      'SEER',
      'COP',
      '制冷输入功率(W)',
      '制热输入功率(W)',
      '室内噪音(dB)',
      '室外噪音(dB)',
      '室内机宽度(mm)',
      '室内机高度(mm)',
      '室内机深度(mm)',
      '室外机宽度(mm)',
      '室外机高度(mm)',
      '室外机深度(mm)',
      '室内机重量(kg)',
      '室外机重量(kg)',
      '最小适用面积(m²)',
      '最大适用面积(m²)',
      '特殊功能',
      '最低价格(元)',
      '最高价格(元)',
      '发布年份',
    ].join(delimiter) + '\n';
  }

  const typeNames: Record<string, string> = {
    wall: '挂机',
    floor: '柜机',
    central: '中央空调',
  };

  acModels.forEach((model) => {
    csv += [
      escapeCsv(model.id),
      escapeCsv(model.brandId),
      escapeCsv(model.brandName),
      escapeCsv(model.series),
      escapeCsv(model.modelName),
      escapeCsv(model.modelCode),
      escapeCsv(typeNames[model.modelType] || model.modelType),
      model.pcapacity,
      model.coolingCapacity,
      model.heatingCapacity,
      `${model.energyEfficiency}级`,
      model.seer,
      model.cop,
      model.powerInputCooling,
      model.powerInputHeating,
      model.noiseLevelIndoor,
      model.noiseLevelOutdoor,
      model.dimensionsIndoor.width,
      model.dimensionsIndoor.height,
      model.dimensionsIndoor.depth,
      model.dimensionsOutdoor.width,
      model.dimensionsOutdoor.height,
      model.dimensionsOutdoor.depth,
      model.weightIndoor,
      model.weightOutdoor,
      model.applicableArea.min,
      model.applicableArea.max,
      escapeCsv(model.specialFeatures.join('|')),
      model.priceRange.min,
      model.priceRange.max,
      model.releaseYear,
    ].join(delimiter) + '\n';
  });

  return csv;
}

export function exportCombinedDataToCsv(config: ExportConfig = defaultConfig): {
  brands: string;
  models: string;
} {
  return {
    brands: exportBrandsToCsv(config),
    models: exportModelsToCsv(config),
  };
}

export function downloadCsv(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function downloadBrandsCsv(): void {
  const csv = exportBrandsToCsv();
  const filename = `air-conditioner-brands_${CURRENT_VERSION.version}_${new Date().toISOString().split('T')[0]}.csv`;
  downloadCsv(csv, filename);
}

export function downloadModelsCsv(): void {
  const csv = exportModelsToCsv();
  const filename = `air-conditioner-models_${CURRENT_VERSION.version}_${new Date().toISOString().split('T')[0]}.csv`;
  downloadCsv(csv, filename);
}

export function exportDataToJson(): string {
  const data = {
    version: CURRENT_VERSION,
    exportDate: new Date().toISOString(),
    brands: acBrands,
    models: acModels,
  };
  return JSON.stringify(data, null, 2);
}

export function downloadJson(): void {
  const json = exportDataToJson();
  const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `air-conditioner-data_${CURRENT_VERSION.version}_${new Date().toISOString().split('T')[0]}.json`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}