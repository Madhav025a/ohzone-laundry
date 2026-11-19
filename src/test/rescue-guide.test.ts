import { describe, expect, it } from "vitest";
import { classifyRescuedDetergent, rescueGuide } from "@/lib/rescue-guide";
describe("Animal Shelters3 guide rules", () => {
  it("excludes dried, empty, and watery residue from the shelter collection", () => {
    for (const condition of ["dried", "empty", "watery"] as const)
      expect(classifyRescuedDetergent(condition)).toBe("exclude");
  });
  it("requires evaluation of small scrapable amounts", () => {
    expect(classifyRescuedDetergent("scrapable")).toBe("evaluate");
  });
  it("permits medium and larger usable amounts subject to shelter approval", () => {
    expect(classifyRescuedDetergent("medium")).toBe("collect");
    expect(classifyRescuedDetergent("large")).toBe("collect");
    expect(rescueGuide.shelterApprovalRequired).toBe(true);
  });
  it("requires owner permission", () => {
    expect(rescueGuide.ownerPermissionRequired).toBe(true);
  });
  it("never permits other cleaning chemicals in the blend", () => {
    expect(rescueGuide.mixWithOtherCleaningChemicals).toBe(false);
  });
  it("records the documented seven years of trials", () => {
    expect(rescueGuide.trialYears).toBe(7);
  });
});
