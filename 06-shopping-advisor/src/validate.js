import { requireString } from "./http.js";

export const validate = (body) => ({ prompt: requireString(body, "prompt", 2000) });
