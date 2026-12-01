export const transactionPropsLabels = {
  category: "Categoria",
  date: "Data",
  title: "Titulo",
  type: "Tipo",
  value: "Valor",
} as const;

export type TransactionProps = keyof typeof transactionPropsLabels;

export const transactionPropsOrder = [
  "title",
  "value",
  "type",
  "category",
  "date",
] as const satisfies readonly TransactionProps[];
