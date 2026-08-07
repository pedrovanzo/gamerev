# Procedural content generation, not LLM-backed

gamerev's content-generation feature (an in-app button that fills game/review
creation forms with plausible fake content, plus the one-time 50-game
catalog seed) uses a local, procedural/template-based generator — word
banks and canned review-sentence pools keyed by Score — with no live LLM
or external AI API call.

We considered an LLM-backed generator for genuinely open-ended text, but
rejected it: gamerev's entire purpose is being a clean, fast, deterministic
test harness for the `dralph` CLI loop, and a live LLM call would add an
API-key dependency, network flakiness, and non-determinism to a repo whose
value is a repeatable, fast test loop. Worth recording because "content
generation" reads as an AI feature to a future reader, and the procedural
choice would otherwise be surprising.
