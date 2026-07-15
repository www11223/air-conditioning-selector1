import { useState, useEffect, useMemo } from 'react';
import { Calculator, History, TrendingUp, Shield, Clock, ChevronRight, Sparkles, BarChart3, Zap, Leaf, Award, Info, Star, ArrowRight, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BrandDetailModal } from '@/components/BrandDetailModal';
import { HistoryCard } from '@/components/HistoryCard';
import { getHistory, deleteHistoryItem } from '@/utils/storage';
import { HistoryItem, AirConditionerBrand } from '@/types';
import { acBrands } from '@/data/brands';

export function Home() {
  const navigate = useNavigate();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [detailBrand, setDetailBrand] = useState<AirConditionerBrand | null>(null);
  
  const topBrands = useMemo(() => 
    [...acBrands].sort((a, b) => b.reputationScore - a.reputationScore).slice(0, 8), 
    []
  );
  
  useEffect(() => {
    setHistory(getHistory());
    setTimeout(() => setIsLoaded(true), 100);
  }, []);
  
  const handleViewHistory = (id: string) => {
    navigate(`/result?id=${id}`);
  };
  
  const handleDeleteHistory = (id: string) => {
    deleteHistoryItem(id);
    setHistory(getHistory());
  };
  
  const features = [
    { icon: TrendingUp, title: '精准计算', desc: '科学热负荷算法，综合多因素', color: 'primary' },
    { icon: Shield, title: '中立推荐', desc: '不偏向任何品牌，只看技术参数', color: 'accent' },
    { icon: Clock, title: '快速测算', desc: '5分钟完成全屋空调选型', color: 'warning' },
  ];
  
  const highlights = [
    { icon: Zap, value: '34个', label: '省份城市' },
    { icon: Leaf, value: '90+', label: '空调型号' },
    { icon: Award, value: '26个', label: '主流品牌' },
  ];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50/40 via-white to-slate-50/30">
      <Header title="空调选型助手" />
      
      <main className="max-w-lg mx-auto px-4 pb-24">
        <section className="pt-8 pb-6">
          <div 
            className={`hero-card transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <div className="hero-card-glow" />
            <div className="hero-card-accent" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center animate-float">
                  <Calculator className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium text-primary-100/90">智能选型系统</span>
              </div>
              
              <h1 className="text-2xl font-extrabold mb-3 leading-tight tracking-tight">
                全屋空调
                <span className="block text-primary-200">智能选型</span>
              </h1>
              <p className="text-primary-100/85 mb-6 text-sm leading-relaxed">
                科学计算热负荷，精准匹数推荐，告别盲目选购
              </p>
              
              <div className="flex items-center justify-between mb-6 px-1">
                {highlights.map((item, index) => (
                  <div key={index} className="flex flex-col items-center gap-1 text-white/90">
                    <div className="flex items-center gap-1.5">
                      <item.icon className="w-4 h-4" />
                      <span className="text-lg font-bold">{item.value}</span>
                    </div>
                    <span className="text-xs opacity-60">{item.label}</span>
                  </div>
                ))}
              </div>
              
              <button
                onClick={() => navigate('/calculator')}
                className="w-full bg-white text-primary-700 font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group"
              >
                <Sparkles className="w-5 h-5 group-hover:animate-pulse" />
                开始测算
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </section>
        
        <section className="py-6">
          <div className="section-header">
            <h2 className={`section-title text-lg font-bold text-surface-800 transition-all duration-500 delay-100 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              为什么选择我们?
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {features.map((feature, index) => {
              const colorClasses = {
                primary: 'from-primary-50 to-primary-100/50 text-primary-600',
                accent: 'from-accent-50 to-accent-100/50 text-accent-600',
                warning: 'from-warning-50 to-warning-100/50 text-warning-600',
              };
              return (
                <div
                  key={index}
                  className={`card card-hover transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${colorClasses[feature.color as keyof typeof colorClasses]} rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-sm`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-surface-800 text-sm mb-1.5">{feature.title}</h3>
                  <p className="text-xs text-surface-500 leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </section>
        
        <section className="py-6">
          <div className={`section-header transition-all duration-500 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h2 className="section-title text-lg font-bold text-surface-800">测算历史</h2>
            <button
              onClick={() => navigate('/calculator')}
              className="flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 font-medium group"
            >
              新建测算
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
          
          {history.length === 0 ? (
            <div className={`card card-hover transition-all duration-500 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-surface-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <History className="w-8 h-8 text-surface-300" />
                </div>
                <p className="text-surface-500 font-medium">暂无测算记录</p>
                <p className="text-sm text-surface-400 mt-1">点击上方按钮开始首次测算</p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((item, index) => (
                <div 
                  key={item.id}
                  className={`transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${400 + index * 50}ms` }}
                >
                  <HistoryCard
                    item={item}
                    onView={handleViewHistory}
                    onDelete={handleDeleteHistory}
                  />
                </div>
              ))}
            </div>
          )}
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-450 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="bg-gradient-to-r from-primary-50 via-accent-50/30 to-secondary-50/20 rounded-2xl p-5 border border-primary-100/50">
            <h3 className="font-semibold text-primary-800 mb-3 flex items-center gap-2">
              <Shield className="w-5 h-5" />
              温馨提示
            </h3>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                <span className="text-sm text-primary-700/80">测算结果仅供参考，实际选型建议咨询专业工程师</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                <span className="text-sm text-primary-700/80">所有数据仅存储在您的设备上，保护隐私安全</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                <span className="text-sm text-primary-700/80">本工具不推荐任何品牌，保持完全中立</span>
              </li>
            </ul>
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="section-header">
            <h2 className="section-title text-lg font-bold text-surface-800 flex items-center gap-2">
              <Award className="w-5 h-5 text-primary-500" />
              热门品牌
            </h2>
            <button
              onClick={() => navigate('/comparison')}
              className="flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 font-medium group"
            >
              查看全部
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
          
          <div className="grid grid-cols-4 gap-3">
            {topBrands.map((brand, index) => (
              <div
                key={brand.id}
                className="card card-hover cursor-pointer group relative transition-all duration-500"
                onClick={() => setDetailBrand(brand)}
                style={{ transitionDelay: `${550 + index * 50}ms` }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-50 to-primary-100 rounded-full flex items-center justify-center mb-2.5 group-hover:from-primary-100 group-hover:to-primary-200 transition-all shadow-sm">
                    <span className="text-sm font-bold text-primary-600">{brand.name.charAt(0)}</span>
                  </div>
                  <span className="text-xs font-medium text-surface-700 truncate w-full">{brand.name}</span>
                  <div className="flex items-center gap-0.5 mt-1.5">
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs text-surface-500 font-medium">{brand.userRating}</span>
                  </div>
                </div>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Info className="w-4 h-4 text-primary-500" />
                </div>
              </div>
            ))}
          </div>
        </section>
        
        <section className={`py-6 transition-all duration-500 delay-550 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <button
            onClick={() => navigate('/comparison')}
            className="card card-hover flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl flex items-center justify-center shadow-sm">
                <BarChart3 className="w-6 h-6 text-primary-600" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-surface-800">空调型号对比</h3>
                <p className="text-sm text-surface-500">26个品牌，90+款型号数据对比分析</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-surface-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
          </button>
        </section>
      </main>
      
      <BrandDetailModal
        brand={detailBrand}
        onClose={() => setDetailBrand(null)}
      />
      
      <Footer />
    </div>
  );
}
