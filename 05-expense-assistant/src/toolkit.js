import { tool } from "langchain";
import * as z from "zod";
import * as calc from "./calculations.js";

// Wraps a plain function as a logged tool so the trace shows what ran.
function wrapTool(name, description, schema, run) {
  return tool(
    async (input, config) => {
      console.log(`[tool executed] ${name} ${JSON.stringify(input)}`);
      return JSON.stringify(run(input, config));
    },
    { name, description, schema },
  );
}

export const expenseTools = [
  wrapTool(
    "get_total_expenses",
    "Total amount spent this month.",
    z.object({}),
    () => calc.sumAll(),
  ),
  wrapTool(
    "get_category_expenses",
    "Amount spent in one category. Reports when the category has no records.",
    z.object({ category: z.string().describe("Expense category, for example food or rent") }),
    ({ category }) => calc.sumForCategory(category),
  ),
  wrapTool(
    "get_expense_breakdown",
    "Spending grouped by category, highest first. Use for comparisons and saving suggestions.",
    z.object({}),
    () => calc.groupByCategory(),
  ),
  wrapTool(
    "get_budget_status",
    "Monthly budget, total spent and remaining balance. Pass proposedAmount to check whether a further purchase fits.",
    z.object({
      proposedAmount: z.number().min(0).optional().describe("Extra spend in INR the user is considering"),
    }),
    ({ proposedAmount }) => calc.budgetReport(proposedAmount),
  ),
  wrapTool(
    "add_expense",
    "Record one new expense. Use only when the user clearly asks to add it.",
    z.object({
      category: z.string().min(1).describe("Expense category"),
      amount: z.number().min(0.01).describe("Amount in INR"),
    }),
    (input, config) => {
      // Permission and the one-write limit belong to this request, not to the model.
      const permission = config?.context?.writePermission;
      const result = calc.recordExpense(input, permission?.remaining > 0);
      if (result.added) permission.remaining -= 1;
      return result;
    },
  ),
];
