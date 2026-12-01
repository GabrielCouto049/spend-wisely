import { TrendingDown, TrendingUp } from "lucide-react";

import { useGlobalStore } from "@/store/useGlobalStore";
import getCurrentMonthStats from "@/utils/getCurrentMonthStats";

import Card from "../shared/Card";
import CategoryStackedBarChart from "./CategoryStackedBarChart";
import DistPieChart from "./DistPieChart";
import EvoLineChart from "./EvoLineChart";
import InfoCard, { type InfoCardProps } from "./InfoCard";

export default function Dashboard() {
  const monthlyStats = useGlobalStore((state) => state.monthlyStats);
  const currentMonth = getCurrentMonthStats(monthlyStats);

  const infoCards: InfoCardProps[] = [
    {
      Icon: TrendingDown,
      info: "Este mês",
      title: "Gastos",
      value: currentMonth?.expenses ?? 0,
    },
    {
      Icon: TrendingUp,
      info: "Este mês",
      title: "Ganhos",
      value: currentMonth?.income ?? 0,
    },
  ];

  return (
    <section className="p-page-inset">
      <header className="mb-section-gap flex items-center justify-between">
        <h1 className="text-page-title">Dashboard</h1>
      </header>
      <div className="mb-section-gap flex flex-col items-center justify-between gap-group-gap sm:flex-row">
        {infoCards.map((card) => (
          <InfoCard key={card.title} {...card} />
        ))}
      </div>

      <h2 className="mb-heading-gap text-section-title">
        Evolução Gastos X Ganhos
      </h2>
      <Card className="mb-section-gap">
        <EvoLineChart />
      </Card>

      <div className="grid grid-cols-1 gap-group-gap md:grid-cols-2">
        <div>
          <h2 className="mb-heading-gap text-section-title">
            Distribuição de gastos
          </h2>
          <Card className="flex items-center justify-center">
            <DistPieChart />
          </Card>
        </div>
        <div>
          <h2 className="mb-heading-gap text-section-title">
            Gastos por categoria
          </h2>
          <Card>
            <CategoryStackedBarChart />
          </Card>
        </div>
      </div>
    </section>
  );
}
