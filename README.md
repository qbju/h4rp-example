# h4rp-example

A small, opinionated showcase site for [h4rp](https://github.com/qbju/h4rp).

## Run locally

Requires Node.js >= 20.19.0 or Bun >= 1.0.0.

```sh
npx harp ./public --reload
```

Then open http://localhost:9000.

## Build for static hosting

```sh
npx harp ./public ./dist
```

Deploy the generated `dist/` directory to any static host.

## Pages

- `/` — overview and quick start
- `/about` — project overview
- `/features` — capabilities
- `/docs` — quick start and CLI reference
- `/examples` — starter project ideas
- `/philosophy` — design principles
- `/faq` — common questions

## What this example demonstrates

- A hand-written HTML page with semantic landmarks
- Sass/SCSS preprocessing (`styles.scss` → `styles.css`)
- TypeScript preprocessing (`app.ts` → `app.js`)
- A zero-config local server and optional SSE live reload
- A static build that can be hosted anywhere

No framework, runtime dependency, or client-side router required.
