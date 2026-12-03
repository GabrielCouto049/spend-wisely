import { CircleCheck } from "lucide-react";
import { useEffect, useRef } from "react";

import type { ExpectedError } from "@/types/ExpectedError";

import { cn } from "@/libs/cn";
import { errorsData } from "@/libs/errorsData";
import { useGlobalStore } from "@/store/useGlobalStore";
import { translate } from "@/utils/translate";

export default function Toast() {
  const errors = useGlobalStore((state) => state.errors);
  const isToastOpen = useGlobalStore((state) => state.isToastOpen);
  const toastMessage = useGlobalStore((state) => state.toastMessage);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!isToastOpen || !el || typeof el.showPopover !== "function") return;
    el.showPopover();
    return () => {
      if (el.matches(":popover-open")) el.hidePopover();
    };
  }, [isToastOpen]);

  if (!isToastOpen) return;

  const activeErrors = (Object.keys(errorsData) as ExpectedError[]).filter(
    (error) => errors[error],
  );
  const hasErrors = activeErrors.length > 0;

  return (
    <div
      className={cn(
        "fixed inset-auto top-6 left-1/2 z-50 m-0 w-[min(calc(100%-2rem),28rem)] -translate-x-1/2 animate-in rounded-sm border p-card-inset shadow-card duration-300 fade-in slide-in-from-top-4",
        hasErrors
          ? "border-danger-200 bg-danger-50 text-danger-950"
          : "border-success-200 bg-success-50 text-success-950",
      )}
      popover="manual"
      ref={ref}
      role={hasErrors ? "alert" : "status"}
    >
      {hasErrors ? (
        <ul className="flex flex-col gap-inline-gap">
          {activeErrors.map((error) => {
            const { Icon } = errorsData[error];

            return (
              <li
                className="flex items-start gap-inline-gap text-label"
                key={error}
              >
                <Icon
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-danger-600"
                  size={18}
                />
                {translate("error", error)}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="flex items-start gap-inline-gap text-label">
          <CircleCheck
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-success-600"
            size={18}
          />
          {toastMessage}
        </p>
      )}
    </div>
  );
}
