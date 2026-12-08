import { handlePost } from "./respond.js";
import { checkRequest } from "./validation.js";

export const EVALUATE_PATH = "/interview/evaluate";

export const buildApp = (grade) =>
  handlePost({ path: EVALUATE_PATH, parse: checkRequest, call: grade });
