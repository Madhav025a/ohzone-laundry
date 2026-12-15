import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, PrivacyContent } from "@/components/content-page";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead("/privacy"),
  component: Page,
});
function Page() {
  return (
    <ContentPage path="/privacy"
      title="Privacy policy"
      intro="Information about your visit to the Ohzone Laundry website."
    >
      <PrivacyContent />
    </ContentPage>
  );
}
