import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, NewsContent } from "@/components/content-page";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/ozone-news")({
  head: () =>
    pageHead("/ozone-news"),
  component: Page,
});
function Page() {
  return (
    <ContentPage path="/ozone-news"
      title="Introducing ozone technology to the masses"
      intro="Dave Heberle’s perspective on residential ozone-assisted laundering, featured in OZONE NEWS."
    >
      <NewsContent />
    </ContentPage>
  );
}
