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
import { formatMonth } from "@/utils/formatters";
import { useGlobalStore } from "@/store/useGlobalStore";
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
        {categoryIds.map((id) => (
          <Bar
            dataKey={id}
            fill={getExpenseCategoryColor(id)}
            key={id}
            name={translate("category", id)}
            stackId="expenses"
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
