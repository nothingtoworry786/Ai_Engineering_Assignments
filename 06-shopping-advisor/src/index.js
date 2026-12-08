import { requireValue } from "./settings.js";
import { expenseAgent } from "./expenseAgent.js";
import { CHAT_ROUTE, createChatApp } from "./route.js";
import { makeShoppingChat } from "./chat.js";

const port = Number(process.env.PORT) || 3006;

createChatApp(makeShoppingChat(expenseAgent)).listen(port, () => {
  console.log(`Shopping advisor on http://localhost:${port}${CHAT_ROUTE}`);
});
