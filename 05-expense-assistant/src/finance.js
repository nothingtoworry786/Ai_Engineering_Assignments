import { expenses, monthlyBudget } from "./data.js";

const sum = (items) => items.reduce((total, item) => total + item.amount, 0);

export const totalExpenses = (items = expenses) => ({ currency: "INR", total: sum(items) });

export function categoryExpenses(category, items = expenses) {
  const wanted = category.trim().toLowerCase();
  const matching = items.filter((item) => item.category === wanted);
  if (matching.length === 0) {
    return {
      found: false,
      category: wanted,
      availableCategories: [...new Set(items.map((item) => item.category))],
    };
  }
  return { found: true, currency: "INR", category: wanted, total: sum(matching) };
}

export function expenseBreakdown(items = expenses) {
  const totals = {};
  for (const { category, amount } of items) {
    totals[category] = (totals[category] ?? 0) + amount;
  }
  const breakdown = Object.entries(totals)
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
  const highestCategories = breakdown
    .filter((row) => row.total === breakdown[0].total)
    .map((row) => row.category);
  return { currency: "INR", breakdown, highestCategories };
}

export function budgetStatus(proposedAmount, items = expenses, budget = monthlyBudget) {
  const total = sum(items);
  const remaining = budget - total;
  const status = {
    currency: "INR",
    budget,
    total,
    remaining,
    overBudgetBy: Math.max(0, -remaining),
  };
  if (proposedAmount === undefined) return status;

  const remainingAfter = remaining - proposedAmount;
  return {
    ...status,
    proposedAmount,
    remainingAfterPurchase: remainingAfter,
    fitsBudget: remainingAfter >= 0,
    exceedsBudgetBy: Math.max(0, -remainingAfter),
  };
}

/**
 * Bonus: adds an expense to the in-memory list. "authorized" comes from the
 * API request, never from the model.
 */
export function addExpense({ category, amount }, authorized, items = expenses) {
  if (authorized !== true) {
    return {
      added: false,
      reason: 'Not authorized. Resend the request with "allowExpenseWrite": true to add it.',
    };
  }
  const name = category.trim().toLowerCase();
  if (!name || !Number.isFinite(amount) || amount <= 0) {
    return { added: false, reason: "A category and a positive amount are required." };
  }
  const expense = { id: Math.max(0, ...items.map((item) => item.id)) + 1, category: name, amount };
  items.push(Object.freeze(expense));
  return { added: true, expense, note: "Stored in memory only. It is lost when the server restarts." };
}
