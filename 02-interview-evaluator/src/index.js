import { buildApp, EVALUATE_PATH } from "./routes.js";
import { gradeAnswer } from "./evaluator.js";

const port = Number(process.env.PORT) || 3002;

buildApp(gradeAnswer).listen(port, () => {
  console.log(`Interview evaluator on http://localhost:${port}${EVALUATE_PATH}`);
});
