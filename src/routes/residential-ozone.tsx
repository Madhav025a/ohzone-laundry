import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, ResidentialContent } from "@/components/content-page";
import { pageHead } from "@/lib/ohzone";
export const Route = createFileRoute("/residential-ozone")({
  head: () =>
    pageHead(
      "Residential Ozone Laundry | Bringing Ozone Technology to Erie",
      "Discover Dave Heberle’s residential ozone education initiative for Erie and learn about Water Energy’s Storm Deluxe home laundry system.",
      "/residential-ozone",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title="A new way to think about home laundry"
      intro="Introducing residential ozone-assisted laundering to the Erie community."
    >
      <ResidentialContent />
    </ContentPage>
  );
}
