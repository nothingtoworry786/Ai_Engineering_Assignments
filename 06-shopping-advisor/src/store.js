// Seed data for the store. All amounts are INR for one simulated session.
const seed = Object.freeze({
  macbookAir: { name: "MacBook Air", price: 90000, stock: 3, ramGB: "8GB", category: "laptop" },
  lenovoIdeapad: { name: "Lenovo IdeaPad", price: 45000, stock: 8, ramGB: "8GB", category: "laptop" },
  asusVivobook: { name: "ASUS Vivobook", price: 55000, stock: 5, ramGB: "16GB", category: "laptop" },
  dellInspiron: { name: "Dell Inspiron", price: 60000, stock: 0, ramGB: "16GB", category: "laptop" },
  iphone: { name: "iPhone", price: 80000, stock: 12, ramGB: "4GB", category: "accessory" },
  logitechMouse: { name: "Logitech Mouse", price: 1200, stock: 45, ramGB: "N/A", category: "accessory" },
  dellKeyboard: { name: "Dell Keyboard", price: 2500, stock: 20, ramGB: "N/A", category: "accessory" },
}).map(Object.freeze);

export const products = [
  seed.macbookAir,
  seed.lenovoIdeapad,
  seed.asusVivobook,
  seed.dellInspiron,
  seed.iphone,
  seed.logitechMouse,
  seed.dellKeyboard,
];

// Normalise a product name so lookups are case/whitespace tolerant.
export function normalize(text) {
  return text.trim().toLowerCase().replace(/\s+/g, " ");
}

// Return the RAM in GB as a number. Products without RAM info return null.
export function ramInGB(product) {
  const match = /^(\d+)\s*GB$/i.exec(product.ram ?? "");
  return match ? Number(match[1]) : null;
}

// Exact name match first; otherwise every word of the query must appear in the product name.
function findByName(productName) {
  const wanted = normalize(productName);
  if (!wanted) return [];
  const exact = products.filter((p) => normalize(p.name) === wanted);
  if (exact.length > 0) return exact;
  const words = wanted.split(" ");
  return products.filter((p) => words.every((word) => normalize(p.name).includes(word)));
}

// Look up a product by name and add availability.
export function searchProduct(productName) {
  const matches = findByName(productName).map((p) => ({ ...p, available: p.stock > 0 }));
  return { found: matches.length > 0, currency: "INR", products: matches };
}

// List products in a category, optionally filtered by price and minimum RAM. Includes out-of-stock items.
export function filterProducts({ category, maxPrice, minRamGB }) {
  const wanted = CATEGORY_ALIASES[normalize(category)] ?? normalize(category);
  const matches = products.filter(
    (p) =>
      p.category === wanted &&
      (maxPrice === undefined || p.price <= maxPrice) &&
      (minRamGB === undefined || (ramInGB(p) ?? 0) >= minRamGB),
  );
  return {
    currency: "INR",
    availableCategories: [...new Set(products.map((p) => p.category))],
    products: matches.map((p) => ({ ...p, available: p.stock > 0 })),
  };
}

// Check whether a product is in stock and return its details.
export function checkStock(productName) {
  const matches = findByName(productName);
  return {
    found: matches.length > 0,
    products: matches.map(({ name, stock }) => ({ name, stock, available: stock > 0 })),
  };
}

// Combined price of selected products, checked against stock and budget.
export function calculateTotal({ items, budget }) {
  const quantities = new Map();
  const problems = [];
  for (const { productName, quantity } of items) {
    const matches = findByName(productName);
    if (matches.length !== 1) {
      problems.push(`"${productName}" ${matches.length ? "is ambiguous" : "was not found"}`);
      continue;
    }
    quantities.set(matches[0], (quantities.get(matches[0]) ?? 0) + quantity);
  }

  const lines = [...quantities].map(([product, quantity]) => {
    if (quantity > product.stock) {
      problems.push(`${product.name}: requested ${quantity}, in stock ${product.stock}`);
    }
    return { name: product.name, unitPrice: product.price, quantity, lineTotal: product.price * quantity };
  });

  // No total for an incomplete selection, so a partial sum cannot be mistaken for the full price.
  if (lines.length === 0 || problems.some((p) => p.startsWith('"'))) {
    return { complete: false, problems };
  }
  const total = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  return {
    complete: true,
    currency: "INR",
    lines,
    total,
    purchasable: problems.length === 0,
    problems,
    ...(budget === undefined
      ? {}
      : { budget, withinBudget: total <= budget, remaining: budget - total }),
  };
}

// CATEGORY_ALIASES: "laptops" → "laptop", "accessory" → "accessories"
const CATEGORY_ALIASES = { laptops: "laptop", accessory: "accessories" };
