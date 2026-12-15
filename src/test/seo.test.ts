import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { pageHead, pagePaths, pages, SITE_URL } from "@/lib/seo";

describe("Search and sharing metadata", () => {
  it("points every page's canonical and share address at itself on the official domain", () => {
    for (const path of pagePaths) {
      const head = pageHead(path);
      expect(head.links).toEqual([{ rel: "canonical", href: `${SITE_URL}${path}` }]);
      expect(head.meta).toContainEqual({ property: "og:url", content: `${SITE_URL}${path}` });
    }
  });
  it("gives every page a unique title of at most 60 characters and a description of at most 160", () => {
    const titles = pagePaths.map((p) => pages[p].title);
    const descriptions = pagePaths.map((p) => pages[p].description);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const t of titles) expect(t.length, t).toBeLessThanOrEqual(60);
    for (const d of descriptions) expect(d.length, d).toBeLessThanOrEqual(160);
  });
  it("lists exactly the site's pages in the sitemap", () => {
    const xml = readFileSync("public/sitemap.xml", "utf8");
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs.sort()).toEqual(pagePaths.map((p) => `${SITE_URL}${p}`).sort());
  });
  it("adds breadcrumbs to every page except the homepage", () => {
    for (const path of pagePaths) {
      const json = pageHead(path).scripts[0]?.children ?? "";
      expect(json.includes("BreadcrumbList"), path).toBe(path !== "/");
    }
  });
});
