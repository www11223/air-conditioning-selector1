export interface DataVersion {
  version: string;
  releaseDate: string;
  description: string;
  changes: ChangeRecord[];
  dataSources: string[];
  validator?: string;
}

export interface ChangeRecord {
  type: 'add' | 'update' | 'delete' | 'fix';
  category: 'brand' | 'model' | 'price' | 'spec' | 'metadata';
  detail: string;
  affectedItems?: number;
}

export const DATA_VERSIONS: DataVersion[] = [
  {
    version: '1.0.0',
    releaseDate: '2026-07-08',
    description: '初始数据版本，包含16个主流空调品牌和38个型号数据',
    changes: [
      { type: 'add', category: 'brand', detail: '新增大金、三菱电机、松下、日立、东芝、格力、美的、海尔、海信、TCL、奥克斯、志高、开利、特灵、LG、三星共16个品牌', affectedItems: 16 },
      { type: 'add', category: 'model', detail: '新增各品牌主流型号数据，涵盖挂机、柜机、中央空调', affectedItems: 38 },
      { type: 'add', category: 'spec', detail: '完善技术参数：制冷量、制热量、能效等级、SEER、COP、噪音值、尺寸、重量等', affectedItems: 38 },
      { type: 'add', category: 'price', detail: '添加官方指导价格区间', affectedItems: 38 },
    ],
    dataSources: ['品牌官方网站', '电商平台', '行业数据库', '专业评测'],
    validator: '数据验证系统',
  },
];

export const CURRENT_VERSION = DATA_VERSIONS[DATA_VERSIONS.length - 1];

export function getVersionHistory(): DataVersion[] {
  return [...DATA_VERSIONS].reverse();
}

export function getVersionByDate(date: string): DataVersion | undefined {
  return DATA_VERSIONS.find((v) => v.releaseDate === date);
}

export function getVersionByNumber(version: string): DataVersion | undefined {
  return DATA_VERSIONS.find((v) => v.version === version);
}

export function calculateDaysSinceLastUpdate(): number {
  const lastDate = new Date(CURRENT_VERSION.releaseDate);
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - lastDate.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function isDataOutdated(): boolean {
  return calculateDaysSinceLastUpdate() > 90;
}

export function generateVersionReport(): string {
  const latest = CURRENT_VERSION;
  let report = '空调数据版本报告\n';
  report += '='.repeat(60) + '\n\n';

  report += `当前版本: v${latest.version}\n`;
  report += `发布日期: ${latest.releaseDate}\n`;
  report += `距离上次更新: ${calculateDaysSinceLastUpdate()} 天\n`;
  report += `数据状态: ${isDataOutdated() ? '⚠️ 需要更新' : '✅ 最新'}\n\n`;

  report += '【版本描述】\n';
  report += `${latest.description}\n\n`;

  report += '【更新内容】\n';
  latest.changes.forEach((change, index) => {
    const typeIcon = { add: '+', update: '~', delete: '-', fix: '✓' }[change.type];
    const categoryName = {
      brand: '品牌',
      model: '型号',
      price: '价格',
      spec: '规格',
      metadata: '元数据',
    }[change.category];
    report += `${index + 1}. [${typeIcon}] ${categoryName}: ${change.detail}`;
    if (change.affectedItems) report += ` (影响${change.affectedItems}项)`;
    report += '\n';
  });
  report += '\n';

  report += '【数据来源】\n';
  latest.dataSources.forEach((source, index) => {
    report += `  ${index + 1}. ${source}\n`;
  });
  report += '\n';

  report += '='.repeat(60) + '\n';
  report += '提示：建议每季度更新一次数据以保证准确性';

  return report;
}