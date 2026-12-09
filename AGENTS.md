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

- Preserve imported WordPress text in sanitized, per-page JSON and a small searchable manifest; lazy-load article bodies to keep the homepage light.
- Keep bookings as explicit WhatsApp handoffs rather than simulated stored reservations, so customers reach the existing business contact directly.
- Rehost and optimize original content images using asset pointers, and retain original article paths through the catch-all content route.
- Keep SEO assignments and editorial additions separate from immutable imported article bodies; this permits content updates without losing source text or media.
- Apply the explicit merger map with request middleware for HTTP 301 and route guards for client navigation; retained slugs must never be redirected by category inference.
- Map topic-parent assignments to existing retained pages instead of creating new URLs, and exclude merged sources from normal archives and sitemaps.
- Preserve trailing slashes in the router so imported WordPress URLs return their content without temporary normalization redirects.
- Build JSON-LD only through src/lib/schema.ts and in-body internal links through internalLinks() in src/lib/content.ts, so every page stays consistent.
- Regenerate public/sitemap.xml with scripts/build-sitemap.py after content or URL changes; it excludes merged 301 sources.

- Store editable content as validated Cloud overrides and keep imported bodies immutable; render additional body text as React text, never raw HTML.
- Enforce content writes through authenticated server functions and admin RLS; owner role is granted only after the configured owner email is confirmed.
- Save previous overrides through a database trigger so restoring a revision is an explicit reviewed save, not a destructive reset.
