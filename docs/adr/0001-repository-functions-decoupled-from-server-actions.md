# Repository functions decoupled from their invocation mechanism

CRUD logic for Games/Reviews/Users lives in plain functions (`lib/*-repo.ts`)
that don't know how they're called. Stage 1 backs them with an in-memory
array, invoked via Next.js Server Actions. Stage 2 (local dev only) swaps
the backing store to a gitignored `/data/*.json` file, still invoked via
Server Actions. Stage 3 statically exports the app to GitHub Pages, where
Server Actions can't exist at runtime at all — so the same repo functions
(in-memory variant) get called directly from client components instead.

We accepted that the deployed static site has no real persistence (every
page load starts from seed data again, same as stage 1) rather than
rewriting the mutation layer to something export-compatible like
`localStorage`, because the repo's actual purpose is validating the
`dralph` CLI loop, not shipping a working product.
