import { useEffect, useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Thermometer, Zap, TrendingUp, ArrowRight, Download, RefreshCw, Check, Info, ChevronRight, Trophy, Award, DollarSign, Leaf, Clock, Home, Target } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ResultCard } from '@/components/ResultCard';
import { useCalculatorStore } from '@/store/calculatorStore';
import { getResultDetail } from '@/utils/storage';
import { generateSmartRecommendations } from '@/utils/recommendationEngine';
import { CalculationResult, SmartRecommendation } from '@/types';

export function Result() {
  const navigate = useNavigate();
  const location = useLocation();
  const { result, preferences, house, family, rooms } = useCalculatorStore();
  const [displayResult, setDisplayResult] = useState<CalculationResult | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  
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
      recommendations[roomLoad.roomId] = generateSmartRecommendations(roomLoad, preferences, 2, house, family, room);
    });
    
    return recommendations;
  }, [displayResult, preferences, house, family, rooms]);
  
  if (!displayResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50/20 via-surface-50 to-secondary-50/10">
        <Header title="测算结果" showBack />
        <main className="max-w-lg mx-auto px-4 py-12">
          <div className="text-center">
            <div className="w-20 h-20 bg-surface-100 rounded-full flex items-center justify-center mx-auto mb-5 animate-float">
              <RefreshCw className="w-10 h-10 text-surface-300" />
            </div>
            <p className="text-surface-500 font-semibold text-lg">未找到测算结果</p>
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
  
  const totalPcapacity = displayResult.roomLoads.reduce((sum, rl) => sum + rl.recommendedPcapacity, 0);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50/20 via-surface-50 to-secondary-50/10">
      <Header title="测算结果" showBack />
      
      <main className="max-w-lg mx-auto px-4 pb-24">
        <section className={`pt-6 pb-4 transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 rounded-3xl p-6 text-white overflow-hidden shadow-strong">
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-primary-400/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  全屋空调负荷测算
                </h2>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs font-medium opacity-90">测算完成</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                      <Thermometer className="w-4 h-4" />
                    </div>
                    <span className="text-xs opacity-80">总制冷负荷</span>
                  </div>
                  <div className="flex items-end gap-2">
                    <p className="text-3xl font-bold">{displayResult.totalCoolingLoad}</p>
                    <p className="text-sm opacity-70 mb-1">W</p>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                      <Zap className="w-4 h-4" />
                    </div>
                    <span className="text-xs opacity-80">推荐总匹数</span>
                  </div>
                  <div className="flex items-end gap-2">
                    <p className="text-3xl font-bold">{totalPcapacity.toFixed(1)}</p>
                    <p className="text-sm opacity-70 mb-1">匹</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center p-3 bg-white/5 rounded-xl">
                  <p className="text-xl font-bold">{displayResult.totalHeatingLoad}</p>
                  <p className="text-xs opacity-60">制热负荷(W)</p>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-xl">
                  <p className="text-xl font-bold">{displayResult.roomLoads.length}</p>
                  <p className="text-xs opacity-60">房间数</p>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-xl">
                  <p className="text-xl font-bold">{displayResult.roomLoads.reduce((sum, r) => sum + r.area, 0)}</p>
                  <p className="text-xs opacity-60">总面积(m²)</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-100 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-surface-800 flex items-center gap-2">
              <Home className="w-5 h-5 text-primary-500" />
              各房间负荷明细
            </h3>
            <button
              onClick={() => navigate('/plan')}
              className="flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 font-semibold group"
            >
              查看详细方案
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="space-y-4">
            {displayResult.roomLoads.map((roomLoad, index) => (
              <div 
                key={roomLoad.roomId}
                className={`transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${200 + index * 50}ms` }}
              >
                <ResultCard roomLoad={roomLoad} room={rooms.find(r => r.id === roomLoad.roomId)} />
              </div>
            ))}
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="card-elevated">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-surface-800 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-warning-500" />
                智能推荐
              </h3>
              <button
                onClick={() => navigate('/plan')}
                className="flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 font-semibold group"
              >
                查看全部
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            <div className="space-y-4">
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
                                <p className="text-xs text-surface-400 mt-1">请调整筛选条件或查看完整方案</p>
                              </div>
                            </div>
                          );
                        }
                
                return (
                  <div key={roomLoad.roomId} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-surface-700">{roomLoad.roomName} ({roomLoad.recommendedPcapacity}匹)</span>
                      <span className="text-xs text-surface-400">推荐{recommendations.length}款</span>
                    </div>
                    <div className="space-y-2">
                      {recommendations.map((rec: SmartRecommendation, idx: number) => (
                        <div
                          key={rec.model.id}
                          className="bg-gradient-to-r from-primary-50/50 to-accent-50/30 rounded-xl p-4 border border-primary-100 card-hover cursor-pointer transition-all duration-300"
                          onClick={() => navigate(`/plan?id=${displayResult!.id}`)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              {idx === 0 && (
                                <div className="w-8 h-8 bg-gradient-to-br from-warning-400 to-warning-500 rounded-full flex items-center justify-center shadow-md">
                                  <span className="text-xs font-bold text-white">1</span>
                                </div>
                              )}
                              <div>
                                <p className="text-sm font-bold text-surface-800">{rec.model.brandName} {rec.model.series}</p>
                                <p className="text-xs text-surface-500 mt-0.5">{rec.model.modelCode}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-100 rounded-lg">
                              <Award className="w-4 h-4 text-accent-600" />
                              <span className="text-sm font-bold text-accent-600">{rec.score.total}分</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-4 mt-3 text-xs">
                            <span className="flex items-center gap-1.5 text-primary-600 font-medium">
                              <DollarSign className="w-3.5 h-3.5" />
                              ¥{rec.model.priceRange.min.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1.5 text-green-600">
                              <Leaf className="w-3.5 h-3.5" />
                              {rec.model.energyEfficiency}级能效
                            </span>
                            <span className="flex items-center gap-1.5 text-surface-500">
                              <Thermometer className="w-3.5 h-3.5" />
                              {rec.model.coolingCapacity}W
                            </span>
                          </div>
                          
                          <div className="mt-3 flex flex-wrap gap-2">
                            {rec.reasons.slice(0, 2).map((reason, rIdx) => (
                              <span key={rIdx} className="text-xs px-2.5 py-1 bg-white rounded-full border border-surface-200 text-surface-600 font-medium">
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
          <div className="bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl p-5 text-white shadow-medium">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg">选型建议</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3" />
                </div>
                <span className="text-sm">根据测算结果，建议选购总制冷量约 <span className="font-bold">{displayResult.totalCoolingLoad}W</span> 的空调组合</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3" />
                </div>
                <span className="text-sm">主卧建议选择 <span className="font-bold">{displayResult.roomLoads.find(r => r.roomName.includes('主卧'))?.recommendedPcapacity}</span> 匹空调</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3" />
                </div>
                <span className="text-sm">客厅建议选择 <span className="font-bold">{displayResult.roomLoads.find(r => r.roomName.includes('客厅'))?.recommendedPcapacity}</span> 匹空调</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3" />
                </div>
                <span className="text-sm">考虑到能效和舒适度，建议选择一级能效产品</span>
              </li>
            </ul>
            <button
              onClick={() => navigate('/plan')}
              className="w-full mt-5 py-3.5 bg-white text-accent-600 rounded-xl font-bold hover:bg-accent-50 transition-all duration-300 flex items-center justify-center gap-2"
            >
              获取完整选型方案
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="card-elevated">
            <h3 className="font-bold text-surface-800 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary-500" />
              结果概览
            </h3>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gradient-to-br from-surface-50 to-surface-100/50 rounded-xl p-4 card-hover">
                <p className="text-xs text-surface-500 mb-1">房间数量</p>
                <p className="text-2xl font-bold text-surface-800">{displayResult.roomLoads.length}</p>
              </div>
              <div className="bg-gradient-to-br from-surface-50 to-surface-100/50 rounded-xl p-4 card-hover">
                <p className="text-xs text-surface-500 mb-1">推荐总匹数</p>
                <p className="text-2xl font-bold text-surface-800">{totalPcapacity.toFixed(1)}</p>
              </div>
              <div className="bg-gradient-to-br from-primary-50 to-primary-100/50 rounded-xl p-4 card-hover">
                <p className="text-xs text-primary-500 mb-1">总制冷量</p>
                <p className="text-2xl font-bold text-primary-600">{displayResult.totalCoolingLoad}</p>
              </div>
              <div className="bg-gradient-to-br from-warning-50 to-warning-100/50 rounded-xl p-4 card-hover">
                <p className="text-xs text-warning-500 mb-1">总制热量</p>
                <p className="text-2xl font-bold text-warning-600">{displayResult.totalHeatingLoad}</p>
              </div>
            </div>
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50/30 rounded-xl p-4 border border-primary-100/50">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
              <p className="text-sm text-primary-700/80">
                测算结果仅供参考，实际选型建议咨询专业暖通工程师。本工具不推荐任何品牌，保持完全中立。
              </p>
            </div>
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/calculator')}
              className="flex-1 px-4 py-3.5 bg-surface-100 text-surface-700 rounded-xl font-semibold hover:bg-surface-200 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              重新测算
            </button>
            <button
              onClick={() => navigate('/plan')}
              className="flex-1 px-4 py-3.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              完整方案
            </button>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}