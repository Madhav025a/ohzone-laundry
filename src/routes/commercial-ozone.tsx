import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, CommercialContent } from "@/components/content-page";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/commercial-ozone")({
  head: () =>
    pageHead("/commercial-ozone"),
  component: Page,
});
function Page() {
  return (
    <ContentPage path="/commercial-ozone"
      title="Ozone technology for commercial laundry"
      intro="A considered approach to larger laundry operations, linen care, and operating efficiency."
    >
      <CommercialContent />
    </ContentPage>
  );
}
