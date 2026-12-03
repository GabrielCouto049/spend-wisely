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
    <section className="mx-auto flex w-full max-w-7xl flex-col p-page-inset">
      <header className="mb-section-gap flex flex-col gap-inline-gap">
        <p className="text-label tracking-wide text-neutral-500 uppercase">
          Visão geral
        </p>
        <h1 className="text-page-title text-neutral-950">Dashboard</h1>   
      </header>

      <div className="mb-section-gap grid grid-cols-1 gap-group-gap md:grid-cols-2">
        {infoCards.map((card) => (
          <InfoCard key={card.title} {...card} />
        ))}
      </div>

      <div className="mb-section-gap flex flex-col gap-heading-gap">
        <div className="flex flex-col gap-badge-inset">
          <h2 className="text-section-title text-neutral-950">
            Evolução Gastos X Ganhos
          </h2>
        </div>
        <Card className="p-card-inset">
          <EvoLineChart />
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-group-gap xl:grid-cols-2">
        <div className="flex flex-col gap-heading-gap">
          <div className="flex flex-col gap-badge-inset">
            <h2 className="text-section-title text-neutral-950">
              Distribuição de gastos
            </h2>
          </div>
          <Card className="flex min-h-88 items-center justify-center p-card-inset">
            <DistPieChart />
          </Card>
        </div>

        <div className="flex flex-col gap-heading-gap">
          <div className="flex flex-col gap-badge-inset">
            <h2 className="text-section-title text-neutral-950">
              Gastos por categoria
            </h2>
          </div>
          <Card className="min-h-88 p-card-inset">
            <CategoryStackedBarChart />
          </Card>
        </div>
      </div>
    </section>
  );
}
