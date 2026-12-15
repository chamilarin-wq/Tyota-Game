# Watch Party · Picture Puzzle

Static website (no build step): `index.html` + pictures in `img/01.jpg` … `img/20.jpg`.

## Deploy on Vercel
1. Vercel → **Add New → Project** → import this GitHub repo.
2. Framework Preset: **Other**. Build Command: empty. Output Directory: `.` (repo root).
3. Deploy. Every push to `main` redeploys production automatically.

## Change a picture
- Replace `img/NN.jpg` with a new JPEG (keep the same file name), commit and push.
- The number of players per picture lives in `index.html`, in `const puzzles=[{"id":0,"count":1,...`
  (`id` 0 = picture 1). Change `count` there if the new picture has a different number of players.
- Pictures are cached for up to 1 hour (`vercel.json`), so a replaced picture can take that long to show everywhere.

## Add or remove pictures
Add/remove the file in `img/` and the matching entry in `const puzzles=[...]` in `index.html`
(`id` must run 0,1,2,… in play order; `width`/`height` are the picture's pixel size).

## แฟนพันธุ์ทน Quiz (`/quiz/`)
Live quiz from the game deck (slides 5–26, 11 questions). Players answer on their phones.
- Big screen (host): `/quiz/` — shows the QR code, room code, questions, timer, scores.
- Phones: `/quiz/play.html?room=XXXX` (opened from the QR code).
- Questions and the answer key: `quiz/questions.js` (only the big screen loads it).
- Live connection: Supabase Realtime. Put the project URL and the anon/publishable key in `quiz/config.js`.
  With `config.js` empty the quiz runs in test mode, where host and players must be tabs of one browser.
- Scoring: correct answer = 500 + up to 500 for speed (20 seconds per question); wrong or no answer = 0.
- Keys on the big screen: Space / Enter / → = next step. "เริ่มเกมใหม่" clears scores (press twice).
