import { expenseAgent } from "./expenseAgent.js";
import { CHAT_ROUTE, createChatApp } from "./route.js";
import { makeExpenseChat } from "./chat.js";

const port = Number(process.env.PORT) || 3005;

createChatApp(makeExpenseChat(expenseAgent)).listen(port, () => {
  console.log(`Expense assistant on http://localhost:${port}${CHAT_ROUTE}`);
});
