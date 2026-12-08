import { careerAgent } from "./careerAgent.js";
import { ANALYZE_ROUTE, createCareerApp } from "./route.js";
import { makeAnalyzer } from "./analyze.js";

const port = Number(process.env.PORT) || 3003;

createCareerApp(makeAnalyzer(careerAgent)).listen(port, () => {
  console.log(`Career research API on http://localhost:${port}${ANALYZE_ROUTE}`);
});
