// Renders the dashboard from DASHBOARD_DATA (data.js). No build step.
(function () {
  const D = DASHBOARD_DATA;
  const $ = (id) => document.getElementById(id);
  const DAY = 86400000;

  const start = new Date(D.planStart + "T00:00:00");
  const race = new Date(D.race.date + "T00:00:00");
  const today = new Date(); today.setHours(0, 0, 0, 0);

  const currentWeek = Math.min(40, Math.max(1, Math.floor((today - start) / (7 * DAY)) + 1));
  const daysToRace = Math.round((race - today) / DAY);

  $("course").textContent =
    `${D.race.swim} · ${D.race.bike} · ${D.race.run} · ${D.race.elevation} elevation`;
  $("countdown").textContent = daysToRace;
  $("current-week").textContent = "Week " + currentWeek;
  const phaseNow = D.phases.find(p => currentWeek >= p.weeks[0] && currentWeek <= p.weeks[1]);
  $("phase-now").textContent = phaseNow ? phaseNow.name : "—";

  const fmtDate = (iso) =>
    new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const weekStart = (w) => new Date(start.getTime() + (w - 1) * 7 * DAY);
  const fmtShort = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  // ---- History chart: actual bars, planned markers (inline SVG) ----
  (function chart() {
    const weeks = [];
    for (let w = 1; w <= 40; w++) {
      weeks.push({
        w,
        actual: D.actualHours[w] ?? null,
        planned: (D.plannedWeeks[w] && D.plannedWeeks[w].hours) ?? null,
      });
    }
    const W = 920, H = 300, padL = 34, padB = 34, padT = 18;
    const maxY = 14;
    const bw = (W - padL - 10) / 40;
    const y = (v) => padT + (H - padT - padB) * (1 - v / maxY);
    let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
    for (let g = 0; g <= maxY; g += 2) {
      s += `<line x1="${padL}" y1="${y(g)}" x2="${W - 6}" y2="${y(g)}" stroke="#24406b" stroke-width="1"/>`;
      s += `<text x="${padL - 6}" y="${y(g) + 4}" fill="#a9b8cf" font-size="11" text-anchor="end">${g}h</text>`;
    }
    weeks.forEach((d, i) => {
      const x = padL + i * bw;
      if (d.actual != null) {
        s += `<rect x="${x + 2}" y="${y(d.actual)}" width="${bw - 4}" height="${y(0) - y(d.actual)}" rx="2" fill="#ffcb05"><title>Week ${d.w}: ${d.actual} h actual</title></rect>`;
        s += `<text x="${x + bw / 2}" y="${y(d.actual) - 4}" fill="#eef2f8" font-size="10" text-anchor="middle">${d.actual}</text>`;
      } else if (d.w <= currentWeek) {
        s += `<rect x="${x + 2}" y="${y(0) - 3}" width="${bw - 4}" height="3" fill="#3a5a8c"><title>Week ${d.w}: in progress</title></rect>`;
      }
      if (d.planned != null) {
        s += `<line x1="${x + 1}" y1="${y(d.planned)}" x2="${x + bw - 1}" y2="${y(d.planned)}" stroke="#7fb2f0" stroke-width="3"><title>Week ${d.w}: ${d.planned} h planned</title></line>`;
      }
      if (d.w === currentWeek) {
        s += `<rect x="${x}" y="${padT - 6}" width="${bw}" height="${H - padT - padB + 8}" fill="none" stroke="#ffcb05" stroke-dasharray="3 3" rx="3"/>`;
      }
      if (d.w % 2 === 1 || d.w === 40) {
        s += `<text x="${x + bw / 2}" y="${H - 18}" fill="#a9b8cf" font-size="10" text-anchor="middle">${d.w}</text>`;
      }
    });
    s += `<text x="${padL}" y="${H - 4}" fill="#a9b8cf" font-size="11">Week</text>`;
    s += `<rect x="${W - 300}" y="2" width="12" height="12" fill="#ffcb05"/><text x="${W - 283}" y="12" fill="#eef2f8" font-size="11">Actual hours</text>`;
    s += `<line x1="${W - 180}" y1="8" x2="${W - 160}" y2="8" stroke="#7fb2f0" stroke-width="3"/><text x="${W - 155}" y="12" fill="#eef2f8" font-size="11">Planned target</text>`;
    s += `</svg>`;
    $("chart").innerHTML = s;
  })();

  // ---- Key sessions ----
  $("key-sessions").innerHTML = D.keySessions.map(k =>
    `<li><span class="when">${fmtDate(k.date)}</span><span class="what">${k.label}</span><span class="detail">${k.detail}</span></li>`
  ).join("");

  // ---- Anchors ----
  $("ftp-watts").textContent = D.anchors.ftp.watts + " W";
  $("ftp-tested").textContent = "Tested " + D.anchors.ftp.tested;
  $("ftp-zones").innerHTML = D.anchors.ftp.zones.map(z =>
    `<tr><td>${z.name}</td><td>${z.range}</td></tr>`).join("");
  $("css-pace").textContent = D.anchors.css.pace;
  $("css-tested").textContent = "Tested " + D.anchors.css.tested;
  $("css-easy").textContent = "Easy band " + D.anchors.css.easy;
  $("run-status").textContent = D.anchors.run.status;
  $("retests").textContent = "Next retests: " + D.anchors.retests;

  // ---- Plan phases with week chips ----
  $("phases").innerHTML = D.phases.map(p => {
    let chips = "";
    for (let w = p.weeks[0]; w <= p.weeks[1]; w++) {
      const pw = D.plannedWeeks[w];
      const bits = [];
      if (pw && pw.hours) bits.push(pw.hours + "h");
      if (pw && pw.longBike) bits.push("🚴 " + pw.longBike);
      if (pw && pw.longRun) bits.push("🏃 " + pw.longRun);
      const cls = w < currentWeek ? "done" : (w === currentWeek ? "now" : "");
      const tag = pw && pw.note ? ` <span class="tag">${pw.note}</span>` : "";
      chips += `<span class="week ${cls}" title="Starts ${fmtShort(weekStart(w))}"><b>W${w}</b> ${fmtShort(weekStart(w))}${bits.length ? " · " + bits.join(" · ") : ""}${tag}</span>`;
    }
    const isNow = currentWeek >= p.weeks[0] && currentWeek <= p.weeks[1];
    return `<div class="phase${isNow ? " current" : ""}">
      <h3>${p.name}</h3>
      <span class="meta">Weeks ${p.weeks[0]}–${p.weeks[1]} · ${fmtShort(weekStart(p.weeks[0]))} – ${fmtShort(new Date(weekStart(p.weeks[1]).getTime() + 6 * DAY))} · ${p.hours}</span>
      <p>${p.note}</p>
      <div class="weekgrid">${chips}</div>
    </div>`;
  }).join("");

  $("warmups").innerHTML = D.warmupRaces.map(r =>
    `<li><span class="when">${fmtDate(r.date)}</span><span class="what">${r.name}</span><span class="detail">${r.note}</span></li>`
  ).join("");

  // ---- Weekly structure ----
  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  $("structure-table").innerHTML =
    `<tr><th>Period</th>${dayNames.map(d => `<th>${d}</th>`).join("")}<th>Sessions</th></tr>` +
    D.weeklyStructure.map(r =>
      `<tr><td>${r.period}</td>${r.days.map(d => `<td>${d}</td>`).join("")}<td>${r.counts}</td></tr>`
    ).join("");

  // ---- Projections ----
  $("ftp-proj").textContent = D.projections.ftp.now + " W → " + D.projections.ftp.augustRange;
  $("ftp-proj-note").textContent = D.projections.ftp.assumption;
  const f = D.projections.finish;
  $("finish-table").innerHTML = [
    ["Swim 2.4 mi", f.swim], ["Bike 112 mi", f.bike], ["Run 26.2 mi", f.run],
    ["<strong>Total (incl. transitions)</strong>", "<strong>" + f.total + "</strong>"],
  ].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("");
  $("finish-note").textContent = f.assumption;
})();

// Hamburger menu toggle
(function () {
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  if (!burger || !menu) return;
  function setOpen(open) {
    menu.classList.toggle("open", open);
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  burger.addEventListener("click", function (e) {
    e.stopPropagation();
    setOpen(!menu.classList.contains("open"));
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") setOpen(false);
  });
  document.addEventListener("click", function (e) {
    if (!menu.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
})();

// Reliable in-page navigation (Safari anchor quirks)
(function () {
  document.querySelectorAll('.menu a[href^="#"], .brand[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href").slice(1);
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      var nav = document.querySelector(".topnav");
      var offset = nav ? nav.offsetHeight + 8 : 0;
      var y = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(y, 0), behavior: "smooth" });
      if (history.pushState) history.pushState(null, "", "#" + id);
    });
  });
})();

// This week's plan
(function () {
  const tw = DASHBOARD_DATA.thisWeek;
  if (!tw) return;
  document.getElementById("this-week-label").textContent = tw.label;
  const today = new Date();
  const iso = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");
  document.getElementById("this-week-days").innerHTML = tw.days.map(function (d) {
    const cls = d.date === iso ? "today" : (d.done ? "done" : "");
    const mark = d.done ? " ✓" : (d.date === iso ? " · today" : "");
    return `<li class="${cls}"><span class="dow">${d.day}</span><span>${d.session}${mark}</span></li>`;
  }).join("");
})();

// Quote of the day (rotates by calendar date)
(function () {
  const quotes = DASHBOARD_DATA.quotes;
  if (!quotes || !quotes.length) return;
  const now = new Date();
  const dayNumber = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  const q = quotes[dayNumber % quotes.length];
  document.getElementById("quote-text").textContent = "\u201C" + q.text + "\u201D";
  document.getElementById("quote-author").textContent = "— " + q.author;
})();

// Make-your-own prompt: load, copy
(function () {
  const box = document.getElementById("prompt-text");
  const btn = document.getElementById("copy-prompt");
  if (!box || !btn) return;
  fetch("make-your-own-prompt.md")
    .then(function (r) { return r.text(); })
    .then(function (t) { box.value = t; })
    .catch(function () { box.value = "Could not load the prompt here — use the Download button instead."; });
  btn.addEventListener("click", function () {
    function done() {
      btn.textContent = "Copied ✓";
      setTimeout(function () { btn.textContent = "Copy the prompt"; }, 2000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(box.value).then(done).catch(function () {
        box.select(); document.execCommand("copy"); done();
      });
    } else {
      box.select(); document.execCommand("copy"); done();
    }
  });
})();
