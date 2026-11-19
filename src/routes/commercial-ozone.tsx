import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, CommercialContent } from "@/components/content-page";
import { pageHead } from "@/lib/ohzone";
export const Route = createFileRoute("/commercial-ozone")({
  head: () =>
    pageHead(
      "Commercial Ozone Laundry | Ozone-Assisted Laundry Technology",
      "Learn about commercial ozone-assisted laundry applications and Water Energy Storm OPL Deluxe, separate from Ohzone’s announced Pro-O3 system.",
      "/commercial-ozone",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title="Ozone technology for commercial laundry"
      intro="A considered approach to larger laundry operations, linen care, and operating efficiency."
    >
      <CommercialContent />
    </ContentPage>
  );
}
