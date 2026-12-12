[![MatchApp Ai companion](docs/matchapp-ai-banner.jpg)](https://matchapp-ai.vercel.app)

# MatchApp Ai companion

[Open the companion](https://matchapp-ai.vercel.app) · [Explore the live catalog](https://matchapp.tv/) · [Main website source](https://github.com/jonasdesouzajr-maker/matchapp.tv) · [Android](https://play.google.com/store/apps/details?id=com.jonas.papercup)

Ask **Jonas** and **Aureya** the same question and hear two different picks. Both the React app and the local Python edition use six recorded responses per host. They recognize English and Portuguese prompts and play English audio with captions. For live recommendations and regional streaming availability, use [matchapp.tv](https://matchapp.tv/).

## Try it in under a minute

Choose **Something warm** with Jonas, then switch to Aureya and try it again. Their suggestions change with their voices. Type a question to skip microphone setup.

| Try typing | Jonas | Aureya |
| --- | --- | --- |
| `Quero uma comédia` | The Intern | Past Lives |
| `Anime tonight` | Spy x Family | Frieren |

## How a prompt becomes a reply

1. Both clients [normalize text and choose an intent](python/web/prompts.js). A prompt button passes the same intent directly.
2. The active host selects a caption and clip in [React](src/lib/lines.ts) or [local JavaScript](python/web/app.js). Each client carries its own media so the Python folder can travel on its own.
3. The [web player](src/components/companion.tsx) uses [audio analysis](src/lib/speech-drive.ts) to animate the face. If clip playback fails, the browser can speak the caption.

## Run the local edition

Use Python 3.9 or newer. No packages are required.

```sh
cd python
python app.py
```

On Windows, double-click [run.bat](python/run.bat). The server opens [localhost](http://127.0.0.1:8765/) or prints a free port if 8765 is occupied. Press Ctrl+C to stop. Microphone support depends on the browser. [Local media notes](python/HANDOFF.md)

## Run the web edition

Use Node.js 24 and npm from the repository root. The web app uses React, Vite and TanStack Start. The companion screen works without signing in.

```sh
npm ci
npm run dev
```

Visit [localhost on port 8080](http://localhost:8080). To check a change, run the same commands as [CI](.github/workflows/companion.yml) with `DATABASE_URL` unset.

```sh
npm test
npm run typecheck
npm run lint
npm run build
```

The tests cover prompt selection, host cards, media files and server behavior. Four authoring checks require Grok workspace documents and skip in a standalone checkout.

### Deployment and optional sign-in

The [build migrator](scripts/migrate.mjs) applies pending top-level SQL files in `migrations/` when `DATABASE_URL` is set. The optional schema in `migrations/auth/` stays separate. For federated sign-in through the authentication broker, register `/api/auth/callback/grok-google` and `/api/auth/callback/grok-x` on the deployed origin before enabling sign-in.

[Report a security concern privately](SECURITY.md) · [Jonas Junior, Adv_Dev_Ops](https://github.com/jonasdesouzajr-maker) · [LinkedIn](https://www.linkedin.com/in/jonasnjr)
