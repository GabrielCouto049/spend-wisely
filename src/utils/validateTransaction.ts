import type { ExpectedError } from "@/types/ExpectedError";
import type { Transaction } from "@/types/Transaction";

import { categoryData } from "@/libs/categoriesData";

// ===== Erros esperados (retornar códigos) =====

// Título vazio ou contendo apenas espaços -> empty-title
// Titulo com caracteres inválidos -> invalid-characters
// Valor <= 0 ou > 1000000 -> amount-out-of-range
// Data > um ano no futuro ou > um ano no passado -> date-too-far

// ===== Erros inesperados (lançar erro) =====

// Categoria vazia -> empty-category
// Valor != number, NaN ou Infinity -> invalid-amount
// Título != string -> invalid-title
// Título.length > 25 -> title-too-long
// Data inválida ou inexistente -> invalid-date
// Categoria não existe em "categoryData" -> invalid-category
// Tipo de transação inválido -> invalid-type
// Categoria incompatível com o tipo de transação -> category-type-mismatch

export const MAX_TITLE_LENGTH = 25;

// Verifica se o valor possui mais de duas casas decimais.
const hasExcessiveDecimals = (amount: number) =>
  Math.abs(amount * 100 - Math.round(amount * 100)) > 1e-8;


export default function validateTransaction(
  transaction: Transaction,
): ExpectedError[] {
  const { amount, category, date, title, type } = transaction;

  // Erros inesperados (impossivel reprodução simplesmente pela interface)

  if (!category) throw new Error("empty-category");

  if (typeof amount !== "number" || !Number.isFinite(amount)) {
    throw new TypeError("invalid-amount");
  }

  if (typeof title !== "string") {
    throw new TypeError("invalid-title");
  }

  if (title.length > MAX_TITLE_LENGTH) throw new Error("title-too-long");

  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError("invalid-date");
  }

  if (!Object.hasOwn(categoryData, type)) {
    throw new TypeError("invalid-type");
  }

  const allCategories = [
    ...Object.keys(categoryData.expense),
    ...Object.keys(categoryData.income),
  ];

  if (!allCategories.includes(category)) {
    throw new Error("invalid-category");
  }

  if (!Object.hasOwn(categoryData[type], category)) {
    throw new Error("category-type-mismatch");
  }

  // Erros esperados

  const errors: ExpectedError[] = [];

  if (!title.trim()) errors.push("empty-title");

  const invalidCharacters = /[^\p{L}\p{N} ,.+\-&!?()]/u;
  if (invalidCharacters.test(title)) errors.push("invalid-characters");

  if (amount <= 0 || amount > 1_000_000) {
    errors.push("amount-out-of-range");
  }

  if (hasExcessiveDecimals(amount)) {
    errors.push("excessive-decimal-places");
  }

  const today = new Date();
  const minDate = new Date(today);
  const maxDate = new Date(today);

  minDate.setFullYear(today.getFullYear() - 1);
  maxDate.setFullYear(today.getFullYear() + 1);

  if (date < minDate || date > maxDate) {
    errors.push("date-too-far");
  }

  return errors;
}
