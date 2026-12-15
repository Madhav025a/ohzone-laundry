import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, StormContent } from "@/components/content-page";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/storm-systems")({
  head: () =>
    pageHead("/storm-systems"),
  component: Page,
});
function Page() {
  return (
    <ContentPage path="/storm-systems"
      title="Meet the Storm"
      intro="Water Energy ozone laundering systems for homes and businesses."
    >
      <StormContent />
    </ContentPage>
  );
}
