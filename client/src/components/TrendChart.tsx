import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { useMemo } from 'react';

interface TrendChartProps {
  data: number[];
  color?: string;
  height?: number;
}

export function TrendChart({ data, color = "#10b981", height = 50 }: TrendChartProps) {
  const chartData = useMemo(() => {
    return data.map((val, idx) => ({ i: idx, val }));
  }, [data]);

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <YAxis hide domain={['dataMin', 'dataMax']} />
          <Line 
            type="monotone" 
            dataKey="val" 
            stroke={color} 
            strokeWidth={2} 
            dot={false}
            isAnimationActive={false} 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
