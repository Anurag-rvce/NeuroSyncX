# NeuroSync X — Figma Make app

This React/Vite app includes a focus timer and task dashboard with browser-local storage. It runs independently of the static dashboards at the repository root and in `DoraProject/` and does not share their saved tasks or timer history.

From `make-app/`, run:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

To type-check and build the app, run `pnpm exec tsc --noEmit && pnpm build` from the same directory. Figma Make launches this app using the lifecycle scripts in the repository's `.figma/make/` directory.
