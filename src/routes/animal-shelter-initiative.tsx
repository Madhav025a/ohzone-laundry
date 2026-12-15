import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, ShelterContent } from "@/components/content-page";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/animal-shelter-initiative")({
  head: () =>
    pageHead("/animal-shelter-initiative"),
  component: Page,
});
function Page() {
  return (
    <ContentPage path="/animal-shelter-initiative"
      title="Rescuing laundry detergent for animal shelters"
      intro="A little less waste. A little more support for the animals in our communities."
    >
      <ShelterContent />
    </ContentPage>
  );
}
