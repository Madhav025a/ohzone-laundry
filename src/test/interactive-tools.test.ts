import { describe, it, expect } from "vitest";
import { openingStatus, laundryMinutes, savingsEstimate, checkDetergent, commercialAnnualSavings, commercialPeriodBreakdown, COMMERCIAL_OZONE_RATES, COMMERCIAL_RATE_WITHOUT, COMMERCIAL_RATE_WITH } from "@/lib/interactive-tools";
describe("Erie live hours: 6 AM–10 PM daily", () => {
  it("opens at exactly 6 AM local time", () => {
    expect(openingStatus(new Date("2026-11-19T10:59:00Z"))).toEqual({ isOpen: false, minutesUntilChange: 1 });
    expect(openingStatus(new Date("2026-11-19T11:00:00Z"))).toEqual({ isOpen: true, minutesUntilChange: 960 });
  });
  it("closes at exactly 10 PM local time", () => {
    expect(openingStatus(new Date("2026-11-20T02:59:00Z"))).toEqual({ isOpen: true, minutesUntilChange: 1 });
    expect(openingStatus(new Date("2026-11-20T03:00:00Z"))).toEqual({ isOpen: false, minutesUntilChange: 480 });
  });
  it("handles summer daylight saving time and Sunday", () => {
    expect(openingStatus(new Date("2026-07-19T10:00:00Z"))).toEqual({ isOpen: true, minutesUntilChange: 960 });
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
});describe("Commercial ozone savings calculator", () => {
  it("uses the owner-supplied benchmark rates per pound", () => {
    expect(COMMERCIAL_OZONE_RATES.map((r) => [r.without, r.with])).toEqual([
      [0.05, 0.03], [0.06, 0.025], [0.03, 0.015], [0.25, 0.17], [0.13, 0.08],
    ]);
    expect(COMMERCIAL_RATE_WITHOUT).toBe(0.52);
    expect(COMMERCIAL_RATE_WITH).toBe(0.32);
  });
  it("annualizes 2,000 lbs per day to the documented example", () => {
    const result = commercialAnnualSavings(2000, "day");
    expect(result.annualPounds).toBe(730000);
    expect(result.annualWithout).toBeCloseTo(379600, 2);
    expect(result.annualWith).toBeCloseTo(233600, 2);
    expect(result.annualSavings).toBeCloseTo(146000, 2);
    expect(result.savingsPercent).toBeCloseTo(38.46, 2);
  });
  it("converts weekly, monthly, and yearly inputs to annual volume", () => {
    expect(commercialAnnualSavings(100, "week").annualPounds).toBe(5200);
    expect(commercialAnnualSavings(100, "month").annualPounds).toBe(1200);
    expect(commercialAnnualSavings(100, "year").annualPounds).toBe(100);
  });
  it("breaks annual volume back down into period figures", () => {
    const daily = commercialPeriodBreakdown(730000, "day");
    expect(daily.periodPounds).toBeCloseTo(2000, 6);
    expect(daily.totalWithout).toBeCloseTo(1040, 2);
    expect(daily.totalWith).toBeCloseTo(640, 2);
    expect(daily.savings).toBeCloseTo(400, 2);
    const monthly = commercialPeriodBreakdown(730000, "month");
    expect(monthly.savings).toBeCloseTo(146000 / 12, 2);
  });
  it("category rows sum to the total rates", () => {
    const sumWithout = COMMERCIAL_OZONE_RATES.reduce((sum, r) => sum + r.without, 0);
    const sumWith = COMMERCIAL_OZONE_RATES.reduce((sum, r) => sum + r.with, 0);
    expect(sumWithout).toBeCloseTo(COMMERCIAL_RATE_WITHOUT, 10);
    expect(sumWith).toBeCloseTo(COMMERCIAL_RATE_WITH, 10);
  });
});
