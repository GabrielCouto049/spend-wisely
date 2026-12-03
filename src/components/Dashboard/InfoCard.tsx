import type { LucideIcon } from "lucide-react";

import { formatCurrency } from "@/utils/formatters";

import Card from "../shared/Card";

export interface InfoCardProps {
  Icon?: LucideIcon;
  info: string;
  title: string;
  value: number | string;
}

export default function InfoCard({ Icon, info, title, value }: InfoCardProps) {
  const displayValue =
    typeof value === "number" ? formatCurrency(value) : value;

  return (
    <Card className="flex flex-col gap-heading-gap">
      <div className="flex items-center justify-between gap-inline-gap">
        <h2 className="text-label tracking-wide text-neutral-500 uppercase">
          {title}
        </h2>
        {Icon && (
          <span className="grid size-10 shrink-0 place-items-center rounded-sm border border-base-200 bg-base-50 text-base-600">
            <Icon aria-hidden="true" size={18} />
          </span>
        )}
      </div>
      <p className="text-highlight-value text-neutral-950">{displayValue}</p>
      <p className="text-caption text-neutral-600">{info}</p>
    </Card>
  );
}
