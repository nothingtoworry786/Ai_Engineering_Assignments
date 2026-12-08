import test from "node:test";
import assert from "node:assert/strict";
import { AIMessage, ToolMessage } from "@langchain/core/messages";
import { createApp, ROUTE } from "../src/app.js";
import * as catalogue from "../src/catalogue.js";
import { createShoppingService } from "../src/service.js";
import { storeTools } from "../src/tools.js";
import { post } from "./helpers.js";

const names = (result) => result.products.map((p) => p.name);

test("lookup and stock", () => {
  assert.equal(catalogue.searchProduct(" macbook  air ").products[0].price, 90000);
  assert.equal(catalogue.searchProduct("iPhone").found, false);
  assert.equal(catalogue.searchProduct(" ").found, false);
  assert.equal(catalogue.checkStock("Dell Inspiron").products[0].available, false);
});

test("filters are inclusive and report stock", () => {
  const under = catalogue.filterProducts({ category: "Laptops", maxPrice: 60000 });
  assert.deepEqual(names(under), ["Lenovo IdeaPad", "ASUS Vivobook", "Dell Inspiron"]);
  const ram = catalogue.filterProducts({ category: "laptop", maxPrice: 60000, minRamGB: 16 });
  assert.deepEqual(ram.products.filter((p) => p.available).map((p) => p.name), ["ASUS Vivobook"]);
  assert.deepEqual(names(catalogue.filterProducts({ category: "laptop", minRamGB: 64 })), []);
  assert.deepEqual(names(catalogue.filterProducts({ category: "accessories", minRamGB: 8 })), []);
});

test("combined totals", () => {
  const bundle = catalogue.calculateTotal({
    items: [{ productName: "ASUS Vivobook", quantity: 1 }, { productName: "Logitech Mouse", quantity: 1 }],
    budget: 60000,
  });
  assert.deepEqual([bundle.total, bundle.withinBudget, bundle.purchasable], [56500, true, true]);
  assert.equal(catalogue.calculateTotal({ items: [{ productName: "Dell Inspiron", quantity: 1 }] }).purchasable, false);
  assert.equal(catalogue.calculateTotal({ items: [{ productName: "iPhone", quantity: 1 }] }).complete, false);
});

test("tool input validation", async () => {
  const byName = Object.fromEntries(storeTools.map((t) => [t.name, t]));
  assert.match(await byName.check_stock.invoke({ productName: "Dell Inspiron" }), /"stock":0/);
  await assert.rejects(byName.filter_products.invoke({ category: "laptop", maxPrice: -1 }));
  await assert.rejects(byName.filter_products.invoke({ category: "laptop", minRamGB: 0 }));
});

test("endpoint: sources are enforced and failed search is disclosed", async () => {
  const service = createShoppingService({
    invoke: async () => ({
      messages: [
        new ToolMessage({ content: "failed", tool_call_id: "1", name: "tavily_search", status: "error" }),
        new AIMessage("Online: https://fake.example.com"),
      ],
    }),
  });
  const res = await post(createApp(service), ROUTE, { prompt: "Compare" });
  assert.equal(res.status, 200);
  assert.doesNotMatch(res.body.response, /fake\.example/);
  assert.match(res.body.response, /no online prices were verified/);
  assert.equal((await post(createApp(service), ROUTE, {})).status, 400);
});
