import { expressRoute } from "./web.js";
import { readProfile } from "./validateRequest.js";

export const ANALYZE_ROUTE = "/career/analyze";

export const createCareerApp = (analyze) =>
  expressRoute({ url: ANALYZE_ROUTE, read: readProfile, ask: analyze });
