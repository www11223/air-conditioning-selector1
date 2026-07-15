import { Room as RoomType } from '@/types';

interface RoomLayoutVisualizerProps {
  room: RoomType;
  modelType?: 'wall' | 'floor' | 'central';
  showLegend?: boolean;
  showAcPosition?: boolean;
}

const orientationLabels: Record<string, { label: string; x: number; y: number; rotation: number }> = {
  north: { label: '北', x: 50, y: 5, rotation: 0 },
  south: { label: '南', x: 50, y: 95, rotation: 180 },
  east: { label: '东', x: 95, y: 50, rotation: 90 },
  west: { label: '西', x: 5, y: 50, rotation: -90 },
  northeast: { label: '东北', x: 90, y: 10, rotation: 45 },
  northwest: { label: '西北', x: 10, y: 10, rotation: -45 },
  southeast: { label: '东南', x: 90, y: 90, rotation: -45 },
  southwest: { label: '西南', x: 10, y: 90, rotation: 45 },
};

export function RoomLayoutVisualizer({ room, modelType = 'wall', showLegend = true, showAcPosition = true }: RoomLayoutVisualizerProps) {
  const dimensionRatio = Math.sqrt(room.area);
  const width = Math.min(100, dimensionRatio * 6);
  const height = Math.min(100, (room.area / dimensionRatio) * 6);
  const padding = 8;
  const viewBoxWidth = 100;
  const viewBoxHeight = 100;

  const cx = viewBoxWidth / 2;
  const cy = viewBoxHeight / 2;
  const roomX = (viewBoxWidth - width) / 2;
  const roomY = (viewBoxHeight - height) / 2;

  const getAcPosition = () => {
    switch (modelType) {
      case 'wall':
        if (room.orientation === 'north' || room.orientation.includes('north')) {
          return { x: cx, y: roomY + padding, type: 'wall' };
        } else if (room.orientation === 'south' || room.orientation.includes('south')) {
          return { x: cx, y: roomY + height - padding, type: 'wall' };
        } else if (room.orientation === 'east') {
          return { x: roomX + width - padding, y: cy, type: 'wall' };
        } else {
          return { x: roomX + padding, y: cy, type: 'wall' };
        }
      case 'floor':
        return { x: roomX + width - padding - 8, y: roomY + height - padding - 8, type: 'floor' };
      case 'central':
        return { x: cx, y: cy, type: 'central' };
      default:
        return { x: cx, y: roomY + padding, type: 'wall' };
    }
  };

  const acPos = getAcPosition();
  const coverageRadius = Math.min(width, height) * 0.35;
  const orient = orientationLabels[room.orientation];

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        className="w-full h-56 rounded-xl"
        style={{ backgroundColor: '#f8fafc' }}
      >
        <defs>
          <linearGradient id="roomGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
          <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0.3" />
          </linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="2" dy="2" stdDeviation="2" floodOpacity="0.2" />
          </filter>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {room.hasWestSun && (
          <rect
            x={roomX}
            y={roomY}
            width={width * 0.3}
            height={height}
            fill="url(#sunGradient)"
            rx="4"
          />
        )}

        <rect
          x={roomX}
          y={roomY}
          width={width}
          height={height}
          fill="url(#roomGradient)"
          stroke="#94a3b8"
          strokeWidth="1.5"
          rx="6"
          filter="url(#shadow)"
        />

        {showAcPosition && (
          <>
            <circle
              cx={acPos.x}
              cy={acPos.y}
              r={coverageRadius}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.5"
            />

            <circle
              cx={acPos.x}
              cy={acPos.y}
              r={coverageRadius * 0.7}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="1"
              strokeDasharray="2 4"
              opacity="0.3"
            />
          </>
        )}

        {showAcPosition && modelType === 'wall' && (
          <g transform={`translate(${acPos.x}, ${acPos.y})`}>
            <rect x="-6" y="-10" width="12" height="20" fill="#3b82f6" rx="2" filter="url(#shadow)" />
            <rect x="-4" y="-8" width="8" height="12" fill="#60a5fa" rx="1" />
            <circle cx="0" cy="-4" r="2" fill="#ffffff" />
          </g>
        )}

        {showAcPosition && modelType === 'floor' && (
          <g transform={`translate(${acPos.x}, ${acPos.y})`}>
            <rect x="-12" y="-16" width="24" height="32" fill="#22c55e" rx="4" filter="url(#shadow)" />
            <rect x="-8" y="-12" width="16" height="24" fill="#4ade80" rx="2" />
            <circle cx="-3" cy="-6" r="1.5" fill="#16a34a" />
            <circle cx="3" cy="-6" r="1.5" fill="#16a34a" />
            <rect x="-5" y="2" width="10" height="8" fill="#86efac" rx="1" />
          </g>
        )}

        {showAcPosition && modelType === 'central' && (
          <g transform={`translate(${acPos.x}, ${acPos.y})`}>
            <circle r="8" fill="#8b5cf6" filter="url(#shadow)" />
            <circle r="6" fill="#a78bfa" />
            <circle r="3" fill="#c4b5fd" />
            <line x1="-10" y1="0" x2="-5" y2="0" stroke="#8b5cf6" strokeWidth="2" />
            <line x1="5" y1="0" x2="10" y2="0" stroke="#8b5cf6" strokeWidth="2" />
            <line x1="0" y1="-10" x2="0" y2="-5" stroke="#8b5cf6" strokeWidth="2" />
            <line x1="0" y1="5" x2="0" y2="10" stroke="#8b5cf6" strokeWidth="2" />
          </g>
        )}

        <g transform={`translate(${orient.x}, ${orient.y})`}>
          <rect x="-6" y="-4" width="12" height="8" fill="#1e293b" rx="2" />
          <text x="0" y="3" textAnchor="middle" fill="#ffffff" fontSize="5" fontWeight="bold">
            {orient.label}
          </text>
        </g>

        <text x={roomX + 4} y={roomY + 10} fill="#64748b" fontSize="5" fontWeight="medium">
          {room.name}
        </text>

        <text x={roomX + 4} y={roomY + height - 4} fill="#94a3b8" fontSize="4">
          {room.area}m²
        </text>

        {room.area >= 12 && (
          <g>
            <rect
              x={roomX + width * 0.15}
              y={roomY + height * 0.55}
              width={width * 0.35}
              height={height * 0.3}
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="0.5"
              rx="2"
            />
            <rect
              x={roomX + width * 0.18}
              y={roomY + height * 0.58}
              width={width * 0.29}
              height={height * 0.12}
              fill="#cbd5e1"
              rx="1"
            />
            <circle cx={roomX + width * 0.25} cy={roomY + height * 0.64} r="1.5" fill="#94a3b8" />
            <circle cx={roomX + width * 0.4} cy={roomY + height * 0.64} r="1.5" fill="#94a3b8" />
          </g>
        )}

        {room.area >= 15 && (
          <g>
            <rect
              x={roomX + width * 0.55}
              y={roomY + height * 0.35}
              width={width * 0.3}
              height={height * 0.18}
              fill="#f1f5f9"
              stroke="#94a3b8"
              strokeWidth="0.5"
              rx="2"
            />
            <rect
              x={roomX + width * 0.58}
              y={roomY + height * 0.4}
              width={width * 0.08}
              height={height * 0.1}
              fill="#e2e8f0"
              rx="1"
            />
            <rect
              x={roomX + width * 0.68}
              y={roomY + height * 0.4}
              width={width * 0.08}
              height={height * 0.1}
              fill="#e2e8f0"
              rx="1"
            />
            <rect
              x={roomX + width * 0.78}
              y={roomY + height * 0.4}
              width={width * 0.05}
              height={height * 0.1}
              fill="#e2e8f0"
              rx="1"
            />
          </g>
        )}

        {room.area >= 10 && (
          <g>
            <rect
              x={roomX + width * 0.1}
              y={roomY + height * 0.15}
              width={width * 0.2}
              height={height * 0.15}
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="0.5"
              rx="1"
            />
            <circle cx={roomX + width * 0.15} cy={roomY + height * 0.22} r="1" fill="#94a3b8" />
            <line
              x1={roomX + width * 0.1}
              y1={roomY + height * 0.2}
              x2={roomX + width * 0.3}
              y2={roomY + height * 0.2}
              stroke="#cbd5e1"
              strokeWidth="0.3"
            />
          </g>
        )}

        {room.area >= 8 && (
          <g>
            <line
              x1={roomX + width * 0.5}
              y1={roomY}
              x2={roomX + width * 0.5}
              y2={roomY + height}
              stroke="#cbd5e1"
              strokeWidth="0.3"
              strokeDasharray="2 2"
              opacity="0.5"
            />
            <text x={roomX + width * 0.15} y={roomY + height * 0.45} fill="#64748b" fontSize="3.5" fontWeight="medium">
              休息区
            </text>
            <text x={roomX + width * 0.65} y={roomY + height * 0.45} fill="#64748b" fontSize="3.5" fontWeight="medium">
              活动区
            </text>
          </g>
        )}
      </svg>

      {showLegend && (
        <div className="flex items-center justify-center gap-4 mt-2">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-blue-500" />
            <span className="text-xs text-surface-500">空调位置</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded border-2 border-blue-500 border-dashed bg-transparent" />
            <span className="text-xs text-surface-500">送风范围</span>
          </div>
          {room.hasWestSun && (
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-yellow-300" />
              <span className="text-xs text-surface-500">西晒区域</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
