import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/content-page";
import { ReasonsContent } from "@/components/reasons-content";

const title = "15 More Reasons To Consider the OHZONE LAUNDRY";
const description = "Read the full 15-reason article about laundry-day convenience, larger loads, space at home, and visiting Ohzone Laundry in Erie, Pennsylvania.";
const url = "https://ohzone-laundry.lovable.app/15-reasons-to-ohzone";

export const Route = createFileRoute("/15-reasons-to-ohzone")({
  head: () => ({
    meta: [
      { title: `${title} | Ohzone Laundry` },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: title, description, mainEntityOfPage: url }) }],
  }),
  component: Page,
});

function Page() {
  return <ContentPage title={title} intro="The full article on making laundry day easier, making room at home, and getting more from a trip to Ohzone"><ReasonsContent /></ContentPage>;
}