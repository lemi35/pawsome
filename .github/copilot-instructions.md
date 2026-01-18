# Copilot Instructions — pet-food-tracker ✅

Purpose: Give AI coding agents the minimum practical context to be productive quickly in this repo.

## Quick start (commands) 🔧
- Start dev server: `npm run dev` (Vite, HMR)
- Build for production: `npm run build` (Vite)
- Preview build: `npm run preview`
- Lint project: `npm run lint` (ESLint)

## Big-picture architecture 🏗️
- Small React app bootstrapped with Vite; entry at `index.html` -> `src/main.jsx`.
- UI is composed of small functional components in `src/components/` (each file exports a component).
- Shared logic & sample data live in `src/utils/index.js` (e.g., caffeine calculation, coffee lists).
- CSS is imported in `src/main.jsx` (`index.css`, `fanta.css`) and co-located in `src/`.

## Important patterns & conventions 📌
- Module style: ESM imports/exports (`"type": "module"` in `package.json`).
- Components are plain React function components (default exports expected).
- Data shape for consumption history: a plain object keyed by timestamp (ms since epoch) with values { name, cost }.
  - Example: `1727579064032: { name: "Americano", cost: 5.52 }` (see `src/utils/index.js`).
- Utility functions expect and return specific types you should preserve:
  - `calculateCurrentCaffeineLevel(historyData)` — returns a **string** (fixed to 2 decimals) representing remaining caffeine using a 5‑hour half-life and ignoring entries older than 48 hours.
  - `getTopThreeCoffees(historyData)` — returns an array of top-3 items with counts and percent strings.
  - `calculateCoffeeStats(coffeeConsumptionHistory)` — returns daily averages and total cost; note this function currently logs to console.
- ESLint configuration: see `eslint.config.js`.
  - `no-unused-vars` is enabled but ignores names starting with an uppercase letter or underscore (useful for intentionally unused constants/React components).

## Integration points & gotchas ⚠️
- No test runner configured in repo—there are no unit tests to run by default.
- `calculateCurrentCaffeineLevel` returns a string; convert with `parseFloat(...)` when a numeric type is required.
- Some components in `src/components/` are currently empty placeholders — check them before assuming behavior.
- `console.log` is used in `calculateCoffeeStats` (remove or adapt when adding production logging or tests).

## Where to look for changes / PRs 🔎
- UI behavior: `src/components/*` and `src/main.jsx`.
- Business logic: `src/utils/index.js` (most domain-specific rules live here).
- Dev & build scripts: `package.json` and `vite.config.js`.
- Lint rules & expectations: `eslint.config.js`.

## Examples (copy-paste) ✂️
- Importing a utility:
  ```js
  import { calculateCurrentCaffeineLevel } from 'src/utils'

  const current = calculateCurrentCaffeineLevel(historyData)
  const asNumber = parseFloat(current)
  ```
- Start dev server:
  ```bash
  npm run dev
  ```

---

If anything here is unclear or you want additional project-specific rules (PR formatting, branch names, test patterns), tell me where to expand and I'll iterate. 👋