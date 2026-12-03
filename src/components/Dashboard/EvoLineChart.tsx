import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useGlobalStore } from "@/store/useGlobalStore";
import { formatMonth } from "@/utils/formatters";

import ChartEmptyState from "./ChartEmptyState";

interface ChartDatum {
  expenses: number;
  income: number;
  month: string;
}

export default function EvoLineChart() {
  const monthlyStats = useGlobalStore((state) => state.monthlyStats);

  const chartData: ChartDatum[] = monthlyStats.map((stats) => ({
    expenses: stats.expenses,
    income: stats.income,
    month: formatMonth(stats.month),
  }));

  if (chartData.length === 0) return <ChartEmptyState />;

  return (
    <ResponsiveContainer height={280} width="100%">
      <LineChart
        data={chartData}
        margin={{ bottom: 0, left: -12, right: 8, top: 8 }}
      >
        <CartesianGrid
          stroke="var(--color-neutral-200)"
          strokeDasharray="4 4"
          vertical={false}
        />
        <XAxis
          axisLine={false}
          dataKey="month"
          tick={{ fill: "var(--color-neutral-600)", fontSize: 12 }}
          tickLine={false}
          tickMargin={10}
        />
        <YAxis
          axisLine={false}
          tick={{ fill: "var(--color-neutral-600)", fontSize: 12 }}
          tickLine={false}
          width={52}
        />
        <Tooltip
          contentStyle={{
            background: "var(--color-neutral-50)",
            border: "1px solid var(--color-border-soft)",
            borderRadius: "0.375rem",
            boxShadow: "var(--shadow-soft)",
            color: "var(--color-neutral-950)",
          }}
          cursor={{ stroke: "var(--color-neutral-300)" }}
          labelStyle={{ color: "var(--color-neutral-700)", fontWeight: 600 }}
        />
        <Legend
          iconType="circle"
          wrapperStyle={{ color: "var(--color-neutral-700)", fontSize: "0.8125rem" }}
        />
        <Line
          activeDot={{ r: 5 }}
          dataKey="expenses"
          dot={{ fill: "var(--color-danger-600)", r: 3, strokeWidth: 0 }}
          name="Gastos"
          stroke="var(--color-danger-600)"
          strokeWidth={2.5}
          type="monotone"
        />
        <Line
          activeDot={{ r: 5 }}
          dataKey="income"
          dot={{ fill: "var(--color-success-600)", r: 3, strokeWidth: 0 }}
          name="Ganhos"
          stroke="var(--color-success-600)"
          strokeWidth={2.5}
          type="monotone"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
