import { business } from "@/lib/ohzone";
import { classifyRescuedDetergent, type DetergentCondition } from "@/lib/rescue-guide";

export function openingStatus(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: business.hours.timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const minutes = Number(parts.find((p) => p.type === "hour")?.value) * 60 + Number(parts.find((p) => p.type === "minute")?.value);
  const [openHour = 6, openMinute = 0] = business.hours.opens.split(":").map(Number);
  const [closeHour = 22, closeMinute = 0] = business.hours.closes.split(":").map(Number);
  const opens = openHour * 60 + openMinute;
  const closes = closeHour * 60 + closeMinute;
  const isOpen = minutes >= opens && minutes < closes;
  return { isOpen, minutesUntilChange: isOpen ? closes - minutes : (opens - minutes + 1440) % 1440 };
}

// Editable hypothetical inputs, never installed machine capacities or confirmed cycle timings.
export function laundryMinutes(wash: number, dry: number, handling: number, batches: number) {
  return (wash + dry) * batches + handling;
}
export function savingsEstimate(loads: number, hotWaterPerLoad: number, detergentPerLoad: number, waterReduction: number, detergentReduction: number) {
  return {
    water: loads * hotWaterPerLoad * waterReduction / 100,
    detergent: loads * detergentPerLoad * detergentReduction / 100,
  };
}
export function checkDetergent(condition: DetergentCondition, owner: boolean, shelter: boolean, requirements: boolean, pure: boolean) {
  if (!pure) return "unsafe";
  const category = classifyRescuedDetergent(condition);
  if (category === "exclude") return "exclude";
  if (!owner || !shelter || !requirements) return "permission";
  return category;
}

// Commercial ozone calculator: industry-benchmark $/lb rates supplied by the site owner.
// Illustrative estimates only — never presented as Ohzone's measured performance.
export const COMMERCIAL_OZONE_RATES = [
  { key: "water", label: "Water and sewer", without: 0.05, with: 0.03 },
  { key: "energy", label: "Energy", without: 0.06, with: 0.025 },
  { key: "chemicals", label: "Chemicals", without: 0.03, with: 0.015 },
  { key: "labor", label: "Labor", without: 0.25, with: 0.17 },
  { key: "linen", label: "Linen replacement", without: 0.13, with: 0.08 },
] as const;
export const COMMERCIAL_RATE_WITHOUT = 0.52;
export const COMMERCIAL_RATE_WITH = 0.32;
export type CommercialPeriod = "day" | "week" | "month" | "year";
export const COMMERCIAL_PERIOD_MULTIPLIERS: Record<CommercialPeriod, number> = {
  day: 365,
  week: 52,
  month: 12,
  year: 1,
};
export function commercialAnnualSavings(pounds: number, period: CommercialPeriod) {
  const annualPounds = pounds * COMMERCIAL_PERIOD_MULTIPLIERS[period];
  const annualWithout = annualPounds * COMMERCIAL_RATE_WITHOUT;
  const annualWith = annualPounds * COMMERCIAL_RATE_WITH;
  const annualSavings = annualWithout - annualWith;
  return {
    annualPounds,
    annualWithout,
    annualWith,
    annualSavings,
    savingsPercent: annualWithout > 0 ? (annualSavings / annualWithout) * 100 : 0,
  };
}
export function commercialPeriodBreakdown(annualPounds: number, period: CommercialPeriod) {
  const periodPounds = annualPounds / COMMERCIAL_PERIOD_MULTIPLIERS[period];
  const rows = COMMERCIAL_OZONE_RATES.map((rate) => ({
    key: rate.key,
    label: rate.label,
    without: periodPounds * rate.without,
    with: periodPounds * rate.with,
  }));
  const totalWithout = periodPounds * COMMERCIAL_RATE_WITHOUT;
  const totalWith = periodPounds * COMMERCIAL_RATE_WITH;
  return { periodPounds, rows, totalWithout, totalWith, savings: totalWithout - totalWith };
}