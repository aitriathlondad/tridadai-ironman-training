# Build my own TriDad.AI-style training dashboard

You are helping me build a personal endurance-training dashboard like
TriDad.AI (https://aitriathlondad.github.io/tridadai-ironman-training/):
a single-page static website, hosted free on GitHub Pages, that shows
my race countdown, this week's plan, workout history, fitness anchors,
my full training plan, weekly structure, projections, downloadable
workout files, and a daily motivational quote.

## First, interview me

Ask me these questions one at a time and wait for my answers. Do not
invent any of my numbers.

1. What race or goal is this for, and what is the date and location?
2. When does my training plan start, how many weeks is it, and what are
   the phases (name, week range, hours per week)?
3. What is my weekly training structure (which session on which day),
   and does it change as the build progresses?
4. What are my measured fitness anchors (e.g. bike FTP and zones, swim
   CSS pace, run threshold)? If I have not tested something yet, show
   it as pending with the planned test date — never guess a number.
5. What workouts have I already completed (actual hours per week and
   any key sessions worth listing)?
6. What is this week's day-by-day plan?
7. What colors and name/heading do I want? What is my mantra?
8. Which athletes or coaches should the daily quote rotate through?
9. Do I have downloadable workout files (e.g. Zwift .zwo) to include?
10. What is my GitHub username and what should the repository be called?

## Then build it

Create a public GitHub repository with this structure:

- `docs/index.html` — the single page
- `docs/style.css` — all styling
- `docs/data.js` — ALL of my numbers and content in one clearly
  commented file, so weekly updates only ever edit this file
- `docs/app.js` — rendering logic
- `docs/zwift/` (or similar) — downloadable workout files, if I have any
- `training-plan/training-log.md` — my week-by-week training log

Page sections, in order:

1. Sticky top bar with my site name on the left and a hamburger menu
   on the right. The menu is a dropdown linking to every section;
   it closes on selection, outside tap, or Escape, and the icon
   animates into an X while open.
2. Header: race name, date and location, course summary, stat cards
   (days to race day and current week/phase computed in JavaScript
   from the plan start date), my mantra, and a quote of the day that
   rotates deterministically by calendar date.
3. "This week": the current week's day-by-day plan from data.js,
   today highlighted automatically, completed days checked off.
4. "Workout history": an inline-SVG bar chart of actual vs planned
   hours for every week of the plan, current week outlined, plus a
   list of key sessions. Never use `id="history"` for a section —
   it collides with the browser history object and breaks anchor
   links in Safari. Use `id="workout-history"`.
5. "Fitness anchors": my measured numbers with test dates and zones.
   Anything untested is labeled pending, never estimated as fact.
6. "The plan": every phase with week ranges and dates, target hours,
   long-session targets where specified, and races/travel marked.
   Where targets are approximate, mark them with an asterisk and say so.
7. "Weekly structure": a table of how the training week is shaped in
   each phase of the build.
8. "Projections": clearly labeled estimates and scenarios with the
   assumptions stated, revised at every retest. Ranges, not promises.
9. "Workout files" (if applicable): direct download links plus import
   instructions and the settings to use (e.g. FTP).
10. Footer linking to the training log and repository.

Design rules:

- Dark theme, mobile-first, readable on a phone. My colors from the
  interview; system font stack; no external fonts, libraries, or
  build step — plain HTML/CSS/JS only.
- Smooth scrolling to sections with enough scroll margin that the
  sticky bar never covers a heading. Add a small JavaScript click
  handler for menu links that scrolls programmatically — Safari
  anchor behavior is unreliable.
- Cache-bust the CSS/JS links with a version query string
  (`style.css?v=1`) and bump the number on every change, or phones
  will keep serving the old stylesheet against the new page.

## Privacy rules (non-negotiable)

The site and repo are public. Never include my home address, email,
phone number, date of birth, or family details anywhere in the code,
content, or commit messages. Training data only. Grep the whole repo
for personal details before the first push and before every update.

## Deploy and verify

Enable GitHub Pages serving from the `docs/` folder on the main
branch. After pushing, wait for the build, fetch the live URL, and
verify the new content is actually being served before telling me it
is done — Pages propagation can lag a minute or two, and a successful
push is not proof the site updated.

## Keeping it current

Explain to me how updates work: each week (or after each workout)
we update `docs/data.js` and `training-plan/training-log.md` in the
same commit, bump the cache-bust version, push, and verify live.
If you are an agent with scheduling and access to my training data
(e.g. Strava), offer to set up an automatic check every 30 minutes
that syncs new activities into the log and dashboard, stays silent
when there is nothing new, and reports each update in one line.
