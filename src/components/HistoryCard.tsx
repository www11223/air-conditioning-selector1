import { Clock, MapPin, Thermometer, Trash2, Eye } from 'lucide-react';
import { HistoryItem } from '@/types';

interface HistoryCardProps {
  item: HistoryItem;
  onView: (id: string) => void;
  onDelete: (id: string) => void;
}

export function HistoryCard({ item, onView, onDelete }: HistoryCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };
  
  return (
    <div className="bg-white rounded-2xl p-4 shadow-soft border border-surface-100 card-hover group">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-surface-800 text-base">{item.houseName || '未命名房屋'}</h3>
          <div className="flex items-center gap-3 mt-1.5">
            <span className="flex items-center gap-1.5 text-sm text-surface-500">
              <MapPin className="w-3.5 h-3.5 text-primary-400" />
              {item.city || '未选择城市'}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-surface-500">
              <Clock className="w-3.5 h-3.5 text-primary-400" />
              {formatDate(item.createdAt)}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => onView(item.id)}
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary-50 text-primary-600 hover:bg-primary-100 hover:text-primary-700 transition-all-smooth"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(item.id)}
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600 transition-all-smooth"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="flex items-center gap-4 pt-3 border-t border-surface-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary-50 flex items-center justify-center">
            <Thermometer className="w-4 h-4 text-primary-500" />
          </div>
          <div>
            <span className="text-xs text-surface-400">制冷负荷</span>
            <span className="block font-semibold text-primary-600 text-sm">{item.totalCoolingLoad}W</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-warning-50 flex items-center justify-center">
            <Thermometer className="w-4 h-4 text-warning-500" />
          </div>
          <div>
            <span className="text-xs text-surface-400">制热负荷</span>
            <span className="block font-semibold text-warning-500 text-sm">{item.totalHeatingLoad}W</span>
          </div>
        </div>
      </div>
    </div>
  );
}
