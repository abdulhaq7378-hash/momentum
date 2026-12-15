# Momentum — a personal "Better Me" dashboard

A premium, single-file personal dashboard for building daily discipline: tasks, a
generated daily plan, habits, focus sessions, goals, gym & academics tracking,
a respectful faith/prayer routine, personal finances, and a transparent daily score —
with a voice/text "plan my day" that turns a spoken brain-dump into a scheduled day.

**Live app:** https://abdulhaq7378-hash.github.io/momentum/

## Highlights
- **Speak or type your day** — "gym 3 hours, study 5 hours, meeting 7:30–9, exam on the 25th" → tasks, exams and a time-blocked schedule built around your prayer times.
- **Finances** — income, expenses, monthly budget gauge, spend-by-category and a transaction feed.
- **Habits, goals, gym, academics, focus timer, calendar, weekly/monthly reviews.**
- **Faith module** — accurate local prayer times, Surah Al-Kahf on Fridays, optional daily Quran (never gamified).
- **A reward that shows** — the interface warms toward gold as you complete your day.
- **Light & dark themes**, fully responsive for phone and tablet.

## How it works
The app ships as a **single `index.html`** plus a few assets. No server, no accounts.
Each person who opens it enters their own name and goals, and **their data is saved
privately in their own browser** (via `localStorage`). Nobody's data is uploaded or
shared — this repository only hosts the app itself.

## Tech
Vanilla JavaScript, hand-built SVG charts (bars, gauges, rings, radial meters),
the public-domain PrayTimes astronomical algorithm for prayer times, and the Web
Speech API for voice input. No frameworks, no dependencies.

## Working on it
Needs Node.js, nothing else to install.

1. `git pull`
2. Edit the files in `source/`. Never edit the top `index.html` by hand, the build overwrites it.
3. `node server.js`, then open http://localhost:7911 (add `?demo=1` for sample data)
4. `node build.js` to write the new `index.html`
5. Commit and push. Anything on `master` goes live in a minute or two.

When a file in `assets/` is replaced, raise the `CACHE` number in `sw.js`.

---
Designed and built by **Mohammed Abdul Haq** — B.Tech Biomedical Engineering, MIT Manipal. © 2026
