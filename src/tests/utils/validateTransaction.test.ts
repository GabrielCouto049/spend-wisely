import { describe, expect, it } from "vitest";

import type { Transaction } from "@/types/Transaction";

import validateTransaction from "@/utils/validateTransaction";

const TransactionTest: Transaction = {
  amount: 50,
  category: "shopping",
  date: new Date(),
  title: "Comprar arroz",
  type: "expense",
};

it("Retorna array vazio para valor valido", () => {
  expect(validateTransaction(TransactionTest)).toEqual([]);

  //Testando valores de titulo com caracteres válidos
  expect(
    validateTransaction({ ...TransactionTest, title: "Jantar - Restaurante" }),
  ).toEqual([]);
  expect(
    validateTransaction({ ...TransactionTest, title: "Internet + Telefone" }),
  ).toEqual([]);
  expect(
    validateTransaction({ ...TransactionTest, title: "Aluguel (janeiro)" }),
  ).toEqual([]);
});

describe("Testando erros esperados", () => {
  it("Retorna erro para título vazio", () => {
    expect(validateTransaction({ ...TransactionTest, title: "" })).toContain(
      "empty-title",
    );
  });

  it("Retorna erro para título com caracteres inválidos", () => {
    expect(
      validateTransaction({ ...TransactionTest, title: "$erro" }),
    ).toContain("invalid-characters");
    expect(
      validateTransaction({ ...TransactionTest, title: String.raw`a\b` }),
    ).toContain("invalid-characters");
    expect(
      validateTransaction({ ...TransactionTest, title: "linha\nquebrada" }),
    ).toContain("invalid-characters");
    expect(
      validateTransaction({ ...TransactionTest, title: "controle\0" }),
    ).toContain("invalid-characters");
  });

  it("Retorna erro para valor fora do limite", () => {
    expect(validateTransaction({ ...TransactionTest, amount: 0 })).toContain(
      "amount-out-of-range",
    );

    expect(validateTransaction({ ...TransactionTest, amount: -55 })).toContain(
      "amount-out-of-range",
    );

    expect(
      validateTransaction({ ...TransactionTest, amount: 3_525_242_425 }),
    ).toContain("amount-out-of-range");
  });

  it("Retorna erro para valor com mais de duas casas decimais", () => {
    expect(
      validateTransaction({ ...TransactionTest, amount: 2.732 }),
    ).toContain("excessive-decimal-places");
  });

  it("Retorna erro para data muito distante", () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() + 2);

    expect(validateTransaction({ ...TransactionTest, date })).toContain(
      "date-too-far",
    );
  });
});

describe("Testando erros inesperados", () => {
  it("Lança erro para valor infinito e NaN", () => {
    //Não tenho certeza se é realmente necessário já que out-of-range já pega
    expect(() =>
      validateTransaction({ ...TransactionTest, amount: Infinity }),
    ).toThrow(/invalid-amount/i);

    expect(() =>
      validateTransaction({ ...TransactionTest, amount: NaN }),
    ).toThrow(/invalid-amount/i);
  });

  it.for([
    { label: "valor", prop: "amount"},
    { label: "categoria", prop: "category" },
    { label: "tipo", prop: "type" },
    { label: "data", prop: "date" },
  ])("Lança erro para $label inválido(a)", ({ prop }) => {
    expect(() =>
      validateTransaction({ ...TransactionTest, [prop]: "erro" }),
    ).toThrow(/invalid/i);
  });
});

it("Aceita títulos com até 25 caracteres", () => {
  expect(
    validateTransaction({ ...TransactionTest, title: "a".repeat(25) }),
  ).toEqual([]);
});

it("Lança erro para títulos com mais de 25 caracteres", () => {
  expect(() =>
    validateTransaction({ ...TransactionTest, title: "a".repeat(26) }),
  ).toThrow(/title-too-long/i);
});

it("Lança erro para categorias que não pertencem ao tipo", () => {
  expect(() =>
    //@ts-expect-error Aqui tem uma data errada de proposito para teste
    validateTransaction({
      ...TransactionTest,
      category: "gifts",
      type: "expense",
    }),
  ).toThrow(/category-type-mismatch/);
});
