import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, NewsContent } from "@/components/content-page";
import { pageHead } from "@/lib/ohzone";
export const Route = createFileRoute("/ozone-news")({
  head: () =>
    pageHead(
      "Dave Heberle in OZONE NEWS | Ohzone Laundry",
      "Read Dave Heberle’s November 2025 OZONE NEWS article, pages 20–21, displayed with permission, about introducing residential ozone-assisted laundering.",
      "/ozone-news",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title="Introducing ozone technology to the masses"
      intro="Dave Heberle’s perspective on residential ozone-assisted laundering, featured in OZONE NEWS."
    >
      <NewsContent />
    </ContentPage>
  );
}
