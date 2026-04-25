import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

interface EquityCurveProps {
  data: number[];
  width?: string | number;
  height?: number;
}

export default function EquityCurve({ data, height = 140 }: EquityCurveProps) {
  const labels = ['1 Jan', '8 Jan', '15 Jan', '20 Jan'];
  const chartData = data.map((value, i) => ({
    idx: i,
    value,
    label: i === 0
      ? labels[0]
      : i === Math.floor((data.length - 1) / 3)
      ? labels[1]
      : i === Math.floor(((data.length - 1) * 2) / 3)
      ? labels[2]
      : i === data.length - 1
      ? labels[3]
      : '',
  }));

  const minVal = Math.min(...data) * 0.95;
  const maxVal = Math.max(...data) * 1.05;

  return (
    <div style={{ height: `${height + 24}px` }} className="relative w-full">
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={chartData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b8bfa" />
              <stop offset="100%" stopColor="#00c896" />
            </linearGradient>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00c896" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#00c896" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis dataKey="idx" hide domain={[0, data.length - 1]} />
          <YAxis hide domain={[minVal, maxVal]} />
          <Area
            type="monotone"
            dataKey="value"
            stroke="url(#lineGrad)"
            strokeWidth={2}
            fill="url(#areaGrad)"
            isAnimationActive={true}
            animationDuration={1200}
            dot={false}
            activeDot={{ r: 4, fill: '#00c896', stroke: '#00c896' }}
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="absolute bottom-0 left-0 right-0 flex justify-between px-2 text-[9px] font-mono text-muted-foreground">
        <span>1 Jan</span>
        <span>8 Jan</span>
        <span>15 Jan</span>
        <span>20 Jan</span>
      </div>
    </div>
  );
}
