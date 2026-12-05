import { describe, expect, it, vi } from "vitest";

// Stub network access: fetchCurrencyRates returns EUR base -> USD = 2.
vi.mock("./api.js", () => ({
  convertCurrency: vi.fn(async (amount: number) => amount),
  fetchCurrencyRates: vi.fn(async (from: string) => ({ USD: 2, [from]: 1 })),
}));

import {
  calculateExpenseSummary,
  calculateExpenseByCategory,
  calculateMemberBreakdown,
  getCurrentMonthExpenseByCategory,
} from "./calculations.svelte.js";
import { formatDateKey } from "./utils.js";
import type { Expense } from "../types.js";

function expense(overrides: Partial<Expense> & Pick<Expense, "amount" | "category">): Expense {
  const base: Expense = {
    id: Math.random().toString(36).slice(2),
    amount: 0,
    category: "Other",
    date: "2026-01-15",
    currency: "USD",
  };
  return { ...base, ...overrides };
}

describe("calculateExpenseSummary", () => {
  it("computes totals, counts, and averages", async () => {
    const items = [
      expense({ amount: 60, category: "Food & Dining" }),
      expense({ amount: 40, category: "Transportation" }),
    ];
    const out = await calculateExpenseSummary(items, "USD");
    expect(out).toEqual({ total: 100, count: 2, average: 50 });
  });

  it("returns zeros for empty ledgers", async () => {
    expect(await calculateExpenseSummary([], "USD")).toEqual({ total: 0, count: 0, average: 0 });
  });
});

describe("calculateExpenseByCategory", () => {
  it("groups expenses by category with percentages", async () => {
    const items = [
      expense({ amount: 60, category: "Food & Dining" }),
      expense({ amount: 40, category: "Transportation" }),
    ];
    const result = await calculateExpenseByCategory(items, "USD");
    expect(result.total).toBe(100);
    expect(result.data).toHaveLength(2);
    const byName = Object.fromEntries(result.data.map((d) => [d.category, d]));
    expect(byName["Food & Dining"].percentage).toBeCloseTo(60);
    expect(byName["Transportation"].percentage).toBeCloseTo(40);
  });
});

describe("calculateMemberBreakdown", () => {
  it("only counts expenses attributed to a member", async () => {
    const items = [
      expense({ amount: 30, category: "Food & Dining", authorNickname: "Alice" }),
      expense({ amount: 70, category: "Food & Dining", authorNickname: "Bob" }),
      expense({ amount: 500, category: "Food & Dining" }), // no attribution
    ];
    const result = await calculateMemberBreakdown(items, "USD");
    expect(result.total).toBe(100);
    expect(result.data).toHaveLength(2);
  });
});

describe("getCurrentMonthExpenseByCategory", () => {
  it("only includes expenses dated in the current month", async () => {
    const now = new Date();
    const thisMonth = formatDateKey(now);
    const lastMonth = formatDateKey(new Date(now.getFullYear(), now.getMonth() - 1, 15));

    const items = [
      expense({ amount: 25, category: "Food & Dining", date: thisMonth }),
      expense({ amount: 900, category: "Old", date: lastMonth }),
    ];
    const totals = await getCurrentMonthExpenseByCategory(items, "USD");
    expect(totals).toEqual({ "Food & Dining": 25 });
  });
});
