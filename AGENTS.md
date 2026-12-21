<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Website architecture
- Keep the 15-reason article in its browser-safe content module with original numbering and full paragraphs; put current-status and performance caveats outside the supplied article.
- Render the supplied logo through the shared site shell and derive the local favicon from its emblem; use a light footer logo surface to preserve original-color readability.
- Use individual TanStack content routes with shared header/footer and browser-safe page content modules so every topic has a crawlable URL and unique metadata.
- Keep business facts in a shared browser-safe data module and test numerical and supplier distinctions to prevent inaccurate content.
- Keep uploaded and downloaded photography in Lovable Assets pointer files; separate illustrative stock photos from actual facility and product photography.
- Wrap every asset pointer url in absoluteAssetUrl from src/lib/asset-origin.ts (tested); relative /__l5e paths only resolve on Lovable hosting, and the site is also self-hosted from GitHub.
- Keep this website informational: link to official payment and manufacturer services rather than implementing payments or inventing article downloads.
- Use an accessible Radix dialog with page and zoom controls for authorized article snapshots so magazine pages remain readable without distributing unsupplied files.
- Keep detergent suitability categories in a tested guide module and render the same rules in the initiative page to avoid diverging safety guidance.
- Keep interactive hours, estimate formulas, and detergent checks in browser-safe tested helpers; adjustable examples must not imply measured business performance.
- Dynamically import Leaflet inside an effect and use attributed OpenStreetMap tiles; browser-only map imports must not enter SSR evaluation.
- Keep educational comparisons explicitly illustrative and use the same photograph without simulated cleaning changes; no unsupplied efficacy evidence is implied.
- Identify shared buttons with data-slot="button" so page-level prose spacing also applies to linked and grouped actions without affecting navigation.
- Keep contact validation in a shared browser-safe schema and submit through a public write-only server function; private inquiries have no visitor read access, with database-backed throttling and idempotent submission IDs.
- Build every route's head (title, share tags, canonical, JSON-LD) from the page registry in src/lib/seo.ts and keep public/sitemap.xml in step with it; one tested source prevents metadata drift. No FAQPage schema.
