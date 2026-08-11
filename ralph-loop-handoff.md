# Ralph Loop vs. Traditional Agentic Coding Session

## Terms

**Traditional (interactive / turn-based agentic coding)**
The human drives the loop. You prompt, the agent acts a few steps, you check in, redirect, approve/deny tool calls, and repeat. This is Claude Code's default mode.

**Ralph loop**
Named (jokingly) after Ralph Wiggum — dumb but persistent — coined by Geoffrey Huntley. The agent runs unattended inside a `while true` shell loop: the same prompt (or prompt file) is fed back in every iteration, the agent reads/writes repo state (todo files, memory files, test results) as its only continuity between iterations, and there's no human in the loop per-iteration. The agent re-derives context from disk each pass, chips away at the task, commits progress, and loops again. Stop conditions: tests pass, task file empties, or a human kills the loop.

## Pros / Cons

### Traditional session
**Pros**
- Tight feedback loop; bad direction gets caught fast, low blast radius
- Well suited to ambiguous or judgment-heavy tasks, security-sensitive changes, anything needing approval gates
- Cheaper — no wasted iterations chasing a wrong path

**Cons**
- Requires human attention for the whole session; doesn't scale to long unattended runs
- Throughput bound by human availability

### Ralph loop
**Pros**
- Can run overnight/unattended; brute-forces large mechanical tasks (migration sweeps, mass refactors, fix-all-failing-tests)
- Persistence beats cleverness for some task classes — given enough iterations, the agent self-corrects via test feedback
- Cheap in human-time (not token cost)

**Cons**
- Burns large token/API cost; no guardrails means the agent can drift, delete things, or write unreviewed garbage
- Needs a strong external verification loop (tests, CI, lint) or the agent confidently drifts off course
- Debugging why a loop got stuck or looped badly is opaque and annoying
- High security risk if the agent has broad unattended tool access (repo push, prod access)

## Suitability

**Experienced devs, real codebase:** traditional session is the safe, reviewable default. Ralph loop is a niche tool for well-scoped mechanical tasks backed by a strong test suite as a guardrail, run in an isolated worktree/sandbox, with the diff reviewed afterward.

**Laymen (no code judgment):** traditional is strongly preferred — a human review step is needed to catch nonsense output. Unattended Ralph loops mean nobody can judge the output, risking silently shipped broken or insecure code.

## Decision factors

1. **Task ambiguity** — high ambiguity favors traditional (needs judgment calls).
2. **Verification strength** — a solid test suite/CI makes Ralph loop viable; without tests, stick to traditional.
3. **Blast radius** — prod/security-sensitive work favors traditional, with human approval at each step.
4. **Time horizon** — overnight/large-batch mechanical work favors Ralph loop; interactive dev favors traditional.
5. **Reviewer skill** — someone must review Ralph loop output post-hoc; if nobody can, don't use it.
