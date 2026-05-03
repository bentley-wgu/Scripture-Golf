# ⛳️ Scripture Golf

A real-time, Kahoot-style multiplayer game for kids. The host's screen shows a
random verse or chapter heading from the **LDS Standard Works** (Old Testament,
New Testament, Book of Mormon, Doctrine and Covenants, Pearl of Great Price),
and players race to guess the reference (book + chapter + verse) from their
phones. Fastest correct answer earns the most points.

## Quick start

```bash
npm install
npm start
```

Then open http://localhost:3000 in a browser.

- **Host (TV / projector / laptop):** open `/host.html` — you'll get a 4-letter
  room code that everyone uses to join.
- **Players (phones):** open the URL shown on the host screen, type the room
  code, pick a nickname, and join.

## How a round works

1. The host clicks **Start game** once everyone has joined.
2. A scripture passage (verse or chapter heading) appears on the host's screen.
3. Players have **30 seconds** to guess the reference on their phones using the
   book picker + chapter/verse fields.
4. Scoring (Kahoot-style):
   - Correct answer earns up to **1000 points** (≥ 500 for being correct, plus
     a speed bonus that decays linearly across the 30-second window).
   - Wrong answer scores 0.
5. After every player has answered (or the timer hits 0), the host's screen
   reveals the answer and updates the leaderboard. The host advances to the
   next round with **Next round →**.
6. After 10 rounds the final standings are shown.

## Project layout

```
server.js              # Express + Socket.io backend (game logic)
data/scriptures.js     # Curated scripture clue set
data/books.js          # Book list grouped by Standard Work
public/index.html      # Landing page (join screen)
public/host.html       # Host display
public/play.html       # Player phone view
public/host.js         # Host client logic
public/play.js         # Player client logic
public/styles.css      # Shared mobile-first styles
```

## Adding more scriptures

Edit `data/scriptures.js` and append entries. Each entry is:

```js
{
  text: "And it came to pass...",   // shown to players
  book: "1 Nephi",                   // must match a name in data/books.js
  chapter: 3,
  verse: 7,                          // omit for chapter headings
  type: "verse"                      // "verse" | "heading"
}
```

For Doctrine & Covenants, set `book: "Doctrine and Covenants"` and use the
section number as `chapter`.

## Notes

- Game state lives in memory; restarting the server clears active rooms.
- Designed mobile-first; the host page also works fine on a phone if needed.
- Tested with Node 18+.
