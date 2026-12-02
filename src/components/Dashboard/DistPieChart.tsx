import { Cell, Legend, Pie, PieChart, ResponsiveContainer } from "recharts";

import { isExpenseCategory } from "@/utils/categoryUtils";
import { getExpenseCategoryColor } from "@/libs/chartColors";
import { useGlobalStore } from "@/store/useGlobalStore";
import getCurrentMonthStats from "@/utils/getCurrentMonthStats";
import { translate } from "@/utils/translate";

import ChartEmptyState from "./ChartEmptyState";

export default function DistPieChart() {
  const monthlyStats = useGlobalStore((state) => state.monthlyStats);
  const expensesByCategory =
    getCurrentMonthStats(monthlyStats)?.expensesByCategory;

  const pieData = expensesByCategory
    ? Object.entries(expensesByCategory).flatMap(([category, value]) =>
        isExpenseCategory(category)
          ? {
              fill: getExpenseCategoryColor(category),
              name: translate("category", category),
              value,
            }
          : [],
      )
    : [];

  if (pieData.length === 0) return <ChartEmptyState />;

  return (
    <ResponsiveContainer height={280} width="100%">
      <PieChart>
        <Pie data={pieData} dataKey="value" label nameKey="name">
          {pieData.map((entry) => (
            <Cell fill={entry.fill} key={entry.name} />
          ))}
        </Pie>
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
