import { useEffect, useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { DollarSign, Zap, TrendingUp, CheckCircle, Info, Home, Layers, Wind, Trophy, Award, Leaf, Volume2, Settings, Target, ArrowRight } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { RecommendationCard } from '@/components/RecommendationCard';
import { useCalculatorStore } from '@/store/calculatorStore';
import { getResultDetail } from '@/utils/storage';
import { generateSmartRecommendations } from '@/utils/recommendationEngine';
import { CalculationResult, SmartRecommendation } from '@/types';

const energyEfficiencyInfo = {
  '一级能效': {
    label: '一级能效',
    desc: '能效比≥5.0，最节能',
    annualSavings: '每年可节省约30%电费',
    color: 'text-accent-600',
    bgColor: 'bg-gradient-to-br from-accent-50 to-accent-100/50',
    borderColor: 'border-accent-200',
  },
  '二级能效': {
    label: '二级能效',
    desc: '能效比4.5-5.0，较节能',
    annualSavings: '每年可节省约15%电费',
    color: 'text-primary-600',
    bgColor: 'bg-gradient-to-br from-primary-50 to-primary-100/50',
    borderColor: 'border-primary-200',
  },
  '三级能效': {
    label: '三级能效',
    desc: '能效比4.0-4.5，基本节能',
    annualSavings: '满足国家最低标准',
    color: 'text-warning-600',
    bgColor: 'bg-gradient-to-br from-warning-50 to-warning-100/50',
    borderColor: 'border-warning-200',
  },
};

export function Plan() {
  const navigate = useNavigate();
  const location = useLocation();
  const { result, preferences, setPreferences, house, family, rooms } = useCalculatorStore();
  const [displayResult, setDisplayResult] = useState<CalculationResult | null>(null);
  const [showInfo, setShowInfo] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const id = searchParams.get('id');
    
    if (id) {
      const savedResult = getResultDetail(id);
      if (savedResult) {
        setDisplayResult(savedResult);
      }
    } else if (result) {
      setDisplayResult(result);
    }
    
    setTimeout(() => setIsLoaded(true), 100);
  }, [location.search, result]);
  
  const recommendationsByRoom = useMemo(() => {
    if (!displayResult) return {};
    
    const recommendations: Record<string, SmartRecommendation[]> = {};
    displayResult.roomLoads.forEach(roomLoad => {
      const room = rooms.find(r => r.id === roomLoad.roomId);
      recommendations[roomLoad.roomId] = generateSmartRecommendations(roomLoad, preferences, 4, house, family, room);
    });
    
    return recommendations;
  }, [displayResult, preferences, house, family, rooms]);
  
  if (!displayResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50/20 via-surface-50 to-secondary-50/10">
        <Header title="选型方案" showBack />
        <main className="max-w-lg mx-auto px-4 py-12">
          <div className="text-center">
            <div className="w-20 h-20 bg-surface-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <Info className="w-10 h-10 text-surface-300" />
            </div>
            <p className="text-surface-500 font-semibold text-lg">未找到选型方案</p>
            <p className="text-sm text-surface-400 mt-2">请先进行空调负荷测算</p>
            <button
              onClick={() => navigate('/calculator')}
              className="mt-6 px-8 py-3.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              开始测算
            </button>
          </div>
        </main>
      </div>
    );
  }
  
  const totalMinCost = displayResult.estimatedTotalCost.min;
  const totalMaxCost = displayResult.estimatedTotalCost.max;
  const totalAnnualPower = displayResult.estimatedTotalAnnualPower;
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50/20 via-surface-50 to-secondary-50/10">
      <Header title="选型方案" showBack />
      
      <main className="max-w-lg mx-auto px-4 pb-24">
        <section className={`pt-6 pb-4 transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 rounded-3xl p-6 text-white overflow-hidden shadow-strong">
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-primary-400/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                全屋空调选型方案
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                      <DollarSign className="w-4 h-4" />
                    </div>
                    <span className="text-sm opacity-80">预估总预算</span>
                  </div>
                  <p className="text-2xl font-bold">
                    ¥{totalMinCost.toLocaleString()} - ¥{totalMaxCost.toLocaleString()}
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                      <Zap className="w-4 h-4" />
                    </div>
                    <span className="text-sm opacity-80">年耗电量</span>
                  </div>
                  <p className="text-2xl font-bold">{totalAnnualPower}度</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-100 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-surface-800 flex items-center gap-2">
              <Home className="w-5 h-5 text-primary-500" />
              各房间推荐方案
            </h3>
            <button
              onClick={() => setShowInfo(!showInfo)}
              className="flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 font-semibold group"
            >
              <Info className="w-4 h-4" />
              术语解释
            </button>
          </div>
          
          {showInfo && (
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50/30 rounded-xl p-4 mb-4 border border-primary-100/50">
              <h4 className="font-bold text-primary-800 mb-2">术语解释</h4>
              <div className="space-y-2 text-sm text-primary-700/80">
                <p><strong>匹数:</strong> 空调的制冷能力单位，1匹约等于2500W制冷量</p>
                <p><strong>制冷量:</strong> 空调在单位时间内从室内移除的热量</p>
                <p><strong>能效等级:</strong> 衡量空调能源效率的指标，一级最节能</p>
                <p><strong>COP:</strong> 能效比，制冷量与输入功率的比值</p>
              </div>
            </div>
          )}
          
          <div className="space-y-4">
            {displayResult.recommendations.map((rec, index) => (
              <div 
                key={rec.roomId}
                className={`transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${200 + index * 50}ms` }}
              >
                <RecommendationCard recommendation={rec} />
              </div>
            ))}
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="card-elevated">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-surface-800 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-warning-500" />
                智能推荐对比
              </h3>
              <button
                onClick={() => setShowPreferences(!showPreferences)}
                className="flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 font-semibold"
              >
                <Settings className="w-4 h-4" />
                {showPreferences ? '收起筛选' : '筛选偏好'}
              </button>
            </div>
            
            {showPreferences && (
              <div className="bg-surface-50 rounded-xl p-4 mb-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-surface-600 mb-2">选型优先级</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: 'efficiency', label: '节能优先' },
                      { value: 'price', label: '价格优先' },
                      { value: 'comfort', label: '舒适优先' },
                      { value: 'brand', label: '品牌优先' },
                      { value: 'quiet', label: '静音优先' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setPreferences({ priority: option.value as 'efficiency' | 'price' | 'comfort' | 'brand' | 'quiet' })}
                        className={`py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                          preferences.priority === option.value
                            ? 'bg-primary-600 text-white shadow-md'
                            : 'bg-white text-surface-600 hover:bg-surface-100 border border-surface-200'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-surface-600 mb-2">最低能效要求</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: '1', label: '一级' },
                      { value: '2', label: '二级' },
                      { value: '3', label: '三级' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setPreferences({ minEnergyEfficiency: option.value as '1' | '2' | '3' })}
                        className={`py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                          preferences.minEnergyEfficiency === option.value
                            ? 'bg-primary-600 text-white shadow-md'
                            : 'bg-white text-surface-600 hover:bg-surface-100 border border-surface-200'
                        }`}
                      >
                        {option.label}能效
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-surface-600 mb-2">最高预算 (元)</label>
                  <input
                    type="number"
                    value={preferences.budgetMax === 100000 ? '' : preferences.budgetMax}
                    onChange={(e) => setPreferences({ budgetMax: parseInt(e.target.value) || 100000 })}
                    placeholder="不限"
                    className="input-field"
                  />
                </div>
              </div>
            )}
            
            <div className="space-y-6">
              {displayResult.roomLoads.map((roomLoad) => {
      const recommendations = recommendationsByRoom[roomLoad.roomId] || [];
      if (recommendations.length === 0) {
        return (
          <div key={roomLoad.roomId} className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-surface-700">{roomLoad.roomName} ({roomLoad.recommendedPcapacity}匹)</span>
              <span className="text-xs text-surface-400">暂无推荐</span>
            </div>
            <div className="bg-surface-50 rounded-xl p-4 text-center">
              <p className="text-sm text-surface-500">未找到完全匹配的型号</p>
              <p className="text-xs text-surface-400 mt-1">请调整筛选条件或联系客服咨询</p>
            </div>
          </div>
        );
      }
                
                return (
                  <div key={roomLoad.roomId} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-surface-700">{roomLoad.roomName} ({roomLoad.recommendedPcapacity}匹)</span>
                      <span className="text-xs text-surface-400">共{recommendations.length}款推荐</span>
                    </div>
                    
                    <div className="space-y-3">
                      {recommendations.map((rec: SmartRecommendation) => (
                        <div 
                          key={rec.model.id}
                          className={`rounded-xl p-4 border-2 transition-all duration-300 ${
                            rec.rank === 1 
                              ? 'border-accent-400 bg-gradient-to-r from-accent-50/60 to-primary-50/30 shadow-md' 
                              : 'border-surface-100 bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`w-9 h-9 rounded-full flex items-center justify-center shadow-sm ${
                                rec.rank === 1 ? 'bg-gradient-to-br from-accent-400 to-accent-500 text-white' : 
                                rec.rank === 2 ? 'bg-gradient-to-br from-primary-400 to-primary-500 text-white' :
                                rec.rank === 3 ? 'bg-gradient-to-br from-warning-400 to-warning-500 text-white' :
                                'bg-surface-200 text-surface-600'
                              }`}>
                                <span className="text-xs font-bold">{rec.rank}</span>
                              </div>
                              <div>
                                <p className="font-bold text-surface-800">{rec.model.brandName} {rec.model.series}</p>
                                <p className="text-xs text-surface-400 mt-0.5">{rec.model.modelCode}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-100 rounded-lg">
                              <Award className="w-4 h-4 text-accent-600" />
                              <span className="text-sm font-bold text-accent-600">{rec.score.total}分</span>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-4 gap-3 mt-3">
                            <div className="flex items-center gap-1.5 text-xs">
                              <Zap className="w-3.5 h-3.5 text-primary-500" />
                              <span className="text-surface-600">{rec.model.coolingCapacity}W</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs">
                              <Leaf className="w-3.5 h-3.5 text-green-500" />
                              <span className="text-surface-600">{rec.model.energyEfficiency}级</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs">
                              <Volume2 className="w-3.5 h-3.5 text-blue-500" />
                              <span className="text-surface-600">{rec.model.noiseLevelIndoor}dB</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs">
                              <DollarSign className="w-3.5 h-3.5 text-orange-500" />
                              <span className="text-primary-600 font-bold">¥{rec.model.priceRange.min.toLocaleString()}</span>
                            </div>
                          </div>
                          
                          <div className="mt-3 flex flex-wrap gap-2">
                            {rec.reasons.map((reason, idx) => (
                              <span key={idx} className="text-xs px-2.5 py-1 bg-surface-50 rounded-full border border-surface-200 text-surface-600 font-medium">
                                ✓ {reason}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="card-elevated">
            <h3 className="font-bold text-surface-800 mb-4 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-500" />
              能效等级选型指导
            </h3>
            
            <div className="space-y-3">
              {Object.values(energyEfficiencyInfo).map((info) => (
                <div
                  key={info.label}
                  className={`p-4 rounded-xl border-2 ${info.bgColor} ${info.color} ${info.borderColor}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold">{info.label}</span>
                    {info.label === '一级能效' && (
                      <span className="px-2.5 py-1 bg-white/50 rounded-lg text-xs font-bold">推荐选择</span>
                    )}
                  </div>
                  <p className="text-sm opacity-80">{info.desc}</p>
                  <p className="text-xs opacity-60 mt-1">{info.annualSavings}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-4 bg-gradient-to-r from-primary-50 to-secondary-50/30 rounded-xl p-4 border border-primary-100/50">
              <p className="text-sm text-primary-700/80">
                💡 建议：虽然一级能效产品价格稍高，但长期使用可节省大量电费，综合性价比更高
              </p>
            </div>
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="card-elevated">
            <h3 className="font-bold text-surface-800 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-primary-500" />
              机型搭配建议
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-gradient-to-br from-primary-50 to-primary-100/30 rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <Home className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-bold text-surface-800">挂机</h4>
                  <p className="text-sm text-surface-500 mt-1">适合卧室、书房等小面积房间，不占地面空间，美观大方</p>
                  <p className="text-xs text-surface-400 mt-1">推荐匹数：0.5匹 - 1.5匹</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-gradient-to-br from-accent-50 to-accent-100/30 rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-accent-100 flex items-center justify-center flex-shrink-0">
                  <Layers className="w-6 h-6 text-accent-600" />
                </div>
                <div>
                  <h4 className="font-bold text-surface-800">柜机</h4>
                  <p className="text-sm text-surface-500 mt-1">适合客厅、餐厅等大面积房间，风量强劲，制冷/制热速度快</p>
                  <p className="text-xs text-surface-400 mt-1">推荐匹数：2匹 - 3匹</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-gradient-to-br from-secondary-50 to-secondary-100/30 rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-secondary-100 flex items-center justify-center flex-shrink-0">
                  <Wind className="w-6 h-6 text-secondary-600" />
                </div>
                <div>
                  <h4 className="font-bold text-surface-800">中央空调</h4>
                  <p className="text-sm text-surface-500 mt-1">适合大面积房屋或对美观要求高的用户，隐藏式安装，统一控制</p>
                  <p className="text-xs text-surface-400 mt-1">推荐匹数：5匹及以上</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-450 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="card-elevated">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-surface-800 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-accent-500" />
                最终推荐方案
              </h3>
              <span className="text-xs text-surface-400">基于您的测算数据定制</span>
            </div>
            
            <div className="space-y-4">
              {displayResult.roomLoads.map((roomLoad) => {
                const recommendations = recommendationsByRoom[roomLoad.roomId] || [];
                const topRecommendation = recommendations[0];
                if (!topRecommendation) {
                  return (
                    <div key={roomLoad.roomId} className="bg-surface-50 rounded-xl p-4 border border-surface-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-surface-700">{roomLoad.roomName}</span>
                        <span className="text-xs text-surface-400">暂无推荐</span>
                      </div>
                      <p className="text-sm text-surface-500">未找到完全匹配的型号，请查看下方智能推荐对比</p>
                    </div>
                  );
                }
                
                return (
                  <div key={roomLoad.roomId} className="bg-gradient-to-r from-accent-50/60 to-primary-50/30 rounded-xl p-4 border-2 border-accent-200">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-accent-400 to-accent-500 rounded-xl flex items-center justify-center shadow-md">
                          <span className="text-white font-bold text-sm">{topRecommendation.rank}</span>
                        </div>
                        <div>
                          <p className="font-bold text-surface-800">{roomLoad.roomName}</p>
                          <p className="text-xs text-surface-500">推荐 {roomLoad.recommendedPcapacity}匹 | 测算负荷 {roomLoad.coolingLoad}W</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-100 rounded-lg">
                        <Award className="w-4 h-4 text-accent-600" />
                        <span className="text-sm font-bold text-accent-600">{topRecommendation.score.total}分</span>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-xl p-3 mb-3 shadow-sm">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-bold text-surface-800">{topRecommendation.model.brandName} {topRecommendation.model.series}</p>
                          <p className="text-xs text-surface-400 mt-0.5">{topRecommendation.model.modelCode}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary-600 text-lg">¥{topRecommendation.model.priceRange.min.toLocaleString()}</p>
                          <p className="text-xs text-surface-400">起</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-surface-500 flex items-center gap-1">
                        <Info className="w-3 h-3" />
                        推荐理由：
                      </p>
                      <ul className="space-y-2">
                        {topRecommendation.reasons.map((reason, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-surface-700">
                            <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl p-5 text-white shadow-medium">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg">方案总结</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-white/80" />
                <span>根据热负荷计算，推荐选购总制冷量 <span className="font-bold">{displayResult.totalCoolingLoad}W</span> 的空调组合</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-white/80" />
                <span>建议选择一级能效产品，长期使用更省电</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-white/80" />
                <span>预估总预算 <span className="font-bold">¥{totalMinCost.toLocaleString()} - ¥{totalMaxCost.toLocaleString()}</span></span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-white/80" />
                <span>预估年耗电量约 <span className="font-bold">{totalAnnualPower}</span> 度</span>
              </div>
            </div>
            
            <div className="mt-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <p className="text-sm">
                💡 温馨提示：以上方案仅供参考，实际选型建议咨询专业暖通工程师，根据房屋实际情况进行调整
              </p>
            </div>
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/result')}
              className="flex-1 px-4 py-3.5 bg-surface-100 text-surface-700 rounded-xl font-semibold hover:bg-surface-200 hover:-translate-y-0.5 transition-all duration-300"
            >
              返回结果
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex-1 px-4 py-3.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              返回首页
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}