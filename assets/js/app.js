// Winter Engine: renders a week page from its data file.
//
// Each page sets <body data-week="week-N"> and loads this module once.
// The week's sessions live in ./weeks/week-N.js; this file only knows how
// to draw them and remember which ones are ticked.

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// ---------- Done ticks (saved in this browser only) ----------

function createTickStore(storageKey) {
  let done = {};
  try {
    done = JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch {
    done = {};
  }
  const persist = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(done));
    } catch {
      // Private mode or storage full: ticks just won't survive a reload.
    }
  };
  return {
    has: (id) => Boolean(done[id]),
    toggle(id) {
      done[id] = !done[id];
      persist();
    },
    clear() {
      done = {};
      persist();
    },
  };
}

// ---------- Templates ----------

function weekStripHtml(days, activeKey) {
  return days
    .map((d) => {
      const inner = `${escapeHtml(d.day)}<b>${escapeHtml(d.date)}</b>${escapeHtml(d.label)}`;
      if (!d.session) return `<div class="day">${inner}</div>`;
      const classes = ["day", "day--session", d.optional && "day--optional"].filter(Boolean).join(" ");
      const active = d.session === activeKey;
      return `<button type="button" class="${classes}" data-session="${d.session}" aria-pressed="${active}">${inner}</button>`;
    })
    .join("");
}

function exerciseHtml(ex, index, tickId, isDone) {
  const badge = ex.isNew ? ' <span class="badge-new">new</span>' : "";
  return `
    <div class="exercise">
      <button type="button" class="tick" data-tick="${tickId}" aria-pressed="${isDone}" aria-label="Mark ${escapeHtml(ex.name)} done">${isDone ? "✓" : index + 1}</button>
      <div>
        <h3>${escapeHtml(ex.name)}${badge}</h3>
        <div class="exercise-sets">${escapeHtml(ex.sets)}</div>
        <div class="loads">
          <div class="load load--him"><small>Him</small><strong>${escapeHtml(ex.him)}</strong></div>
          <div class="load load--her"><small>Her</small><strong>${escapeHtml(ex.her)}</strong></div>
        </div>
        <details class="cue"><summary>How to</summary>${escapeHtml(ex.cue)}</details>
      </div>
    </div>`;
}

function gymHtml(key, session, ticks) {
  return session.exercises.map((ex, i) => exerciseHtml(ex, i, `${key}${i}`, ticks.has(`${key}${i}`))).join("");
}

function runHtml(key, session, ticks) {
  const total = session.timeline.reduce((sum, seg) => sum + seg.min, 0);
  const timeline = session.timeline
    .map((seg) => `<span class="${seg.kind}" style="width:${(seg.min / total) * 100}%">${escapeHtml(seg.label || "")}</span>`)
    .join("");
  const steps = session.steps.map((s) => `<li><b>${escapeHtml(s.title)}</b>${escapeHtml(s.text)}</li>`).join("");
  const note = session.note
    ? `<div class="note"><b>${escapeHtml(session.note.lead)}</b> ${escapeHtml(session.note.text)}</div>`
    : "";
  const tickId = `${key}run`;
  const isDone = ticks.has(tickId);
  return `
    <div class="timeline" aria-hidden="true">${timeline}</div>
    <ol class="steps">${steps}</ol>
    ${note}
    <div class="run-done">
      <button type="button" class="tick" data-tick="${tickId}" aria-pressed="${isDone}" aria-label="Mark this run done">✓</button>
      <span>${isDone ? "Done. Add time and distance to the run log." : "Tick when the run is done."}</span>
    </div>`;
}

function sessionHtml(key, session, ticks) {
  const body = session.type === "gym" ? gymHtml(key, session, ticks) : runHtml(key, session, ticks);
  return `<h2>${escapeHtml(session.title)}</h2><p class="session-meta">${escapeHtml(session.meta)}</p>${body}`;
}

// ---------- Page ----------

function mount(week) {
  const strip = document.getElementById("week-strip");
  const view = document.getElementById("session");
  const reset = document.getElementById("reset-ticks");
  const ticks = createTickStore(week.storageKey);

  const activeKey = () => {
    const fromHash = location.hash.slice(1);
    return week.sessions[fromHash] ? fromHash : week.defaultSession;
  };

  const render = () => {
    const key = activeKey();
    strip.innerHTML = weekStripHtml(week.days, key);
    view.innerHTML = sessionHtml(key, week.sessions[key], ticks);
  };

  strip.addEventListener("click", (e) => {
    const day = e.target.closest("[data-session]");
    if (day) location.hash = day.dataset.session;
  });
  view.addEventListener("click", (e) => {
    const tick = e.target.closest("[data-tick]");
    if (!tick) return;
    ticks.toggle(tick.dataset.tick);
    render();
  });
  reset.addEventListener("click", () => {
    ticks.clear();
    render();
  });
  window.addEventListener("hashchange", render);

  render();
}

const weekId = document.body.dataset.week;
if (!/^week-\d+$/.test(weekId)) throw new Error(`Unknown week "${weekId}" on <body data-week>`);
const { default: week } = await import(`./weeks/${weekId}.js`);
mount(week);
