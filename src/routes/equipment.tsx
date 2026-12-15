import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, EquipmentContent } from "@/components/content-page";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/equipment")({
  head: () =>
    pageHead("/equipment"),
  component: Page,
});
function Page() {
  return (
    <ContentPage path="/equipment"
      title="Modern machines, convenient payments"
      intro="New Dexter X-Series washers and dryers. Traditional coins or DexterPay."
    >
      <EquipmentContent />
    </ContentPage>
  );
}
