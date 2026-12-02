import React from 'react';

export interface BoxVisualProps {
  a: number; // length (x)
  b: number; // width (z)
  c: number; // height (y)
  unitLabel?: string;
  labelA?: string;
  labelB?: string;
  labelC?: string;
  visibleLayers?: number; // highlight / show only up to N layers (1..c)
  waterHeight?: number; // 0..c animated water level
  showUnitCubes?: boolean;
  height?: number;
}

// Isometric 2D SVG fallback for weak school PCs or when WebGL is unavailable
export const Box2DFallback: React.FC<BoxVisualProps> = ({
  a,
  b,
  c,
  unitLabel = 'cm',
  labelA,
  labelB,
  labelC,
  visibleLayers,
  waterHeight,
  showUnitCubes = true,
  height = 280,
}) => {
  const maxShow = Math.max(a, b, c, 1);
  const scale = Math.min(26, 130 / maxShow);
  const cos30 = 0.866;
  const sin30 = 0.5;

  const project = (x: number, y: number, z: number) => {
    const px = (x - z) * cos30 * scale + 200;
    const py = 215 - y * scale + (x + z) * sin30 * scale - maxShow * scale * 0.3;
    return [px, py] as const;
  };

  const activeLayers = visibleLayers !== undefined ? Math.min(visibleLayers, c) : c;
  const cubes: React.ReactElement[] = [];

  if (showUnitCubes && a * b * c <= 216) {
    // Draw back-to-front painter order: x asc, z asc, y asc
    for (let y = 0; y < activeLayers; y++) {
      const isTopLayer = y === activeLayers - 1 && visibleLayers !== undefined;
      for (let x = 0; x < a; x++) {
        for (let z = 0; z < b; z++) {
          const p000 = project(x, y, z);
          const p100 = project(x + 1, y, z);
          const p101 = project(x + 1, y, z + 1);
          const p001 = project(x, y, z + 1);
          const p010 = project(x, y + 1, z);
          const p110 = project(x + 1, y + 1, z);
          const p111 = project(x + 1, y + 1, z + 1);
          const p011 = project(x, y + 1, z + 1);

          const topColor = isTopLayer ? '#FDE047' : '#7DD3FC';
          const leftColor = isTopLayer ? '#FACC15' : '#38BDF8';
          const rightColor = isTopLayer ? '#EAB308' : '#0284C7';

          cubes.push(
            <g key={`${x}-${y}-${z}`}>
              {/* Top face */}
              <polygon
                points={`${p010[0]},${p010[1]} ${p110[0]},${p110[1]} ${p111[0]},${p111[1]} ${p011[0]},${p011[1]}`}
                fill={topColor}
                stroke="#0369A1"
                strokeWidth="0.9"
              />
              {/* Front-left face (z = b) */}
              <polygon
                points={`${p001[0]},${p001[1]} ${p101[0]},${p101[1]} ${p111[0]},${p111[1]} ${p011[0]},${p011[1]}`}
                fill={leftColor}
                stroke="#0369A1"
                strokeWidth="0.9"
              />
              {/* Front-right face (x = a) */}
              <polygon
                points={`${p100[0]},${p100[1]} ${p101[0]},${p101[1]} ${p111[0]},${p111[1]} ${p110[0]},${p110[1]}`}
                fill={rightColor}
                stroke="#0369A1"
                strokeWidth="0.9"
              />
            </g>,
          );
          void p000;
        }
      }
    }
  }

  // Outer tank wireframe
  const o000 = project(0, 0, 0);
  const o100 = project(a, 0, 0);
  const o101 = project(a, 0, b);
  const o001 = project(0, 0, b);
  const o010 = project(0, c, 0);
  const o110 = project(a, c, 0);
  const o111 = project(a, c, b);
  const o011 = project(0, c, b);

  // Water box if specified
  const wh = waterHeight !== undefined ? Math.max(0, Math.min(waterHeight, c)) : 0;
  const w010 = project(0, wh, 0);
  const w110 = project(a, wh, 0);
  const w111 = project(a, wh, b);
  const w011 = project(0, wh, b);

  const midA = project(a / 2, 0, b);
  const midB = project(a, 0, b / 2);
  const midC = project(0, c / 2, b);

  return (
    <svg
      viewBox="0 0 400 265"
      style={{ height }}
      className="w-full select-none"
      role="img"
      aria-label={`Box ${a} by ${b} by ${c} ${unitLabel}`}
    >
      {/* Back wireframe lines */}
      <line x1={o000[0]} y1={o000[1]} x2={o100[0]} y2={o100[1]} stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="1.5" />
      <line x1={o000[0]} y1={o000[1]} x2={o001[0]} y2={o001[1]} stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="1.5" />
      <line x1={o000[0]} y1={o000[1]} x2={o010[0]} y2={o010[1]} stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="1.5" />

      {cubes}

      {/* Water overlay if waterHeight > 0 */}
      {wh > 0 && (
        <g opacity="0.72">
          <polygon
            points={`${o001[0]},${o001[1]} ${o101[0]},${o101[1]} ${w111[0]},${w111[1]} ${w011[0]},${w011[1]}`}
            fill="#0EA5E9"
          />
          <polygon
            points={`${o100[0]},${o100[1]} ${o101[0]},${o101[1]} ${w111[0]},${w111[1]} ${w110[0]},${w110[1]}`}
            fill="#0284C7"
          />
          <polygon
            points={`${w010[0]},${w010[1]} ${w110[0]},${w110[1]} ${w111[0]},${w111[1]} ${w011[0]},${w011[1]}`}
            fill="#67E8F9"
          />
        </g>
      )}

      {/* Outer front edges */}
      <polygon
        points={`${o010[0]},${o010[1]} ${o110[0]},${o110[1]} ${o111[0]},${o111[1]} ${o011[0]},${o011[1]}`}
        fill="none"
        stroke="#0284C7"
        strokeWidth="2"
      />
      <polyline
        points={`${o001[0]},${o001[1]} ${o101[0]},${o101[1]} ${o100[0]},${o100[1]}`}
        fill="none"
        stroke="#0284C7"
        strokeWidth="2.2"
      />
      <line x1={o001[0]} y1={o001[1]} x2={o011[0]} y2={o011[1]} stroke="#0284C7" strokeWidth="2.2" />
      <line x1={o101[0]} y1={o101[1]} x2={o111[0]} y2={o111[1]} stroke="#0284C7" strokeWidth="2.2" />
      <line x1={o100[0]} y1={o100[1]} x2={o110[0]} y2={o110[1]} stroke="#0284C7" strokeWidth="2.2" />

      {/* Edge labels */}
      <g className="font-math text-xs font-bold">
        <rect x={midA[0] - 28} y={midA[1] + 6} width="56" height="20" rx="6" fill="#0F172A" fillOpacity="0.82" />
        <text x={midA[0]} y={midA[1] + 20} textAnchor="middle" fill="#FFFFFF" fontSize="11">
          {labelA ?? `${a} ${unitLabel}`}
        </text>

        <rect x={midB[0] + 6} y={midB[1] + 2} width="56" height="20" rx="6" fill="#0F172A" fillOpacity="0.82" />
        <text x={midB[0] + 34} y={midB[1] + 16} textAnchor="middle" fill="#FFFFFF" fontSize="11">
          {labelB ?? `${b} ${unitLabel}`}
        </text>

        <rect x={midC[0] - 62} y={midC[1] - 10} width="56" height="20" rx="6" fill="#0F172A" fillOpacity="0.82" />
        <text x={midC[0] - 34} y={midC[1] + 4} textAnchor="middle" fill="#FFFFFF" fontSize="11">
          {labelC ?? `${c} ${unitLabel}`}
        </text>
      </g>
    </svg>
  );
};
