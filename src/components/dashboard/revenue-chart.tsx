"use client"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot } from "recharts"

interface RevenueChartProps {
  data: Array<{ date: string; value: number }>
  loading?: boolean
}

export function RevenueChart({ data, loading }: RevenueChartProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg p-8 h-80 flex items-center justify-center shadow-sm border border-gray-100">
        <div className="text-gray-400">Loading chart...</div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-100">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="date" stroke="#999" style={{ fontSize: "12px" }} tick={{ fill: "#666" }} axisLine={false} />
          <YAxis stroke="#999" style={{ fontSize: "12px" }} tick={{ fill: "#666" }} axisLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            }}
            formatter={(value) => `$${value}`}
          />
          <Line type="natural" dataKey="value" stroke="#ff9500" strokeWidth={3} dot={false} isAnimationActive={false} />
          {/* Reference dots at start and end */}
          <ReferenceDot x={data[0]?.date} y={data[0]?.value} r={6} fill="#ff9500" stroke="#fff" strokeWidth={2} />
          <ReferenceDot
            x={data[data.length - 1]?.date}
            y={data[data.length - 1]?.value}
            r={6}
            fill="#ff9500"
            stroke="#fff"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
