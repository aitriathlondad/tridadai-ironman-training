# How to prompt an AI coach

What actually worked when getting an AI to write a training plan — learned from the TriDadAI build.

## Give it the inputs that decide the plan

- **Race and date** — distance, course profile if you know it, and whether it's a first-year race.
- **Real history with real numbers** — past race results with splits, not vibes. Include what went wrong (e.g. "went too hard on the bike and had no legs left") — that's as useful as the times.
- **Current fitness, measured** — test results with dates, not estimates. If you haven't tested, say so and let it set provisional numbers.
- **Schedule, honestly** — work hours, work-from-home vs office days, and when training can actually happen. A plan that ignores your calendar is a plan you won't follow.
- **Equipment** — what you actually own (trainer, Zwift, pool access, treadmill). Don't let it assume a coach, a gym, or gear you don't have.
- **Limiters** — injuries, pain, what feels wrong (e.g. slow jogging feels bouncy, so walk breaks are part of the session, not a failure).
- **Weight and fuel goals** — if you want to lose weight, say how much and how fast, and that under-fuelling around sessions is off the table.

## The rules that keep it honest

- **One plan to follow.** If you're comparing AIs, give them all the same brief and follow one. Comparing is the experiment; following three at once isn't a plan.
- **Make it state its assumptions.** Tell it to flag anything it's guessing at rather than deriving from your numbers. That's where bad plans come from.
- **Demand test days.** A plan without scheduled tests (swim CSS, bike FTP, run threshold) can't set zones — it's just vibes with durations.
- **Ask what happens when life happens.** Missed sessions, sickness, travel — the plan needs the rule for those up front, or you'll improvise badly mid-build.

## How to judge the plans

Scorecard per comparison (see `comparison-prompt.md`): same inputs, different plan? Compare total weekly hours, longest bike/run, and test-day timing. Note where they disagree most, then check what actually happened against the real numbers.
