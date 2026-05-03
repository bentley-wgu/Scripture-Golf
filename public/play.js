/* global io */
const socket = io();

const myCode = sessionStorage.getItem("sg.code");
const myName = sessionStorage.getItem("sg.name");

if (!myCode || !myName) {
  location.href = "/";
}

const views = {
  lobby: document.getElementById("view-lobby"),
  round: document.getElementById("view-round"),
  submitted: document.getElementById("view-submitted"),
  between: document.getElementById("view-between"),
  end: document.getElementById("view-end"),
  error: document.getElementById("view-error")
};

function show(name) {
  Object.entries(views).forEach(([k, el]) =>
    el.classList.toggle("active", k === name)
  );
}

document.getElementById("code").textContent = myCode || "----";
document.getElementById("name").textContent = myName || "";

// ---------- Book picker ----------
let BOOKS = {};
const volumeSelect = document.getElementById("volume-select");
const bookSelect = document.getElementById("book-select");
const chapterInput = document.getElementById("chapter-input");
const verseInput = document.getElementById("verse-input");
const verseWrap = document.getElementById("verse-label-wrap");
const chapterLabel = document.getElementById("chapter-label");

fetch("/books")
  .then((r) => r.json())
  .then((data) => {
    BOOKS = data;
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Choose a standard work…";
    placeholder.disabled = true;
    placeholder.selected = true;
    volumeSelect.appendChild(placeholder);
    Object.keys(data).forEach((vol) => {
      const opt = document.createElement("option");
      opt.value = vol;
      opt.textContent = vol;
      volumeSelect.appendChild(opt);
    });
  });

volumeSelect.addEventListener("change", () => {
  const vol = volumeSelect.value;
  const list = BOOKS[vol] || [];
  bookSelect.innerHTML = "";
  bookSelect.disabled = list.length === 0;
  if (list.length > 1) {
    const ph = document.createElement("option");
    ph.value = "";
    ph.textContent = "Choose a book…";
    ph.disabled = true;
    ph.selected = true;
    bookSelect.appendChild(ph);
  }
  list.forEach((b) => {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = b;
    bookSelect.appendChild(opt);
  });
  if (list.length === 1) bookSelect.value = list[0];
  updateChapterLabel();
});

function updateChapterLabel() {
  const isDC = volumeSelect.value === "Doctrine and Covenants";
  chapterLabel.textContent = isDC ? "Section" : "Chapter";
}

// ---------- Game state ----------
let currentScripture = null;
let currentDeadline = null;
let timerInterval = null;
let lastGuess = null;

function formatRef({ book, chapter, verse, type }) {
  if (book === "Doctrine and Covenants") {
    if (type === "heading") return `D&C ${chapter}`;
    return `D&C ${chapter}:${verse}`;
  }
  if (type === "heading") return `${book} ${chapter}`;
  return `${book} ${chapter}:${verse}`;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}

function startTimer(durationMs) {
  clearInterval(timerInterval);
  currentDeadline = Date.now() + durationMs;
  const el = document.getElementById("timer");
  function tick() {
    const remaining = Math.max(
      0, Math.ceil((currentDeadline - Date.now()) / 1000)
    );
    el.textContent = remaining;
    el.classList.toggle("danger", remaining <= 5);
    if (remaining <= 0) clearInterval(timerInterval);
  }
  tick();
  timerInterval = setInterval(tick, 250);
}

// ---------- Connect & join ----------
socket.on("connect", () => {
  socket.emit(
    "player:join",
    { code: myCode, name: myName },
    (res) => {
      if (!res || !res.ok) {
        document.getElementById("error-msg").textContent =
          (res && res.error) || "Could not join the room.";
        show("error");
      }
    }
  );
});

socket.on("disconnect", () => {
  // Server might restart - show a soft error.
  document.getElementById("error-msg").textContent =
    "Disconnected from the game.";
  show("error");
});

socket.on("room:closed", ({ reason }) => {
  document.getElementById("error-msg").textContent =
    reason || "Room closed.";
  show("error");
});

document.getElementById("leave-btn").addEventListener("click", () => {
  sessionStorage.removeItem("sg.code");
  sessionStorage.removeItem("sg.name");
  location.href = "/";
});

// ---------- Round events ----------
socket.on("round:start", (data) => {
  currentScripture = data.scripture;
  document.getElementById("round-num").textContent = data.roundNumber;
  document.getElementById("round-total").textContent = data.totalRounds;
  document.getElementById("prompt-text").textContent = data.scripture.text;
  document.getElementById("prompt-type").textContent =
    data.scripture.type === "heading" ? "Chapter heading" : "Verse";
  document.getElementById("guess-error").textContent = "";

  // Reset form except the most recently picked volume - kids may stay in
  // the same general area for several rounds.
  bookSelect.value = "";
  chapterInput.value = "";
  verseInput.value = "";

  // Hide verse field for chapter headings.
  verseWrap.style.display =
    data.scripture.type === "heading" ? "none" : "";

  startTimer(data.durationSeconds * 1000);
  show("round");
});

document.getElementById("guess-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const err = document.getElementById("guess-error");
  err.textContent = "";

  const book = bookSelect.value;
  const chapter = chapterInput.value;
  const verse = verseInput.value;

  if (!book) { err.textContent = "Pick a book."; return; }
  if (!chapter) { err.textContent = "Enter a chapter or section."; return; }
  if (currentScripture && currentScripture.type !== "heading" && !verse) {
    err.textContent = "Enter a verse.";
    return;
  }

  document.getElementById("submit-btn").disabled = true;
  lastGuess = { book, chapter: Number(chapter), verse: verse ? Number(verse) : null };

  socket.emit("player:guess", lastGuess, (res) => {
    document.getElementById("submit-btn").disabled = false;
    if (!res || !res.ok) {
      err.textContent = (res && res.error) || "Could not submit.";
      return;
    }
    document.getElementById("your-guess").textContent =
      formatRef({
        book: lastGuess.book,
        chapter: lastGuess.chapter,
        verse: lastGuess.verse,
        type: currentScripture ? currentScripture.type : "verse"
      });
    if (res.correct) {
      document.getElementById("status-icon").textContent = "✅";
      document.getElementById("status-title").textContent =
        `Correct! +${res.points}`;
      document.getElementById("status-sub").textContent =
        "Nice one. Hang tight for the round to end.";
    } else {
      document.getElementById("status-icon").textContent = "❌";
      document.getElementById("status-title").textContent = "Locked in";
      document.getElementById("status-sub").textContent =
        "We'll see how you did when the round ends.";
    }
    show("submitted");
  });
});

socket.on("round:end", (data) => {
  clearInterval(timerInterval);
  document.getElementById("between-answer").textContent =
    formatRef(data.answer);

  // Find this player's result by name.
  const me = data.results.find((r) => r.name === myName);
  const resultEl = document.getElementById("between-result");
  if (!me) {
    resultEl.textContent = "No answer";
    resultEl.className = "value muted";
  } else if (me.correct) {
    resultEl.textContent = `✓ +${me.points}`;
    resultEl.className = "value good";
  } else {
    resultEl.textContent = "✗ 0";
    resultEl.className = "value bad";
  }

  renderLeaderboard(data.leaderboard, document.getElementById("leaderboard"));
  show("between");
});

socket.on("game:end", (data) => {
  renderLeaderboard(
    data.leaderboard,
    document.getElementById("final-leaderboard")
  );
  show("end");
});

function renderLeaderboard(list, target) {
  target.innerHTML = "";
  list.forEach((row, idx) => {
    const li = document.createElement("li");
    li.className = "lb-row" + (row.name === myName ? " me" : "");
    li.innerHTML = `
      <span class="lb-rank">${idx + 1}</span>
      <span class="lb-name">${escapeHtml(row.name)}</span>
      <span class="lb-score">${row.score}</span>
    `;
    target.appendChild(li);
  });
}
