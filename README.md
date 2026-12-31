# DARK/LIGHT

An interactive editorial about how interfaces steer everyday decisions. Flip the switch at any point. Turn on **Explain changes** to inspect individual decisions, then scroll to the end for a summary of your session.

![DARK/LIGHT social preview](public/preview.png)

## Run locally

Use Node 22.12 or later in the Node 22 series with npm.

```sh
npm ci
npm run dev
```

Open the address Vite prints. For a production build and local preview, use the following commands.

```sh
npm test
npm run build
npm run preview
```

The static output is in `dist/`. Serve that folder over HTTP. For the browser suite, stop any server on port 4196 and run the following after building.

```sh
npx playwright install chromium
npm run e2e
```

Vitest covers pricing, contrast, explicit choices, reset and interaction counts. Playwright serves the production bundle under `/dark-light/`, checks the simulations, catches unexpected requests and browser errors, and tests fragment navigation at six widths. It covers both reduced motion and the animated switch.

## GitHub Pages

Create a GitHub repository, for example **dark-light**. Under Settings → Pages, choose **GitHub Actions** as the source. Push the project to the main branch or run the Pages workflow manually. The workflow runs unit tests, builds, resolves the social image URL against the Pages address and uploads only `dist/`.

Vite uses a relative base. Renaming the repository requires no changes. To pin an absolute base, change `base` in vite.config.ts to match the public path (including trailing slash), and align the preview path in playwright.config.ts and request assertion in tests/site.spec.ts. Use fragments like `#pricing`, `#cancel` and `#impact` for direct links. No fallback route, API key or backend is required.

## How it works

React and TypeScript render one page. CSS custom properties, a procedural SVG, local Geist and Instrument Serif fonts, and Lucide icons form the design. Native View Transitions handle the reveal where supported. Reduced motion switches instantly.

Zustand keeps everything in memory until refresh or reset. No browser permissions are requested. The fictional inputs, timer, payments, cookie choices, subscriptions and newsletter never send data. The resource links leave the site only when opened. Use the supplied sample data.

- src/store.ts holds the initial state and calculations. Absent keys use the current mode’s defaults. Explicit booleans take priority, including false.
- src/content.ts maps pattern names, explanations, alternatives and sources to examples.
- src/ui.tsx contains the header, shared controls, annotations and hero. src/decisions.tsx and src/tasks.tsx contain the simulations.
- src/summary.tsx reports actual interactions. Each completed reservation freezes its own total. Cookie counts restart on review. Cancellation counts begin after signup, include the initial and final screens and sample elapsed time while the example is in view with no dialog open. A detour is a decision beyond requesting and confirming cancellation. Mixed runs are excluded from the side-by-side comparison. Replay retains results and Reset clears the example.
- The sample contrast calculation uses sRGB relative luminance against white. The small target and color-only status are intentionally contained in the example.

## Extend the page

Add initial state in src/store.ts and a matching registry key in src/content.ts. Build a React component with Section, useDark and Note. Keep automatic defaults derived and save explicit choices separately. Mount it in src/main.tsx. Give the section a unique fragment and add tests covering switching, reset, keyboard access and any calculations. Only summarize values measured during the current visit.

Sources are linked in the page under **Learn more**. The examples illustrate design consequences and do not establish legal violations.

## Discovery and takeaways

Explore links directly to all sixteen examples, the results and the checklist. The thin line below the header shows scroll position. The fixed switch preserves the current task. The local Try button starts a fresh attempt for a finished task, keeping previous results. During unfinished tasks the local switch preserves work. Reset clears the example's history. Optional annotations explain the current mode.

Each example records a short local outcome on a meaningful interaction. Comparing requires interacting in both modes. The decision count uses the most recent committed choice per example per mode. Exploring wording, reading an explanation, changing contrast, and practicing form or password validation do not count as decisions. Mixed cancellation runs remain separate. Saved permissions and reservation extras distinguish untouched defaults from explicit selections. The checklist is available as text or through the browser print dialog.

The five everyday interactions are in src/everyday.tsx. Add new topics and comparison text to src/content.ts, add a state entry and replay policy in src/store.ts, and call record on a meaningful action. Never write personal details or entered form text into the outcome log.
