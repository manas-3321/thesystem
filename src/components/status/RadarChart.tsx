import React from 'react';
import type { Stats, StatType } from '../../types/system';
import { GAME_RULES } from '../../config/gameRules';

interface RadarChartProps {
  stats: Stats;
  size?: number;
  className?: string;
}

export const RadarChart: React.FC<RadarChartProps> = ({ stats, size = 260, className = '' }) => {
  const statKeys: StatType[] = ['STR', 'AGI', 'INT', 'PER', 'VIT'];
  const count = statKeys.length;

  const center = size / 2;
  const radius = (size / 2) - 38;

  const maxStatValue = Math.max(25, ...Object.values(stats));
  const scaleMax = Math.ceil(maxStatValue * 1.15);

  const getCoordinates = (index: number, value: number) => {
    const angle = (Math.PI * 2 / count) * index - Math.PI / 2;
    const r = (value / scaleMax) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  const gridLevels = [0.33, 0.66, 1.0];
  const gridPolygons = gridLevels.map((level) => {
    return statKeys
      .map((_, i) => {
        const { x, y } = getCoordinates(i, scaleMax * level);
        return `${x},${y}`;
      })
      .join(' ');
  });

  const dataPoints = statKeys.map((key, i) => getCoordinates(i, stats[key]));
  const dataPolygon = dataPoints.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      <svg
        width={size}
        height={size}
        className="overflow-visible"
        viewBox={`0 0 ${size} ${size}`}
      >
        <defs>
          <filter id="radarVioletGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <linearGradient id="radarFillGradViolet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Concentric Pentagonal Web Rings */}
        {gridPolygons.map((points, idx) => (
          <polygon
            key={idx}
            points={points}
            fill="none"
            stroke="rgba(167, 139, 250, 0.2)"
            strokeWidth={idx === gridPolygons.length - 1 ? 1.2 : 0.6}
            strokeDasharray={idx < gridPolygons.length - 1 ? '4,4' : 'none'}
          />
        ))}

        {/* Radial Axis Lines */}
        {statKeys.map((_, i) => {
          const { x, y } = getCoordinates(i, scaleMax);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="rgba(167, 139, 250, 0.18)"
              strokeWidth="0.8"
            />
          );
        })}

        {/* Data Filled Polygon */}
        <polygon
          points={dataPolygon}
          fill="url(#radarFillGradViolet)"
          stroke="#A78BFA"
          strokeWidth="2"
          filter="url(#radarVioletGlow)"
          className="transition-all duration-500 ease-out"
        />

        {/* Data Vertices */}
        {dataPoints.map((pt, i) => {
          const statKey = statKeys[i];
          const meta = GAME_RULES.STAT_META[statKey];
          return (
            <circle
              key={i}
              cx={pt.x}
              cy={pt.y}
              r="4"
              fill={meta.color}
              stroke="#090514"
              strokeWidth="1.5"
              filter="url(#radarVioletGlow)"
              className="transition-all duration-500 ease-out"
            />
          );
        })}

        {/* Axis Labels */}
        {statKeys.map((key, i) => {
          const meta = GAME_RULES.STAT_META[key];
          const labelCoord = getCoordinates(i, scaleMax * 1.22);
          const isTop = i === 0;
          const isBottom = i === 2 || i === 3;
          
          return (
            <g key={key} className="select-none font-poppins">
              <text
                x={labelCoord.x}
                y={labelCoord.y + (isTop ? -4 : isBottom ? 10 : 1)}
                textAnchor="middle"
                className="font-medium text-[11px] fill-slate-300"
              >
                {key}
              </text>
              <text
                x={labelCoord.x}
                y={labelCoord.y + (isTop ? 8 : isBottom ? 22 : 13)}
                textAnchor="middle"
                className="font-mono text-[10px] font-semibold tabular-nums"
                fill={meta.color}
              >
                {stats[key]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
