import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/content-page";
import { StrategyContent } from "@/components/strategy-content";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/residential-ozone-strategy")({
  head: () =>
    pageHead("/residential-ozone-strategy"),
  component: Page,
});
function Page() {
  return (
    <ContentPage path="/residential-ozone-strategy"
      title="Could ozone laundry be the next microwave?"
      intro="From unfamiliar technology to everyday convenience — could residential ozone laundering follow a similar journey?"
    >
      <StrategyContent />
    </ContentPage>
  );
}
