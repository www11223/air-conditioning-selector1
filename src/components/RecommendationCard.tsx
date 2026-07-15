import { Check, TrendingUp, DollarSign, Thermometer } from 'lucide-react';
import { Recommendation } from '@/types';

interface RecommendationCardProps {
  recommendation: Recommendation;
}

export function RecommendationCard({ recommendation }: RecommendationCardProps) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-soft border border-surface-100 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-surface-800 text-lg">{recommendation.roomName}</h3>
          <p className="text-sm text-surface-500">{recommendation.modelType}</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
            {recommendation.pcapacity}
          </p>
          <p className="text-xs text-surface-400">匹</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-primary-50 rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Thermometer className="w-4 h-4 text-primary-500" />
            <span className="text-xs text-primary-500 font-medium">制冷量</span>
          </div>
          <p className="text-lg font-semibold text-primary-700">{recommendation.coolingCapacity}W</p>
        </div>
        <div className="bg-warning-50 rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Thermometer className="w-4 h-4 text-warning-500" />
            <span className="text-xs text-warning-500 font-medium">制热量</span>
          </div>
          <p className="text-lg font-semibold text-warning-600">{recommendation.heatingCapacity}W</p>
        </div>
        <div className="bg-accent-50 rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Check className="w-4 h-4 text-accent-500" />
            <span className="text-xs text-accent-500 font-medium">能效等级</span>
          </div>
          <p className="text-lg font-semibold text-accent-700">{recommendation.energyEfficiency}</p>
        </div>
        <div className="bg-secondary-50 rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <TrendingUp className="w-4 h-4 text-secondary-500" />
            <span className="text-xs text-secondary-500 font-medium">年耗电量</span>
          </div>
          <p className="text-lg font-semibold text-secondary-700">{recommendation.estimatedAnnualPower}度</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between pt-4 border-t border-surface-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-surface-100 flex items-center justify-center">
            <DollarSign className="w-4 h-4 text-surface-500" />
          </div>
          <span className="text-sm text-surface-500">预估价格</span>
        </div>
        <span className="text-xl font-bold text-surface-800">
          ¥{recommendation.estimatedPrice.min.toLocaleString()} - ¥{recommendation.estimatedPrice.max.toLocaleString()}
        </span>
      </div>
      
      <div className="mt-4 flex items-center gap-3">
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-50 rounded-lg">
          <Check className="w-4 h-4 text-accent-500" />
          <span className="text-sm font-medium text-accent-600">一级能效更省电</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-50 rounded-lg">
          <TrendingUp className="w-4 h-4 text-primary-500" />
          <span className="text-sm font-medium text-primary-600">匹数匹配精准</span>
        </div>
      </div>
    </div>
  );
}
