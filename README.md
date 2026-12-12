![MatchApp Ai](docs/matchapp-ai-banner.jpg)

# MatchApp Ai — Companion

The companion experience for **MatchApp Ai** — *Your new Entertainment Ai*. Talk to **Jonas** and **Aureya**, two AI hosts who help you find your next movie or series by mood, and point you to where it streams.

- 🌐 **Web companion:** [matchapp-ai.vercel.app](https://matchapp-ai.vercel.app)
- 🎬 **Main MatchApp Ai site:** [matchapp.tv](https://matchapp.tv)
- ▶️ **Android app:** [Google Play](https://play.google.com/store/apps/details?id=com.jonas.papercup)
- 💻 **Main website repo:** [jonasdesouzajr-maker/matchapp.tv](https://github.com/jonasdesouzajr-maker/matchapp.tv)

This repository holds **two builds of the same companion** in one place:

| Build | Where | What it is |
| --- | --- | --- |
| **Web companion** | repo root (`src/`, `server/`) | The deployed TypeScript web app — React, Vite, auth, PWA |
| **Local companion** | `python/` | A zero-dependency Python build for your laptop — Jonas & Aureya, face plates and voice clips included |

## ✨ What it does

- **Two AI hosts** — **Jonas** (warm baritone) and **Aureya** (soft alto). Switch between them at any time.
- **Animated faces** — each host has face plates (`rest`, `blink`, `smile`, `aa`, `oh`, `ee`) that move in sync with the audio while they speak.
- **Voice first** — every answer plays a recorded voice clip first, with a spoken caption as fallback.
- **Mic or typing** — ask out loud (microphone, in your browser language — `pt-BR` when the browser is Portuguese) or type your question.
- **Mood-based picks** — ask for something warm and cozy, something live, anime, or where a title streams, and the companion answers with a curated pick. Example answers include *The Intern*, *Past Lives*, *Spy x Family* and *Frieren*.
- **On-brand by design** — plum `#100814` / `#14081c` with gold `#e6c36a`, matching the MatchApp Ai identity.

> **Note:** the local companion answers from a small set of curated lines for now. Wiring its answers to the live MatchApp catalog is the next step (see `python/HANDOFF.md`).

## 🖥️ Web companion (repo root)

A TypeScript web app: React 19 + Vite + TanStack Router/Start, Tailwind CSS 4, better-auth, PGlite + Kysely (database migrations in `migrations/`), and a Nitro server. It ships with PWA support, Open Graph images (`public/og.jpg`), brand checks and browser smoke tests (`scripts/`).

### Requirements

- Node.js 22 LTS (or newer) and npm

### Run it

```bash
npm ci
npm run dev        # dev server on http://localhost:8080
```

### Optional federated sign-in

The companion screen works without sign-in. For deployments using the authentication broker, register `/api/auth/callback/grok-google` and `/api/auth/callback/grok-x` on the deployed origin before turning on sign-in. Better Auth 1.7 uses the social sign-in routes. See [the upgrade guide](https://better-auth.com/docs/1.6/guides/1-7-upgrade-guide).

### Useful scripts

Run tests in a clean checkout with Node 24. The suite checks the voice and face files for both hosts. Four checks require the original Grok authoring documents and skip when those files are absent.

For a local build, leave `DATABASE_URL` unset. If it points to a database, the build applies pending migrations there. [Report a security issue privately](SECURITY.md).

```bash
npm run build      # production build + database migrations
npm run preview    # preview the production build
npm test           # unit + integration tests
npm run typecheck  # TypeScript check
npm run lint       # ESLint
```

## 🐍 Local companion (`python/`)

Standard-library Python only — **no pip install, no framework**. It serves the companion page on your own machine.

### Requirements

- Python 3
- A browser — Chrome or Edge for microphone input; any browser can play the voices and take a typed question

### Run it

```bash
cd python
python app.py
```

Windows: double-click `run.bat`. It opens http://127.0.0.1:8765/ in your browser. Ctrl+C stops it.

### How it works

- `app.py` is a small threaded HTTP server that serves the `web/` folder.
- `web/faces/{jonas,aureya}/` holds the animated face plates; `web/voice/{jonas,aureya}/` holds the voice clips.
- `web/app.js` matches your question by keyword (anime, live sports, where to watch, feel-good, greeting) and plays the matching line for the active host.

## 🗂️ Project structure

```
.
├── src/            # Web companion — React app (routes, components, lib)
├── server/         # Web companion — server middleware
├── scripts/        # Build helpers, brand checks, smoke tests, PWA plugin
├── migrations/     # Database migrations (auth)
├── public/         # Static assets — faces, voices, avatar, og.jpg
├── python/         # Local companion — Python server + web UI
│   ├── app.py      # Serves web/ at http://127.0.0.1:8765/
│   ├── run.bat     # Windows launcher
│   ├── web/        # Companion page — faces, voices, app.js
│   ├── README.md   # Local companion quick start
│   └── HANDOFF.md  # Rules for the face & voice path — read before changing it
├── package.json
└── vercel.json
```

## 🤝 Contributing

This is a personal project by Jonas Junior, built solo under Adv_Dev_Ops. If you spot a bug, feel free to open an issue.

**Before changing the face or voice path**, read `python/HANDOFF.md` — it documents the palette, the face plates, the voice-clip rules, and what not to touch.

## 🔗 Links

- **MatchApp Ai:** [matchapp.tv](https://matchapp.tv)
- **Android app:** [Google Play](https://play.google.com/store/apps/details?id=com.jonas.papercup)
- **Website source:** [jonasdesouzajr-maker/matchapp.tv](https://github.com/jonasdesouzajr-maker/matchapp.tv)
- **Creator:** [Jonas Junior on GitHub](https://github.com/jonasdesouzajr-maker) · [LinkedIn](https://www.linkedin.com/in/jonasnjr)
