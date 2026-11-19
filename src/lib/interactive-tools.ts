import { business } from "@/lib/ohzone";
import { classifyRescuedDetergent, type DetergentCondition } from "@/lib/rescue-guide";

export function openingStatus(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: business.hours.timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const minutes = Number(parts.find((p) => p.type === "hour")?.value) * 60 + Number(parts.find((p) => p.type === "minute")?.value);
  const [openHour = 6, openMinute = 0] = business.hours.opens.split(":").map(Number);
  const [closeHour = 21, closeMinute = 0] = business.hours.closes.split(":").map(Number);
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