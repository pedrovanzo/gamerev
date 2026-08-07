# Game Review

Models a game catalog and the reviews players leave on it. Deliberately
minimal — this repo exists to validate the `dralph` Ralph-loop CLI
end-to-end, not to be a real product.

## Language

**Game**:
A catalog entry being reviewed. Freely created, edited, and deleted by
anyone — it has no ownership concept.
_Avoid_: Title, product, item

**Review**:
An opinion about a Game, combining a Score and free-text commentary.
Authored either by a User or as an Anonymous Reviewer. Only the User who
authored a Review may edit or delete it.
_Avoid_: Rating, comment

**Score**:
The fixed five-point sentiment scale a Review expresses about a Game:
Very Negative, Negative, Mixed, Positive, Very Positive.
_Avoid_: Rating (ambiguous with Review itself), stars

**User**:
A mocked reviewer identity (name + avatar) picked through a fake login
flow. Not a real authenticated account — no credentials, and "who's
logged in" only lasts the current browser session.
_Avoid_: Account, member

**Anonymous Reviewer**:
The author of a Review with no User behind it, identified only by a
generated handle (`anonymous-XXXXXX`). Once created, an Anonymous
Reviewer's Review can never be edited or deleted by anyone.
_Avoid_: Guest user, guest account

**Overall Verdict**:
A Game's aggregate reception, computed by averaging its Reviews' Scores
and mapping the result through the same five-tier Score scale. Distinct
from any single Review's Score.
_Avoid_: Rating, overall score (ambiguous with Score itself)
