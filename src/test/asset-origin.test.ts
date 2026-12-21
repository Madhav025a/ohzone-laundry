import { describe, expect, it } from "vitest";
import { ASSET_ORIGIN, absoluteAssetUrl } from "@/lib/asset-origin";
import logo from "@/assets/ohzone-logo-transparent.png.asset.json";

describe("image addresses work on any host", () => {
  it("prefixes a Lovable asset path with the published origin", () => {
    expect(absoluteAssetUrl(logo.url)).toBe(`${ASSET_ORIGIN}${logo.url}`);
  });
  it("leaves an already absolute address alone", () => {
    expect(absoluteAssetUrl("https://example.com/a.png")).toBe("https://example.com/a.png");
  });
});
