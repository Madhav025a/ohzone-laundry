import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, LocationContent } from "@/components/content-page";
import { pageHead } from "@/lib/ohzone";
export const Route = createFileRoute("/location")({
  head: () =>
    pageHead(
      "Visit Ohzone Laundry | Erie, PA",
      "Visit Ohzone Laundry at 1301 East Grandview Blvd, Erie, PA 16504. Open every day 6 AM–10 PM. Call 814-449-0726 or 814-490-7636.",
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
