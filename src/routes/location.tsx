import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, LocationContent } from "@/components/content-page";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/location")({
  head: () =>
    pageHead("/location"),
  component: Page,
});
function Page() {
  return (
    <ContentPage path="/location"
      title="Visit Ohzone Laundry"
      intro="Your neighborhood self-service laundromat in Erie, Pennsylvania."
    >
      <LocationContent />
    </ContentPage>
  );
}
