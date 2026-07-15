import { Thermometer, Zap, Maximize2, Wind } from 'lucide-react';
import { RoomLoad, Room } from '@/types';
import { RoomViewSwitcher } from './RoomViewSwitcher';

interface ResultCardProps {
  roomLoad: RoomLoad;
  room?: Room;
}

const modelLabels: Record<string, string> = {
  wall: '挂机',
  floor: '柜机',
  central: '中央空调',
};

const modelColors: Record<string, { bg: string; text: string; gradient: string }> = {
  wall: { bg: 'bg-blue-100', text: 'text-blue-600', gradient: 'from-blue-50 to-blue-100/50' },
  floor: { bg: 'bg-green-100', text: 'text-green-600', gradient: 'from-green-50 to-green-100/50' },
  central: { bg: 'bg-purple-100', text: 'text-purple-600', gradient: 'from-purple-50 to-purple-100/50' },
};

export function ResultCard({ roomLoad, room }: ResultCardProps) {
  const modelColor = modelColors[roomLoad.recommendedModel];
  const coolingCapacity = roomLoad.recommendedPcapacity * 2500;
  
  return (
    <div className="bg-white rounded-2xl p-5 shadow-soft border border-surface-100 card-hover overflow-hidden">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${modelColor.gradient} flex items-center justify-center shadow-md`}>
            <Wind className={`w-6 h-6 ${modelColor.text}`} />
          </div>
          <div>
            <h3 className="font-semibold text-surface-800 text-lg">{roomLoad.roomName}</h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`px-2.5 py-1 ${modelColor.bg} ${modelColor.text} rounded-full text-xs font-semibold`}>
                {modelLabels[roomLoad.recommendedModel]}
              </span>
              <span className="text-xs text-surface-400">{roomLoad.area}m²</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-primary-600">{roomLoad.recommendedPcapacity}</p>
          <p className="text-xs text-surface-400">推荐匹数</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gradient-to-br from-primary-50 to-primary-100/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-primary-200/50 flex items-center justify-center">
              <Thermometer className="w-4 h-4 text-primary-600" />
            </div>
            <span className="text-xs text-primary-500 font-medium">制冷负荷</span>
          </div>
          <p className="text-2xl font-bold text-primary-700">{roomLoad.coolingLoad}</p>
          <p className="text-xs text-primary-400">W</p>
        </div>
        
        <div className="bg-gradient-to-br from-warning-50 to-warning-100/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-warning-200/50 flex items-center justify-center">
              <Thermometer className="w-4 h-4 text-warning-500" />
            </div>
            <span className="text-xs text-warning-500 font-medium">制热负荷</span>
          </div>
          <p className="text-2xl font-bold text-warning-600">{roomLoad.heatingLoad}</p>
          <p className="text-xs text-warning-400">W</p>
        </div>
        
        <div className="bg-gradient-to-br from-accent-50 to-accent-100/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-accent-200/50 flex items-center justify-center">
              <Zap className="w-4 h-4 text-accent-600" />
            </div>
            <span className="text-xs text-accent-500 font-medium">制冷量</span>
          </div>
          <p className="text-2xl font-bold text-accent-700">{coolingCapacity}</p>
          <p className="text-xs text-accent-400">W</p>
        </div>
        
        <div className="bg-gradient-to-br from-surface-50 to-surface-100/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-surface-200/50 flex items-center justify-center">
              <Maximize2 className="w-4 h-4 text-surface-500" />
            </div>
            <span className="text-xs text-surface-400 font-medium">房间面积</span>
          </div>
          <p className="text-2xl font-bold text-surface-700">{roomLoad.area}</p>
          <p className="text-xs text-surface-400">m²</p>
        </div>
      </div>
      
      {room && (
        <div className="pt-4 border-t border-surface-100">
          <RoomViewSwitcher room={room} modelType={roomLoad.recommendedModel} showAcPosition={true} />
        </div>
      )}
      
      <div className="flex items-center justify-between pt-4 border-t border-surface-100 bg-surface-50/50 -mx-5 -mb-5 px-5 py-3">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-xs text-surface-500">负荷匹配度: 良好</span>
        </div>
        <span className="text-sm font-semibold text-primary-600">
          适用面积: {(roomLoad.recommendedPcapacity * 8).toFixed(0)} - {(roomLoad.recommendedPcapacity * 15).toFixed(0)}m²
        </span>
      </div>
    </div>
  );
}
