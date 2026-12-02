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

import { formatMonth } from "@/utils/formatters";
import { useGlobalStore } from "@/store/useGlobalStore";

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
        margin={{ bottom: 0, left: 0, right: 8, top: 8 }}
      >
        <CartesianGrid
          stroke="var(--color-neutral-200)"
          strokeDasharray="3 3"
        />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line
          activeDot={{ r: 7 }}
          dataKey="expenses"
          dot={{ r: 5 }}
          name="Gastos"
          stroke="var(--color-neutral-800)"
          strokeWidth={2}
          type="monotone"
        />
        <Line
          activeDot={{ r: 7 }}
          dataKey="income"
          dot={{ r: 5 }}
          name="Ganhos"
          stroke="var(--color-base-600)"
          strokeWidth={2}
          type="monotone"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
