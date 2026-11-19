import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, StormContent } from "@/components/content-page";
import { pageHead } from "@/lib/ohzone";
export const Route = createFileRoute("/storm-systems")({
  head: () =>
    pageHead(
      "Water Energy Storm Systems | Ohzone Laundry",
      "Explore Water Energy Storm Deluxe residential and Storm OPL Deluxe commercial ozone laundry systems and official manufacturer resources.",
      "/storm-systems",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title="Meet the Storm"
      intro="Water Energy ozone laundering systems for homes and businesses."
    >
      <StormContent />
    </ContentPage>
  );
}
