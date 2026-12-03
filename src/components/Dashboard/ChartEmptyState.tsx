import emptyStateReceipt from "@/assets/images/emptyStateReceipt.svg";

export default function ChartEmptyState() {
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-group-gap rounded-sm border border-dashed border-border-soft bg-neutral-100/50 px-card-inset py-section-gap text-center">
      <img
        alt=""
        className="aspect-square w-full max-w-36 opacity-80"
        loading="lazy"
        src={emptyStateReceipt}
      />
      <div className="flex max-w-sm flex-col gap-badge-inset">
        <p className="text-label text-neutral-800" role="status">
          Ainda não há dados suficientes
        </p>
        <p className="text-caption text-neutral-600">
          Crie transações para visualizar seus gráficos aqui.
        </p>
      </div>
    </div>
  );
}
