import { helpdeskAgent } from "./helpdeskAgent.js";
import { createChatApp, HELPDESK_ROUTE } from "./route.js";
import { answerQuestions } from "./helpdeskChat.js";

const port = Number(process.env.PORT) || 3004;

createChatApp(answerQuestions(helpdeskAgent)).listen(port, () => {
  console.log(`Helpdesk listening on http://localhost:${port}${HELPDESK_ROUTE}`);
});
