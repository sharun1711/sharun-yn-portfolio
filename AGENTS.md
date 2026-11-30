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

## Project rules

- All portfolio copy, links and artwork paths live in `src/data/portfolioData.ts`; components never hard-code content. Why: the owner edits one file.
- The story (hero through skills, plus the sky ascent) is one pinned GSAP timeline in `src/components/portfolio/Film.tsx`; its times are screen-heights of scroll and nav landing points live in `timeline.ts`. Why: one scrubbed timeline keeps crossfades continuous; change both files together.
- Each scene is an absolutely stacked layer marked `data-l="<name>"` with its camera on `[data-zoom]` and its overlay on `[data-ui]`; Film animates only those hooks. DOM order is the stacking order.
- Scene artwork is loaded from `public/scenes/<file>` through `SceneBackdrop`/`SafeImg` over a painted fallback; never bundle or generate artwork — the owner uploads it.
- Lenis (`smooth.tsx`) drives scroll through `gsap.ticker`; scroll programmatically only through `useSmooth()`.
