import React, { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
}

interface ScatterPlotProps {
  data: Point[];
  width?: number;
  height?: number;
}

export default function ScatterPlot({ data, width = 600, height = 220 }: ScatterPlotProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // We assume data length > 0
    
    // Auto scale
    const minX = 0;
    const maxX = 10;
    const paddingX = 1;
    
    const maxY = Math.max(...data.map(d => Math.abs(d.y))) * 1.2;
    const minY = -maxY;

    // Resizing for crisp rendering
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    
    const cw = rect.width;
    const ch = rect.height;
    
    ctx.clearRect(0, 0, cw, ch);

    const padding = { top: 20, right: 20, bottom: 40, left: 60 };
    const plotW = cw - padding.left - padding.right;
    const plotH = ch - padding.top - padding.bottom;

    const scaleX = (val: number) => padding.left + ((val - minX) / (maxX - minX)) * plotW;
    const scaleY = (val: number) => padding.top + plotH - ((val - minY) / (maxY - minY)) * plotH;

    // Grid zero line
    const zeroY = scaleY(0);
    ctx.beginPath();
    ctx.moveTo(padding.left, zeroY);
    ctx.lineTo(padding.left + plotW, zeroY);
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.setLineDash([]);

    // Axes
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, padding.top + plotH);
    ctx.lineTo(padding.left + plotW, padding.top + plotH);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.stroke();

    // Labels
    ctx.fillStyle = '#8b9ab0';
    ctx.font = '9px "IBM Plex Mono"';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    
    // Y axis labels
    [-maxY, 0, maxY].forEach(val => {
      ctx.fillText(Math.round(val).toString(), padding.left - 8, scaleY(val));
    });

    // X axis labels
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    [0, 2, 4, 6, 8, 10].forEach(val => {
      ctx.fillText(val.toString(), scaleX(val), padding.top + plotH + 8);
    });

    // Axis titles
    ctx.fillStyle = '#8b9ab0';
    ctx.font = '10px "DM Sans"';
    ctx.textAlign = 'center';
    ctx.fillText('Confidence', padding.left + plotW / 2, padding.top + plotH + 25);
    
    ctx.save();
    ctx.translate(15, padding.top + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('P&L (₹)', 0, 0);
    ctx.restore();

    // Trend line (simple approx for demo)
    ctx.beginPath();
    ctx.moveTo(scaleX(2), scaleY(-2000));
    ctx.lineTo(scaleX(9), scaleY(6000));
    ctx.strokeStyle = '#00c896';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = 0.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.setLineDash([]);

    // Points
    data.forEach(p => {
      ctx.beginPath();
      ctx.arc(scaleX(p.x), scaleY(p.y), 4, 0, Math.PI * 2);
      ctx.fillStyle = p.y >= 0 ? '#00c896' : '#e8455a';
      ctx.fill();
    });

  }, [data, width, height]);

  return (
    <div style={{ width: '100%', height: `${height}px` }} className="w-full">
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}
