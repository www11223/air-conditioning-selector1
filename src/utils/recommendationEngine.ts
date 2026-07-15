import { AirConditionerModel, RoomLoad, UserPreferences, RecommendationScore, SmartRecommendation, RoomSmartRecommendation, UserPriority, UsageScenario, House, Family, Room } from '@/types';
import { getBrandById } from '@/data/brands';
import { searchModels } from '@/data/models';
import { getClimateData } from '@/utils/climateData';

const PRIORITY_WEIGHTS: Record<UserPriority, { brand: number; efficiency: number; price: number; comfort: number; quiet: number }> = {
  efficiency: { brand: 0.15, efficiency: 0.35, price: 0.20, comfort: 0.15, quiet: 0.15 },
  price: { brand: 0.10, efficiency: 0.20, price: 0.40, comfort: 0.15, quiet: 0.15 },
  comfort: { brand: 0.10, efficiency: 0.20, price: 0.15, comfort: 0.40, quiet: 0.15 },
  brand: { brand: 0.40, efficiency: 0.15, price: 0.15, comfort: 0.15, quiet: 0.15 },
  quiet: { brand: 0.10, efficiency: 0.20, price: 0.15, comfort: 0.15, quiet: 0.40 },
};

const SCENARIO_FEATURES: Record<UsageScenario, string[]> = {
  bedroom: ['静音设计', '低噪音', '睡眠模式', '精准控温'],
  livingroom: ['大风量', '快速冷暖', '智能控风', '广角送风'],
  home: ['节能', '静音', '智能控制'],
  office: ['高效', '稳定', '耐用', '大风量'],
  commercial: ['大功率', '稳定', '耐用', '智能管理'],
};

function calculateBrandScore(model: AirConditionerModel): number {
  const brand = getBrandById(model.brandId);
  if (!brand) return 50;
  
  const reputationWeight = 0.35;
  const afterSalesWeight = 0.25;
  const userRatingWeight = 0.25;
  const warrantyWeight = 0.15;
  
  const normalizedWarranty = Math.min(brand.warrantyYears / 10, 1) * 100;
  
  return Math.round(
    brand.reputationScore * reputationWeight +
    brand.afterSalesScore * afterSalesWeight +
    (brand.userRating / 5) * 100 * userRatingWeight +
    normalizedWarranty * warrantyWeight
  );
}

function calculateEfficiencyScore(model: AirConditionerModel): number {
  const seerScore = Math.min((model.seer / 8) * 100, 100);
  const copScore = Math.min((model.cop / 6) * 100, 100);
  const energyEfficiencyBase = { '1': 100, '2': 75, '3': 50 }[model.energyEfficiency];
  
  return Math.round(
    seerScore * 0.4 +
    copScore * 0.3 +
    energyEfficiencyBase * 0.3
  );
}

function calculatePriceScore(model: AirConditionerModel, budgetMin: number, budgetMax: number): number {
  const avgPrice = (model.priceRange.min + model.priceRange.max) / 2;
  
  if (avgPrice < budgetMin) {
    return Math.round(80 - ((budgetMin - avgPrice) / budgetMin) * 20);
  }
  
  if (avgPrice <= budgetMax) {
    const position = (avgPrice - budgetMin) / (budgetMax - budgetMin);
    return Math.round(100 - position * 30);
  }
  
  const overBudgetRatio = (avgPrice - budgetMax) / budgetMax;
  return Math.max(0, Math.round(50 - overBudgetRatio * 50));
}

function calculateComfortScore(model: AirConditionerModel): number {
  const noiseScore = Math.max(0, Math.round(100 - (model.noiseLevelIndoor / 40) * 50));
  const coolingScore = Math.min((model.coolingCapacity / 10000) * 100, 100);
  const heatingScore = Math.min((model.heatingCapacity / 12000) * 100, 100);
  
  const featureBonus = model.specialFeatures.some(f => 
    ['智能控风', '广角送风', '无风感', '自清洁', '新风系统'].includes(f)
  ) ? 10 : 0;
  
  return Math.min(100, Math.round(
    noiseScore * 0.4 +
    coolingScore * 0.3 +
    heatingScore * 0.3 +
    featureBonus
  ));
}

function calculateQuietScore(model: AirConditionerModel): number {
  const indoorNoiseScore = Math.max(0, Math.round(100 - (model.noiseLevelIndoor / 35) * 100));
  const outdoorNoiseScore = Math.max(0, Math.round(100 - (model.noiseLevelOutdoor / 60) * 100));
  
  const hasQuietFeature = model.specialFeatures.some(f => 
    ['静音设计', '低噪音', '静音模式', '睡眠模式'].includes(f)
  );
  
  return Math.min(100, Math.round(
    indoorNoiseScore * 0.6 +
    outdoorNoiseScore * 0.4 +
    (hasQuietFeature ? 10 : 0)
  ));
}

function calculateScenarioMatch(model: AirConditionerModel, scenarios: UsageScenario[]): number {
  if (scenarios.length === 0) return 80;
  
  let totalMatch = 0;
  
  scenarios.forEach(scenario => {
    const requiredFeatures = SCENARIO_FEATURES[scenario];
    const matchedFeatures = model.specialFeatures.filter(f => 
      requiredFeatures.some(rf => f.includes(rf) || rf.includes(f))
    );
    
    const matchPercentage = (matchedFeatures.length / requiredFeatures.length) * 100;
    totalMatch += matchPercentage;
  });
  
  return Math.round(totalMatch / scenarios.length);
}

function generateRecommendationReasons(
  model: AirConditionerModel, 
  score: RecommendationScore,
  roomLoad: RoomLoad,
  preferences: UserPreferences,
  house?: House,
  family?: Family,
  room?: Room
): string[] {
  const reasons: string[] = [];
  const brand = getBrandById(model.brandId);
  const climateData = house ? getClimateData(house.city) : null;
  const avgPrice = (model.priceRange.min + model.priceRange.max) / 2;
  
  if (roomLoad) {
    const capacityMatch = Math.abs(model.coolingCapacity - roomLoad.coolingLoad) / roomLoad.coolingLoad;
    if (capacityMatch < 0.2) {
      reasons.push(`制冷量${model.coolingCapacity}W与${roomLoad.roomName}测算负荷${roomLoad.coolingLoad}W高度匹配，控温精准`);
    } else if (capacityMatch < 0.3) {
      reasons.push(`制冷量${model.coolingCapacity}W适配${roomLoad.roomName}需求，满足日常使用`);
    }
  }
  
  if (room && room.hasWestSun) {
    if (model.coolingCapacity > roomLoad?.coolingLoad * 1.1) {
      reasons.push(`${roomLoad?.roomName}有西晒情况，该型号制冷量充足可应对午后高温`);
    }
    if (model.specialFeatures.includes('快速制冷') || model.specialFeatures.includes('quickCool')) {
      reasons.push('具备快速制冷功能，可快速降低西晒房间温度');
    }
  }
  
  if (house?.insulation === 'poor') {
    if (model.coolingCapacity > roomLoad?.coolingLoad * 1.1) {
      reasons.push('房屋保温一般，该型号制冷量充裕可补偿热量流失');
    }
  }
  
  if (family?.dailyUsageHours && family.dailyUsageHours >= 8) {
    const annualPower = ((model.powerInputCooling * family.dailyUsageHours * 300) / 1000).toFixed(0);
    if (model.energyEfficiency === '1') {
      reasons.push(`您每日使用${family.dailyUsageHours}小时，一级能效年耗电约${annualPower}度，长期使用更省电`);
    } else if (model.energyEfficiency === '2') {
      reasons.push(`您每日使用${family.dailyUsageHours}小时，二级能效平衡能耗与成本`);
    }
  }
  
  if (family?.members && family.members >= 4) {
    if (model.specialFeatures.includes('广角送风') || model.specialFeatures.includes('智能控风')) {
      reasons.push(`您家${family.members}人，广角送风确保多人同时舒适`);
    }
  }
  
  if (preferences.budgetMax > 0 && avgPrice <= preferences.budgetMax) {
    const remainingBudget = preferences.budgetMax - avgPrice;
    if (remainingBudget > 0) {
      reasons.push(`价格¥${avgPrice.toLocaleString()}在您的预算范围内（剩余¥${remainingBudget.toLocaleString()}）`);
    } else {
      reasons.push(`价格¥${avgPrice.toLocaleString()}符合您的预算`);
    }
  } else if (preferences.budgetMax > 0 && avgPrice <= preferences.budgetMax * 1.1) {
    reasons.push(`价格¥${avgPrice.toLocaleString()}略超预算，但性能优异，性价比高`);
  }
  
  if (preferences.priority === 'efficiency') {
    if (model.energyEfficiency === '1') {
      reasons.push(`您优先考虑节能，该型号一级能效，SEER值高达${model.seer}`);
    }
  } else if (preferences.priority === 'price') {
    reasons.push(`您关注性价比，该型号价格合理且性能达标`);
  } else if (preferences.priority === 'comfort') {
    if (model.noiseLevelIndoor <= 20) {
      reasons.push(`您注重舒适，该型号室内噪音仅${model.noiseLevelIndoor}dB，安静舒适`);
    }
  } else if (preferences.priority === 'brand' && brand) {
    reasons.push(`您关注品牌，${brand.name}品牌信誉度高，售后服务网络完善`);
  } else if (preferences.priority === 'quiet') {
    if (model.noiseLevelIndoor <= 22) {
      reasons.push(`您注重静音，该型号睡眠模式噪音${model.noiseLevelIndoor}dB，不影响休息`);
    }
  }
  
  if (climateData && climateData.coolingDays > 150) {
    if (model.energySavingMode || model.seer >= 6) {
      reasons.push(`${house?.city}夏季较长（约${climateData.coolingDays}天），节能设计可减少电费支出`);
    }
  }
  
  if (score.brandScore >= 85 && brand) {
    reasons.push(`${brand.name}品牌信誉度${brand.reputationScore}分，售后服务评分${brand.afterSalesScore}分，值得信赖`);
  }
  
  if (score.efficiencyScore >= 90) {
    reasons.push(`能效等级${model.energyEfficiency}级，SEER值${model.seer}，COP值${model.cop}，节能表现优秀`);
  } else if (score.efficiencyScore >= 75) {
    reasons.push(`能效等级${model.energyEfficiency}级，节能性能良好`);
  }
  
  if (score.comfortScore >= 85) {
    reasons.push(`室内噪音${model.noiseLevelIndoor}dB，运行安静，舒适度高`);
  }
  
  if (model.specialFeatures.length > 0) {
    const keyFeatures = model.specialFeatures.filter(f => 
      ['智能控风', '广角送风', '无风感', '自清洁', '新风系统', '静音设计', '睡眠模式', '快速制冷', '快速制热'].includes(f)
    ).slice(0, 3);
    if (keyFeatures.length > 0) {
      reasons.push(`具备${keyFeatures.join('、')}等特色功能，提升使用体验`);
    }
  }
  
  if (model.applicableArea.min <= (roomLoad?.area || 0) && model.applicableArea.max >= (roomLoad?.area || 0)) {
    reasons.push(`适用面积${model.applicableArea.min}-${model.applicableArea.max}㎡，完美适配${roomLoad?.roomName}面积${roomLoad?.area}㎡`);
  }
  
  return reasons.slice(0, 5);
}

function calculatePricePerformanceRatio(model: AirConditionerModel): number {
  const avgPrice = (model.priceRange.min + model.priceRange.max) / 2;
  const performanceScore = (model.seer + model.cop) / 2;
  
  return Math.round((performanceScore / avgPrice) * 100000);
}

export function generateSmartRecommendations(
  roomLoad: RoomLoad,
  preferences: UserPreferences,
  limit: number = 6,
  house?: House,
  family?: Family,
  room?: Room
): SmartRecommendation[] {
  let models = searchModels(roomLoad.recommendedPcapacity, roomLoad.recommendedModel);
  
  if (models.length === 0) {
    models = searchModels(roomLoad.recommendedPcapacity);
  }
  
  if (models.length === 0) {
    models = searchModels(undefined, roomLoad.recommendedModel);
  }
  
  if (models.length === 0) {
    models = searchModels();
  }
  
  models = models.filter(model => {
    if (parseInt(model.energyEfficiency) > parseInt(preferences.minEnergyEfficiency)) return false;
    
    const avgPrice = (model.priceRange.min + model.priceRange.max) / 2;
    if (preferences.budgetMax > 0 && avgPrice > preferences.budgetMax * 1.2) return false;
    if (preferences.budgetMin > 0 && avgPrice < preferences.budgetMin * 0.8) return false;
    
    if (preferences.excludeBrands.includes(model.brandId)) return false;
    
    if (preferences.maxNoiseIndoor > 0 && model.noiseLevelIndoor > preferences.maxNoiseIndoor) return false;
    if (preferences.maxNoiseOutdoor > 0 && model.noiseLevelOutdoor > preferences.maxNoiseOutdoor) return false;
    
    return true;
  });
  
  if (preferences.preferredBrands.length > 0) {
    const preferredModels = models.filter(m => preferences.preferredBrands.includes(m.brandId));
    const otherModels = models.filter(m => !preferences.preferredBrands.includes(m.brandId));
    models = [...preferredModels, ...otherModels];
  }
  
  const weights = PRIORITY_WEIGHTS[preferences.priority];
  
  const scoredModels = models.map(model => {
    const brandScore = calculateBrandScore(model);
    const efficiencyScore = calculateEfficiencyScore(model);
    const priceScore = calculatePriceScore(model, preferences.budgetMin, preferences.budgetMax);
    const comfortScore = calculateComfortScore(model);
    const quietScore = calculateQuietScore(model);
    const scenarioMatch = calculateScenarioMatch(model, preferences.scenarios);
    
    const totalScore = Math.round(
      brandScore * weights.brand +
      efficiencyScore * weights.efficiency +
      priceScore * weights.price +
      comfortScore * weights.comfort +
      quietScore * weights.quiet +
      scenarioMatch * 0.1
    );
    
    const score: RecommendationScore = {
      total: totalScore,
      brandScore,
      efficiencyScore,
      priceScore,
      comfortScore,
      scenarioMatch,
    };
    
    const reasons = generateRecommendationReasons(model, score, roomLoad, preferences, house, family, room);
    const pricePerfRatio = calculatePricePerformanceRatio(model);
    
    return {
      model,
      score,
      rank: 0,
      reasons,
      pricePerfRatio,
    };
  });
  
  const sortedRecommendations = scoredModels.sort((a, b) => b.score.total - a.score.total);
  
  sortedRecommendations.forEach((rec, index) => {
    rec.rank = index + 1;
  });
  
  return sortedRecommendations.slice(0, limit);
}

export function generateRoomSmartRecommendations(
  roomLoads: RoomLoad[],
  preferences: UserPreferences,
  limit: number = 6,
  house?: House,
  family?: Family,
  rooms?: Room[]
): RoomSmartRecommendation[] {
  return roomLoads.map(roomLoad => {
    const room = rooms?.find(r => r.id === roomLoad.roomId);
    return {
      roomId: roomLoad.roomId,
      roomName: roomLoad.roomName,
      pcapacity: roomLoad.recommendedPcapacity,
      modelType: roomLoad.recommendedModel,
      recommendations: generateSmartRecommendations(roomLoad, preferences, limit, house, family, room),
    };
  });
}

export function getDefaultPreferences(): UserPreferences {
  return {
    budgetMin: 0,
    budgetMax: 100000,
    minEnergyEfficiency: '3',
    priority: 'efficiency',
    scenarios: ['home'],
    preferredBrands: [],
    excludeBrands: [],
    maxNoiseIndoor: 0,
    maxNoiseOutdoor: 0,
  };
}

export function filterModelsByPreferences(
  models: AirConditionerModel[],
  preferences: UserPreferences
): AirConditionerModel[] {
  return models.filter(model => {
    if (parseInt(model.energyEfficiency) > parseInt(preferences.minEnergyEfficiency)) return false;
    
    const avgPrice = (model.priceRange.min + model.priceRange.max) / 2;
    if (preferences.budgetMax > 0 && avgPrice > preferences.budgetMax) return false;
    if (preferences.budgetMin > 0 && avgPrice < preferences.budgetMin) return false;
    
    if (preferences.excludeBrands.includes(model.brandId)) return false;
    
    if (preferences.maxNoiseIndoor > 0 && model.noiseLevelIndoor > preferences.maxNoiseIndoor) return false;
    if (preferences.maxNoiseOutdoor > 0 && model.noiseLevelOutdoor > preferences.maxNoiseOutdoor) return false;
    
    return true;
  });
}
