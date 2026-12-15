import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, ResidentialContent } from "@/components/content-page";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/residential-ozone")({
  head: () =>
    pageHead("/residential-ozone"),
  component: Page,
});
function Page() {
  return (
    <ContentPage path="/residential-ozone"
      title="A new way to think about home laundry"
      intro="Introducing residential ozone-assisted laundering to the Erie community."
    >
      <ResidentialContent />
    </ContentPage>
  );
}
