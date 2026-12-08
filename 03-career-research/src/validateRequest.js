import { fieldText, InvalidBody } from "./web.js";

export function readProfile(body) {
  const targetRole = fieldText(body, "targetRole", 100);
  const experienceLevel = fieldText(body, "experienceLevel", 50);
  const location = fieldText(body, "location", 100);

  const skills = body.currentSkills;
  const skillsOk =
    Array.isArray(skills) &&
    skills.length <= 50 &&
    skills.every((s) => typeof s === "string" && s.trim() && s.length <= 100);
  if (!skillsOk) {
    throw new InvalidBody("currentSkills must be an array of up to 50 non-empty strings");
  }

  const weeksAvailable = body.weeksAvailable ?? 4;
  if (!Number.isInteger(weeksAvailable) || weeksAvailable < 1 || weeksAvailable > 52) {
    throw new InvalidBody("weeksAvailable must be a whole number from 1 to 52");
  }

  return {
    targetRole,
    experienceLevel,
    location,
    currentSkills: skills.map((s) => s.trim()),
    weeksAvailable,
  };
}
