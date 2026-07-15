import { X, Sun, Edit3 } from 'lucide-react';
import { Room as RoomType } from '@/types';
import { RoomViewSwitcher } from './RoomViewSwitcher';

interface RoomCardProps {
  room: RoomType;
  onEdit: (room: RoomType) => void;
  onDelete: (id: string) => void;
}

const orientationLabels: Record<string, string> = {
  north: '北',
  south: '南',
  east: '东',
  west: '西',
  northeast: '东北',
  northwest: '西北',
  southeast: '东南',
  southwest: '西南',
};

export function RoomCard({ room, onEdit, onDelete }: RoomCardProps) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-soft border border-surface-100 card-hover group overflow-hidden">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-sm">{room.name.charAt(0)}</span>
          </div>
          <div>
            <h3 className="font-semibold text-surface-800 text-lg">{room.name}</h3>
            <p className="text-xs text-surface-400 flex items-center gap-1">
              <span>{room.area}m²</span>
              <span className="w-1 h-1 bg-surface-300 rounded-full" />
              <span>{orientationLabels[room.orientation]}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => onEdit(room)}
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary-50 text-primary-600 hover:bg-primary-100 hover:text-primary-700 transition-all"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(room.id)}
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="mb-3">
        <RoomViewSwitcher room={room} modelType="wall" showAcPosition={false} />
      </div>
      
      <div className="flex items-center justify-between pt-3 border-t border-surface-100">
        <div className="flex items-center gap-4">
          <div className="text-center">
            <p className="text-xs text-surface-400">面积</p>
            <p className="text-sm font-semibold text-surface-700">{room.area}m²</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-surface-400">朝向</p>
            <p className="text-sm font-semibold text-surface-700">{orientationLabels[room.orientation]}</p>
          </div>
        </div>
        {room.hasWestSun && (
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-warning-50 rounded-lg">
            <Sun className="w-4 h-4 text-warning-500" />
            <span className="text-xs font-medium text-warning-600">西晒 {room.westSunArea}m²</span>
          </div>
        )}
      </div>
    </div>
  );
}
