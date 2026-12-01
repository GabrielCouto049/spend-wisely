import emptyStateReceipt from "@/assets/images/emptyStateReceipt.svg";

export default function ChartEmptyState() {
  return (
    <div className="flex min-h-70 flex-col items-center justify-center gap-group-gap p-card-inset">
      <img
        alt=""
        className="aspect-square w-full max-w-40"
        loading="lazy"
        src={emptyStateReceipt}
      />
      <p className="text-center text-caption" role="status">
        Nenhuma transação criada. Crie uma para ver seus gráficos.
      </p>
    </div>
  );
}
