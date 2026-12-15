import { business, directionsUrl } from "./ohzone";
import { rescueSteps } from "./rescue-guide";
import logo from "@/assets/ohzone-logo-transparent.png.asset.json";
import shareHome from "@/assets/share-home.jpg.asset.json";
import shareAbout from "@/assets/share-about.jpg.asset.json";
import shareEquipment from "@/assets/share-equipment.jpg.asset.json";
import shareWhyOzone from "@/assets/share-why-ozone.jpg.asset.json";
import shareResidential from "@/assets/share-residential.jpg.asset.json";
import shareCommercial from "@/assets/share-commercial.jpg.asset.json";
import shareNews from "@/assets/share-ozone-news.jpg.asset.json";
import shareStrategy from "@/assets/share-strategy.jpg.asset.json";
import shareShelter from "@/assets/share-shelter.jpg.asset.json";

/** Official address chosen by the owner; canonical, og:url, schema and sitemap all use it. */
export const SITE_URL = "https://www.ohzonelaundry.com";
/** Share images load from the published app address so previews work whichever domain is connected. */
export const ASSET_ORIGIN = "https://ohzone-laundry.lovable.app";

type PageSeo = {
  title: string;
  description: string;
  label: string;
  blurb: string;
  kind: "WebPage" | "AboutPage" | "ContactPage" | "Article" | "CollectionPage";
  image?: { url: string; alt: string };
  related: readonly string[];
};

const img = (asset: { url: string }, alt: string) => ({ url: `${ASSET_ORIGIN}${asset.url}`, alt });

export const pages = {
  "/": {
    title: "Ohzone Laundry | Self-Service Laundromat in Erie, PA",
    description:
      "Self-service laundromat at 1301 East Grandview Blvd, Erie, PA. Open daily 6 AM–10 PM with new Dexter washers and dryers. Pay with coins or DexterPay.",
    label: "Home",
    blurb: "The rebuilt Ohzone Laundry in Erie, Pennsylvania.",
    kind: "WebPage",
    image: img(shareHome, "Aisle of new Dexter washers inside the rebuilt Ohzone Laundry in Erie, PA"),
    related: [],
  },
  "/about": {
    title: "About Ohzone Laundry | Dave Heberle’s Erie Laundromat",
    description:
      "Meet owner Dave Heberle and the Erie laundromat he rebuilt after a fire, with new Dexter equipment, ozone technology coming soon, and community initiatives.",
    label: "About Ohzone",
    blurb: "The story of the rebuilt laundromat and owner Dave Heberle.",
    kind: "AboutPage",
    image: img(shareAbout, "Green OZONE sign on the Ohzone Laundry building on East Grandview Blvd in Erie"),
    related: ["/location", "/equipment", "/animal-shelter-initiative"],
  },
  "/why-ozone": {
    title: "Why Ozone Laundry? How Ozone-Assisted Washing Works",
    description:
      "Learn how ozone is introduced into wash water and how ozone-assisted laundering can support cold-water washing, odor management, and fabric care.",
    label: "Why Ozone?",
    blurb: "A simple guide to how ozone-assisted laundering works.",
    kind: "WebPage",
    image: img(shareWhyOzone, "Illustrative photo of a person holding freshly folded laundry"),
    related: ["/residential-ozone", "/commercial-ozone", "/ozone-news"],
  },
  "/equipment": {
    title: "Dexter Washers, Dryers & DexterPay | Ohzone Laundry Erie",
    description:
      "See the new Dexter X-Series washers and dryers at Ohzone Laundry in Erie, and how to pay with coins or the DexterPay app at location #12513.",
    label: "Our Equipment",
    blurb: "New Dexter X-Series washers and dryers, coins and DexterPay.",
    kind: "WebPage",
    image: img(shareEquipment, "Large-capacity Dexter washers at Ohzone Laundry in Erie, PA"),
    related: ["/location", "/15-reasons-to-ohzone", "/why-ozone"],
  },
  "/residential-ozone": {
    title: "Residential Ozone Laundry for Erie Homes | Ohzone Laundry",
    description:
      "Discover Dave Heberle’s residential ozone education initiative for Erie and learn about Water Energy’s Storm Deluxe home laundry system.",
    label: "Residential ozone laundering",
    blurb: "How a compact ozone unit connects to a home washing machine.",
    kind: "WebPage",
    image: img(shareResidential, "Illustrative home laundry room with a wall-mounted ozone laundry unit above the washer"),
    related: ["/residential-ozone-strategy", "/storm-systems", "/ozone-news"],
  },
  "/commercial-ozone": {
    title: "Commercial Ozone Laundry & Savings Calculator | Ohzone",
    description:
      "Learn how commercial ozone-assisted laundry works, estimate potential savings with the calculator, and explore Water Energy’s Storm OPL Deluxe.",
    label: "Commercial ozone laundering",
    blurb: "Ozone for larger laundry operations, with a savings calculator.",
    kind: "WebPage",
    image: img(shareCommercial, "Two Storm OPL Deluxe ozone units mounted above a commercial washer"),
    related: ["/storm-systems", "/why-ozone", "/contact"],
  },
  "/storm-systems": {
    title: "Water Energy Storm Deluxe & Storm OPL Deluxe | Ohzone",
    description:
      "Explore Water Energy Storm Deluxe residential and Storm OPL Deluxe commercial ozone laundry systems and official manufacturer resources.",
    label: "Water Energy Storm systems",
    blurb: "Storm Deluxe for homes and Storm OPL Deluxe for businesses.",
    kind: "CollectionPage",
    image: img(shareCommercial, "Two Storm OPL Deluxe ozone units mounted above a commercial washer"),
    related: ["/residential-ozone", "/commercial-ozone", "/why-ozone"],
  },
  "/ozone-news": {
    title: "Introducing Ozone Technology to the Masses | OZONE NEWS",
    description:
      "Read Dave Heberle’s November 2025 OZONE NEWS article on bringing residential ozone-assisted laundering to more households, shown with permission.",
    label: "Dave’s OZONE NEWS article",
    blurb: "Dave Heberle’s published article, pages 20–21, November 2025.",
    kind: "Article",
    image: img(shareNews, "Opening page of Dave Heberle’s OZONE NEWS article, Introducing Ozone Technology to the Masses"),
    related: ["/residential-ozone-strategy", "/residential-ozone", "/about"],
  },
  "/residential-ozone-strategy": {
    title: "Could Ozone Laundry Be the Next Microwave? | Ohzone Laundry",
    description:
      "Dave Heberle compares the microwave’s journey into homes with residential ozone laundry, and introduces Water Energy’s Storm Deluxe and Storm OPL Deluxe.",
    label: "Could ozone be the next microwave?",
    blurb: "Dave’s essay comparing microwave adoption with home ozone laundry.",
    kind: "Article",
    image: img(shareStrategy, "Illustrative photo of a 1970s kitchen with a wood-grain countertop microwave oven"),
    related: ["/ozone-news", "/residential-ozone", "/storm-systems"],
  },
  "/15-reasons-to-ohzone": {
    title: "15 More Reasons to Consider Ohzone Laundry in Erie, PA",
    description:
      "Fifteen reasons to do laundry at Ohzone Laundry in Erie, PA: save time with multiple machines, wash oversized items, and skip home appliance repairs.",
    label: "15 more reasons to consider Ohzone",
    blurb: "The full article on time, larger loads, and space at home.",
    kind: "Article",
    image: img(shareHome, "Aisle of new Dexter washers inside the rebuilt Ohzone Laundry in Erie, PA"),
    related: ["/equipment", "/location", "/about"],
  },
  "/animal-shelter-initiative": {
    title: "Rescuing Laundry Detergent for Animal Shelters | Ohzone",
    description:
      "How Dave Heberle’s volunteer method rescues leftover laundry detergent for animal shelters: seven steps, safety rules, and documented results from Erie.",
    label: "Animal shelter initiative",
    blurb: "A volunteer method for giving leftover detergent to shelters.",
    kind: "WebPage",
    image: img(shareShelter, "Kabuka, Dave Heberle’s Anatolian Shepherd, rescued through The ANNA Shelter in Erie"),
    related: ["/about", "/contact", "/location"],
  },
  "/location": {
    title: "Hours, Directions & Map | Ohzone Laundry, Erie, PA",
    description:
      "Visit Ohzone Laundry at 1301 East Grandview Blvd, Erie, PA 16504. Open every day 6 AM–10 PM. Call 814-449-0726 or 814-490-7636.",
    label: "Location & hours",
    blurb: "Address, map, daily hours, and phone numbers.",
    kind: "WebPage",
    related: ["/equipment", "/contact", "/15-reasons-to-ohzone"],
  },
  "/contact": {
    title: "Contact Ohzone Laundry | Erie, PA Laundromat",
    description:
      "Contact Ohzone Laundry in Erie about commercial ozone consultations, residential Storm Deluxe questions, shelter detergent collection, or your visit.",
    label: "Contact",
    blurb: "Send Dave a question, or call or email the laundromat.",
    kind: "ContactPage",
    related: ["/location", "/commercial-ozone", "/animal-shelter-initiative"],
  },
  "/privacy": {
    title: "Privacy Policy | Ohzone Laundry",
    description:
      "Privacy information for the Ohzone Laundry informational website, external resources, email contact, and technical services.",
    label: "Privacy policy",
    blurb: "How this website handles information.",
    kind: "WebPage",
    related: ["/contact", "/about", "/location"],
  },
} as const satisfies Record<string, PageSeo>;

export type PagePath = keyof typeof pages;
export const pagePaths = Object.keys(pages) as PagePath[];
export const pageUrl = (path: PagePath) => `${SITE_URL}${path}`;

const ids = {
  site: `${SITE_URL}/#website`,
  business: `${SITE_URL}/#business`,
  owner: `${SITE_URL}/#dave-heberle`,
};

/** JSON-LD script entry for a route's head(). */
export function jsonLd(graph: object[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
  };
}

/** Site-wide entities, emitted once from the root route. */
export function siteSchema(): object[] {
  const phone = (href: string) => href.replace("tel:", "");
  return [
    {
      "@type": "WebSite",
      "@id": ids.site,
      url: `${SITE_URL}/`,
      name: business.name,
      inLanguage: "en-US",
      publisher: { "@id": ids.business },
    },
    {
      "@type": "DryCleaningOrLaundry",
      "@id": ids.business,
      name: business.name,
      description:
        "Self-service laundromat in Erie, Pennsylvania with new Dexter X-Series washers and dryers. Ozone technology is coming soon to this location.",
      url: `${SITE_URL}/`,
      logo: `${ASSET_ORIGIN}${logo.url}`,
      image: [pages["/"].image.url, pages["/about"].image.url, pages["/equipment"].image.url],
      telephone: phone(business.phones[0]?.href ?? ""),
      email: business.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: business.street,
        addressLocality: business.city,
        addressRegion: business.region,
        postalCode: business.postalCode,
        addressCountry: "US",
      },
      geo: { "@type": "GeoCoordinates", latitude: 42.1064197, longitude: -80.0324205 },
      hasMap: directionsUrl,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: business.hours.days,
          opens: business.hours.opens,
          closes: business.hours.closes,
        },
      ],
      currenciesAccepted: "USD",
      paymentAccepted: "Coins, DexterPay mobile app",
      areaServed: { "@type": "City", name: "Erie, Pennsylvania" },
      founder: { "@id": ids.owner },
      contactPoint: business.phones.map((p) => ({
        "@type": "ContactPoint",
        telephone: phone(p.href),
        contactType: "customer service",
        areaServed: "US",
        availableLanguage: "English",
      })),
    },
    {
      "@type": "Person",
      "@id": ids.owner,
      name: "Dave Heberle",
      jobTitle: "Owner",
      worksFor: { "@id": ids.business },
    },
  ];
}

function extraSchema(path: PagePath): object[] {
  const url = pageUrl(path);
  if (path === "/ozone-news")
    return [
      {
        "@type": "ScholarlyArticle",
        "@id": `${url}#published-article`,
        headline: "Introducing Ozone Technology to the Masses; Residential Ozone-Assisted Laundering",
        author: { "@id": ids.owner },
        datePublished: "2025-11",
        pagination: "20-21",
        isPartOf: {
          "@type": "PublicationIssue",
          issueNumber: "6",
          isPartOf: {
            "@type": ["PublicationVolume", "Periodical"],
            name: "OZONE NEWS",
            volumeNumber: "53",
            publisher: { "@type": "Organization", name: "International Ozone Association" },
          },
        },
      },
    ];
  if (path === "/animal-shelter-initiative")
    return [
      {
        "@type": "HowTo",
        "@id": `${url}#how-to`,
        name: "How to rescue leftover laundry detergent for animal shelters",
        description:
          "Dave Heberle’s volunteer method for collecting usable detergent from discarded bottles, with laundromat owner and shelter approval.",
        author: { "@id": ids.owner },
        step: rescueSteps.map((step, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: step.title,
          text: step.copy,
        })),
      },
    ];
  if (path === "/storm-systems")
    return [
      {
        "@type": "ItemList",
        "@id": `${url}#systems`,
        name: "Water Energy Storm ozone laundry systems",
        itemListElement: [
          { name: "Storm Deluxe", use: "Residential ozone laundry unit", href: "https://waterenergy.com/product/storm-deluxe/" },
          { name: "Storm OPL Deluxe", use: "Commercial on-premise ozone laundry unit", href: "https://waterenergy.com/product/storm-opl-deluxe/" },
        ].map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Product",
            name: p.name,
            description: p.use,
            brand: { "@type": "Brand", name: "Water Energy" },
            url: p.href,
          },
        })),
      },
    ];
  return [];
}

type Meta = { title: string } | { name: string; content: string } | { property: string; content: string };

/** Complete head() for a page: search tags, share tags, canonical, and structured data. */
export function pageHead(path: PagePath) {
  const page: PageSeo = pages[path];
  const url = pageUrl(path);
  const isArticle = page.kind === "Article";
  const meta: Meta[] = [
    { title: page.title },
    { name: "description", content: page.description },
    { property: "og:title", content: page.title },
    { property: "og:description", content: page.description },
    { property: "og:type", content: isArticle ? "article" : "website" },
    { property: "og:url", content: url },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: page.title },
    { name: "twitter:description", content: page.description },
  ];
  if (isArticle) meta.push({ property: "article:author", content: "Dave Heberle" });
  if (page.image)
    meta.push(
      { property: "og:image", content: page.image.url },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: page.image.alt },
      { name: "twitter:image", content: page.image.url },
      { name: "twitter:image:alt", content: page.image.alt },
    );

  const webPage = {
    "@type": isArticle ? "WebPage" : page.kind,
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en-US",
    isPartOf: { "@id": ids.site },
    about: { "@id": ids.business },
    ...(path === "/" || path === "/location" || path === "/contact" ? { mainEntity: { "@id": ids.business } } : {}),
    ...(page.image ? { primaryImageOfPage: { "@type": "ImageObject", url: page.image.url, width: 1200, height: 630 } } : {}),
    ...(path === "/" ? {} : { breadcrumb: { "@id": `${url}#breadcrumb` } }),
  };
  const graph: object[] = [webPage];
  if (path !== "/")
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.label, item: url },
      ],
    });
  if (isArticle)
    graph.push({
      "@type": "Article",
      "@id": `${url}#article`,
      headline: page.title.split(" | ")[0],
      description: page.description,
      inLanguage: "en-US",
      author: { "@id": ids.owner },
      publisher: { "@id": ids.business },
      mainEntityOfPage: { "@id": `${url}#webpage` },
      ...(page.image ? { image: page.image.url } : {}),
      ...(path === "/ozone-news" ? { isBasedOn: { "@id": `${url}#published-article` } } : {}),
    });
  graph.push(...extraSchema(path));

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
    scripts: [jsonLd(graph)],
  };
}
