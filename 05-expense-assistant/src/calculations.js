import { expenseList, BUDGET } from "./expenses.js";

const add = (rows) => rows.reduce((total, row) => total + row.amount, 0);

export const sumAll = (rows = expenseList) => ({ currency: "INR", total: add(rows) });

export function sumForCategory(category, rows = expenseList) {
  const wanted = category.trim().toLowerCase();
  const hits = rows.filter((row) => row.category === wanted);
  if (hits.length === 0) {
    return {
      found: false,
      category: wanted,
      availableCategories: [...new Set(rows.map((row) => row.category))],
    };
  }
  return { found: true, currency: "INR", category: wanted, total: add(hits) };
}

export function groupByCategory(rows = expenseList) {
  const totals = {};
  for (const { category, amount } of rows) {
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

export function budgetReport(proposedAmount, rows = expenseList, budget = BUDGET) {
  const total = add(rows);
  const remaining = budget - total;
  const report = {
    currency: "INR",
    budget,
    total,
    remaining,
    overBudgetBy: Math.max(0, -remaining),
  };
  if (proposedAmount === undefined) return report;

  const after = remaining - proposedAmount;
  return {
    ...report,
    proposedAmount,
    remainingAfterPurchase: after,
    fitsBudget: after >= 0,
    exceedsBudgetBy: Math.max(0, -after),
  };
}

// Bonus tool. "authorized" comes from the HTTP request, never from the model.
export function recordExpense({ category, amount }, authorized, rows = expenseList) {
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
  const row = { id: Math.max(0, ...rows.map((r) => r.id)) + 1, category: name, amount };
  rows.push(Object.freeze(row));
  return { added: true, expense: row, note: "Stored in memory only. It is lost when the server restarts." };
}
