import test from "node:test";
import assert from "node:assert/strict";
import { AIMessage } from "@langchain/core/messages";
import { createApp, ROUTE } from "../src/app.js";
import * as finance from "../src/finance.js";
import { createExpenseService } from "../src/service.js";
import { tools } from "../src/tools.js";
import { post } from "./helpers.js";

test("reference totals", () => {
  assert.equal(finance.totalExpenses().total, 13500);
  const { breakdown, highestCategories } = finance.expenseBreakdown();
  assert.deepEqual(
    Object.fromEntries(breakdown.map((r) => [r.category, r.total])),
    { shopping: 5500, food: 2200, entertainment: 2200, travel: 1800, utilities: 1800 },
  );
  assert.deepEqual(highestCategories, ["shopping"]);
  assert.equal(finance.budgetStatus().remaining, 6500);
  assert.equal(finance.categoryExpenses(" Food ").total, 2200);
});

test("proposed purchase, unknown category, empty data and over budget", () => {
  assert.equal(finance.budgetStatus(8000).exceedsBudgetBy, 1500);
  assert.equal(finance.budgetStatus(6500).fitsBudget, true);
  assert.equal(finance.categoryExpenses("rent").found, false);
  assert.equal(finance.totalExpenses([]).total, 0);
  assert.deepEqual(finance.expenseBreakdown([]).highestCategories, []);
  assert.equal(finance.budgetStatus(undefined, [{ amount: 150 }], 100).overBudgetBy, 50);
});

test("tools validate their input", async () => {
  assert.equal(tools.length, 5);
  const byName = Object.fromEntries(tools.map((t) => [t.name, t]));
  assert.match(await byName.get_total_expenses.invoke({}), /13500/);
  await assert.rejects(byName.get_category_expenses.invoke({ category: 1 }));
  await assert.rejects(byName.get_budget_status.invoke({ proposedAmount: -1 }));
});

test("endpoint contract", async () => {
  const app = createApp(createExpenseService({ invoke: async () => ({ messages: [new AIMessage("INR 13,500")] }) }));
  const ok = await post(app, ROUTE, { prompt: "Total?" });
  assert.deepEqual([ok.status, ok.body], [200, { response: "INR 13,500" }]);
  assert.equal((await post(app, ROUTE, { prompt: "" })).status, 400);
  const failing = createApp(async () => { throw new Error("boom"); });
  assert.equal((await post(failing, ROUTE, { prompt: "Total?" })).status, 502);
});

test("add_expense needs authorization and a positive amount", () => {
  const items = [{ id: 1, category: "food", amount: 10 }];
  const input = { category: "Rent", amount: 500 };
  assert.equal(finance.addExpense(input, false, items).added, false);
  assert.equal(finance.addExpense({ ...input, amount: -5 }, true, items).added, false);
  assert.equal(items.length, 1);
  assert.equal(finance.addExpense(input, true, items).expense.id, 2);
  assert.equal(finance.categoryExpenses("rent", items).total, 500);
});

test("the tool takes permission from the request, and allows one write", async () => {
  const add = tools.find((t) => t.name === "add_expense");
  const input = { category: "rent", amount: 100 };
  assert.match(await add.invoke(input), /"added":false/);
  const config = { context: { writePermission: { remaining: 1 } } };
  assert.match(await add.invoke(input, config), /"added":true/);
  assert.match(await add.invoke(input, config), /"added":false/);
});
