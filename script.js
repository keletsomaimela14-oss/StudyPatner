/* ---------- constants ---------- */

const COLORS = {
  ink: "#16241C", inkSoft: "#4A5A4F",
  primary: "#D6336C", growth: "#235347", gold: "#E4A93D",
  growthSoft: "#DCEAE2", danger: "#C0392B",
};

const QUOTES = [
  "Small daily reps beat heroic all-nighters.",
  "Your streak is a promise to future-you.",
  "Done is better than perfect. Review it tomorrow.",
  "Every card you flip is a rep for your brain.",
  "Momentum is built one focused hour at a time.",
  "You don't need motivation, you need a next step.",
  "Progress hides in boring, repeated effort.",
  "Future you is grateful for what present you starts now.",
];

const TABS = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "flashcards", label: "Flashcards", icon: "book" },
  { id: "tasks", label: "Tasks", icon: "list" },
  { id: "schedule", label: "Schedule", icon: "calendar" },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function defaultData() {
  return {
    decks: [
      {
        id: "starter",
        name: "Study skills",
        cards: [
          { id: uid(), front: "What is active recall?", back: "Testing yourself on material instead of just re-reading it." },
          { id: uid(), front: "What is spaced repetition?", back: "Reviewing information at increasing intervals over time." },
        ],
      },
    ],
    tasks: [],
    schedule: [],
    studyLog: [],
    points: 0,
  };
}

/* ---------- helpers ---------- */

function uid() { return Math.random().toString(36).slice(2, 10); }
function todayStr() { return new Date().toISOString().slice(0, 10); }
function daysAgoStr(n) { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); }

function calcStreak(studyLog) {
  const set = new Set(studyLog);
  let streak = 0;
  let cursor = todayStr();
  if (!set.has(cursor)) {
    cursor = daysAgoStr(1);
    if (!set.has(cursor)) return 0;
  }
  let i = 0;
  while (set.has(daysAgoStr(i))) { streak++; i++; }
  return streak;
}

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

/* ---------- icons ---------- */

function icon(name, opts = {}) {
  const size = opts.size || 16;
  const color = opts.color || "currentColor";
  const extra = opts.extra || "";
  const cls = opts.cls || "";
  const common = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" ${extra}`;
  const paths = {
    plus: `<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>`,
    trash: `<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>`,
    check: `<polyline points="20 6 9 17 4 12"/>`,
    x: `<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>`,
    clock: `<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>`,
    loader: `<line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.9" y1="4.9" x2="7.8" y2="7.8"/><line x1="16.2" y1="16.2" x2="19.1" y2="19.1"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.9" y1="19.1" x2="7.8" y2="16.2"/><line x1="16.2" y1="7.8" x2="19.1" y2="4.9"/>`,
    rotate: `<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>`,
    alert: `<path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>`,
    book: `<path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>`,
    list: `<line x1="9" y1="6" x2="20" y2="6"/><line x1="9" y1="12" x2="20" y2="12"/><line x1="9" y1="18" x2="20" y2="18"/><polyline points="4 6 5 7 7 5"/><polyline points="4 12 5 13 7 11"/><polyline points="4 18 5 19 7 17"/>`,
    calendar: `<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>`,
    grid: `<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>`,
    sprout: `<path d="M7 20h10"/><path d="M12 20v-8"/><path d="M12 12S8 12 8 7c4 0 4 4 4 5z"/><path d="M12 12s4 0 4-5c-4 0-4 4-4 5z"/>`,
  };
  if (name === "flame") return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" stroke="none" class="${cls}"><path d="M12 2c-3 4-6 7-6 11a6 6 0 0012 0c0-2-1-3-2-4 .5 2-1 3-2 2 1-3-1-5-2-9z"/></svg>`;
  if (name === "sparkles") return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" stroke="none" class="${cls}"><path d="M12 2l1.5 5L19 9l-5.5 2L12 16l-1.5-5L5 9l5.5-2z"/></svg>`;
  return `<svg ${common}>${paths[name] || ""}</svg>`;
}

function growthStemSVG(streak) {
  const leaves = Math.min(streak, 12);
  const stemHeight = 40 + Math.min(streak, 20) * 6;
  const width = 220, baseY = 200, topY = baseY - stemHeight;
  let leafEls = "";
  for (let i = 0; i < leaves; i++) {
    const t = (i + 1) / (leaves + 1);
    const y = baseY - t * stemHeight;
    const side = i % 2 === 0 ? 1 : -1;
    const x = width / 2 + side * 14;
    leafEls += `<ellipse cx="${x}" cy="${y}" rx="13" ry="7" fill="${COLORS.growth}" opacity="0.85" transform="rotate(${side * -35} ${x} ${y})"/>`;
  }
  let extra = "";
  if (streak >= 7) extra += `<circle cx="${width / 2}" cy="${topY}" r="10" fill="${COLORS.gold}"/>`;
  if (streak >= 30) extra += `<circle cx="${width / 2 - 20}" cy="${topY + 10}" r="3" fill="${COLORS.gold}"/><circle cx="${width / 2 + 22}" cy="${topY + 4}" r="3" fill="${COLORS.gold}"/>`;
  if (streak === 0) extra += `<ellipse cx="${width / 2}" cy="${baseY - 6}" rx="6" ry="9" fill="${COLORS.growth}" opacity="0.6"/>`;
  return `<svg viewBox="0 0 ${width} 220" width="100%" height="180" role="img" aria-label="Study streak of ${streak} days, shown as a growing plant">
    <ellipse cx="${width / 2}" cy="210" rx="70" ry="8" fill="${COLORS.growthSoft}"/>
    <line x1="${width / 2}" y1="${baseY}" x2="${width / 2}" y2="${topY}" stroke="${COLORS.growth}" stroke-width="5" stroke-linecap="round"/>
    ${leafEls}${extra}
  </svg>`;
}

/* ---------- state ---------- */

let state = loadState();
let apiKey = loadApiKey();
let currentTab = "dashboard";
let activeDeckId = state.decks[0] ? state.decks[0].id : null;
let studyingDeckId = null;
let studyQueue = [];
let studyIdx = 0;
let studyFlipped = false;
let studyMastered = 0;
let showKeyInput = false;
let generating = false;
let genError = "";
const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];

function loadState() {
  try {
    const raw = localStorage.getItem("studypartner-data");
    if (raw) return Object.assign(defaultData(), JSON.parse(raw));
  } catch (e) {}
  return defaultData();
}
function saveState() {
  try { localStorage.setItem("studypartner-data", JSON.stringify(state)); } catch (e) {}
}
function loadApiKey() {
  try { return localStorage.getItem("studypartner-api-key") || ""; } catch (e) { return ""; }
}
function saveApiKey(val) {
  apiKey = val;
  try { localStorage.setItem("studypartner-api-key", val); } catch (e) {}
}

function logStudy(pts) {
  const already = state.studyLog.includes(todayStr());
  if (!already) state.studyLog.push(todayStr());
  state.points += pts;
  saveState();
}

/* ---------- render ---------- */

function render() {
  renderHeader();
  renderTabs();
  renderContent();
}

function renderHeader() {
  const streak = calcStreak(state.studyLog);
  document.getElementById("header").innerHTML = `
    <div class="brand">${icon("sprout", { color: COLORS.growth, size: 26 })}<span>StudyPartner</span></div>
    <div class="badges">
      <div class="badge streak">${icon("flame", { color: COLORS.gold, size: 14 })}${streak} day${streak === 1 ? "" : "s"}</div>
      <div class="badge points">${icon("sparkles", { color: COLORS.primary, size: 14 })}${state.points} pts</div>
    </div>`;
}

function renderTabs() {
  document.getElementById("tabs").innerHTML = TABS.map((t) => `
    <button class="tab-btn ${currentTab === t.id ? "active" : ""}" data-action="switch-tab" data-tab="${t.id}">
      ${icon(t.icon, { size: 16 })}${t.label}
    </button>`).join("");
}

function renderContent() {
  const el = document.getElementById("content");
  if (currentTab === "dashboard") el.innerHTML = renderDashboard();
  else if (currentTab === "flashcards") {
    if (studyingDeckId) el.innerHTML = renderStudyMode();
    else el.innerHTML = renderFlashcards();
  } else if (currentTab === "tasks") el.innerHTML = renderTasks();
  else if (currentTab === "schedule") el.innerHTML = renderSchedule();
}

function renderDashboard() {
  const streak = calcStreak(state.studyLog);
  const dueSoon = [...state.tasks].filter((t) => !t.done)
    .sort((a, b) => (a.dueDate || "9999").localeCompare(b.dueDate || "9999")).slice(0, 4);

  return `
  <div class="dashboard-grid">
    <div class="card full">
      ${growthStemSVG(streak)}
      <div class="streak-headline">${streak === 0 ? "Plant your first seed today" : `${streak}-day streak — keep it growing`}</div>
      <div class="quote">"${escapeHtml(quote)}"</div>
      <button class="log-btn" data-action="log-study">${icon("sprout", { color: "#fff", size: 16 })} Log today's study session</button>
    </div>

    <div class="card">
      <div class="section-title"><div class="left">${icon("list", { size: 16 })} Coming up</div></div>
      ${dueSoon.length === 0
        ? `<div class="empty-state"><div class="icon">${icon("list", { size: 28 })}</div><div class="title">Nothing due</div><div class="hint">Add a task to see it here.</div></div>`
        : `<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">${dueSoon.map((t) => `
            <div class="coming-up-row"><span>${escapeHtml(t.title)}</span><span class="date">${t.dueDate || "no date"}</span></div>`).join("")}</div>`}
    </div>

    <div class="card">
      <div class="section-title"><div class="left">${icon("sparkles", { size: 16 })} Why this works</div></div>
      <ul class="why-list">
        <li>Streaks build a habit loop, not just willpower.</li>
        <li>Flashcards use active recall, the most effective review method.</li>
        <li>A visible schedule turns "someday" into a fixed slot.</li>
      </ul>
    </div>
  </div>`;
}

function renderFlashcards() {
  if (!activeDeckId && state.decks[0]) activeDeckId = state.decks[0].id;
  const activeDeck = state.decks.find((d) => d.id === activeDeckId) || state.decks[0];

  const deckRows = state.decks.map((dk) => `
    <div class="deck-row ${activeDeck && activeDeck.id === dk.id ? "active" : ""}" data-action="select-deck" data-id="${dk.id}">
      <span class="name">${escapeHtml(dk.name)}</span>
      <div class="meta">
        <span class="count">${dk.cards.length}</span>
        <span class="icon-clickable" data-action="delete-deck" data-id="${dk.id}">${icon("trash", { color: COLORS.inkSoft, size: 14 })}</span>
      </div>
    </div>`).join("");

  const keyBlock = showKeyInput ? `
    <div class="key-input-wrap">
      <input type="password" id="api-key-input" placeholder="sk-ant-..." value="${escapeHtml(apiKey)}" />
      <div class="key-hint">Stored only in this browser's local storage, used to generate flashcards.</div>
    </div>` : "";

  const rightPane = !activeDeck ? `
    <div class="empty-state"><div class="icon">${icon("book", { size: 28 })}</div><div class="title">No deck selected</div><div class="hint">Create a deck from your notes, or pick one on the left.</div></div>` : `
    <div class="section-title">
      <div class="left">${icon("book", { size: 16 })} ${escapeHtml(activeDeck.name)}</div>
      ${activeDeck.cards.length > 0 ? `<button class="study-btn" data-action="start-study">Study this deck</button>` : ""}
    </div>
    <div class="card-list">
      ${activeDeck.cards.length === 0
        ? `<div class="empty-state"><div class="icon">${icon("sparkles", { size: 24 })}</div><div class="title">No cards yet</div><div class="hint">Add one below or generate from notes.</div></div>`
        : activeDeck.cards.map((c) => `
          <div class="card-row">
            <div><div class="front">${escapeHtml(c.front)}</div><div class="back">${escapeHtml(c.back)}</div></div>
            <span class="icon-clickable" data-action="delete-card" data-id="${c.id}">${icon("trash", { color: COLORS.inkSoft, size: 14 })}</span>
          </div>`).join("")}
    </div>
    <div class="add-card-row">
      <input type="text" id="card-front-input" placeholder="Front (question)" />
      <input type="text" id="card-back-input" placeholder="Back (answer)" />
      <button class="icon-btn dark" data-action="add-card">${icon("plus", { color: "#fff", size: 16 })}</button>
    </div>`;

  return `
  <div class="flashcards-grid">
    <div class="card">
      <div class="section-title">
        <div class="left">${icon("book", { size: 16 })} Decks</div>
        <button class="key-toggle" data-action="toggle-key-input">API key</button>
      </div>
      ${keyBlock}
      <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px;">${deckRows}</div>
      <div class="generate-block">
        <div class="label">Generate from your notes</div>
        <textarea class="material" id="material-input" rows="4" placeholder="Paste study material here..."></textarea>
        <button class="generate-btn" data-action="generate-flashcards" ${generating ? "disabled" : ""}>
          ${generating ? icon("loader", { color: "#fff", size: 14, cls: "spin" }) : icon("sparkles", { color: "#fff", size: 14 })}
          ${generating ? "Generating..." : "Generate flashcards"}
        </button>
        ${genError ? `<div class="gen-error">${icon("alert", { color: COLORS.danger, size: 14 })} <span>${escapeHtml(genError)}</span></div>` : ""}
      </div>
    </div>
    <div class="card">${rightPane}</div>
  </div>`;
}

function renderStudyMode() {
  const deck = state.decks.find((d) => d.id === studyingDeckId);
  if (!deck) { studyingDeckId = null; return renderFlashcards(); }
  const cardId = studyQueue[studyIdx];
  const card = deck.cards.find((c) => c.id === cardId);

  if (!card) {
    return `
    <div class="card study-card">
      ${icon("sparkles", { color: COLORS.gold, size: 28 })}
      <div style="font-family:'Fraunces',serif;font-size:20px;margin-top:8px;">Session complete</div>
      <div style="color:${COLORS.inkSoft};margin-top:4px;font-size:14px;">You mastered ${studyMastered} card${studyMastered === 1 ? "" : "s"} this round.</div>
      <button class="study-btn" style="margin-top:16px;padding:10px 20px;border-radius:20px;" data-action="exit-study">Back to decks</button>
    </div>`;
  }

  return `
  <div class="card study-card">
    <div class="study-progress">Card ${studyIdx + 1} of ${studyQueue.length}</div>
    <div class="flip-card ${studyFlipped ? "flipped" : ""}" data-action="flip-card">${escapeHtml(studyFlipped ? card.back : card.front)}</div>
    <div class="flip-hint">Click card to flip</div>
    ${studyFlipped ? `
    <div class="study-actions">
      <button class="btn-learning" data-action="study-unknown">${icon("rotate", { size: 14 })} Still learning</button>
      <button class="btn-gotit" data-action="study-known">${icon("check", { color: "#fff", size: 14 })} Got it</button>
    </div>` : ""}
    <button class="exit-session" data-action="exit-study">Exit session</button>
  </div>`;
}

function renderTasks() {
  const sorted = [...state.tasks].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    return (a.dueDate || "9999").localeCompare(b.dueDate || "9999");
  });

  const rows = sorted.length === 0
    ? `<div class="empty-state"><div class="icon">${icon("list", { size: 28 })}</div><div class="title">No tasks yet</div><div class="hint">Add your first deadline above.</div></div>`
    : sorted.map((t) => {
        const overdue = !t.done && t.dueDate && t.dueDate < todayStr();
        const dueToday = !t.done && t.dueDate === todayStr();
        const dateCls = overdue ? "overdue" : dueToday ? "today" : "upcoming";
        return `
        <div class="task-row ${overdue ? "overdue" : ""} ${t.done ? "done" : ""}">
          <button class="task-check ${t.done ? "checked" : ""}" data-action="toggle-task" data-id="${t.id}">
            ${t.done ? icon("check", { color: "#fff", size: 13 }) : ""}
          </button>
          <div class="task-title ${t.done ? "done" : ""}">${escapeHtml(t.title)}</div>
          <span class="priority-tag ${t.priority}">${t.priority}</span>
          ${t.dueDate ? `<span class="task-date ${dateCls}">${t.dueDate}</span>` : ""}
          <span class="icon-clickable" data-action="delete-task" data-id="${t.id}">${icon("trash", { color: COLORS.inkSoft, size: 14 })}</span>
        </div>`;
      }).join("");

  return `
  <div class="card">
    <div class="section-title"><div class="left">${icon("list", { size: 16 })} Tasks & deadlines</div></div>
    <div class="task-form">
      <input type="text" id="task-title-input" placeholder="What do you need to do?" />
      <input type="date" id="task-due-input" />
      <select id="task-priority-input">
        <option value="high">High</option>
        <option value="medium" selected>Medium</option>
        <option value="low">Low</option>
      </select>
      <button class="icon-btn primary" data-action="add-task">${icon("plus", { color: "#fff", size: 16 })}</button>
    </div>
    <div class="task-list">${rows}</div>
  </div>`;
}

function renderSchedule() {
  const dayCols = DAYS.map((d) => {
    const events = state.schedule.filter((e) => e.day === d).sort((a, b) => a.start.localeCompare(b.start));
    const chips = events.map((e) => `
      <div class="event-chip">
        <div class="title">${escapeHtml(e.title)}</div>
        <div class="time">${icon("clock", { size: 10 })} ${e.start}${e.end ? `–${e.end}` : ""}</div>
        <span class="event-remove" data-action="delete-event" data-id="${e.id}">${icon("x", { size: 11 })}</span>
      </div>`).join("");
    return `<div class="day-col"><div class="day-name">${d}</div>${chips}</div>`;
  }).join("");

  return `
  <div class="card">
    <div class="section-title"><div class="left">${icon("calendar", { size: 16 })} Weekly schedule</div></div>
    <div class="schedule-form">
      <select id="event-day-input">${DAYS.map((d) => `<option value="${d}">${d}</option>`).join("")}</select>
      <input type="text" id="event-title-input" placeholder="e.g. Study HCBI372" />
      <input type="time" id="event-start-input" />
      <input type="time" id="event-end-input" />
      <button class="icon-btn primary" data-action="add-event">${icon("plus", { color: "#fff", size: 16 })}</button>
    </div>
    <div class="week-grid">${dayCols}</div>
  </div>`;
}

/* ---------- actions ---------- */

function addDeck(name, cards) {
  const deck = { id: uid(), name, cards };
  state.decks.push(deck);
  activeDeckId = deck.id;
  saveState();
}
function deleteDeck(id) {
  state.decks = state.decks.filter((d) => d.id !== id);
  if (activeDeckId === id) activeDeckId = state.decks[0] ? state.decks[0].id : null;
  saveState();
}
function addCard() {
  const front = document.getElementById("card-front-input").value.trim();
  const back = document.getElementById("card-back-input").value.trim();
  const deck = state.decks.find((d) => d.id === activeDeckId);
  if (!front || !back || !deck) return;
  deck.cards.push({ id: uid(), front, back });
  saveState();
}
function deleteCard(cardId) {
  const deck = state.decks.find((d) => d.id === activeDeckId);
  if (!deck) return;
  deck.cards = deck.cards.filter((c) => c.id !== cardId);
  saveState();
}

async function generateFromMaterial() {
  const material = document.getElementById("material-input").value.trim();
  if (!material) return;
  if (!apiKey.trim()) {
    showKeyInput = true;
    genError = "Add your Anthropic API key first (stored only in this browser).";
    render();
    return;
  }
  generating = true;
  genError = "";
  render();
  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        messages: [{
          role: "user",
          content: "From the study material below, create 6 to 10 flashcards for active recall practice. " +
            'Respond with ONLY a JSON array, no preamble, no markdown fences, in this exact shape: ' +
            '[{"front": "question", "back": "answer"}]. Keep each front and back under 25 words.\n\nMATERIAL:\n' + material,
        }],
      }),
    });
    const json = await response.json();
    if (json.error) throw new Error(json.error.message || "API error");
    const text = (json.content || []).map((b) => b.text || "").join("");
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    const cards = parsed.filter((c) => c.front && c.back).map((c) => ({ id: uid(), front: c.front, back: c.back }));
    if (cards.length === 0) throw new Error("empty");
    addDeck(`From notes — ${new Date().toLocaleDateString()}`, cards);
    document.getElementById("material-input") && (document.getElementById("material-input").value = "");
    logStudy(3);
  } catch (e) {
    genError = "Couldn't generate flashcards. Check your API key and connection, then try again.";
  } finally {
    generating = false;
    render();
  }
}

function startStudy() {
  const deck = state.decks.find((d) => d.id === activeDeckId);
  if (!deck || deck.cards.length === 0) return;
  studyingDeckId = deck.id;
  studyQueue = deck.cards.map((c) => c.id);
  studyIdx = 0;
  studyFlipped = false;
  studyMastered = 0;
}

function studyNext(knewIt) {
  const cardId = studyQueue[studyIdx];
  if (knewIt) {
    studyMastered++;
    logStudy(1);
  }
  studyFlipped = false;
  if (studyIdx + 1 < studyQueue.length) {
    studyIdx++;
  } else if (!knewIt) {
    studyQueue.push(cardId);
    studyIdx++;
  } else {
    studyIdx++;
  }
}

function addTask() {
  const title = document.getElementById("task-title-input").value.trim();
  const dueDate = document.getElementById("task-due-input").value;
  const priority = document.getElementById("task-priority-input").value;
  if (!title) return;
  state.tasks.push({ id: uid(), title, dueDate, priority, done: false });
  saveState();
}
function toggleTask(id) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;
  task.done = !task.done;
  if (task.done) logStudy(4);
  saveState();
}
function deleteTask(id) {
  state.tasks = state.tasks.filter((t) => t.id !== id);
  saveState();
}

function addEvent() {
  const day = document.getElementById("event-day-input").value;
  const title = document.getElementById("event-title-input").value.trim();
  const start = document.getElementById("event-start-input").value;
  const end = document.getElementById("event-end-input").value;
  if (!title || !start) return;
  state.schedule.push({ id: uid(), day, title, start, end });
  saveState();
}
function deleteEvent(id) {
  state.schedule = state.schedule.filter((e) => e.id !== id);
  saveState();
}

/* ---------- event delegation ---------- */

document.getElementById("tabs").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action='switch-tab']");
  if (!btn) return;
  currentTab = btn.dataset.tab;
  render();
});

document.getElementById("content").addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const action = el.dataset.action;
  const id = el.dataset.id;

  if (action === "log-study") { logStudy(2); render(); }
  else if (action === "select-deck") { activeDeckId = id; render(); }
  else if (action === "delete-deck") { e.stopPropagation(); deleteDeck(id); render(); }
  else if (action === "toggle-key-input") { showKeyInput = !showKeyInput; render(); }
  else if (action === "generate-flashcards") { generateFromMaterial(); }
  else if (action === "add-card") { addCard(); render(); }
  else if (action === "delete-card") { deleteCard(id); render(); }
  else if (action === "start-study") { startStudy(); render(); }
  else if (action === "flip-card") { studyFlipped = !studyFlipped; render(); }
  else if (action === "study-known") { studyNext(true); render(); }
  else if (action === "study-unknown") { studyNext(false); render(); }
  else if (action === "exit-study") { studyingDeckId = null; render(); }
  else if (action === "add-task") { addTask(); render(); }
  else if (action === "toggle-task") { toggleTask(id); render(); }
  else if (action === "delete-task") { deleteTask(id); render(); }
  else if (action === "add-event") { addEvent(); render(); }
  else if (action === "delete-event") { deleteEvent(id); render(); }
});

document.getElementById("content").addEventListener("input", (e) => {
  if (e.target.id === "api-key-input") saveApiKey(e.target.value);
});

document.getElementById("content").addEventListener("keydown", (e) => {
  if (e.target.id === "task-title-input" && e.key === "Enter") { addTask(); render(); }
});

/* ---------- init ---------- */

render();
