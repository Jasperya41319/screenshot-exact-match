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

- Component files outside `src/routes/` and `src/components/ui/` are named `PascalCase.tsx`; hooks and utilities stay camelCase. Why: the owner's convention, so components are easy to find. Route files keep the lowercase names the router maps to URLs.
- Never commit real-looking emails, names or addresses in code, copy or test data; use `user@example.com`-style fakes. Why: git history is permanent.
- Data reads spanning two or more tables go through a database function (RPC), and an existing function is reused before a new one is added. Why: per-table row security silently empties client-side joins, and duplicate functions drift.
- Sign-in uses only the built-in auth users; no profiles or other user tables until a milestone asks for one. Why: the backend will later move to a project the owner runs.
- One `onAuthStateChange` listener, in `src/routes/__root.tsx`; public pages read the user with `useAuthUser`, signed-in pages from the `_authenticated` route context. Why: competing listeners thrash the router.
