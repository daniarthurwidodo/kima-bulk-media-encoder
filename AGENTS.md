# AGENTS.md

Electron desktop app that bulk-encodes videos with FFmpeg. See `README.md` for user-facing behaviour.

## Commands

- `npm run dev`: run the app
- `npm run typecheck`: TypeScript only
- `npm test`: typecheck, build, Playwright tests. Run after any source change.
- `npm run dist`: package for macOS, Windows and Linux into `release/` (slow)

## Layout

```
src/
  main/index.ts                app startup, registers each module
  main/modules/<name>/         database, dialogs, encoding, ffmpeg, logger
  preload/index.ts             exposes window.appApi
  renderer/src/
    components/                generic UI, one .tsx with its .css
    hooks/                     generic hooks
    features/encoding/         encoder form, its components and Zustand stores
    styles.css                 theme variables and base elements
  shared/                      IPC contract and encoder catalog, used by both sides
e2e/                           Playwright tests against the built app
scripts/fetch-ffmpeg.cjs       per-platform FFmpeg for packaging
electron-builder.yml           packaging targets
```

## Conventions

- Main modules are plain functions. `<name>.module.ts` exports `register<Name>Module()`, which wires IPC and lifecycle hooks.
- The renderer talks to main only through `window.appApi`.
- Shared UI state lives in Zustand stores (`form-store.ts`, `run-store.ts`). Selectors must not return new objects.
- A new IPC call touches `shared/app-api.ts` (channel and type), `preload/index.ts` and the owning module.
- A new encoder is one entry in `VIDEO_ENCODERS` (`shared/encoding-options.ts`). Without `crf` it is bitrate only. GPU encoders set `isHardware` and are listed only if a test encode works.
- Validate renderer input in main with a Joi schema (see `encode-request.schema.ts`).
- Animations use `motion`, icons use Typicons from `react-icons/ti` with `aria-hidden`.
- Colours are CSS variables; dark values live under `:root[data-theme="dark"]`.
- Register IPC with `handleLogged` so failures reach the log. Log errors with `getLogger()`, never `console`.
- SQLite is `node:sqlite` in the main process. `app.db` is opened but has no tables yet.

## TDD

Work test-first for every feature and bug fix:

1. **Red:** write a test in `e2e/` for the behaviour or the bug. Run it and see it fail for the expected reason.
2. **Green:** write the least code that makes it pass.
3. **Refactor:** clean up with all tests still passing.

- Run one test while iterating: `npm run build && npx playwright test -g "test name"`. Tests run against `out/`, so build first.
- Run `npm test` before calling the change done.
- A bug fix starts with a test that reproduces the bug.
- Test behaviour a user can see (UI, output files), not internal functions.
- Exempt: docs, styling-only changes and config.

## Testing notes

- Tests encode real videos with the bundled FFmpeg; native file dialogs are stubbed (`e2e/electron-app.ts`).
- Packaged apps load FFmpeg from `resources/ffmpeg`, not `node_modules`. Changes to that path need a packaged-build check.
- The quit-cleanup test uses `pgrep` and is skipped on Windows.
