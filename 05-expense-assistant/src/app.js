import { createJsonApp } from "./http.js";
import { validate } from "./validate.js";

export const ROUTE = "/expenses/chat";

export const createApp = (generate) => createJsonApp({ route: ROUTE, validate, generate });
