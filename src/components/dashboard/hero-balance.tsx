"use client";
import { formatCurrency } from "../../utils/format";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { Wallet } from "../../types";

interface HeroBalanceProps {
  wallet: Wallet | null;
  loading?: boolean;
  chartData?: Array<{ date: string; value: number }>;
}

export function HeroBalance({
  wallet,
  loading,
  chartData = [],
}: HeroBalanceProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-4 bg-gray-200 rounded w-32 animate-pulse" />
        <div className="h-10 bg-gray-200 rounded w-48 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-12">
        <div className="w-8/12">
          <div className="flex items-center gap-6">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-2">
                Available Balance
              </p>
              <h2 className="text-5xl font-bold text-gray-900 mb-8">
                {wallet ? formatCurrency(wallet.balance) : "USD 0.00"}
              </h2>
            </div>

            <button className="px-8 py-3 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-colors flex-shrink-0 h-fit">
              Withdraw
            </button>
          </div>

          {chartData.length > 0 && (
            <div>
              <ResponsiveContainer width="100%" height={150}>
                <LineChart
                  data={chartData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#f0f0f0"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="date"
                    stroke="#999"
                    style={{ fontSize: "12px" }}
                    tick={{ fill: "#999" }}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#999"
                    style={{ fontSize: "12px" }}
                    tick={{ fill: "#999" }}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="natural"
                    dataKey="value"
                    stroke="#ff9500"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>

              <div className="mt-6 flex justify-between text-sm text-gray-600">
                <span>Apr 1, 2022</span>
                <span>Apr 30, 2022</span>
              </div>

              <div className="h-px bg-gray-300 mt-6" />
            </div>
          )}
        </div>

        <div className="w-4/12 space-y-6">
          {[
            { label: "Ledger Balance", value: wallet?.ledger_balance },
            { label: "Total Payout", value: wallet?.total_payout },
            { label: "Total Revenue", value: wallet?.total_revenue },
            { label: "Pending Payout", value: wallet?.pending_payout },
          ].map((item) => (
            <div key={item.label} className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  {item.label}
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(item.value || 0)}
                </p>
              </div>
              <button className="p-1 hover:bg-gray-100 rounded transition-colors flex-shrink-0">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-gray-400"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
