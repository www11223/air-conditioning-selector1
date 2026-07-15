import { useState, useMemo } from 'react';
import { Search, Filter, Download, ChevronDown, ChevronUp, X, BarChart3, Zap, Wifi, Mic, Smartphone, Leaf, Moon, Sparkles, Droplets, Snowflake, Flame, Info, Volume2 } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BrandDetailModal } from '@/components/BrandDetailModal';
import { acModels } from '@/data/models';
import { acBrands } from '@/data/brands';
import { downloadModelsCsv } from '@/utils/dataExport';
import { AirConditionerBrand } from '@/types';

type SortKey = 'brand' | 'pcapacity' | 'coolingCapacity' | 'seer' | 'price' | 'noise';
type SortOrder = 'asc' | 'desc';

interface FilterState {
  keyword: string;
  brandIds: string[];
  pcapacities: number[];
  modelTypes: ('wall' | 'floor' | 'central')[];
  energyEfficiencies: string[];
  frequencyTypes: ('inverter' | 'fixed')[];
  smartControl: boolean;
  wifiEnabled: boolean;
  voiceControl: boolean;
  energySaving: boolean;
  sleepMode: boolean;
  autoClean: boolean;
  priceMin: number;
  priceMax: number;
}

export function Comparison() {
  const [filter, setFilter] = useState<FilterState>({
    keyword: '',
    brandIds: [],
    pcapacities: [],
    modelTypes: [],
    energyEfficiencies: [],
    frequencyTypes: [],
    smartControl: false,
    wifiEnabled: false,
    voiceControl: false,
    energySaving: false,
    sleepMode: false,
    autoClean: false,
    priceMin: 0,
    priceMax: 100000,
  });

  const [sortKey, setSortKey] = useState<SortKey>('pcapacity');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [showFilters, setShowFilters] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [detailBrand, setDetailBrand] = useState<AirConditionerBrand | null>(null);

  const brands = useMemo(() => acBrands, []);
  const pcapacityOptions = useMemo(() => [...new Set(acModels.map(m => m.pcapacity))].sort((a, b) => a - b), []);

  const pricePresets = [
    { label: '3000元以下', min: 0, max: 3000 },
    { label: '3000-5000元', min: 3000, max: 5000 },
    { label: '5000-8000元', min: 5000, max: 8000 },
    { label: '8000-12000元', min: 8000, max: 12000 },
    { label: '12000元以上', min: 12000, max: 100000 },
  ];

  const filteredModels = useMemo(() => {
    return acModels.filter(model => {
      if (filter.keyword) {
        const lower = filter.keyword.toLowerCase();
        if (!model.brandName.toLowerCase().includes(lower) &&
            !model.series.toLowerCase().includes(lower) &&
            !model.modelCode.toLowerCase().includes(lower)) {
          return false;
        }
      }

      if (filter.brandIds.length > 0 && !filter.brandIds.includes(model.brandId)) {
        return false;
      }

      if (filter.pcapacities.length > 0 && !filter.pcapacities.includes(model.pcapacity)) {
        return false;
      }

      if (filter.modelTypes.length > 0 && !filter.modelTypes.includes(model.modelType)) {
        return false;
      }

      if (filter.energyEfficiencies.length > 0 && !filter.energyEfficiencies.includes(model.energyEfficiency)) {
        return false;
      }

      if (filter.frequencyTypes.length > 0 && !filter.frequencyTypes.includes(model.frequencyType)) {
        return false;
      }

      if (filter.smartControl && !model.smartControl) return false;
      if (filter.wifiEnabled && !model.wifiEnabled) return false;
      if (filter.voiceControl && !model.voiceControl) return false;
      if (filter.energySaving && !model.energySavingMode) return false;
      if (filter.sleepMode && !model.sleepMode) return false;
      if (filter.autoClean && !model.autoClean) return false;

      const avgPrice = (model.priceRange.min + model.priceRange.max) / 2;
      if (avgPrice < filter.priceMin || avgPrice > filter.priceMax) {
        return false;
      }

      return true;
    });
  }, [filter]);

  const sortedModels = useMemo(() => {
    return [...filteredModels].sort((a, b) => {
      let comparison = 0;
      const avgPriceA = (a.priceRange.min + a.priceRange.max) / 2;
      const avgPriceB = (b.priceRange.min + b.priceRange.max) / 2;

      switch (sortKey) {
        case 'brand':
          comparison = a.brandName.localeCompare(b.brandName, 'zh-CN');
          break;
        case 'pcapacity':
          comparison = a.pcapacity - b.pcapacity;
          break;
        case 'coolingCapacity':
          comparison = a.coolingCapacity - b.coolingCapacity;
          break;
        case 'seer':
          comparison = a.seer - b.seer;
          break;
        case 'price':
          comparison = avgPriceA - avgPriceB;
          break;
        case 'noise':
          comparison = a.noiseLevelIndoor - b.noiseLevelIndoor;
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [filteredModels, sortKey, sortOrder]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const clearFilters = () => {
    setFilter({
      keyword: '',
      brandIds: [],
      pcapacities: [],
      modelTypes: [],
      energyEfficiencies: [],
      frequencyTypes: [],
      smartControl: false,
      wifiEnabled: false,
      voiceControl: false,
      energySaving: false,
      sleepMode: false,
      autoClean: false,
      priceMin: 0,
      priceMax: 100000,
    });
  };

  const applyPricePreset = (min: number, max: number) => {
    setFilter(prev => ({ ...prev, priceMin: min, priceMax: max }));
  };

  const toggleBrandFilter = (value: string, current: string[]) => 
    current.includes(value) ? current.filter(v => v !== value) : [...current, value];
  
  const togglePcapacityFilter = (value: number, current: number[]) => 
    current.includes(value) ? current.filter(v => v !== value) : [...current, value];
  
  const toggleTypeFilter = (value: 'wall' | 'floor' | 'central', current: ('wall' | 'floor' | 'central')[]) => 
    current.includes(value) ? current.filter(v => v !== value) : [...current, value];
  
  const toggleEfficiencyFilter = (value: string, current: string[]) => 
    current.includes(value) ? current.filter(v => v !== value) : [...current, value];
  
  const toggleFrequencyFilter = (value: 'inverter' | 'fixed', current: ('inverter' | 'fixed')[]) => 
    current.includes(value) ? current.filter(v => v !== value) : [...current, value];

  const typeNames: Record<string, string> = {
    wall: '挂机',
    floor: '柜机',
    central: '中央空调',
  };

  const efficiencyNames: Record<string, string> = {
    '1': '一级能效',
    '2': '二级能效',
    '3': '三级能效',
  };

  const frequencyNames: Record<string, string> = {
    inverter: '变频',
    fixed: '定频',
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('zh-CN', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50/20 via-surface-50 to-secondary-50/10">
      <Header title="空调型号对比" />

      <main className="max-w-7xl mx-auto px-4 pb-24">
        <div className="py-6">
          <div className="card-elevated p-5 mb-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                <input
                  type="text"
                  placeholder="搜索品牌、系列或型号代码..."
                  value={filter.keyword}
                  onChange={(e) => setFilter(prev => ({ ...prev, keyword: e.target.value }))}
                  className="input-field pl-12"
                />
              </div>
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    showFilters 
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5' 
                      : 'bg-surface-100 text-surface-700 hover:bg-surface-200 hover:-translate-y-0.5'
                  }`}
                >
                  <Filter className="w-5 h-5" />
                  筛选
                </button>
                <button
                  onClick={() => {
                    downloadModelsCsv();
                  }}
                  className="flex items-center gap-2 px-5 py-3 bg-surface-100 text-surface-700 rounded-xl font-semibold hover:bg-surface-200 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Download className="w-5 h-5" />
                  导出CSV
                </button>
                <button
                  onClick={() => setShowReport(true)}
                  className="flex items-center gap-2 px-5 py-3 bg-surface-100 text-surface-700 rounded-xl font-semibold hover:bg-surface-200 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <BarChart3 className="w-5 h-5" />
                  数据报告
                </button>
              </div>
            </div>

            {showFilters && (
              <div className="mt-5 pt-5 border-t border-surface-100 animate-fade-in-fast">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div className="card p-4">
                    <h4 className="text-sm font-semibold text-surface-700 mb-3 flex items-center gap-2">
                      品牌
                      <span className="text-xs font-normal text-surface-400">点击图标查看详情</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {brands.map(brand => (
                        <div key={brand.id} className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setFilter(prev => ({ ...prev, brandIds: toggleBrandFilter(brand.id, prev.brandIds) }));
                              setSelectedBrand(selectedBrand === brand.id ? null : brand.id);
                            }}
                            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                              filter.brandIds.includes(brand.id)
                                ? 'bg-primary-600 text-white shadow-md hover:shadow-lg'
                                : 'bg-surface-50 text-surface-600 hover:bg-surface-100 border border-surface-200'
                            }`}
                          >
                            {brand.name}
                          </button>
                          <button
                            onClick={() => setDetailBrand(brand)}
                            className="w-6 h-6 rounded-full bg-primary-50 hover:bg-primary-100 flex items-center justify-center transition-all group"
                            title={`查看${brand.name}详情`}
                          >
                            <Info className="w-3.5 h-3.5 text-primary-600 group-hover:text-primary-700" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card p-4">
                    <h4 className="text-sm font-semibold text-surface-700 mb-3">匹数</h4>
                    <div className="flex flex-wrap gap-2">
                      {pcapacityOptions.map(p => (
                        <button
                          key={p}
                          onClick={() => setFilter(prev => ({ ...prev, pcapacities: togglePcapacityFilter(p, prev.pcapacities) }))}
                          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                            filter.pcapacities.includes(p)
                              ? 'bg-primary-600 text-white shadow-md hover:shadow-lg'
                              : 'bg-surface-50 text-surface-600 hover:bg-surface-100 border border-surface-200'
                          }`}
                        >
                          {p}匹
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="card p-4">
                    <h4 className="text-sm font-semibold text-surface-700 mb-3">机型类型</h4>
                    <div className="flex flex-wrap gap-2">
                      {(['wall', 'floor', 'central'] as const).map(type => (
                        <button
                          key={type}
                          onClick={() => setFilter(prev => ({ ...prev, modelTypes: toggleTypeFilter(type, prev.modelTypes) }))}
                          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                            filter.modelTypes.includes(type)
                              ? 'bg-primary-600 text-white shadow-md hover:shadow-lg'
                              : 'bg-surface-50 text-surface-600 hover:bg-surface-100 border border-surface-200'
                          }`}
                        >
                          {typeNames[type]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="card p-4">
                    <h4 className="text-sm font-semibold text-surface-700 mb-3">能效等级</h4>
                    <div className="flex flex-wrap gap-2">
                      {(['1', '2', '3'] as const).map(level => (
                        <button
                          key={level}
                          onClick={() => setFilter(prev => ({ ...prev, energyEfficiencies: toggleEfficiencyFilter(level, prev.energyEfficiencies) }))}
                          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                            filter.energyEfficiencies.includes(level)
                              ? level === '1' 
                                ? 'bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-md hover:shadow-lg' 
                                : 'bg-primary-600 text-white shadow-md hover:shadow-lg'
                              : 'bg-surface-50 text-surface-600 hover:bg-surface-100 border border-surface-200'
                          }`}
                        >
                          {efficiencyNames[level]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="card p-4">
                    <h4 className="text-sm font-semibold text-surface-700 mb-3">变频/定频</h4>
                    <div className="flex flex-wrap gap-2">
                      {(['inverter', 'fixed'] as const).map(type => (
                        <button
                          key={type}
                          onClick={() => setFilter(prev => ({ ...prev, frequencyTypes: toggleFrequencyFilter(type, prev.frequencyTypes) }))}
                          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                            filter.frequencyTypes.includes(type)
                              ? 'bg-primary-600 text-white shadow-md hover:shadow-lg'
                              : 'bg-surface-50 text-surface-600 hover:bg-surface-100 border border-surface-200'
                          }`}
                        >
                          {frequencyNames[type]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="card p-4">
                    <h4 className="text-sm font-semibold text-surface-700 mb-3">智能功能</h4>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setFilter(prev => ({ ...prev, smartControl: !prev.smartControl }))}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                          filter.smartControl
                            ? 'bg-primary-600 text-white shadow-md hover:shadow-lg'
                            : 'bg-surface-50 text-surface-600 hover:bg-surface-100 border border-surface-200'
                        }`}
                      >
                        <Zap className="w-3.5 h-3.5" />
                        智能控制
                      </button>
                      <button
                        onClick={() => setFilter(prev => ({ ...prev, wifiEnabled: !prev.wifiEnabled }))}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                          filter.wifiEnabled
                            ? 'bg-primary-600 text-white shadow-md hover:shadow-lg'
                            : 'bg-surface-50 text-surface-600 hover:bg-surface-100 border border-surface-200'
                        }`}
                      >
                        <Wifi className="w-3.5 h-3.5" />
                        WIFI
                      </button>
                      <button
                        onClick={() => setFilter(prev => ({ ...prev, voiceControl: !prev.voiceControl }))}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                          filter.voiceControl
                            ? 'bg-primary-600 text-white shadow-md hover:shadow-lg'
                            : 'bg-surface-50 text-surface-600 hover:bg-surface-100 border border-surface-200'
                        }`}
                      >
                        <Mic className="w-3.5 h-3.5" />
                        语音控制
                      </button>
                      <button
                        onClick={() => setFilter(prev => ({ ...prev, autoClean: !prev.autoClean }))}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                          filter.autoClean
                            ? 'bg-primary-600 text-white shadow-md hover:shadow-lg'
                            : 'bg-surface-50 text-surface-600 hover:bg-surface-100 border border-surface-200'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        自清洁
                      </button>
                      <button
                        onClick={() => setFilter(prev => ({ ...prev, energySaving: !prev.energySaving }))}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                          filter.energySaving
                            ? 'bg-green-600 text-white shadow-md hover:shadow-lg'
                            : 'bg-surface-50 text-surface-600 hover:bg-surface-100 border border-surface-200'
                        }`}
                      >
                        <Leaf className="w-3.5 h-3.5" />
                        节能模式
                      </button>
                      <button
                        onClick={() => setFilter(prev => ({ ...prev, sleepMode: !prev.sleepMode }))}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                          filter.sleepMode
                            ? 'bg-indigo-600 text-white shadow-md hover:shadow-lg'
                            : 'bg-surface-50 text-surface-600 hover:bg-surface-100 border border-surface-200'
                        }`}
                      >
                        <Moon className="w-3.5 h-3.5" />
                        静音/睡眠
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-3 card p-4">
                    <h4 className="text-sm font-semibold text-surface-700 mb-3">预算区间</h4>
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-surface-500 text-sm">¥</span>
                        <input
                          type="number"
                          placeholder="最低"
                          value={filter.priceMin > 0 ? formatPrice(filter.priceMin) : ''}
                          onChange={(e) => setFilter(prev => ({ ...prev, priceMin: Number(e.target.value.replace(/,/g, '')) || 0 }))}
                          className="w-28 px-3 py-2 bg-surface-50 rounded-xl border border-surface-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-surface-800 font-medium text-sm"
                        />
                      </div>
                      <span className="text-surface-400">-</span>
                      <div className="flex items-center gap-2">
                        <span className="text-surface-500 text-sm">¥</span>
                        <input
                          type="number"
                          placeholder="最高"
                          value={filter.priceMax < 100000 ? formatPrice(filter.priceMax) : ''}
                          onChange={(e) => setFilter(prev => ({ ...prev, priceMax: Number(e.target.value.replace(/,/g, '')) || 100000 }))}
                          className="w-28 px-3 py-2 bg-surface-50 rounded-xl border border-surface-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-surface-800 font-medium text-sm"
                        />
                      </div>
                      <div className="flex flex-wrap gap-2 ml-4">
                        {pricePresets.map((preset, index) => (
                          <button
                            key={index}
                            onClick={() => applyPricePreset(preset.min, preset.max)}
                            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                              filter.priceMin === preset.min && filter.priceMax === preset.max
                                ? 'bg-primary-600 text-white shadow-md hover:shadow-lg'
                                : 'bg-surface-50 text-surface-600 hover:bg-surface-100 border border-surface-200'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={clearFilters}
                        className="ml-auto flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 font-medium group"
                      >
                        <X className="w-4 h-4" />
                        清除筛选
                      </button>
                    </div>
                  </div>

                  {selectedBrand && (
                    <div className="lg:col-span-3">
                      {(() => {
                        const brand = brands.find(b => b.id === selectedBrand);
                        if (!brand) return null;
                        return (
                          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-5 border border-primary-100">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                  <h4 className="text-lg font-bold text-surface-800">{brand.name}</h4>
                                  <span className="text-sm text-surface-500">{brand.nameEn}</span>
                                  <span className="px-2 py-0.5 bg-primary-100 text-primary-700 rounded-md text-xs font-medium">{brand.parentCompany}</span>
                                </div>
                                <p className="text-sm text-surface-600 mb-4">{brand.brandDescription}</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                                  <div className="bg-white rounded-xl p-4 shadow-sm">
                                    <div className="text-xs text-surface-500 mb-1">市场定位</div>
                                    <div className="text-sm font-semibold text-surface-700">{brand.marketPosition}</div>
                                  </div>
                                  <div className="bg-white rounded-xl p-4 shadow-sm">
                                    <div className="text-xs text-surface-500 mb-1">目标用户</div>
                                    <div className="text-sm font-semibold text-surface-700">{brand.targetAudience}</div>
                                  </div>
                                  <div className="bg-white rounded-xl p-4 shadow-sm">
                                    <div className="text-xs text-surface-500 mb-1">核心优势</div>
                                    <div className="text-sm text-surface-700">
                                      {brand.coreAdvantages.slice(0, 3).map((adv, i) => (
                                        <div key={i} className="flex items-center gap-1">
                                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                                          {adv}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                  <div className="bg-white rounded-xl p-4 shadow-sm">
                                    <div className="text-xs text-surface-500 mb-1">主要劣势</div>
                                    <div className="text-sm text-surface-700">
                                      {brand.mainDisadvantages.slice(0, 2).map((dis, i) => (
                                        <div key={i} className="flex items-center gap-1">
                                          <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                                          {dis}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-surface-100">
                                  <span className="text-sm text-surface-500">信誉评分: <span className="font-semibold text-primary-600">{brand.reputationScore}</span></span>
                                  <span className="text-sm text-surface-500">售后评分: <span className="font-semibold text-primary-600">{brand.afterSalesScore}</span></span>
                                  <span className="text-sm text-surface-500">用户评分: <span className="font-semibold text-primary-600">{brand.userRating}</span></span>
                                  <span className="text-sm text-surface-500">保修年限: <span className="font-semibold text-primary-600">{brand.warrantyYears}年</span></span>
                                </div>
                              </div>
                              <button
                                onClick={() => setSelectedBrand(null)}
                                className="p-2 hover:bg-surface-200 rounded-full transition-all"
                              >
                                <X className="w-5 h-5 text-surface-500" />
                              </button>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="card-elevated overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-primary-50 to-secondary-50/50 border-b border-surface-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-surface-600 text-sm">共 <span className="font-bold text-primary-600 text-lg">{sortedModels.length}</span> 款型号</span>
                  {filter.priceMin > 0 && (
                    <span className="px-3 py-1.5 bg-primary-100 text-primary-700 rounded-lg text-sm font-medium">
                      ¥{formatPrice(filter.priceMin)} - ¥{formatPrice(filter.priceMax)}
                    </span>
                  )}
                  {filter.brandIds.length > 0 && (
                    <span className="px-3 py-1.5 bg-primary-100 text-primary-700 rounded-lg text-sm font-medium">
                      {filter.brandIds.map(id => brands.find(b => b.id === id)?.name).join(', ')}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-surface-50">
                    <th className="px-5 py-4 text-left text-xs font-semibold text-surface-600 uppercase tracking-wider">品牌</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-surface-600 uppercase tracking-wider">型号</th>
                    <th className="px-5 py-4 text-center text-xs font-semibold text-surface-600 uppercase tracking-wider">
                      <button onClick={() => handleSort('pcapacity')} className="flex items-center justify-center gap-1 hover:text-primary-600 transition-colors">
                        匹数
                        {sortKey === 'pcapacity' ? (
                          sortOrder === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        ) : null}
                      </button>
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-semibold text-surface-600 uppercase tracking-wider">制冷量(W)</th>
                    <th className="px-5 py-4 text-center text-xs font-semibold text-surface-600 uppercase tracking-wider">能效</th>
                    <th className="px-5 py-4 text-center text-xs font-semibold text-surface-600 uppercase tracking-wider">变频</th>
                    <th className="px-5 py-4 text-center text-xs font-semibold text-surface-600 uppercase tracking-wider">噪音(dB)</th>
                    <th className="px-5 py-4 text-center text-xs font-semibold text-surface-600 uppercase tracking-wider">
                      <button onClick={() => handleSort('price')} className="flex items-center justify-center gap-1 hover:text-primary-600 transition-colors">
                        价格(元)
                        {sortKey === 'price' ? (
                          sortOrder === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        ) : null}
                      </button>
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-semibold text-surface-600 uppercase tracking-wider">适用面积</th>
                    <th className="px-5 py-4 text-center text-xs font-semibold text-surface-600 uppercase tracking-wider">功能</th>
                    <th className="px-5 py-4 text-center text-xs font-semibold text-surface-600 uppercase tracking-wider">详情</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-100">
                  {sortedModels.map((model, index) => (
                    <tr key={model.id} className={`hover:bg-primary-50/50 transition-all duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-surface-50/30'}`}>
                      <td className="px-5 py-4">
                        <div>
                          <div className="font-semibold text-surface-800">{model.brandName}</div>
                          <div className="text-xs text-surface-500">{typeNames[model.modelType]}</div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div>
                          <div className="font-medium text-surface-800">{model.series}</div>
                          <div className="text-xs text-surface-500 font-mono">{model.modelCode}</div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className="inline-flex items-center justify-center w-12 h-10 bg-gradient-to-br from-primary-100 to-primary-50 text-primary-700 rounded-xl font-bold">
                          {model.pcapacity}匹
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center font-semibold text-surface-700">
                        {model.coolingCapacity.toLocaleString()}
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-medium ${
                          model.energyEfficiency === '1' ? 'bg-gradient-to-r from-accent-100 to-accent-50 text-accent-700' :
                          model.energyEfficiency === '2' ? 'bg-surface-100 text-surface-600' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {efficiencyNames[model.energyEfficiency]}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-medium ${
                          model.frequencyType === 'inverter' ? 'bg-blue-100 text-blue-700' : 'bg-surface-100 text-surface-600'
                        }`}>
                          {frequencyNames[model.frequencyType]}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center text-surface-600">
                        <div className="text-sm font-medium">{model.noiseLevelIndoor}</div>
                        <div className="text-xs text-surface-400">{model.noiseLevelOutdoor}室外</div>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <div className="font-bold text-primary-600 text-lg">
                          ¥{formatPrice(model.priceRange.min)}
                        </div>
                        <div className="text-xs text-surface-400">~ ¥{formatPrice(model.priceRange.max)}</div>
                      </td>
                      <td className="px-5 py-4 text-center text-surface-600 font-medium">
                        {model.applicableArea.min}-{model.applicableArea.max}m²
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-1.5 justify-center">
                          {model.smartControl && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-primary-50 text-primary-600 rounded-md text-xs font-medium">
                              <Zap className="w-3 h-3" />智能
                            </span>
                          )}
                          {model.wifiEnabled && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-xs font-medium">
                              <Wifi className="w-3 h-3" />WIFI
                            </span>
                          )}
                          {model.voiceControl && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-purple-50 text-purple-600 rounded-md text-xs font-medium">
                              <Mic className="w-3 h-3" />语音
                            </span>
                          )}
                          {model.autoClean && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-cyan-50 text-cyan-600 rounded-md text-xs font-medium">
                              <Sparkles className="w-3 h-3" />自清洁
                            </span>
                          )}
                          {model.energySavingMode && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-600 rounded-md text-xs font-medium">
                              <Leaf className="w-3 h-3" />节能
                            </span>
                          )}
                          {model.sleepMode && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-md text-xs font-medium">
                              <Moon className="w-3 h-3" />静音
                            </span>
                          )}
                          {model.dehumidification && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-teal-50 text-teal-600 rounded-md text-xs font-medium">
                              <Droplets className="w-3 h-3" />除湿
                            </span>
                          )}
                          {model.quickCool && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-xs font-medium">
                              <Snowflake className="w-3 h-3" />快冷
                            </span>
                          )}
                          {model.quickHeat && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-orange-50 text-orange-600 rounded-md text-xs font-medium">
                              <Flame className="w-3 h-3" />快热
                            </span>
                          )}
                          {model.appControl && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-pink-50 text-pink-600 rounded-md text-xs font-medium">
                              <Smartphone className="w-3 h-3" />APP
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <button
                          onClick={() => setSelectedModel(selectedModel === model.id ? null : model.id)}
                          className="flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-primary-600 bg-primary-50 rounded-xl hover:bg-primary-100 transition-all duration-200"
                        >
                          {selectedModel === model.id ? '收起' : '查看'}
                          {selectedModel === model.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {sortedModels.length === 0 && (
                <div className="px-6 py-20 text-center">
                  <div className="w-20 h-20 bg-surface-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <Search className="w-10 h-10 text-surface-400" />
                  </div>
                  <p className="text-surface-500 font-semibold text-lg">没有找到匹配的型号</p>
                  <p className="text-sm text-surface-400 mt-2">请调整筛选条件</p>
                  <button
                    onClick={clearFilters}
                    className="mt-5 px-6 py-2.5 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-all"
                  >
                    清除所有筛选
                  </button>
                </div>
              )}
            </div>

            {selectedModel && (
              <div className="px-6 py-5 bg-surface-50 border-t border-surface-100 animate-slide-up-fast">
                {(() => {
                  const model = acModels.find(m => m.id === selectedModel);
                  if (!model) return null;
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="card-elevated">
                        <h5 className="text-sm font-semibold text-surface-700 mb-3 flex items-center gap-2">
                          <Info className="w-4 h-4 text-primary-500" />
                          产品信息
                        </h5>
                        <div className="space-y-2 text-sm">
                          <p><span className="text-surface-500">品牌：</span><span className="font-medium text-surface-800">{model.brandName}</span></p>
                          <p><span className="text-surface-500">系列：</span><span className="font-medium text-surface-800">{model.series}</span></p>
                          <p><span className="text-surface-500">型号：</span><span className="font-mono text-surface-800">{model.modelCode}</span></p>
                          <p><span className="text-surface-500">类型：</span><span className="font-medium text-surface-800">{typeNames[model.modelType]}</span></p>
                          <p><span className="text-surface-500">上市年份：</span><span className="font-medium text-surface-800">{model.releaseYear}</span></p>
                        </div>
                      </div>
                      <div className="card-elevated">
                        <h5 className="text-sm font-semibold text-surface-700 mb-3 flex items-center gap-2">
                          <Zap className="w-4 h-4 text-primary-500" />
                          核心参数
                        </h5>
                        <div className="space-y-2 text-sm">
                          <p><span className="text-surface-500">匹数：</span><span className="font-bold text-primary-600">{model.pcapacity}匹</span></p>
                          <p><span className="text-surface-500">制冷量：</span><span className="font-medium text-surface-800">{model.coolingCapacity}W</span></p>
                          <p><span className="text-surface-500">制热量：</span><span className="font-medium text-surface-800">{model.heatingCapacity}W</span></p>
                          <p><span className="text-surface-500">SEER：</span><span className="font-medium text-surface-800">{model.seer}</span></p>
                          <p><span className="text-surface-500">COP：</span><span className="font-medium text-surface-800">{model.cop}</span></p>
                          <p><span className="text-surface-500">能效等级：</span><span className="font-medium text-surface-800">{efficiencyNames[model.energyEfficiency]}</span></p>
                        </div>
                      </div>
                      <div className="card-elevated">
                        <h5 className="text-sm font-semibold text-surface-700 mb-3 flex items-center gap-2">
                          <Volume2 className="w-4 h-4 text-primary-500" />
                          功率与噪音
                        </h5>
                        <div className="space-y-2 text-sm">
                          <p><span className="text-surface-500">制冷输入功率：</span><span className="font-medium text-surface-800">{model.powerInputCooling}W</span></p>
                          <p><span className="text-surface-500">制热输入功率：</span><span className="font-medium text-surface-800">{model.powerInputHeating}W</span></p>
                          <p><span className="text-surface-500">室内噪音：</span><span className="font-medium text-surface-800">{model.noiseLevelIndoor}dB</span></p>
                          <p><span className="text-surface-500">室外噪音：</span><span className="font-medium text-surface-800">{model.noiseLevelOutdoor}dB</span></p>
                          <p><span className="text-surface-500">适用面积：</span><span className="font-medium text-surface-800">{model.applicableArea.min}-{model.applicableArea.max}m²</span></p>
                        </div>
                      </div>
                      <div className="card-elevated">
                        <h5 className="text-sm font-semibold text-surface-700 mb-3 flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-primary-500" />
                          功能特点
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {model.specialFeatures.map((feature, idx) => (
                            <span key={idx} className="px-2.5 py-1 bg-surface-100 text-surface-600 rounded-md text-xs font-medium">
                              {feature}
                            </span>
                          ))}
                        </div>
                        <div className="mt-4 pt-4 border-t border-surface-100">
                          <p className="text-sm"><span className="text-surface-500">价格区间：</span><span className="font-bold text-primary-600 text-lg">¥{formatPrice(model.priceRange.min)} - ¥{formatPrice(model.priceRange.max)}</span></p>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </main>

      {showReport && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-strong">
            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-100">
              <h3 className="text-lg font-bold text-surface-800">数据报告</h3>
              <button onClick={() => setShowReport(false)} className="p-2 hover:bg-surface-100 rounded-full transition-all">
                <X className="w-5 h-5 text-surface-500" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(80vh-80px)] scrollbar-thin">
              <div className="mb-6">
                <h4 className="font-semibold text-surface-700 mb-2">版本信息</h4>
                <pre className="bg-surface-50 p-4 rounded-xl text-sm text-surface-600 whitespace-pre-wrap font-mono"></pre>
              </div>
              <div>
                <h4 className="font-semibold text-surface-700 mb-2">数据验证</h4>
                <pre className="bg-surface-50 p-4 rounded-xl text-sm text-surface-600 whitespace-pre-wrap font-mono"></pre>
              </div>
            </div>
          </div>
        </div>
      )}

      <BrandDetailModal
        brand={detailBrand}
        onClose={() => setDetailBrand(null)}
      />

      <Footer />
    </div>
  );
}