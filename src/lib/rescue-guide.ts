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
/** The guide's seven steps in order; the page and its structured data share this text. */
export const rescueSteps = [
  {
    title: "Gather and drain",
    copy: "With the owner’s permission, stand discarded bottles upright so remaining detergent drains to the bottom overnight.",
    alt: "Discarded detergent bottles collected in a recycling bin",
  },
  {
    title: "Cut",
    copy: "The owner, attendant, or organizer carefully separates bottle bottoms from upper portions. Keep the work surface clean and handle tools cautiously.",
    alt: "Cut detergent bottle bottoms with collection tools",
  },
  {
    title: "Evaluate",
    copy: "Exclude dried, tacky, or empty residue. Assess small scrapable amounts carefully. Medium and larger usable amounts may be collected when they meet shelter requirements. Keep watery detergent out of the main shelter collection.",
    alt: "Bottle bottoms used to evaluate remaining detergent",
  },
  {
    title: "Collect",
    copy: "Pour or scrape acceptable detergent into the main collection bottle. Keep other products separate; never add bleach or other cleaning chemicals.",
    alt: "Transferring remaining detergent into a collection bottle",
  },
  {
    title: "Consolidate",
    copy: "When the main bottle is about three-quarters full, transfer it to a clear pitcher and inspect its consistency again.",
    alt: "Blue rescued detergent being poured into a clear pitcher",
  },
  {
    title: "Bottle",
    copy: "Transfer approved detergent into clean, inspected reusable bottles. Fill below the neck and securely close each leakproof top. Follow applicable repackaging and labeling requirements.",
    alt: "Pouring rescued detergent from a pitcher into small delivery bottles",
  },
  {
    title: "Box and deliver",
    copy: "Arrange bottles in sturdy carrying boxes and deliver only to the shelter that approved the detergent. Agree on returning empty containers for reuse.",
    alt: "Rescued detergent bottles arranged in carrying boxes for shelter delivery",
  },
] as const;
