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
    <Card>
      <div className="flex items-center justify-between gap-inline-gap">
        <h2 className="text-label text-neutral-800">{title}</h2>
        {Icon && (
          <span className="grid size-8 place-items-center rounded-sm border border-border-soft bg-base-50 text-base-600">
            <Icon aria-hidden="true" size={16} />
          </span>
        )}
      </div>
      <p className="my-heading-gap text-highlight-value text-neutral-950">
        {displayValue}
      </p>
      <p className="text-caption text-neutral-700">{info}</p>
    </Card>
  );
}
