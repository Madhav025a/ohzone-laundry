import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, AboutContent } from "@/components/content-page";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead("/about"),
  component: Page,
});
function Page() {
  return (
    <ContentPage path="/about"
      title="About Ohzone Laundry"
      intro="A fresh start for our laundromat. A lasting commitment to Erie."
    >
      <AboutContent />
    </ContentPage>
  );
}
