import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, OzoneContent } from "@/components/content-page";
import { pageHead } from "@/lib/ohzone";
export const Route = createFileRoute("/why-ozone")({
  head: () =>
    pageHead(
      "Why Ozone Laundry? | Understanding Ozone-Assisted Washing",
      "Learn how ozone is introduced into wash water and how ozone-assisted laundering can support cold-water washing, odor management, and fabric care.",
      "/why-ozone",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title="Understanding ozone-assisted laundering"
      intro="A simple look at the oxygen-inspired technology behind a different laundry experience."
    >
      <OzoneContent />
    </ContentPage>
  );
}
