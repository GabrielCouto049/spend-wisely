import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { ExpenseCategory } from "@/types/Category";

import { categoryData } from "@/libs/categoriesData";
import { getExpenseCategoryColor } from "@/libs/chartColors";
import { useGlobalStore } from "@/store/useGlobalStore";
import { formatMonth } from "@/utils/formatters";
import { translate } from "@/utils/translate";

import ChartEmptyState from "./ChartEmptyState";

export default function CategoryStackedBarChart() {
  const monthlyStats = useGlobalStore((state) => state.monthlyStats);

  const categoryIds = (
    Object.keys(categoryData.expense) as ExpenseCategory[]
  ).filter((id) =>
    monthlyStats.some((stats) => stats.expensesByCategory[id] !== undefined),
  );

  const chartData = monthlyStats.map((stats) => ({
    ...Object.fromEntries(
      categoryIds.map((id) => [id, stats.expensesByCategory[id] ?? 0]),
    ),
    month: formatMonth(stats.month),
  }));

  if (categoryIds.length === 0) return <ChartEmptyState />;

  return (
    <ResponsiveContainer height={280} width="100%">
      <BarChart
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
          cursor={{ fill: "var(--color-neutral-100)" }}
          labelStyle={{ color: "var(--color-neutral-700)", fontWeight: 600 }}
        />
        <Legend
          iconType="circle"
          wrapperStyle={{ color: "var(--color-neutral-700)", fontSize: "0.8125rem" }}
        />
        {categoryIds.map((id) => (
          <Bar
            dataKey={id}
            fill={getExpenseCategoryColor(id)}
            key={id}
            maxBarSize={36}
            name={translate("category", id)}
            radius={[2, 2, 0, 0]}
            stackId="expenses"
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
