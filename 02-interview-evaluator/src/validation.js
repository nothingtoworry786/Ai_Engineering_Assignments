import { nonEmptyString } from "./respond.js";

export function checkRequest(body) {
  const request = {
    topic: nonEmptyString(body, "topic", 100),
    difficulty: nonEmptyString(body, "difficulty", 50),
    question: nonEmptyString(body, "question"),
    candidateAnswer: nonEmptyString(body, "candidateAnswer"),
  };

  // Optional bonus field.
  if (body.referenceAnswer !== undefined) {
    request.referenceAnswer = nonEmptyString(body, "referenceAnswer");
  }

  return request;
}
