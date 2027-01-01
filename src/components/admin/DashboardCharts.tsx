"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";

export interface ActivityPoint {
  day: string;
  count: number;
}

interface DashboardChartsProps {
  data: ActivityPoint[];
}

export function MiniSparkline({
  data,
}: {
  data: number[];
}) {
  const width = 100;
  const height = 34;
  const max = Math.max(...data, 1);

  const points = data
    .map((value, index) => {
      const x = (index / Math.max(data.length - 1, 1)) * width;
      const y = height - 4 - (value / max) * (height - 9);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      className="dashboard-sparkline"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function DashboardCharts({ data }: DashboardChartsProps) {
  return (
    <div className="dashboard-chart">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 12, right: 8, left: -25, bottom: 0 }}>
          <defs>
            <linearGradient id="enquiryBarGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9a85f5" />
              <stop offset="100%" stopColor="#6d83e8" />
            </linearGradient>
          </defs>

          <CartesianGrid
            vertical={false}
            stroke="#eef0f6"
            strokeDasharray="4 5"
          />

          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#9298ac", fontSize: 11 }}
            dy={9}
          />

          <Tooltip
            cursor={{ fill: "rgba(139,124,246,0.07)" }}
            contentStyle={{
              border: "1px solid #ececf4",
              borderRadius: 12,
              boxShadow: "0 8px 25px rgba(30,35,65,0.10)",
              fontSize: 12,
            }}
            formatter={(value) => [Number(value ?? 0), "Enquiries"]}
          />

          <Bar
            dataKey="count"
            fill="url(#enquiryBarGradient)"
            radius={[7, 7, 2, 2]}
            maxBarSize={35}
            isAnimationActive
            animationDuration={900}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}