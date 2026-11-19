export type DetergentCondition = "dried" | "empty" | "scrapable" | "medium" | "large" | "watery";
// Preserve the guide's suitability categories; receiving shelters must still approve a blend.
export function classifyRescuedDetergent(condition: DetergentCondition) {
  if (condition === "dried" || condition === "empty" || condition === "watery") return "exclude";
  if (condition === "scrapable") return "evaluate";
  return "collect";
}
export const rescueGuide = {
  trialYears: 7,
  shelterApprovalRequired: true,
  ownerPermissionRequired: true,
  mixWithOtherCleaningChemicals: false,
};
