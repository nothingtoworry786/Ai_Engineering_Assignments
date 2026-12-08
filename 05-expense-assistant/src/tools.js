import { tool } from "langchain";
import * as z from "zod";
import * as finance from "./finance.js";

/** Wraps a business function as a logged tool. */
function expenseTool(name, description, schema, run) {
  return tool(
    async (input, config) => {
      console.log(`[tool executed] ${name} ${JSON.stringify(input)}`);
      return JSON.stringify(run(input, config));
    },
    { name, description, schema },
  );
}

export const tools = [
  expenseTool(
    "get_total_expenses",
    "Total amount spent this month.",
    z.object({}),
    () => finance.totalExpenses(),
  ),
  expenseTool(
    "get_category_expenses",
    "Amount spent in one category. Reports when the category has no records.",
    z.object({ category: z.string().describe("Expense category, for example food or rent") }),
    ({ category }) => finance.categoryExpenses(category),
  ),
  expenseTool(
    "get_expense_breakdown",
    "Spending grouped by category, highest first. Use for comparisons and saving suggestions.",
    z.object({}),
    () => finance.expenseBreakdown(),
  ),
  expenseTool(
    "get_budget_status",
    "Monthly budget, total spent and remaining balance. Pass proposedAmount to check whether a further purchase fits.",
    z.object({
      proposedAmount: z.number().min(0).optional().describe("Extra spend in INR the user is considering"),
    }),
    ({ proposedAmount }) => finance.budgetStatus(proposedAmount),
  ),
  expenseTool(
    "add_expense",
    "Record one new expense. Use only when the user clearly asks to add it.",
    z.object({
      category: z.string().min(1).describe("Expense category"),
      amount: z.number().min(0.01).describe("Amount in INR"),
    }),
    (input, config) => {
      // Permission and the one-write limit belong to this request, not to the model.
      const permission = config?.context?.writePermission;
      const result = finance.addExpense(input, permission?.remaining > 0);
      if (result.added) permission.remaining -= 1;
      return result;
    },
  ),
];
