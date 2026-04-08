import React from "react";

export default function SpiralBinding() {
  const coils = Array.from({ length: 28 }, (_, i) => 22 + i * 42);

  return (
    <div className="w-full flex justify-center">
      <svg
        viewBox="0 0 1200 90"
        className="w-full max-w-[1200px] h-auto overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="paperGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f2f2f2" />
          </linearGradient>

          <linearGradient id="metalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6b6b6b" />
            <stop offset="45%" stopColor="#2e2e2e" />
            <stop offset="100%" stopColor="#111111" />
          </linearGradient>

          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="160%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.25" />
          </filter>

          <filter id="coilShadow" x="-20%" y="-20%" width="140%" height="180%">
            <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#000000" floodOpacity="0.35" />
          </filter>
        </defs>

        <rect
          x="14"
          y="10"
          width="1172"
          height="64"
          rx="20"
          fill="url(#paperGrad)"
          filter="url(#softShadow)"
        />



        {coils.map((x, index) => {
          const lift = index % 2 === 0 ? 0 : 1.5;
          const width = index === 13 || index === 14 ? 7 : 5.5;
          const height = index === 13 || index === 14 ? 22 : 20;

          return (
            <g key={x} transform={`translate(0, ${lift})`} filter="url(#coilShadow)">
              <ellipse
                cx={x}
                cy="44"
                rx={width}
                ry={height}
                fill="url(#metalGrad)"
                stroke="#1d1d1d"
                strokeWidth="1"
              />
              <ellipse
                cx={x - 1}
                cy="42"
                rx={width * 0.35}
                ry={height * 0.55}
                fill="none"
                stroke="#f5f5f5"
                strokeWidth="1"
                opacity="0.35"
              />
              <rect
                x={x - 0.75}
                y="23"
                width="1.5"
                height="24"
                rx="0.75"
                fill="#222"
                opacity="0.9"
              />
              <ellipse
                cx={x}
                cy="24"
                rx="2.2"
                ry="1.2"
                fill="#d7d7d7"
                opacity="0.9"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
