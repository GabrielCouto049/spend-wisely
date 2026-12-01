import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { useGlobalStore } from "../../store/useGlobalStore";

const transaction = {
  amount: 10,
  category: "housing",
  date: new Date(),
  title: "Teste",
  type: "expense",
} as const;

beforeEach(() => {
  useGlobalStore.setState({ transactions: [] });
  useGlobalStore.getState().resetErrors();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

it("Gera id quando crypto.randomUUID não está disponível", () => {
  vi.stubGlobal("crypto", {
    getRandomValues: (bytes: Uint8Array) => {
      bytes.set(Array.from({ length: bytes.length }, (_, index) => index));
      return bytes;
    },
  });

  const saved = useGlobalStore.getState().addTransaction({ ...transaction });

  expect(saved).toBe(true);
  expect(useGlobalStore.getState().transactions[0]?.id).toBe(
    "00010203-0405-4607-8809-0a0b0c0d0e0f",
  );
});
