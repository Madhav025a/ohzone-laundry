import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, AboutContent } from "@/components/content-page";
import { pageHead } from "@/lib/ohzone";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Ohzone Laundry | Erie, Pennsylvania",
      "Meet Dave Heberle and the rebuilt Erie laundromat with modern equipment, ozone technology coming soon, and community initiatives.",
      "/about",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title="About Ohzone Laundry"
      intro="A fresh start for our laundromat. A lasting commitment to Erie."
    >
      <AboutContent />
    </ContentPage>
  );
}
