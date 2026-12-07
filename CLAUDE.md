# wordle-helper

React 18 + Vite single-page app that filters a five-letter word list (`src/lib/words.js`) by correct, misplaced and rejected letters. All UI and filtering logic is in `src/App.jsx`.

## Before you finish any change

Run all three and fix anything they report. CI runs the same checks and blocks merging on failure.

```sh
npm run lint
npm test -- --run
npm run build
```

- Don't silence lint rules (`eslint-disable`, loosening `eslint.config.mjs`) to get a pass; fix the code. If a rule is truly wrong for this repo, say so instead.
- Changing filtering behavior means updating or adding tests in `src/tests/filtering.test.jsx`. Its expected counts come from `src/lib/words.js`, so recompute them if the word list changes.
- `npm test` with no flags starts watch mode and never exits; use `npm test -- --run`.

## Conventions

- Node version is pinned in `.nvmrc`.
- Derive values from state during render (or with `useMemo`) instead of copying them into state from an effect.
