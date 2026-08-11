# Added games persist client-side only in static-export deploys

Production deploys as a GitHub Pages static export (`output: "export"`), which has no server to run Server Actions or write to a shared data store — only the local dev build uses the `fs`-backed `games-repo.ts`. In production, "Add Game" writes to an in-memory client store (backed by `localStorage` so it survives a page refresh), scoped to that single browser; it is never shared across users or devices. This also means a newly created game's id was never included in `generateStaticParams` at build time, so its detail page cannot exist as a pre-rendered route — the create flow must redirect to the game list, not to the new game's detail page.

We accept this because the project is deliberately minimal (see `CONTEXT.md`) and not a real product; a real backend write path was rejected as disproportionate to that goal.
