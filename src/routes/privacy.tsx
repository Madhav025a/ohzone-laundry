import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, PrivacyContent } from "@/components/content-page";
import { pageHead } from "@/lib/ohzone";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy Policy | Ohzone Laundry",
      "Privacy information for the Ohzone Laundry informational website, external resources, email contact, and technical services.",
      "/privacy",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title="Privacy policy"
      intro="Information about your visit to the Ohzone Laundry website."
    >
      <PrivacyContent />
    </ContentPage>
  );
}
