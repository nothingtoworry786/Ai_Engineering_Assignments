import { tool } from "langchain";
import * as z from "zod";
import { campusInfo } from "./campusData.js";

export const KNOWN_TOPICS = campusInfo.map((row) => row.topic);

export function lookupTopic(topic) {
  const key = topic.trim().toLowerCase();
  const row = campusInfo.find((entry) => entry.topic === key);
  if (row) return { found: true, ...row };
  return { found: false, topic: key, availableTopics: KNOWN_TOPICS };
}

export const universityInfoTool = tool(
  async ({ topic }) => {
    const result = lookupTopic(topic);
    console.log(`[tool executed] get_university_information topic="${topic}" found=${result.found}`);
    return JSON.stringify(result);
  },
  {
    name: "get_university_information",
    description:
      "Look up official university policy for one topic. Call once per topic when a question covers several.",
    schema: z.object({
      topic: z.string().describe(`One university topic: ${KNOWN_TOPICS.join(", ")}`),
    }),
  },
);
