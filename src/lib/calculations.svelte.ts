import { warmConversionRates, convertToDisplayCurrencySync } from './currency.js';
import type { Expense, ExpenseSummary, CategoryData } from '../types.js';

export async function calculateExpenseSummary(expense: Expense[], currency: string): Promise<ExpenseSummary> {
  const expenseItems = expense;
  await warmConversionRates(expenseItems.map(item => item.currency), currency);
  let total = 0;
  for (const item of expenseItems) {
    const converted = convertToDisplayCurrencySync(item.amount, item.currency, currency);
    total += converted.amount;
  }
  const count = expenseItems.length;
  return { total, count, average: count > 0 ? total / count : 0 };
}

export async function calculateExpenseByCategory(expense: Expense[], currency: string): Promise<{ data: CategoryData[]; total: number }> {
  const expenseItems = expense;
  await warmConversionRates(expenseItems.map(item => item.currency), currency);
  const categoryTotals: Record<string, number> = {};
  for (const item of expenseItems) {
    const converted = convertToDisplayCurrencySync(item.amount, item.currency, currency);
    if (!categoryTotals[item.category]) categoryTotals[item.category] = 0;
    categoryTotals[item.category] += converted.amount;
  }
  const total = Object.values(categoryTotals).reduce((sum, amt) => sum + amt, 0);
  const data: CategoryData[] = Object.entries(categoryTotals).map(([category, amount]) => ({
    category, amount, percentage: total > 0 ? (amount / total) * 100 : 0
  }));
  return { data, total };
}

export async function calculateMemberBreakdown(expense: Expense[], currency: string): Promise<{ data: CategoryData[]; total: number }> {
  const attributedItems = expense.filter(item => item.authorNickname);
  await warmConversionRates(attributedItems.map(item => item.currency), currency);
  const memberTotals: Record<string, number> = {};
  for (const item of attributedItems) {
    const nickname = item.authorNickname as string;
    const converted = convertToDisplayCurrencySync(item.amount, item.currency, currency);
    memberTotals[nickname] = (memberTotals[nickname] || 0) + converted.amount;
  }
  const total = Object.values(memberTotals).reduce((sum, amt) => sum + amt, 0);
  const data: CategoryData[] = Object.entries(memberTotals).map(([category, amount]) => ({
    category, amount, percentage: total > 0 ? (amount / total) * 100 : 0
  }));
  return { data, total };
}

export async function getCurrentMonthExpenseByCategory(expense: Expense[], currency: string): Promise<Record<string, number>> {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const items = expense.filter(item => {
    const [y, m] = item.date.split('-').map(Number);
    return y === year && m - 1 === month;
  });
  await warmConversionRates(items.map(item => item.currency), currency);
  const totals: Record<string, number> = {};
  for (const item of items) {
    const converted = convertToDisplayCurrencySync(item.amount, item.currency, currency);
    totals[item.category] = (totals[item.category] || 0) + converted.amount;
  }
  return totals;
}
