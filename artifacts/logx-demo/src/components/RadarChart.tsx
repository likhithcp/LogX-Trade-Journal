import React, { useEffect, useRef } from 'react';

interface RadarChartProps {
  data1: number[];
  color1: string;
  data2?: number[];
  color2?: string;
  labels: string[];
  labelColors?: string[];
  width?: number;
  height?: number;
  animate?: boolean;
}

export default function RadarChart({
  data1,
  color1,
  data2,
  color2,
  labels,
  labelColors,
  width = 220,
  height = 220,
  animate = false
}: RadarChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let startTime: number;

    const draw = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      
      const progress = animate ? Math.min(elapsed / 1000, 1) : 1; // 1s animation

      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) / 2 - 30;
      const numAxes = labels.length;
      const angleStep = (Math.PI * 2) / numAxes;

      // Draw grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      
      [0.25, 0.5, 0.75, 1].forEach((scale) => {
        ctx.beginPath();
        for (let i = 0; i < numAxes; i++) {
          const angle = i * angleStep - Math.PI / 2;
          const x = centerX + radius * scale * Math.cos(angle);
          const y = centerY + radius * scale * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      });

      // Draw axes
      ctx.beginPath();
      for (let i = 0; i < numAxes; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw labels
      ctx.font = '10px "DM Sans"';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < numAxes; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const labelRadius = radius + 15;
        const x = centerX + labelRadius * Math.cos(angle);
        const y = centerY + labelRadius * Math.sin(angle);
        
        ctx.fillStyle = labelColors ? labelColors[i] : 'rgba(255,255,255,0.7)';
        ctx.fillText(labels[i], x, y);
      }

      // Draw data polygons
      const drawPolygon = (data: number[], color: string, isDashed: boolean = false, fillOpacity: number = 0.25) => {
        ctx.beginPath();
        for (let i = 0; i < numAxes; i++) {
          const angle = i * angleStep - Math.PI / 2;
          const val = data[i] * progress; // animate value
          const x = centerX + radius * val * Math.cos(angle);
          const y = centerY + radius * val * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        
        // Fill
        const rgbaColor = color.startsWith('#') ? hexToRgbA(color, fillOpacity) : color;
        ctx.fillStyle = rgbaColor;
        ctx.fill();

        // Stroke
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        if (isDashed) {
          ctx.setLineDash([4, 4]);
        } else {
          ctx.setLineDash([]);
        }
        ctx.stroke();
        ctx.setLineDash([]); // reset
      };

      if (data2 && color2) {
        drawPolygon(data2, color2, true, 0.2);
      }
      
      drawPolygon(data1, color1, false, 0.25);

      if (animate && progress < 1) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    if (animate) {
      animationFrameId = requestAnimationFrame(draw);
    } else {
      draw(0);
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [data1, color1, data2, color2, labels, labelColors, width, height, animate]);

  // Helper
  function hexToRgbA(hex: string, alpha: number){
    let c: any;
    if(/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)){
        c= hex.substring(1).split('');
        if(c.length== 3){
            c= [c[0], c[0], c[1], c[1], c[2], c[2]];
        }
        c= '0x'+c.join('');
        return 'rgba('+[(c>>16)&255, (c>>8)&255, c&255].join(',')+','+alpha+')';
    }
    return `rgba(255,255,255,${alpha})`;
  }

  return (
    <canvas 
      ref={canvasRef} 
      width={width} 
      height={height} 
      style={{ width: `${width}px`, height: `${height}px` }} 
    />
  );
}
