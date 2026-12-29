// ============================================================
// TriDadAI dashboard data — EDIT THIS FILE for weekly updates.
// All numbers on the dashboard live here. When the training log
// gets its weekly update, update `actualHours`, `keySessions`,
// and `anchors` below in the same commit.
// Last updated: Dec 29, 2026 (Week 8, deload).
// ============================================================

const DASHBOARD_DATA = {
  race: {
    name: "IRONMAN Montana",
    date: "2027-08-15",
    location: "Great Falls, Montana",
    swim: "2.4 mi Missouri River swim",
    bike: "112 mi bike, ~3,000 ft climbing",
    run: "26.2 mi two-loop river run",
    elevation: "~3,300 ft",
  },

  // Week 1 starts Monday Nov 9, 2026. Weeks run Mon–Sun.
  planStart: "2026-11-09",

  // This week's day-by-day plan — update every Monday.
  thisWeek: {
    week: 8,
    label: "Week 8 · Dec 28 – Jan 3 · Deload",
    days: [
      { day: "Mon", date: "2026-12-28", session: "Swim 25–30 min easy, drills only", done: true },
      { day: "Tue", date: "2026-12-29", session: "Bike 30–45 min easy Z1–low Z2 (cap 120W) or rest · lunch strength 20 min", done: true },
      { day: "Wed", date: "2026-12-30", session: "Rest + ankle prehab / mobility" },
      { day: "Thu", date: "2026-12-31", session: "Run 20–25 min easy" },
      { day: "Fri", date: "2027-01-01", session: "Technique swim 25–30 min (check holiday pool hours)" },
      { day: "Sat", date: "2027-01-02", session: "Long bike 1:30 Z2, standing breaks every 10–15 min" },
      { day: "Sun", date: "2027-01-03", session: "Long run 35 min easy, walk breaks as needed" },
    ],
  },

  phases: [
    { name: "Foundation / Tests", weeks: [1, 4],   hours: "~3 h/wk",        note: "Baseline tests: swim CSS, bike FTP, run baseline." },
    { name: "Base",               weeks: [5, 12],  hours: "5.0–6.5 h/wk",   note: "Aerobic volume, free-ride Z2 by power (no ERG), deload + retest in Week 12." },
    { name: "Build",              weeks: [13, 21], hours: "~7–9 h/wk*",     note: "Bike intervals arrive, brick runs grow, nutrition rehearsals on long rides." },
    { name: "Build 3 — Outdoors", weeks: [22, 29], hours: "~9–11 h/wk*",    note: "Training moves outside; open-water swims on lake weekends." },
    { name: "Peak",               weeks: [30, 36], hours: "~10–12.5 h/wk*", note: "Biggest brick W32, race simulation W34, longest run W35, peak 12.5 h in W36." },
    { name: "Taper",              weeks: [37, 40], hours: "stepping down*", note: "Arrive in Great Falls Thu Aug 12. Race Sun Aug 15." },
  ],

  // Planned targets where the plan specifies them. Weeks not listed
  // follow the phase ramp above (approximate, marked with *).
  plannedWeeks: {
    6:  { hours: 5.0,  longBike: "1:45", longRun: "40 min" },
    7:  { hours: 5.5,  longBike: "2:00", longRun: "45 min" },
    8:  { hours: 3.5,  longBike: "1:30", longRun: "35 min", note: "Deload" },
    9:  { hours: 5.5,  longBike: "2:00", longRun: "50 min", note: "Hills intro" },
    10: { hours: 6.0,  longBike: "2:15", longRun: "55 min" },
    11: { hours: 6.5,  longBike: "2:30", longRun: "60 min", note: "Brick intro (10 min off the bike)" },
    12: { hours: 4.5,  longBike: "2:00", longRun: "45 min", note: "Deload + retests" },
    13: { hours: null, longBike: "2:45", longRun: "65 min", note: "Build 1 begins Feb 1" },
    14: { hours: null, longBike: null,   longRun: null,     note: "Cancun Feb 11–15 — planned down week, no catch-up" },
    36: { hours: 12.5, longBike: null,   longRun: null,     note: "Peak week" },
  },

  // Actual recorded hours per week, from training-plan/training-log.md.
  // Add a week here as it closes; null = week not finished yet.
  actualHours: {
    1: 2.4, 2: 2.0, 3: 2.9, 4: 2.6, 5: 4.7, 6: 5.2, 7: 3.3, 8: 1.2,
  },

  keySessions: [
    { date: "2026-11-24", label: "Swim CSS test", detail: "CSS 1:42.0/100 yd (400 yd in 6:34, 200 yd in 3:10)" },
    { date: "2026-12-04", label: "Run baseline", detail: "3.74 mi at ~9:20/mi steady, ankle and new shoes both good" },
    { date: "2026-12-05", label: "Bike FTP test", detail: "FTP 160 W (20-min block 168.7 W avg)" },
    { date: "2026-12-19", label: "Long bike 1:45", detail: "Avg 123.6 W — a touch over the 120 W Z2 ceiling; pacing lesson logged" },
    { date: "2026-12-26", label: "Long bike 2:00", detail: "Avg 115 W, under the ceiling, felt pretty easy; ~105 g carbs, no gels" },
    { date: "2026-12-27", label: "Long run 45 min", detail: "4.75 mi at ~9:28/mi, ankle good; easy runs governed by feel until Week 12 test" },
  ],

  anchors: {
    ftp: {
      watts: 160, tested: "Dec 5, 2026",
      zones: [
        { name: "Z2 endurance", range: "90–120 W" },
        { name: "Tempo", range: "122–144 W" },
        { name: "Threshold", range: "146–168 W" },
        { name: "VO2", range: "170–192 W" },
      ],
    },
    css: { pace: "1:42.0 /100 yd", tested: "Nov 24, 2026", easy: "~1:48–1:53 /100 yd" },
    run: { status: "Threshold test pending — Week 12 (Jan 25–31, 2027). Easy pace governed by feel and the talk test, with walk breaks." },
    retests: "Week 12, Jan 25–31, 2027 (deload week, before Build starts Feb 1)",
  },

  weeklyStructure: [
    {
      period: "December–January",
      days: ["Swim", "Bike", "Rest", "Run", "Swim", "Long bike", "Long run"],
      counts: "2 swims · 2 bikes · 2 runs",
    },
    {
      period: "February–March",
      days: ["Swim", "Bike + short run", "Recovery / strength", "Run", "Swim + short bike", "Long bike + brick", "Long run"],
      counts: "2 swims · 3 bikes · 3–4 runs",
    },
    {
      period: "Spring–Summer",
      days: ["Swim", "Bike + short run", "Recovery / strength", "Run + swim", "Swim + bike", "Long bike + brick", "Long run"],
      counts: "3 swims · 3 bikes · 3–4 runs",
    },
  ],

  warmupRaces: [
    { date: "2027-06-23", name: "T-Rex Triceratops sprint (Island Lake, MI)", note: "Week 33 deload — full race-kit rehearsal" },
    { date: "2027-07-21", name: "T-Rex Pterodactyl sprint (Island Lake, MI)", note: "Week 37 taper — controlled effort dress rehearsal" },
  ],

  // Estimates and scenarios only — not promises. Assumptions stated.
  projections: {
    ftp: {
      now: 160,
      augustRange: "185–205 W",
      assumption: "Consistent Build/Peak training with intervals from February, retested each block. A first full-distance build on two prior 70.3s; gains slow as volume peaks.",
    },
    finish: {
      swim: "1:15–1:25",
      bike: "6:15–6:45",
      run: "4:30–5:15",
      total: "12:15–13:45",
      assumption: "First full Ironman at ~3,300 ft elevation, inaugural course with no race history. Bike ridden patiently (the lesson of both 70.3s: going too hard on the bike cost the run), run with planned walk breaks. Total includes transitions.",
    },
  },
};
