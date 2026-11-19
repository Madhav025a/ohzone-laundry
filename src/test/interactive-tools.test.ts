import { describe, it, expect } from "vitest";
import { openingStatus, laundryMinutes, savingsEstimate, checkDetergent } from "@/lib/interactive-tools";
describe("Erie live hours: 6 AM–9 PM daily", () => {
  it("opens at exactly 6 AM local time", () => {
    expect(openingStatus(new Date("2026-11-19T10:59:00Z"))).toEqual({ isOpen: false, minutesUntilChange: 1 });
    expect(openingStatus(new Date("2026-11-19T11:00:00Z"))).toEqual({ isOpen: true, minutesUntilChange: 900 });
  });
  it("closes at exactly 9 PM local time", () => {
    expect(openingStatus(new Date("2026-11-20T01:59:00Z"))).toEqual({ isOpen: true, minutesUntilChange: 1 });
    expect(openingStatus(new Date("2026-11-20T02:00:00Z"))).toEqual({ isOpen: false, minutesUntilChange: 540 });
  });
  it("handles summer daylight saving time and Sunday", () => {
    expect(openingStatus(new Date("2026-07-19T10:00:00Z"))).toEqual({ isOpen: true, minutesUntilChange: 900 });
  });
});
describe("Adjustable hypothetical calculators", () => {
  it("includes sequential washing, drying, and handling", () => expect(laundryMinutes(30, 45, 15, 2)).toBe(165));
  it("calculates reductions from inputs rather than claiming fixed savings", () => {
    expect(savingsEstimate(5, 10, 1, 50, 20)).toEqual({ water: 25, detergent: 1 });
    expect(savingsEstimate(5, 10, 1, 0, 0)).toEqual({ water: 0, detergent: 0 });
  });
});
describe("Interactive detergent safety", () => {
  it("rejects mixed or unknown contents", () => expect(checkDetergent("large", true, true, true, false)).toBe("unsafe"));
  it("requires owner permission", () => expect(checkDetergent("large", false, true, true, true)).toBe("permission"));
  it("requires shelter approval", () => expect(checkDetergent("large", true, false, true, true)).toBe("permission"));
  it("requires shelter restrictions to be met", () => expect(checkDetergent("large", true, true, false, true)).toBe("permission"));
  it("keeps dried, empty, and watery residue out", () => {
    for (const condition of ["dried", "empty", "watery"] as const) expect(checkDetergent(condition, true, true, true, true)).toBe("exclude");
  });
  it("requires assessment of scrapable residue", () => expect(checkDetergent("scrapable", true, true, true, true)).toBe("evaluate"));
  it("allows medium and large candidates only with all checks", () => {
    for (const condition of ["medium", "large"] as const) expect(checkDetergent(condition, true, true, true, true)).toBe("collect");
  });
});