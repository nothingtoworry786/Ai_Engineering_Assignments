import { agent } from "./agent.js";
import { createApp, ROUTE } from "./app.js";
import { createExpenseService } from "./service.js";

const port = Number(process.env.PORT) || 3005;
createApp(createExpenseService(agent)).listen(port, () => {
  console.log(`POST http://localhost:${port}${ROUTE}`);
});
