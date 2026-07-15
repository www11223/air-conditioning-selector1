import { Room as RoomType } from '@/types';

type PerspectiveAngle = 'top' | 'ne' | 'nw' | 'se' | 'sw';

interface RoomPerspectiveViewProps {
  room: RoomType;
  modelType?: 'wall' | 'floor' | 'central';
  angle?: PerspectiveAngle;
  showLegend?: boolean;
  showAcPosition?: boolean;
}

const perspectiveConfig: Record<PerspectiveAngle, { name: string; rotate: number; skewX: number; skewY: number; offsetX: number; offsetY: number }> = {
  top: { name: '俯视图', rotate: 0, skewX: 0, skewY: 0, offsetX: 0, offsetY: 0 },
  ne: { name: '东北角', rotate: 0, skewX: -30, skewY: -30, offsetX: 0, offsetY: 0 },
  nw: { name: '西北角', rotate: 0, skewX: 30, skewY: -30, offsetX: 0, offsetY: 0 },
  se: { name: '东南角', rotate: 0, skewX: -30, skewY: 30, offsetX: 0, offsetY: 0 },
  sw: { name: '西南角', rotate: 0, skewX: 30, skewY: 30, offsetX: 0, offsetY: 0 },
};

const orientationDoors: Record<string, { wall: 'north' | 'south' | 'east' | 'west' }> = {
  north: { wall: 'south' },
  south: { wall: 'north' },
  east: { wall: 'west' },
  west: { wall: 'east' },
  northeast: { wall: 'south' },
  northwest: { wall: 'south' },
  southeast: { wall: 'north' },
  southwest: { wall: 'north' },
};

const orientationWindows: Record<string, { wall: 'north' | 'south' | 'east' | 'west' }> = {
  north: { wall: 'north' },
  south: { wall: 'south' },
  east: { wall: 'east' },
  west: { wall: 'west' },
  northeast: { wall: 'north' },
  northwest: { wall: 'west' },
  southeast: { wall: 'south' },
  southwest: { wall: 'west' },
};

export function RoomPerspectiveView({ 
  room, 
  modelType = 'wall', 
  angle = 'top', 
  showLegend = true, 
  showAcPosition = true 
}: RoomPerspectiveViewProps) {
  const config = perspectiveConfig[angle];
  const dimensionRatio = Math.sqrt(room.area);
  const width = Math.min(80, dimensionRatio * 5);
  const height = Math.min(80, (room.area / dimensionRatio) * 5);
  const depth = 30;
  const viewBoxSize = 160;
  
  const cx = viewBoxSize / 2;
  const cy = viewBoxSize / 2;
  
  const getAcPosition = () => {
    switch (modelType) {
      case 'wall':
        if (room.orientation === 'north' || room.orientation.includes('north')) {
          return { x: cx, y: cy - height / 2 + 10, type: 'wall' };
        } else if (room.orientation === 'south' || room.orientation.includes('south')) {
          return { x: cx, y: cy + height / 2 - 10, type: 'wall' };
        } else if (room.orientation === 'east') {
          return { x: cx + width / 2 - 10, y: cy, type: 'wall' };
        } else {
          return { x: cx - width / 2 + 10, y: cy, type: 'wall' };
        }
      case 'floor':
        return { x: cx + width / 2 - 15, y: cy + height / 2 - 15, type: 'floor' };
      case 'central':
        return { x: cx, y: cy, type: 'central' };
      default:
        return { x: cx, y: cy - height / 2 + 10, type: 'wall' };
    }
  };
  
  const acPos = getAcPosition();
  const coverageRadius = Math.min(width, height) * 0.3;
  
  const doorWall = orientationDoors[room.orientation].wall;
  const windowWall = orientationWindows[room.orientation].wall;
  
  const getDoorPosition = () => {
    switch (doorWall) {
      case 'north': return { x: cx, y: cy - height / 2, width: 20, height: 8 };
      case 'south': return { x: cx, y: cy + height / 2 - 8, width: 20, height: 8 };
      case 'east': return { x: cx + width / 2 - 8, y: cy, width: 8, height: 20 };
      case 'west': return { x: cx - width / 2, y: cy, width: 8, height: 20 };
    }
  };
  
  const getWindowPosition = () => {
    switch (windowWall) {
      case 'north': return { x: cx + 15, y: cy - height / 2, width: 15, height: 5 };
      case 'south': return { x: cx - 15, y: cy + height / 2 - 5, width: 15, height: 5 };
      case 'east': return { x: cx + width / 2 - 5, y: cy + 10, width: 5, height: 15 };
      case 'west': return { x: cx - width / 2, y: cy - 10, width: 5, height: 15 };
    }
  };
  
  const doorPos = getDoorPosition();
  const windowPos = getWindowPosition();
  
  const isIsometric = angle !== 'top';
  
  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        className="w-full h-64 rounded-xl"
        style={{ backgroundColor: '#f1f5f9' }}
      >
        <defs>
          <linearGradient id="floorGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
          <linearGradient id="wallGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
          <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="acGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          <filter id="perspectiveShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="3" dy="3" stdDeviation="3" floodOpacity="0.15" />
          </filter>
        </defs>
        
        <g transform={`translate(${cx}, ${cy}) rotate(${config.rotate}) skewX(${config.skewX}) skewY(${config.skewY})`}>
          {isIsometric && (
            <>
              <rect
                x={-width / 2}
                y={-height / 2}
                width={width}
                height={height}
                fill="url(#floorGradient)"
                stroke="#94a3b8"
                strokeWidth="1.5"
                rx="4"
                filter="url(#perspectiveShadow)"
              />
              
              <rect
                x={-width / 2}
                y={-height / 2 - depth}
                width={width}
                height={depth}
                fill="url(#wallGradient)"
                stroke="#94a3b8"
                strokeWidth="1.5"
                opacity="0.8"
              />
              
              <rect
                x={width / 2}
                y={-height / 2 - depth}
                width={depth}
                height={height + depth}
                fill="#cbd5e1"
                stroke="#94a3b8"
                strokeWidth="1.5"
                opacity="0.6"
              />
              
              {doorWall === 'north' && (
                <>
                  <rect
                    x={-10}
                    y={-height / 2 - depth}
                    width={20}
                    height={depth}
                    fill="#78716c"
                    stroke="#57534e"
                    strokeWidth="1"
                  />
                  <rect
                    x={-8}
                    y={-height / 2 - depth + 2}
                    width={16}
                    height={depth - 4}
                    fill="#a8a29e"
                  />
                </>
              )}
              
              {doorWall === 'south' && (
                <>
                  <rect
                    x={-10}
                    y={height / 2 - depth}
                    width={20}
                    height={depth}
                    fill="#78716c"
                    stroke="#57534e"
                    strokeWidth="1"
                  />
                  <rect
                    x={-8}
                    y={height / 2 - depth + 2}
                    width={16}
                    height={depth - 4}
                    fill="#a8a29e"
                  />
                </>
              )}
              
              {doorWall === 'east' && (
                <>
                  <rect
                    x={width / 2}
                    y={-10}
                    width={depth}
                    height={20}
                    fill="#78716c"
                    stroke="#57534e"
                    strokeWidth="1"
                  />
                  <rect
                    x={width / 2 + 2}
                    y={-8}
                    width={depth - 4}
                    height={16}
                    fill="#a8a29e"
                  />
                </>
              )}
              
              {doorWall === 'west' && (
                <>
                  <rect
                    x={-width / 2}
                    y={-10}
                    width={depth}
                    height={20}
                    fill="#78716c"
                    stroke="#57534e"
                    strokeWidth="1"
                  />
                  <rect
                    x={-width / 2 + 2}
                    y={-8}
                    width={depth - 4}
                    height={16}
                    fill="#a8a29e"
                  />
                </>
              )}
              
              {windowWall === 'north' && (
                <>
                  <rect
                    x={15}
                    y={-height / 2 - depth}
                    width={15}
                    height={depth * 0.6}
                    fill="#bae6fd"
                    stroke="#0ea5e9"
                    strokeWidth="1"
                  />
                  <line x1={22.5} y1={-height / 2 - depth} x2={22.5} y2={-height / 2 - depth * 0.4} stroke="#0ea5e9" strokeWidth="1" />
                  <line x1={15} y1={-height / 2 - depth * 0.7} x2={30} y2={-height / 2 - depth * 0.7} stroke="#0ea5e9" strokeWidth="1" />
                </>
              )}
              
              {windowWall === 'south' && (
                <>
                  <rect
                    x={-30}
                    y={height / 2 - depth}
                    width={15}
                    height={depth * 0.6}
                    fill="#bae6fd"
                    stroke="#0ea5e9"
                    strokeWidth="1"
                  />
                  <line x1={-22.5} y1={height / 2 - depth} x2={-22.5} y2={height / 2 - depth * 0.4} stroke="#0ea5e9" strokeWidth="1" />
                  <line x1={-30} y1={height / 2 - depth * 0.7} x2={-15} y2={height / 2 - depth * 0.7} stroke="#0ea5e9" strokeWidth="1" />
                </>
              )}
              
              {windowWall === 'east' && (
                <>
                  <rect
                    x={width / 2}
                    y={10}
                    width={depth * 0.6}
                    height={15}
                    fill="#bae6fd"
                    stroke="#0ea5e9"
                    strokeWidth="1"
                  />
                  <line x1={width / 2} y1={17.5} x2={width / 2 + depth * 0.6} y2={17.5} stroke="#0ea5e9" strokeWidth="1" />
                  <line x1={width / 2 + depth * 0.3} y1={10} x2={width / 2 + depth * 0.3} y2={25} stroke="#0ea5e9" strokeWidth="1" />
                </>
              )}
              
              {windowWall === 'west' && (
                <>
                  <rect
                    x={-width / 2}
                    y={-25}
                    width={depth * 0.6}
                    height={15}
                    fill="#bae6fd"
                    stroke="#0ea5e9"
                    strokeWidth="1"
                  />
                  <line x1={-width / 2} y1={-17.5} x2={-width / 2 + depth * 0.6} y2={-17.5} stroke="#0ea5e9" strokeWidth="1" />
                  <line x1={-width / 2 + depth * 0.3} y1={-25} x2={-width / 2 + depth * 0.3} y2={-10} stroke="#0ea5e9" strokeWidth="1" />
                </>
              )}
            </>
          )}
          
          {!isIsometric && (
            <>
              {room.hasWestSun && (
                <rect
                  x={-width / 2}
                  y={-height / 2}
                  width={width * 0.3}
                  height={height}
                  fill="url(#sunGradient)"
                  rx="4"
                />
              )}
              
              <rect
                x={-width / 2}
                y={-height / 2}
                width={width}
                height={height}
                fill="url(#floorGradient)"
                stroke="#94a3b8"
                strokeWidth="1.5"
                rx="4"
                filter="url(#perspectiveShadow)"
              />
            </>
          )}
          
          {!isIsometric && (
            <>
              <rect
                x={doorPos.x - cx - doorPos.width / 2}
                y={doorPos.y - cy - doorPos.height / 2}
                width={doorPos.width}
                height={doorPos.height}
                fill="#78716c"
                stroke="#57534e"
                strokeWidth="1"
                rx="2"
              />
              <rect
                x={doorPos.x - cx - doorPos.width / 2 + 2}
                y={doorPos.y - cy - doorPos.height / 2 + 2}
                width={doorPos.width - 4}
                height={doorPos.height - 4}
                fill="#a8a29e"
                rx="1"
              />
              
              <rect
                x={windowPos.x - cx - windowPos.width / 2}
                y={windowPos.y - cy - windowPos.height / 2}
                width={windowPos.width}
                height={windowPos.height}
                fill="#bae6fd"
                stroke="#0ea5e9"
                strokeWidth="1"
                rx="1"
              />
              <line
                x1={windowPos.x - cx}
                y1={windowPos.y - cy - windowPos.height / 2}
                x2={windowPos.x - cx}
                y2={windowPos.y - cy + windowPos.height / 2}
                stroke="#0ea5e9"
                strokeWidth="1"
              />
              <line
                x1={windowPos.x - cx - windowPos.width / 2}
                y1={windowPos.y - cy}
                x2={windowPos.x - cx + windowPos.width / 2}
                y2={windowPos.y - cy}
                stroke="#0ea5e9"
                strokeWidth="1"
              />
            </>
          )}
          
          {isIsometric && (
            <>
              <rect
                x={-width / 2 + 10}
                y={-height / 2 + 10}
                width={width * 0.35}
                height={height * 0.25}
                fill="#f5f5f5"
                stroke="#d4d4d4"
                strokeWidth="1"
                rx="3"
              />
              <rect
                x={-width / 2 + 14}
                y={-height / 2 + 14}
                width={width * 0.28}
                height={height * 0.15}
                fill="#e5e5e5"
                rx="2"
              />
              
              <rect
                x={width / 2 - width * 0.35 - 10}
                y={-height / 2 + 10}
                width={width * 0.3}
                height={height * 0.2}
                fill="#fafafa"
                stroke="#d4d4d4"
                strokeWidth="1"
                rx="2"
              />
              
              <rect
                x={-width / 2 + 10}
                y={height / 2 - height * 0.25 - 10}
                width={width * 0.25}
                height={height * 0.18}
                fill="#f0f0f0"
                stroke="#d4d4d4"
                strokeWidth="1"
                rx="2"
              />
            </>
          )}
          
          {!isIsometric && room.area >= 12 && (
            <rect
              x={-width / 2 + width * 0.15}
              y={-height / 2 + height * 0.55}
              width={width * 0.35}
              height={height * 0.3}
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="0.5"
              rx="2"
            />
          )}
          
          {!isIsometric && room.area >= 15 && (
            <rect
              x={-width / 2 + width * 0.55}
              y={-height / 2 + height * 0.35}
              width={width * 0.3}
              height={height * 0.18}
              fill="#f1f5f9"
              stroke="#94a3b8"
              strokeWidth="0.5"
              rx="2"
            />
          )}
          
          {showAcPosition && isIsometric && modelType === 'wall' && (
            <g transform={`translate(${acPos.x - cx}, ${acPos.y - cy - depth})`}>
              <rect x="-8" y="-12" width="16" height="24" fill="url(#acGradient)" rx="3" filter="url(#perspectiveShadow)" />
              <rect x="-5" y="-9" width="10" height="14" fill="#60a5fa" rx="2" />
              <circle cx="0" cy="-5" r="2.5" fill="#ffffff" />
            </g>
          )}
          
          {showAcPosition && isIsometric && modelType === 'floor' && (
            <g transform={`translate(${acPos.x - cx}, ${acPos.y - cy})`}>
              <rect x="-15" y="-20" width="30" height="40" fill="#22c55e" rx="5" filter="url(#perspectiveShadow)" />
              <rect x="-10" y="-15" width="20" height="30" fill="#4ade80" rx="3" />
              <circle cx="-4" cy="-8" r="2" fill="#16a34a" />
              <circle cx="4" cy="-8" r="2" fill="#16a34a" />
            </g>
          )}
          
          {showAcPosition && !isIsometric && (
            <>
              <circle
                cx={acPos.x - cx}
                cy={acPos.y - cy}
                r={coverageRadius}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="1"
                strokeDasharray="4 4"
                opacity="0.5"
              />
              
              {modelType === 'wall' && (
                <g transform={`translate(${acPos.x - cx}, ${acPos.y - cy})`}>
                  <rect x="-6" y="-10" width="12" height="20" fill="#3b82f6" rx="2" filter="url(#perspectiveShadow)" />
                  <rect x="-4" y="-8" width="8" height="12" fill="#60a5fa" rx="1" />
                  <circle cx="0" cy="-4" r="2" fill="#ffffff" />
                </g>
              )}
              
              {modelType === 'floor' && (
                <g transform={`translate(${acPos.x - cx}, ${acPos.y - cy})`}>
                  <rect x="-12" y="-16" width="24" height="32" fill="#22c55e" rx="4" filter="url(#perspectiveShadow)" />
                  <rect x="-8" y="-12" width="16" height="24" fill="#4ade80" rx="2" />
                  <circle cx="-3" cy="-6" r="1.5" fill="#16a34a" />
                  <circle cx="3" cy="-6" r="1.5" fill="#16a34a" />
                </g>
              )}
              
              {modelType === 'central' && (
                <g transform={`translate(${acPos.x - cx}, ${acPos.y - cy})`}>
                  <circle r="8" fill="#8b5cf6" filter="url(#perspectiveShadow)" />
                  <circle r="6" fill="#a78bfa" />
                  <circle r="3" fill="#c4b5fd" />
                </g>
              )}
            </>
          )}
        </g>
        
        {!isIsometric && (
          <>
            <text x={cx - width / 2 + 8} y={cy - height / 2 + 15} fill="#64748b" fontSize="6" fontWeight="medium">
              {room.name}
            </text>
            <text x={cx - width / 2 + 8} y={cy + height / 2 - 8} fill="#94a3b8" fontSize="5">
              {room.area}m²
            </text>
          </>
        )}
        
        {isIsometric && (
          <>
            <text x={cx - 20} y={cy + 70} fill="#64748b" fontSize="6" fontWeight="medium">
              {room.name}
            </text>
            <text x={cx - 15} y={cy + 80} fill="#94a3b8" fontSize="5">
              {room.area}m²
            </text>
          </>
        )}
        
        <g transform={`translate(${cx + width / 2 + 15}, ${cy})`}>
          <rect x="-8" y="-5" width="16" height="10" fill="#1e293b" rx="2" />
          <text x="0" y="3" textAnchor="middle" fill="#ffffff" fontSize="5" fontWeight="bold">
            N
          </text>
        </g>
      </svg>
      
      {showLegend && (
        <div className="flex items-center justify-center gap-4 mt-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-blue-500" />
            <span className="text-xs text-surface-500">空调</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-blue-200 border border-blue-400" />
            <span className="text-xs text-surface-500">窗户</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-amber-600" />
            <span className="text-xs text-surface-500">门</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-gray-200" />
            <span className="text-xs text-surface-500">家具</span>
          </div>
          {room.hasWestSun && (
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-yellow-300" />
              <span className="text-xs text-surface-500">西晒</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export type { PerspectiveAngle };
