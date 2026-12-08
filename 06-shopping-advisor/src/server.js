import { agent } from "./agent.js";
import { createApp, ROUTE } from "./app.js";
import { createShoppingService } from "./service.js";

const port = Number(process.env.PORT) || 3006;
createApp(createShoppingService(agent)).listen(port, () => {
  console.log(`POST http://localhost:${port}${ROUTE}`);
});
