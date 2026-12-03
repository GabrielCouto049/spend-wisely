import type { ReactNode } from "react";

import { cn } from "../../libs/cn";

export default function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-full rounded-sm border border-border-soft bg-neutral-50 p-card-inset shadow-card",
        className,
      )}
    >
      {children}
    </div>
  );
}
