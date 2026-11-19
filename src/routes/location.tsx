import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, LocationContent } from "@/components/content-page";
import { pageHead } from "@/lib/ohzone";
export const Route = createFileRoute("/location")({
  head: () =>
    pageHead(
      "Visit Ohzone Laundry | Erie, PA",
      "Plan a visit to Ohzone Laundry at its published Erie address, 1301 East Grandview Blvd, and find directions and equipment information.",
      "/location",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title="Visit Ohzone Laundry"
      intro="Your neighborhood self-service laundromat in Erie, Pennsylvania."
    >
      <LocationContent />
    </ContentPage>
  );
}
