import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, OzoneContent } from "@/components/content-page";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/why-ozone")({
  head: () =>
    pageHead("/why-ozone"),
  component: Page,
});
function Page() {
  return (
    <ContentPage path="/why-ozone"
      title="Understanding ozone-assisted laundering"
      intro="A simple look at the oxygen-inspired technology behind a different laundry experience."
    >
      <OzoneContent />
    </ContentPage>
  );
}
