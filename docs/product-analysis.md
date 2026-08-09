# Evolving dralph into a company-wide, zero-to-production AI build tray

Written after using gamerev as an end-to-end test harness for `dralph` (grilling → domain modeling →
spec → issues → Ralph loop → manual review/merge → deploy). Captures what would need to change to
turn this into an internal tool for non-developer, domain-expert users — landing pages, Python
analysis tools, small production tools — publishing to company infrastructure.

## Can dralph become a Replit-like "zero to production in one session" app?

Conceptually yes, but it means changing what dralph *is*, not just adding features. Its current
safety model — read-only container, patches-only output, human merges everything, "nothing
auto-merges, ever" — is the opposite of Replit's "agent commits and deploys directly." For a
company tray, the right target is a middle ground, not full Replit-style autonomy: keep the human
review gate for anything touching production, but automate the parts that are pure ceremony.

Concretely, evolving toward that means:

- A web UI in front of `dralph run` (issue intake, run status, diff review) instead of CLI + manual
  patches.
- An actual deploy target per app (the company's Docker host) instead of GitHub Pages.
- A merge gate that's still human-clickable but one click, not a manual `git am` / `gh pr merge` /
  Pages-enable sequence — the kind of ceremony done by hand while wrapping up gamerev's stage 3.

The Ralph-loop-per-issue architecture itself — pick lowest issue, implement, typecheck+test,
commit — generalizes fine to arbitrary app types. That part isn't gamerev- or Next.js-specific.

## Can this fit a dev-layman workflow?

The single biggest gap is issue-writing quality. dralph's entire reliability depends on issues
being as well-scoped as the ones written for gamerev: clear problem/solution, user stories,
implementation decisions, testing decisions, one seam, dependency order. A domain expert who isn't
a developer will not write issues like that unprompted.

So "layman workflow" really means: someone — or something — has to do the equivalent of the
grilling → domain-modeling → to-spec pipeline *for* them, conversationally, before anything reaches
dralph. That's a real, non-trivial product surface to build. It's the actual hard part, not the
container orchestration. Everything after "a well-scoped issue exists" — dralph looping,
typecheck/test gate, patch review — is already the proven, easy part.

## Fit with existing company infrastructure

Given a company-owned Docker host and per-area Claude budgets, this maps cleanly onto dralph's
model as-is:

- The Docker host is where runner containers execute.
- A per-area budget is that area's own `dralph login` token/quota, already isolated by design since
  dralph never shares credentials across repos or runs.

The main remaining infra work isn't dralph-specific:

- A shared internal git host/org (or GitHub Enterprise) so `origin`-inference keeps working.
- A chat interface for each area's non-technical users that does the grilling/spec-writing — not
  raw `dralph run` access.
- A deploy step per app type. Static sites are trivial, as gamerev's stage 3 shows. Python analysis
  tools and other production tools need their own containerized deploy target on the Docker host —
  a separate build from dralph itself.
