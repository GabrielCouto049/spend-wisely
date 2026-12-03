import { CalendarDays, CircleDollarSign, Tags } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";

import type {
  Category,
  ExpenseCategory,
  IncomeCategory,
} from "@/types/Category";
import type { ExpectedError } from "@/types/ExpectedError";
import type {
  StoreTransaction,
  Transaction,
  TransactionType,
  TypeCategoryPair,
} from "@/types/Transaction";

import {
  categoryData,
  categoryDefaults,
  type CategoryEntry,
} from "@/libs/categoriesData";
import { transactionTypeLabels } from "@/libs/transactionTypes";
import { useGlobalStore } from "@/store/useGlobalStore";
import { translate } from "@/utils/translate";
import { MAX_TITLE_LENGTH } from "@/utils/validateTransaction";

import Button from "../shared/Button";
import Card from "../shared/Card";
import Overlay from "../shared/Overlay";
import { Calendar } from "../ui/calendar";
import CategoryItem from "./CategoryItem";

const expenseCategories = Object.entries(categoryData.expense) as [
  ExpenseCategory,
  CategoryEntry,
][];

const incomeCategories = Object.entries(categoryData.income) as [
  IncomeCategory,
  CategoryEntry,
][];

const titleErrorIds = [
  "empty-title",
  "invalid-characters",
] as const satisfies readonly ExpectedError[];

const amountErrorIds = [
  "amount-out-of-range",
  "excessive-decimal-places",
] as const satisfies readonly ExpectedError[];

const dateErrorIds = ["date-too-far"] as const satisfies readonly ExpectedError[];

export default function TransactionForm({
  onClose,
  onSave,
  transaction: editingTransaction,
}: {
  onClose: () => void;
  onSave: (transaction: Transaction) => boolean;
  transaction?: StoreTransaction;
}) {
  const errors = useGlobalStore((state) => state.errors);
  const notify = useGlobalStore((state) => state.notify);
  const resetErrors = useGlobalStore((state) => state.resetErrors);
  const updateErrors = useGlobalStore((state) => state.updateErrors);

  const isEditing = editingTransaction !== undefined;
  const [transaction, setTransaction] = useState<Transaction>(
    () => editingTransaction ?? createBaseState(),
  );
  const [amountInput, setAmountInput] = useState(() =>
    editingTransaction
      ? String(editingTransaction.amount).replace(".", ",")
      : "",
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    resetErrors();
    return resetErrors;
  }, [resetErrors]);

  function handleClose() {
    resetErrors();
    onClose();
  }

  function handleTypeChange(type: TransactionType) {
    setTransaction((current) => {
      const { amount, date, title } = current;

      return type === "expense"
        ? {
            amount,
            category: categoryDefaults.expense,
            date,
            title,
            type: "expense",
          }
        : {
            amount,
            category: categoryDefaults.income,
            date,
            title,
            type: "income",
          };
    });
  }

  function handleAmountChange(value: string) {
    setAmountInput(value);

    setTransaction((current) => ({
      ...current,
      amount: Number(value.replace(",", ".")) || 0,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    resetErrors();

    try {
      if (!onSave(toTransactionFields(transaction))) return;
    } catch {
      updateErrors(["unexpected-error"]);
      notify("Não foi possível salvar a transação.");
      return;
    }

    notify(
      isEditing
        ? "Transação atualizada com sucesso!"
        : "Transação criada com sucesso!",
    );
    onClose();
  }

  const titleError = submitted
    ? getActiveError(errors, titleErrorIds)
    : undefined;
  const amountError = submitted
    ? getActiveError(errors, amountErrorIds)
    : undefined;
  const dateError = submitted ? getActiveError(errors, dateErrorIds) : undefined;

  return (
    <Overlay
      onClose={handleClose}
      open
      title={isEditing ? "Editar transação" : "Nova transação"}
    >
      <form
        className="flex min-h-0 flex-1 flex-col bg-neutral-50"
        noValidate
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-section-gap overflow-y-auto p-card-inset">
          <div className="grid grid-cols-1 gap-group-gap sm:grid-cols-2">
            <label
              className="flex flex-col gap-badge-inset text-label text-neutral-700"
              htmlFor="transaction-title"
            >
              Título
              <input
                aria-describedby={titleError ? "transaction-title-error" : undefined}
                aria-invalid={titleError !== undefined}
                className="w-full rounded-sm border border-border-soft bg-neutral-100 p-control-inset text-body text-neutral-950 shadow-sm transition-colors placeholder:text-neutral-400 hover:border-neutral-300 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-600 aria-invalid:border-danger-200 aria-invalid:bg-danger-50/30"
                id="transaction-title"
                maxLength={MAX_TITLE_LENGTH}
                onChange={(event) =>
                  setTransaction((current) => ({
                    ...current,
                    title: event.target.value,
                  }))
                }
                placeholder="Ex.: Compras no supermercado"
                type="text"
                value={transaction.title}
              />
              {titleError && (
                <span
                  className="text-caption text-danger-600"
                  id="transaction-title-error"
                  role="alert"
                >
                  {translate("error", titleError)}
                </span>
              )}
            </label>

            <label
              className="flex flex-col gap-badge-inset text-label text-neutral-700"
              htmlFor="transaction-amount"
            >
              Valor
              <input
                aria-describedby={
                  amountError ? "transaction-amount-error" : undefined
                }
                aria-invalid={amountError !== undefined}
                className="w-full rounded-sm border border-border-soft bg-neutral-100 p-control-inset text-body text-neutral-950 shadow-sm transition-colors placeholder:text-neutral-400 hover:border-neutral-300 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-600 aria-invalid:border-danger-200 aria-invalid:bg-danger-50/30"
                id="transaction-amount"
                inputMode="decimal"
                onChange={(event) => handleAmountChange(event.target.value)}
                placeholder="0,00"
                type="text"
                value={amountInput}
              />
              {amountError && (
                <span
                  className="text-caption text-danger-600"
                  id="transaction-amount-error"
                  role="alert"
                >
                  {translate("error", amountError)}
                </span>
              )}
            </label>
          </div>

          <div className="flex flex-col gap-heading-gap">
            <h2 className="flex items-center gap-inline-gap text-section-title text-neutral-950">
              <CircleDollarSign
                aria-hidden="true"
                className="text-base-600"
                size={18}
              />
              Tipo
            </h2>

            <fieldset className="grid grid-cols-1 gap-inline-gap sm:grid-cols-2">
              <legend className="sr-only">Tipo</legend>

              {(
                Object.entries(transactionTypeLabels) as [
                  TransactionType,
                  string,
                ][]
              ).map(([value, label]) => (
                <label
                  className="flex cursor-pointer items-center gap-inline-gap rounded-sm border border-border-soft bg-neutral-100 px-control-inline py-control-block text-body font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-50 has-checked:border-base-400 has-checked:bg-base-50 has-checked:text-base-950 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-base-600"
                  key={value}
                >
                  <input
                    checked={transaction.type === value}
                    className="accent-base-600"
                    name="type"
                    onChange={() => handleTypeChange(value)}
                    type="radio"
                    value={value}
                  />
                  {label}
                </label>
              ))}
            </fieldset>
          </div>

          <div className="grid grid-cols-1 gap-group-gap sm:grid-cols-2">
            <div className="flex min-w-0 flex-col gap-heading-gap">
              <h2 className="flex items-center gap-inline-gap text-section-title text-neutral-950">
                <Tags aria-hidden="true" className="text-base-600" size={18} />
                Categoria
              </h2>

              <Card className="flex h-80 min-h-0 flex-col bg-neutral-100/40 p-control-inset">
                <fieldset className="flex min-h-0 flex-col gap-inline-gap overflow-y-auto pr-badge-inset">
                  <legend className="sr-only">Categoria</legend>

                  <CategoryOptions
                    onChange={(pair) =>
                      setTransaction((current) => ({ ...current, ...pair }))
                    }
                    selected={transaction.category}
                    type={transaction.type}
                  />
                </fieldset>
              </Card>
            </div>

            <div className="flex min-w-0 flex-col gap-heading-gap">
              <h2 className="flex items-center gap-inline-gap text-section-title text-neutral-950">
                <CalendarDays
                  aria-hidden="true"
                  className="text-base-600"
                  size={18}
                />
                Data
              </h2>

              <Card className="flex justify-center bg-neutral-100/40 p-control-inset">
                <Calendar
                  className="w-full"
                  mode="single"
                  onSelect={(selectedDate) => {
                    if (!selectedDate) return;

                    setTransaction((current) => ({
                      ...current,
                      date: selectedDate,
                    }));
                  }}
                  selected={transaction.date}
                />
              </Card>

              {dateError && (
                <span className="text-caption text-danger-600" role="alert">
                  {translate("error", dateError)}
                </span>
              )}
            </div>
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-end gap-inline-gap border-t border-border-soft bg-neutral-50 px-card-inset pt-heading-gap pb-card-inset">
          <Button
            onClick={handleClose}
            text="Cancelar"
            type="button"
            variant="secondary"
          />

          <Button
            disabled={transaction.title.trim() === "" || transaction.amount <= 0}
            text={isEditing ? "Salvar alterações" : "Criar transação"}
            type="submit"
          />
        </footer>
      </form>
    </Overlay>
  );
}

function CategoryOptions({
  onChange,
  selected,
  type,
}: {
  onChange: (pair: TypeCategoryPair) => void;
  selected: Category;
  type: TransactionType;
}) {
  if (type === "expense") {
    return expenseCategories.map(([id, { Icon, label }]) => (
      <CategoryItem
        Icon={Icon}
        id={id}
        key={id}
        label={label}
        onSelect={(category) => onChange({ category, type: "expense" })}
        selected={selected}
      />
    ));
  }

  return incomeCategories.map(([id, { Icon, label }]) => (
    <CategoryItem
      Icon={Icon}
      id={id}
      key={id}
      label={label}
      onSelect={(category) => onChange({ category, type: "income" })}
      selected={selected}
    />
  ));
}

function createBaseState(): Transaction {
  return {
    amount: 0,
    category: categoryDefaults.expense,
    date: new Date(),
    title: "",
    type: "expense",
  };
}

function getActiveError(
  errors: Record<ExpectedError, boolean>,
  errorIds: readonly ExpectedError[],
): ExpectedError | undefined {
  return errorIds.find((error) => errors[error]);
}

function toTransactionFields(transaction: Transaction): Transaction {
  const { amount, date, title } = transaction;

  if (transaction.type === "expense") {
    return {
      amount,
      category: transaction.category,
      date,
      title,
      type: "expense",
    };
  }

  return {
    amount,
    category: transaction.category,
    date,
    title,
    type: "income",
  };
}
