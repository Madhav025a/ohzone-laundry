import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, ShelterContent } from "@/components/content-page";
import { pageHead } from "@/lib/ohzone";
export const Route = createFileRoute("/animal-shelter-initiative")({
  head: () =>
    pageHead(
      "Laundry Detergent Rescuing for Animal Shelters | Ohzone Laundry",
      "Discover Dave Heberle’s volunteer detergent rescue initiative, historical shelter results, participation guidance, and essential safety considerations.",
      "/animal-shelter-initiative",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title="Rescuing laundry detergent for animal shelters"
      intro="A little less waste. A little more support for the animals in our communities."
    >
      <ShelterContent />
    </ContentPage>
  );
}
