import { jsonEndpoint } from "./endpoint.js";
import { parseCustomerRequest } from "./input.js";

export const PATH = "/support/reply";

export const makeSupportApi = (reply) =>
  jsonEndpoint({ route: PATH, parse: parseCustomerRequest, run: reply });
