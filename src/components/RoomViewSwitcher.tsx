import { useState } from 'react';
import { Room as RoomType } from '@/types';
import { RoomPerspectiveView, PerspectiveAngle } from './RoomPerspectiveView';

interface RoomViewSwitcherProps {
  room: RoomType;
  modelType?: 'wall' | 'floor' | 'central';
  showAcPosition?: boolean;
}

const perspectives: { value: PerspectiveAngle; label: string }[] = [
  { value: 'top', label: '俯视图' },
  { value: 'ne', label: '东南角' },
  { value: 'nw', label: '西南角' },
  { value: 'se', label: '东北角' },
  { value: 'sw', label: '西北角' },
];

export function RoomViewSwitcher({ room, modelType = 'wall', showAcPosition = true }: RoomViewSwitcherProps) {
  const [currentAngle, setCurrentAngle] = useState<PerspectiveAngle>('top');
  
  return (
    <div className="bg-surface-50 rounded-xl overflow-hidden">
      <div className="flex border-b border-surface-200">
        {perspectives.map((perspective) => (
          <button
            key={perspective.value}
            onClick={() => setCurrentAngle(perspective.value)}
            className={`flex-1 px-3 py-2.5 text-xs font-medium transition-all ${
              currentAngle === perspective.value
                ? 'bg-white text-primary-600 border-b-2 border-primary-500 shadow-sm'
                : 'text-surface-500 hover:text-surface-700 hover:bg-surface-100'
            }`}
          >
            {perspective.label}
          </button>
        ))}
      </div>
      
      <div className="p-3">
        <RoomPerspectiveView
          room={room}
          modelType={modelType}
          angle={currentAngle}
          showLegend={currentAngle === 'top'}
          showAcPosition={showAcPosition}
        />
      </div>
    </div>
  );
}
