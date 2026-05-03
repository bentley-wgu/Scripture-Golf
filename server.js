const http = require("http");
const path = require("path");
const express = require("express");
const { Server } = require("socket.io");
const { SCRIPTURES } = require("./data/scriptures");
const { BOOKS } = require("./data/books");

const PORT = process.env.PORT || 3000;
const ROUND_SECONDS = 30;
const TOTAL_ROUNDS = 10;
const POINTS_MAX = 1000;

const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.get("/books", (_req, res) => res.json(BOOKS));

const server = http.createServer(app);
const io = new Server(server);

// In-memory game rooms keyed by 4-letter code.
const rooms = new Map();

function makeRoomCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ"; // no I/O for clarity
  let code;
  do {
    code = Array.from({ length: 4 }, () =>
      letters[Math.floor(Math.random() * letters.length)]
    ).join("");
  } while (rooms.has(code));
  return code;
}

function pickScripture(usedIndexes) {
  const available = SCRIPTURES
    .map((_, i) => i)
    .filter((i) => !usedIndexes.has(i));
  const pool = available.length > 0 ? available : SCRIPTURES.map((_, i) => i);
  const idx = pool[Math.floor(Math.random() * pool.length)];
  usedIndexes.add(idx);
  return { idx, scripture: SCRIPTURES[idx] };
}

function normalizeBook(name) {
  return String(name || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function isCorrect(guess, answer) {
  if (normalizeBook(guess.book) !== normalizeBook(answer.book)) return false;
  if (Number(guess.chapter) !== Number(answer.chapter)) return false;
  if (answer.type === "heading") return true; // verse not required
  return Number(guess.verse) === Number(answer.verse);
}

function leaderboard(room) {
  return [...room.players.values()]
    .map((p) => ({ id: p.id, name: p.name, score: p.score }))
    .sort((a, b) => b.score - a.score);
}

function broadcastLobby(code) {
  const room = rooms.get(code);
  if (!room) return;
  const players = [...room.players.values()].map((p) => ({
    id: p.id, name: p.name
  }));
  io.to(code).emit("lobby:update", { code, players });
}

function endRound(code) {
  const room = rooms.get(code);
  if (!room || !room.round) return;
  clearTimeout(room.round.timeout);
  const answer = room.round.scripture;
  const results = room.round.answers.map((a) => ({
    name: room.players.get(a.playerId)?.name || "?",
    correct: a.correct,
    points: a.points,
    timeMs: a.timeMs
  })).sort((a, b) => b.points - a.points);

  io.to(code).emit("round:end", {
    answer: {
      book: answer.book,
      chapter: answer.chapter,
      verse: answer.verse,
      type: answer.type
    },
    results,
    leaderboard: leaderboard(room),
    roundNumber: room.round.number,
    totalRounds: TOTAL_ROUNDS
  });

  room.round = null;

  if (room.completedRounds >= TOTAL_ROUNDS) {
    io.to(code).emit("game:end", { leaderboard: leaderboard(room) });
    room.state = "ended";
  } else {
    room.state = "between";
  }
}

function startRound(code) {
  const room = rooms.get(code);
  if (!room) return;
  const { scripture } = pickScripture(room.usedIndexes);
  room.completedRounds += 1;
  room.state = "playing";
  room.round = {
    number: room.completedRounds,
    scripture,
    startedAt: Date.now(),
    answers: [],
    answeredPlayerIds: new Set(),
    timeout: setTimeout(() => endRound(code), ROUND_SECONDS * 1000)
  };

  io.to(code).emit("round:start", {
    roundNumber: room.completedRounds,
    totalRounds: TOTAL_ROUNDS,
    durationSeconds: ROUND_SECONDS,
    scripture: { text: scripture.text, type: scripture.type }
  });
}

io.on("connection", (socket) => {
  // -------- Host creates a room --------
  socket.on("host:create", (_, ack) => {
    const code = makeRoomCode();
    rooms.set(code, {
      code,
      hostId: socket.id,
      players: new Map(),
      state: "lobby",
      round: null,
      usedIndexes: new Set(),
      completedRounds: 0
    });
    socket.join(code);
    socket.data.role = "host";
    socket.data.code = code;
    ack && ack({ ok: true, code });
    broadcastLobby(code);
  });

  // -------- Player joins a room --------
  socket.on("player:join", ({ code, name }, ack) => {
    code = String(code || "").toUpperCase().trim();
    name = String(name || "").trim().slice(0, 20);
    const room = rooms.get(code);
    if (!room) return ack && ack({ ok: false, error: "Room not found" });
    if (room.state !== "lobby") {
      return ack && ack({ ok: false, error: "Game already started" });
    }
    if (!name) return ack && ack({ ok: false, error: "Name required" });
    const taken = [...room.players.values()].some(
      (p) => p.name.toLowerCase() === name.toLowerCase()
    );
    if (taken) return ack && ack({ ok: false, error: "Name already taken" });

    room.players.set(socket.id, { id: socket.id, name, score: 0 });
    socket.join(code);
    socket.data.role = "player";
    socket.data.code = code;
    ack && ack({ ok: true, code, name });
    broadcastLobby(code);
  });

  // -------- Host starts game --------
  socket.on("host:start", () => {
    const code = socket.data.code;
    const room = rooms.get(code);
    if (!room || room.hostId !== socket.id) return;
    if (room.players.size === 0) return;
    room.completedRounds = 0;
    room.usedIndexes = new Set();
    [...room.players.values()].forEach((p) => (p.score = 0));
    startRound(code);
  });

  // -------- Host advances to next round --------
  socket.on("host:next", () => {
    const code = socket.data.code;
    const room = rooms.get(code);
    if (!room || room.hostId !== socket.id) return;
    if (room.state !== "between") return;
    if (room.completedRounds >= TOTAL_ROUNDS) return;
    startRound(code);
  });

  // -------- Player submits a guess --------
  socket.on("player:guess", (guess, ack) => {
    const code = socket.data.code;
    const room = rooms.get(code);
    if (!room || !room.round || room.state !== "playing") {
      return ack && ack({ ok: false });
    }
    if (room.round.answeredPlayerIds.has(socket.id)) {
      return ack && ack({ ok: false, error: "Already answered" });
    }

    const player = room.players.get(socket.id);
    if (!player) return ack && ack({ ok: false });

    const elapsedMs = Date.now() - room.round.startedAt;
    const elapsedRatio = Math.min(1, elapsedMs / (ROUND_SECONDS * 1000));
    const correct = isCorrect(guess, room.round.scripture);
    // Kahoot-style: half base for correctness + half scaled by speed
    const points = correct
      ? Math.round(POINTS_MAX * (0.5 + 0.5 * (1 - elapsedRatio)))
      : 0;

    if (correct) player.score += points;

    room.round.answeredPlayerIds.add(socket.id);
    room.round.answers.push({
      playerId: socket.id,
      correct,
      points,
      timeMs: elapsedMs
    });

    ack && ack({ ok: true, correct, points });

    // Notify host of progress (count of answers).
    io.to(room.hostId).emit("round:progress", {
      answered: room.round.answeredPlayerIds.size,
      total: room.players.size
    });

    if (room.round.answeredPlayerIds.size >= room.players.size) {
      endRound(code);
    }
  });

  socket.on("disconnect", () => {
    const code = socket.data.code;
    if (!code) return;
    const room = rooms.get(code);
    if (!room) return;

    if (socket.id === room.hostId) {
      io.to(code).emit("room:closed", { reason: "Host left" });
      rooms.delete(code);
      return;
    }

    if (room.players.has(socket.id)) {
      room.players.delete(socket.id);
      broadcastLobby(code);
      // If a round is active and only the leaver was outstanding, finish it.
      if (room.round) {
        room.round.answeredPlayerIds.delete(socket.id);
        if (
          room.players.size > 0 &&
          room.round.answeredPlayerIds.size >= room.players.size
        ) {
          endRound(code);
        }
      }
    }
  });
});

server.listen(PORT, () => {
  console.log(`Scripture Golf running on http://localhost:${PORT}`);
});
