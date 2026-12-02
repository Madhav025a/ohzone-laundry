import { describe, expect, it } from "vitest";
import { business } from "@/lib/ohzone";
describe("Confirmed Ohzone facts", () => {
  it("uses the user-confirmed rebuilt facility address", () => {
    expect([business.street, business.city, business.region, business.postalCode]).toEqual([
      "1301 East Grandview Blvd",
      "Erie",
      "PA",
      "16504",
    ]);
  });
  it("identifies Pro-O3 as the installed supplier, not Water Energy", () => {
    expect(business.ozoneSupplier).toBe("Pro-O3");
  });
  it("retains both coins and DexterPay", () => {
    expect(business.payments).toEqual(["Traditional coins", "DexterPay"]);
  });
  it("opens all seven days from 6 AM to 10 PM Erie time", () => {
    expect(business.hours.days).toEqual([
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ]);
    expect(business.hours.opens).toBe("06:00");
    expect(business.hours.closes).toBe("22:00");
    expect(business.hours.timeZone).toBe("America/New_York");
  });
  it("uses both confirmed phone numbers", () => {
    expect(business.phones).toEqual([
      { display: "814-449-0726", href: "tel:+18144490726" },
      { display: "814-490-7636", href: "tel:+18144907636" },
    ]);
  });
  it("uses the confirmed general email", () => {
    expect(business.email).toBe("dave03zone@gmail.com");
  });
  it("keeps ozone availability coming soon", () => {
    expect(business.ozoneStatus).toBe("coming-soon");
  });
  it("records 220 ten-fluid-ounce bottles as historical results", () => {
    expect(business.historicalRescue.bottles).toBe(220);
    expect(business.historicalRescue.fluidOuncesPerBottle).toBe(10);
    expect(business.historicalRescue.currentTotal).toBe(false);
  });
  it("limits the historical load estimate to 1050", () => {
    expect(business.historicalRescue.maxLoads).toBe(1050);
  });
});
