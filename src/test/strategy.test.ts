import { describe, expect, it } from "vitest";
import { microwaveTimeline, ozoneTimeline } from "@/lib/strategy";
describe("strategy timelines", () => {
  it("keeps Dave's microwave milestones", () => {
    expect(microwaveTimeline.map((m) => m.year)).toEqual(["1945", "1946", "1947", "1967", "1970", "1986", "1997", "Now"]);
  });
  it("keeps the LaundryPure launch at 2005", () => {
    expect(ozoneTimeline.find((m) => m.year === "2005")?.text).toContain("$799");
  });
});
