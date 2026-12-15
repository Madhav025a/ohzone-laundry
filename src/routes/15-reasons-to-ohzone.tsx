import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/content-page";
import { ReasonsContent } from "@/components/reasons-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/15-reasons-to-ohzone")({
  head: () => pageHead("/15-reasons-to-ohzone"),
  component: Page,
});

function Page() {
  return <ContentPage path="/15-reasons-to-ohzone" title="15 More Reasons To Consider the OHZONE LAUNDRY" intro="The full article on making laundry day easier, making room at home, and getting more from a trip to Ohzone"><ReasonsContent /></ContentPage>;
}
