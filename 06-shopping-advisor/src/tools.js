import { tool } from "langchain";
import * as z from "zod";
import * as catalogue from "./catalogue.js";

// Wraps a business function as a logged tool. The tool's name and description are kept short.
function storeTool(name, description, schema, run) {
  return tool(
    async (input) => {
      console.log(`[tool executed] ${name} ${JSON.stringify(input)}`);
      return JSON.stringify(run(input));
    },
    { name, description, schema },
  );
}

export const storeTools = [
  storeTool(
    "search_product",
    "Look up a store product by name: price, specifications and stock.",
    z.object({ productName: z.string().min(1).describe("Product name, for example ASUS Vivobook") }),
    (input) => catalogue.searchProduct(input.productName),
  ),
  storeTool(
    "filter_products",
    "List store products in a category, optionally by maximum price (inclusive) and minimum RAM. Includes out-of-stock items.",
    z.object({
      category: z.string().min(1).describe("laptop or accessories"),
      maxPrice: z.number().min(0).optional().describe("Maximum price in INR"),
      minRamGB: z.number().int().min(1).optional().describe("Minimum RAM in GB"),
    }),
    catalogue.filterProducts,
  ),
  storeTool(
    "check_stock",
    "Check whether a store product is in stock.",
    z.object({ productName: z.string().min(1).describe("Product name") }),
    (input) => catalogue.checkStock(input.productName),
  ),
  storeTool(
    "calculate_total",
    "Exact combined price of selected store products, checked against stock and an optional budget.",
    z.object({
      items: z
        .array(z.object({ productName: z.string().min(1), quantity: z.number().int().min(1) }))
        .min(1),
      budget: z.number().min(0).optional().describe("Budget in INR"),
    }),
    catalogue.calculateTotal,
  ),
];
