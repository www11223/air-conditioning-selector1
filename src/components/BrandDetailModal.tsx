import { X, Star, Shield, Clock, Globe, Award, ThumbsUp, ThumbsDown, Building2 } from 'lucide-react';
import { AirConditionerBrand } from '@/types';

interface BrandDetailModalProps {
  brand: AirConditionerBrand | null;
  onClose: () => void;
}

export function BrandDetailModal({ brand, onClose }: BrandDetailModalProps) {
  if (!brand) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in-fast"
      onClick={handleOverlayClick}
    >
      <div className="absolute inset-0 bg-surface-900/50 backdrop-blur-sm" />
      
      <div className="relative bg-white rounded-3xl shadow-strong w-full max-w-lg max-h-[90vh] overflow-hidden animate-scale-in">
        <div className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 p-6">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-400/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all z-10"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-white">{brand.name}</h2>
                <p className="text-white/70 text-sm mt-1">{brand.nameEn}</p>
              </div>
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-xl px-3 py-1.5">
                <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                <span className="text-white font-semibold">{brand.userRating}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white">
                <Building2 className="w-3 h-3 inline mr-1" />
                {brand.parentCompany}
              </span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white">
                <Globe className="w-3 h-3 inline mr-1" />
                {brand.origin}
              </span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white">
                <Clock className="w-3 h-3 inline mr-1" />
                创立于 {brand.foundedYear}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          <div className="mb-6">
            <h3 className="text-base font-semibold text-surface-800 mb-2 flex items-center gap-2">
              <Award className="w-5 h-5 text-primary-500" />
              品牌介绍
            </h3>
            <p className="text-sm text-surface-600 leading-relaxed">{brand.brandDescription}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-primary-50 rounded-2xl p-4">
              <h4 className="text-xs font-semibold text-primary-700 mb-3 flex items-center gap-2">
                <ThumbsUp className="w-4 h-4" />
                核心优点
              </h4>
              <ul className="space-y-2">
                {brand.coreAdvantages.map((advantage, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-primary-800">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5 shrink-0" />
                    {advantage}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-danger-50 rounded-2xl p-4">
              <h4 className="text-xs font-semibold text-danger-700 mb-3 flex items-center gap-2">
                <ThumbsDown className="w-4 h-4" />
                主要缺点
              </h4>
              <ul className="space-y-2">
                {brand.mainDisadvantages.map((disadvantage, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-danger-800">
                    <span className="w-1.5 h-1.5 bg-danger-500 rounded-full mt-1.5 shrink-0" />
                    {disadvantage}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-base font-semibold text-surface-800 mb-3">品牌定位</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-surface-50 rounded-xl p-3">
                <div className="text-xs text-surface-500 mb-1">市场定位</div>
                <div className="text-sm font-medium text-surface-700">{brand.marketPosition}</div>
              </div>
              <div className="bg-surface-50 rounded-xl p-3">
                <div className="text-xs text-surface-500 mb-1">目标用户</div>
                <div className="text-sm font-medium text-surface-700">{brand.targetAudience}</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-surface-50 to-surface-100/50 rounded-2xl p-4">
            <h3 className="text-base font-semibold text-surface-800 mb-3 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary-500" />
              品牌评分
            </h3>
            <div className="grid grid-cols-4 gap-3">
              <div className="text-center">
                <div className="text-xl font-bold text-primary-600">{brand.reputationScore}</div>
                <div className="text-xs text-surface-500">信誉评分</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-primary-600">{brand.afterSalesScore}</div>
                <div className="text-xs text-surface-500">售后评分</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-primary-600">{brand.serviceNetwork}</div>
                <div className="text-xs text-surface-500">服务网点</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-primary-600">{brand.warrantyYears}年</div>
                <div className="text-xs text-surface-500">保修年限</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
