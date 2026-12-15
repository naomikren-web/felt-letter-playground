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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Project/case-study content lives in `src/lib/projects.ts`; the home grid and `/work/$slug` both read it. Why: one source so cards and case studies never drift.
- Anything draggable uses `Grabbable` (`src/components/portfolio/grabbable.tsx`), which writes `translate`/`rotate` straight to the element. Why: dragging must not re-render React, and entry animations own `transform`.
- Texture comes from the `--grain` and `--paper-relief` tokens and the `paper`, `vellum`, `tape`, `grain-overlay` classes in `src/styles.css`; tinted sheets take a palette token as `--c`. Why: keeps texture and colour consistent.
- The raised-paper look (name letters, `Seal` logo) is the `embossed`/`seal` classes plus the SVG filters in `EmbossDefs`, rendered once in `__root.tsx`. Why: one light direction for everything embossed.
- Two typefaces: `--font-script` (curly handwriting) is only for the name and the `Seal` initials; every other `--font-*` token points at the same Caslon stack (Adobe Fonts name first, free fallback after). Why: the owner asked for Caslon throughout; swapping the licensed font is a one-line change.
