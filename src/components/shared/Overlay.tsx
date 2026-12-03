import type { ReactNode } from "react";

import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";

import Button from "./Button";

interface OverlayProps {
  children: ReactNode;
  onClose: () => void;
  open: boolean;
  title: string;
}

export default function Overlay({
  children,
  onClose,
  open,
  title,
}: OverlayProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      aria-labelledby={titleId}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-sm border border-border-soft bg-neutral-50 p-0 shadow-card"
      closedby="any"
      onClose={() => {
        if (open) onClose();
      }}
      ref={dialogRef}
    >
      <section className="flex max-h-[90dvh] flex-col bg-neutral-50">
        <header className="flex items-start justify-between gap-group-gap border-b border-border-soft px-card-inset pt-card-inset pb-heading-gap">
          <h1 className="text-page-title text-neutral-950" id={titleId}>
            {title}
          </h1>

          <Button
            ariaLabel={`Fechar ${title}`}
            Icon={X}
            onClick={() => dialogRef.current?.close()}
            toolTip="Fechar"
            variant="ghost"
          />
        </header>

        {open && <div className="min-h-0 flex-1">{children}</div>}
      </section>
    </dialog>
  );
}
