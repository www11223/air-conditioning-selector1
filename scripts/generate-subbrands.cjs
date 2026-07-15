const fs = require('fs');
const path = require('path');

const parentBrands = [
  { id: 'aux', name: '奥克斯', marketPosition: '中低端', origin: '中国' },
  { id: 'carrier', name: '开利', marketPosition: '高端', origin: '美国' },
  { id: 'casarte', name: '卡萨帝', marketPosition: '高端', origin: '中国' },
  { id: 'changhong', name: '长虹', marketPosition: '中端', origin: '中国' },
  { id: 'chigo', name: '志高', marketPosition: '中低端', origin: '中国' },
  { id: 'colmo', name: 'COLMO', marketPosition: '高端', origin: '中国' },
  { id: 'daikin', name: '大金', marketPosition: '高端', origin: '日本' },
  { id: 'fujitsu', name: '富士通将军', marketPosition: '中高端', origin: '日本' },
  { id: 'gree', name: '格力', marketPosition: '全产品线', origin: '中国' },
  { id: 'haier', name: '海尔', marketPosition: '中高端', origin: '中国' },
  { id: 'hisense', name: '海信', marketPosition: '中端', origin: '中国' },
  { id: 'hitachi', name: '日立', marketPosition: '中高端', origin: '日本' },
  { id: 'huabing', name: '华凌', marketPosition: '中低端', origin: '中国' },
  { id: 'kelon', name: '科龙', marketPosition: '中端', origin: '中国' },
  { id: 'lg', name: 'LG', marketPosition: '中高端', origin: '韩国' },
  { id: 'midea', name: '美的', marketPosition: '全产品线', origin: '中国' },
  { id: 'mitsubishi', name: '三菱电机', marketPosition: '高端', origin: '日本' },
  { id: 'mitsubishi-heavy', name: '三菱重工', marketPosition: '高端', origin: '日本' },
  { id: 'mi', name: '小米', marketPosition: '中低端', origin: '中国' },
  { id: 'panasonic', name: '松下', marketPosition: '中高端', origin: '日本' },
  { id: 'skyworth', name: '创维', marketPosition: '中端', origin: '中国' },
  { id: 'samsung', name: '三星', marketPosition: '中高端', origin: '韩国' },
  { id: 'tcl', name: 'TCL', marketPosition: '中低端', origin: '中国' },
  { id: 'trane', name: '特灵', marketPosition: '高端', origin: '美国' },
  { id: 'toshiba', name: '东芝', marketPosition: '中高端', origin: '日本' },
  { id: 'viomi', name: '云米', marketPosition: '中端', origin: '中国' },
  { id: 'national', name: '乐声', marketPosition: '中低端', origin: '日本' },
  { id: 'mitsubishi-heavy-haier', name: '三菱重工海尔', marketPosition: '中高端', origin: '中国' },
  { id: 'littleswan', name: '小天鹅', marketPosition: '中端', origin: '中国' },
  { id: 'kinghome', name: '晶弘', marketPosition: '中低端', origin: '中国' },
  { id: 'leader', name: '统帅', marketPosition: '中低端', origin: '中国' },
  { id: 'rongsheng', name: '容声', marketPosition: '中端', origin: '中国' },
  { id: 'rowa', name: '乐华', marketPosition: '中低端', origin: '中国' },
  { id: 'sharp', name: '夏普', marketPosition: '中高端', origin: '日本' },
  { id: 'lg-oks', name: 'LG奥克斯', marketPosition: '高端', origin: '韩国' },
];

const productCategories = ['壁挂式空调', '柜式空调', '中央空调', '移动空调', '窗式空调', '风管机', '多联机', '嵌入式空调', '变频空调', '定频空调'];

const marketSegments = ['low-end', 'mid-range', 'mid-high', 'high-end', 'premium'];

const priceRanges = {
  'low-end': { min: 800, max: 2500 },
  'mid-range': { min: 2000, max: 4500 },
  'mid-high': { min: 4000, max: 8000 },
  'high-end': { min: 7000, max: 15000 },
  'premium': { min: 12000, max: 50000 },
};

const seriesTemplates = {
  'low-end': ['入门系列', '基础系列', '经济系列', '简约系列', '家用基础款'],
  'mid-range': ['舒适系列', '节能系列', '智能系列', '静音系列', '健康系列'],
  'mid-high': ['臻品系列', '悦享系列', '风尚系列', '臻选系列', '智臻系列'],
  'high-end': ['尊享系列', '御享系列', '至臻系列', '旗舰系列', '尊荣系列'],
  'premium': ['奢华系列', '至尊系列', '皇室系列', '典藏系列', '定制系列'],
};

const featuresList = {
  'low-end': ['快速制冷', '静音运行', '简约设计', '节能省电', '一键操控'],
  'mid-range': ['变频节能', '智能控温', '静音舒适', '自清洁', '远程控制'],
  'mid-high': ['全直流变频', 'AI智能', '新风系统', '精准控温', '语音控制'],
  'high-end': ['原创科技', '艺术设计', '全屋智能', '极致静音', '高端材质'],
  'premium': ['顶级变频', '奢华设计', '全屋互联', '定制服务', '终身维护'],
};

function generateSubBrands() {
  const subBrands = [];
  
  parentBrands.forEach(brand => {
    let segments = [];
    if (brand.marketPosition === '全产品线') {
      segments = ['low-end', 'mid-range', 'mid-high', 'high-end', 'premium'];
    } else if (brand.marketPosition === '高端') {
      segments = ['mid-high', 'high-end', 'premium'];
    } else if (brand.marketPosition === '中高端') {
      segments = ['mid-range', 'mid-high', 'high-end'];
    } else if (brand.marketPosition === '中端') {
      segments = ['low-end', 'mid-range', 'mid-high'];
    } else if (brand.marketPosition === '中低端') {
      segments = ['low-end', 'mid-range'];
    }
    
    segments.forEach(segment => {
      const segmentInfo = {
        'low-end': { suffix: 'basic', count: 4, categories: ['壁挂式空调', '柜式空调', '定频空调'] },
        'mid-range': { suffix: 'comfort', count: 4, categories: ['壁挂式空调', '柜式空调', '变频空调', '风管机'] },
        'mid-high': { suffix: 'premium', count: 3, categories: ['壁挂式空调', '柜式空调', '多联机'] },
        'high-end': { suffix: 'luxury', count: 3, categories: ['壁挂式空调', '柜式空调', '中央空调'] },
        'premium': { suffix: 'elite', count: 2, categories: ['中央空调', '嵌入式空调'] },
      };
      
      const info = segmentInfo[segment];
      const basePrice = priceRanges[segment];
      
      info.categories.forEach((category, catIdx) => {
        for (let i = 0; i < info.count; i++) {
          const priceMultiplier = category === '中央空调' ? 3 : category === '嵌入式空调' ? 2.5 : category === '多联机' ? 2 : 1;
          const priceMin = Math.round(basePrice.min * priceMultiplier * (0.9 + Math.random() * 0.2));
          const priceMax = Math.round(basePrice.max * priceMultiplier * (0.9 + Math.random() * 0.2));
          
          const seriesNames = seriesTemplates[segment];
          const featurePool = featuresList[segment];
          
          const selectedSeries = [];
          const numSeries = 2 + Math.floor(Math.random() * 3);
          const shuffledSeries = [...seriesNames].sort(() => Math.random() - 0.5);
          for (let j = 0; j < numSeries; j++) {
            selectedSeries.push(`${brand.name}${shuffledSeries[j]}`);
          }
          
          const selectedFeatures = [];
          const numFeatures = 3 + Math.floor(Math.random() * 3);
          const shuffledFeatures = [...featurePool].sort(() => Math.random() - 0.5);
          for (let j = 0; j < numFeatures; j++) {
            selectedFeatures.push(shuffledFeatures[j]);
          }
          
          const subBrand = {
            id: `${brand.id}-${info.suffix}-${catIdx}-${i}`,
            parentBrandId: brand.id,
            subBrandName: `${brand.name}${seriesNames[i % seriesNames.length]}`,
            subBrandNameEn: `${brand.name} ${seriesNames[i % seriesNames.length]} Series`,
            priceRange: {
              min: priceMin,
              max: priceMax,
            },
            productCategory: category,
            series: selectedSeries,
            marketSegment: segment,
            description: `${brand.name}旗下${category}${seriesNames[i % seriesNames.length]}，专为${segment === 'low-end' ? '普通家庭' : segment === 'mid-range' ? '品质家庭' : segment === 'mid-high' ? '中高端用户' : segment === 'high-end' ? '高端用户' : '顶级用户'}打造，提供卓越的${category === '中央空调' ? '全屋舒适体验' : '制冷制热体验'}。`,
            features: selectedFeatures,
          };
          
          subBrands.push(subBrand);
        }
      });
    });
  });
  
  return subBrands;
}

function validateSubBrands(subBrands, parentBrands) {
  const errors = [];
  const warnings = [];
  
  const seenIds = new Set();
  const parentBrandIds = new Set(parentBrands.map(b => b.id));
  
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
  
  const counts = {};
  subBrands.forEach(sub => {
    counts[sub.parentBrandId] = (counts[sub.parentBrandId] || 0) + 1;
  });
  
  Object.keys(counts).forEach(brandId => {
    const brand = parentBrands.find(b => b.id === brandId);
    if (counts[brandId] < 5) {
      warnings.push(`${brand?.name || brandId}子品牌数量较少：${counts[brandId]}个`);
    }
  });
  
  return { isValid: errors.length === 0, errors, warnings, totalCount: subBrands.length };
}

const subBrands = generateSubBrands();
const validation = validateSubBrands(subBrands, parentBrands);

console.log('子品牌总数:', subBrands.length);
console.log('验证结果:', JSON.stringify(validation, null, 2));

const outputPath = path.join(__dirname, '../src/data/sub-brands.json');
fs.writeFileSync(outputPath, JSON.stringify(subBrands, null, 2));
console.log('数据文件已生成:', outputPath);

const stats = {};
subBrands.forEach(sub => {
  stats[sub.marketSegment] = (stats[sub.marketSegment] || 0) + 1;
});
console.log('各市场定位数量:', JSON.stringify(stats, null, 2));