import { PDFDownloadLink } from "@react-pdf/renderer";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  Download,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useMemo, useState } from "react";

import type { StoreTransaction } from "@/types/Transaction";

import emptyStateReceipt from "@/assets/images/emptyStateReceipt.svg";
import { formatCurrency, formatDate } from "@/utils/formatters";
import {
  type TransactionProps,
  transactionPropsLabels,
  transactionPropsOrder,
} from "@/libs/transactionPropsLabels";
import { useGlobalStore } from "@/store/useGlobalStore";
import sortTransactions from "@/utils/sortTransactions";
import { translate } from "@/utils/translate";

import Button from "./shared/Button";
import Overlay from "./shared/Overlay";
import Toast from "./shared/Toast";
import TransactionForm from "./TransactionForm/TransactionForm";
import TransactionsPDF from "./TransactionsPdf";

const transactionPropsOptions = transactionPropsOrder.map((value) => ({
  label: transactionPropsLabels[value],
  value,
}));

export default function TransactionList() {
  const addTransaction = useGlobalStore((state) => state.addTransaction);
  const notify = useGlobalStore((state) => state.notify);
  const removeTransaction = useGlobalStore((state) => state.removeTransaction);
  const transactions = useGlobalStore((state) => state.transactions);
  const updateTransaction = useGlobalStore((state) => state.updateTransaction);

  const [sortingCriteria, setSortingCriteria] =
    useState<TransactionProps>("title");
  const [sortingOrder, setSortingOrder] = useState<"down" | "up">("up");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] =
    useState<StoreTransaction>();
  const [deletingTransaction, setDeletingTransaction] =
    useState<StoreTransaction>();

  const sortedTransactions = useMemo(
    () => sortTransactions(transactions, sortingCriteria, sortingOrder),
    [sortingCriteria, sortingOrder, transactions],
  );

  function openNewTransaction() {
    setEditingTransaction(undefined);
    setIsFormOpen(true);
  }

  function openEditTransaction(transaction: StoreTransaction) {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingTransaction(undefined);
  }

  function handleSave(transaction: Parameters<typeof addTransaction>[0]) {
    return editingTransaction
      ? updateTransaction(editingTransaction.id, transaction)
      : addTransaction(transaction);
  }

  function confirmDelete() {
    if (!deletingTransaction) return;

    removeTransaction(deletingTransaction.id);
    notify("Transação excluída com sucesso!");
    setDeletingTransaction(undefined);
  }

  return (
    <section className="p-page-inset">
      <header className="mb-section-gap flex flex-row items-center justify-between gap-inline-gap">
        <h1 className="text-page-title">Lista de transações</h1>

        <div className="flex items-center gap-inline-gap">
          <PDFDownloadLink
            document={<TransactionsPDF transactions={sortedTransactions} />}
            fileName="transacoes.pdf"
          >
            {({ loading }) => (
              <Button
                ariaLabel="Baixar lista de transações"
                disabled={loading}
                Icon={Download}
                toolTip="Baixar lista de transações"
                variant="secondary"
              />
            )}
          </PDFDownloadLink>

          <Button
            className="hidden md:flex"
            Icon={Plus}
            onClick={openNewTransaction}
            text="Nova Transação"
          />
        </div>
      </header>

      <div className="mb-group-gap flex items-center gap-inline-gap">
        <label
          className="text-label text-neutral-800"
          htmlFor="sorting-criteria"
        >
          Ordenar por:
        </label>

        <div className="relative">
          <select
            className="w-full cursor-pointer appearance-none rounded-sm border border-border-soft bg-neutral-50 py-control-block pr-10 pl-control-inline text-body text-neutral-950 shadow-sm transition-colors hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-600"
            id="sorting-criteria"
            onChange={(event) => {
              if (isTransactionProps(event.target.value)) {
                setSortingCriteria(event.target.value);
              }
            }}
            value={sortingCriteria}
          >
            {transactionPropsOptions.map(({ label, value }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>

          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-control-inset -translate-y-1/2 text-neutral-500"
            size={16}
          />
        </div>

        <Button
          ariaLabel={
            sortingOrder === "up" ? "Ordem crescente" : "Ordem decrescente"
          }
          Icon={sortingOrder === "up" ? ArrowUp : ArrowDown}
          onClick={() =>
            setSortingOrder((current) => (current === "up" ? "down" : "up"))
          }
          toolTip="Trocar ordem"
          variant="secondary"
        />
      </div>

      <div className="overflow-x-auto rounded-sm border border-border-soft bg-neutral-50 shadow-soft">
        {sortedTransactions.length > 0 ? (
          <table className="w-full">
            <thead className="bg-neutral-100">
              <tr className="border-b border-border-soft">
                {[
                  ...transactionPropsOptions,
                  { label: "Opções", value: "options" },
                ].map(({ label, value }) => (
                  <th
                    className="p-cell-inset text-left text-label text-neutral-800"
                    key={value}
                    scope="col"
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {sortedTransactions.map((transaction) => (
                <TransactionRow
                  key={transaction.id}
                  onDelete={() => setDeletingTransaction(transaction)}
                  onEdit={() => openEditTransaction(transaction)}
                  transaction={transaction}
                />
              ))}
            </tbody>
          </table>
        ) : (
          <div className="flex flex-col items-center justify-center gap-group-gap p-card-inset">
            <img
              alt="Nenhuma transação criada"
              className="aspect-square w-full max-w-80"
              loading="lazy"
              src={emptyStateReceipt}
            />
            <p className="text-caption">
              Nenhuma transação criada. Crie uma para ver sua lista de
              transações
            </p>
          </div>
        )}
      </div>

      {isFormOpen && (
        <TransactionForm
          key={editingTransaction?.id ?? "new"}
          onClose={closeForm}
          onSave={handleSave}
          transaction={editingTransaction}
        />
      )}

      {deletingTransaction && (
        <Overlay
          onClose={() => setDeletingTransaction(undefined)}
          open
          title="Excluir transação"
        >
          <div className="flex flex-col gap-section-gap p-card-inset">
            <p className="text-body text-neutral-800">
              Tem certeza de que deseja excluir “
              <strong>{deletingTransaction.title}</strong>”? Essa ação não pode
              ser desfeita.
            </p>

            <div className="flex flex-wrap justify-end gap-inline-gap">
              <Button
                onClick={() => setDeletingTransaction(undefined)}
                text="Cancelar"
                variant="secondary"
              />
              <Button
                onClick={confirmDelete}
                text="Excluir"
                variant="destructive"
              />
            </div>
          </div>
        </Overlay>
      )}

      <Toast />

      <Button
        ariaLabel="Criar Transação"
        big
        className="fixed right-10 bottom-30 md:hidden"
        Icon={Plus}
        onClick={openNewTransaction}
        toolTip="Criar Transação"
      />
    </section>
  );
}

function isTransactionProps(value: string): value is TransactionProps {
  return Object.hasOwn(transactionPropsLabels, value);
}

function TransactionRow({
  onDelete,
  onEdit,
  transaction,
}: {
  onDelete: () => void;
  onEdit: () => void;
  transaction: StoreTransaction;
}) {
  return (
    <tr className="border-b border-border-soft transition-colors hover:bg-base-50">
      <td className="p-cell-inset">{transaction.title}</td>

      <td className="p-cell-inset text-amount text-neutral-950">
        {formatCurrency(transaction.amount)}
      </td>

      <td className="p-cell-inset">{translate("type", transaction.type)}</td>

      <td className="p-cell-inset">
        {translate("category", transaction.category)}
      </td>

      <td className="p-cell-inset">{formatDate(transaction.date)}</td>

      <td className="p-cell-inset">
        <div className="flex items-center gap-inline-gap">
          <Button
            ariaLabel={`Editar ${transaction.title}`}
            Icon={Pencil}
            onClick={onEdit}
            toolTip="Editar"
            variant="ghost"
          />
          <Button
            ariaLabel={`Excluir ${transaction.title}`}
            Icon={Trash2}
            onClick={onDelete}
            toolTip="Excluir"
            variant="destructive"
          />
        </div>
      </td>
    </tr>
  );
}
