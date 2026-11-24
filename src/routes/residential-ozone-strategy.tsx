import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/content-page";
import { StrategyContent } from "@/components/strategy-content";
import { pageHead } from "@/lib/ohzone";
export const Route = createFileRoute("/residential-ozone-strategy")({
  head: () =>
    pageHead(
      "Could Ozone Laundry Be the Next Microwave? | Ohzone Laundry",
      "Dave Heberle compares the microwave’s journey into homes with residential ozone laundry, and introduces Water Energy’s Storm Deluxe and Storm OPL Deluxe.",
      "/residential-ozone-strategy",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title="Could ozone laundry be the next microwave?"
      intro="From unfamiliar technology to everyday convenience — could residential ozone laundering follow a similar journey?"
    >
      <StrategyContent />
    </ContentPage>
  );
}
