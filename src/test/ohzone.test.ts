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
  it("records 220 ten-fluid-ounce bottles as historical results", () => {
    expect(business.historicalRescue.bottles).toBe(220);
    expect(business.historicalRescue.fluidOuncesPerBottle).toBe(10);
    expect(business.historicalRescue.currentTotal).toBe(false);
  });
  it("limits the historical load estimate to 1050", () => {
    expect(business.historicalRescue.maxLoads).toBe(1050);
  });
});
