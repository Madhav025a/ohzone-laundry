import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, EquipmentContent } from "@/components/content-page";
import { pageHead } from "@/lib/ohzone";
export const Route = createFileRoute("/equipment")({
  head: () =>
    pageHead(
      "Modern Dexter Washers & Dryers | Ohzone Laundry",
      "Explore new Dexter X-Series washers and dryers at Ohzone Laundry, plus traditional coin payments and official DexterPay app instructions.",
      "/equipment",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title="Modern machines. Convenient payments."
      intro="New Dexter X-Series washers and dryers. Traditional coins or DexterPay."
    >
      <EquipmentContent />
    </ContentPage>
  );
}
