import React from 'react';

interface EquityCurveProps {
  data: number[];
  width?: string | number;
  height?: number;
}

export default function EquityCurve({ data, width = '100%', height = 140 }: EquityCurveProps) {
  // Map data to SVG coordinates
  const minVal = Math.min(...data) * 0.95; // 5% padding
  const maxVal = Math.max(...data) * 1.05;
  const range = maxVal - minVal;

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((val - minVal) / range) * 100;
    return `${x},${y}`;
  });

  const pathD = `M 0,${100 - ((data[0] - minVal) / range) * 100} ` + data.map((val, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((val - minVal) / range) * 100;
    return `L ${x},${y}`;
  }).join(' ');

  const areaD = `${pathD} L 100,100 L 0,100 Z`;

  const endPointX = 100;
  const endPointY = 100 - ((data[data.length - 1] - minVal) / range) * 100;

  return (
    <div style={{ width, height: `${height}px` }} className="relative">
      <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b8bfa" />
            <stop offset="100%" stopColor="#00c896" />
          </linearGradient>
          <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00c896" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#00c896" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal Grid lines */}
        {[20, 40, 60, 80].map((y) => (
          <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
        ))}

        {/* Area */}
        <path d={areaD} fill="url(#areaGrad)" />
        
        {/* Line */}
        <path d={pathD} fill="none" stroke="url(#lineGrad)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

        {/* End Point Glow */}
        <circle cx={endPointX} cy={endPointY} r="2" fill="#00c896" />
      </svg>
      
      {/* Pulse animation for endpoint overlay (absolute positioned over svg) */}
      <div 
        className="absolute w-3 h-3 bg-[#00c896] rounded-full"
        style={{ 
          right: '-6px', 
          top: `calc(${endPointY}% - 6px)`,
          animation: 'ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite',
          opacity: 0.5
        }}
      />

      {/* X-axis labels */}
      <div className="absolute bottom-[-20px] left-0 right-0 flex justify-between px-1 text-[9px] font-mono text-muted-foreground">
        <span>1 Jan</span>
        <span>8 Jan</span>
        <span>15 Jan</span>
        <span>20 Jan</span>
      </div>
    </div>
  );
}
