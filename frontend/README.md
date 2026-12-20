# CerebrAI dashboard

Use Node.js 24. Follow the [API setup](../README.md#run-locally) first. From this directory run

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [the local dashboard](http://127.0.0.1:3000). The evaluation panel works without model weights. To enable predictions, [install the checkpoint](../README.md#install-the-model) and restart FastAPI.

## Configuration

Copy [the example](.env.local.example) to `.env.local` for local overrides. Restart Next.js after changes.

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Browser | API base URL, defaults to `http://127.0.0.1:8000` |
| `SERPAPI_API_KEY` | Server only | Optional map search. Live requests can consume quota |

The map route returns a limited set of facility fields. The browser performs reverse geocoding when location permission is granted. The API handles class-specific research separately. See [privacy and storage](../README.md#optional-search-and-local-storage).

## Validation

```sh
npm run lint
npx tsc --noEmit
npm test
npm run build
```

Vitest uses jsdom and Testing Library. The production build fetches Geist font assets from Google Fonts.
