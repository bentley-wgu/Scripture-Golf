/* global io */
const socket = io();

const views = {
  lobby: document.getElementById("view-lobby"),
  round: document.getElementById("view-round"),
  between: document.getElementById("view-between"),
  end: document.getElementById("view-end")
};

function show(name) {
  Object.entries(views).forEach(([key, el]) => {
    el.classList.toggle("active", key === name);
  });
}

const codeEl = document.getElementById("room-code");
const urlEl = document.getElementById("join-url");
const playerListEl = document.getElementById("player-list");
const playerCountEl = document.getElementById("player-count");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");

const roundNumEl = document.getElementById("round-num");
const roundTotalEl = document.getElementById("round-total");
const timerEl = document.getElementById("timer");
const answeredCountEl = document.getElementById("answered-count");
const answeredTotalEl = document.getElementById("answered-total");
const scriptureTextEl = document.getElementById("scripture-text");
const scriptureTypeEl = document.getElementById("scripture-type");

const betweenRoundNumEl = document.getElementById("between-round-num");
const betweenRoundTotalEl = document.getElementById("between-round-total");
const answerRefEl = document.getElementById("answer-ref");
const leaderboardEl = document.getElementById("leaderboard");
const finalLeaderboardEl = document.getElementById("final-leaderboard");

let myCode = null;
let timerInterval = null;

function buildJoinUrl(code) {
  const base = `${location.protocol}//${location.host}`;
  return `${base}/?code=${code}`;
}

function formatRef({ book, chapter, verse, type }) {
  if (book === "Doctrine and Covenants") {
    if (type === "heading") return `D&C ${chapter}`;
    return `D&C ${chapter}:${verse}`;
  }
  if (type === "heading") return `${book} ${chapter}`;
  return `${book} ${chapter}:${verse}`;
}

function renderPlayers(players) {
  playerCountEl.textContent = players.length;
  playerListEl.innerHTML = "";
  for (const p of players) {
    const li = document.createElement("li");
    li.className = "player-chip";
    li.textContent = p.name;
    playerListEl.appendChild(li);
  }
  startBtn.disabled = players.length === 0;
}

function renderLeaderboard(list, target) {
  target.innerHTML = "";
  list.forEach((row, idx) => {
    const li = document.createElement("li");
    li.className = "lb-row";
    li.innerHTML = `
      <span class="lb-rank">${idx + 1}</span>
      <span class="lb-name">${escapeHtml(row.name)}</span>
      <span class="lb-score">${row.score}</span>
    `;
    target.appendChild(li);
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}

function startTimer(seconds) {
  clearInterval(timerInterval);
  let remaining = seconds;
  timerEl.textContent = remaining;
  timerEl.classList.remove("danger");
  timerInterval = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      clearInterval(timerInterval);
      timerEl.textContent = "0";
      return;
    }
    timerEl.textContent = remaining;
    if (remaining <= 5) timerEl.classList.add("danger");
  }, 1000);
}

socket.on("connect", () => {
  socket.emit("host:create", null, (res) => {
    if (!res || !res.ok) return;
    myCode = res.code;
    codeEl.textContent = res.code;
    urlEl.textContent = `${location.host}`;
  });
});

socket.on("lobby:update", ({ players }) => {
  renderPlayers(players);
});

startBtn.addEventListener("click", () => {
  socket.emit("host:start");
});

nextBtn.addEventListener("click", () => {
  socket.emit("host:next");
});

socket.on("round:start", (data) => {
  show("round");
  roundNumEl.textContent = data.roundNumber;
  roundTotalEl.textContent = data.totalRounds;
  scriptureTypeEl.textContent =
    data.scripture.type === "heading" ? "Chapter heading" : "Verse";
  scriptureTextEl.textContent = data.scripture.text;
  answeredCountEl.textContent = "0";
  answeredTotalEl.textContent = ""; // populated on first progress event
  startTimer(data.durationSeconds);
});

socket.on("round:progress", ({ answered, total }) => {
  answeredCountEl.textContent = answered;
  answeredTotalEl.textContent = total;
});

socket.on("round:end", (data) => {
  clearInterval(timerInterval);
  show("between");
  betweenRoundNumEl.textContent = data.roundNumber;
  betweenRoundTotalEl.textContent = data.totalRounds;
  answerRefEl.textContent = formatRef(data.answer);
  renderLeaderboard(data.leaderboard, leaderboardEl);
  if (data.roundNumber >= data.totalRounds) {
    nextBtn.style.display = "none";
  }
});

socket.on("game:end", (data) => {
  show("end");
  renderLeaderboard(data.leaderboard, finalLeaderboardEl);
});
