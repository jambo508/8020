# 8020

A frictionless habit tracker built on the 80/20 principle. Define your own habits, answer a
simple Yes/No each morning about yesterday, and see how close you are to your own 80/20 — no
quantities, no reasons, just consistent check-ins.

**Live:** https://8020-blond.vercel.app

## Stack

- **Expo (React Native + React Native Web)**, TypeScript — one codebase targets iOS, Android,
  and web.
- **Expo Router** — file-based navigation under `app/`.
- **NativeWind** (Tailwind for React Native) — styling, driven by `src/design-system/tokens.ts`.
- **Zustand** (+ AsyncStorage persistence) — local app state (`src/store/useAppStore.ts`).
- **Storybook for React Native** — runs in-app, works on iOS/Android/web from the same entry
  point.
- **Vercel** — hosts the static web export.

## Project layout

```
app/                  Expo Router screens (onboarding, sign-up, habits, check-in, metrics)
src/components/       Shared UI components (Button, HabitListItem, ProgressRing, MetricCard...)
src/design-system/    tokens.ts — single source of truth for color/type/spacing/radii
src/store/            Zustand store (habits, check-ins, derived stats)
src/lib/               Habit suggestions, date helpers, 80/20 messaging logic
.rnstorybook/          Storybook config + stories
design-reference/      Original Figma/product reference assets
```

## Run locally

```bash
npm install
npm run web       # browser at http://localhost:8081
npm run ios       # requires Expo Go app or a simulator
npm run android   # requires Expo Go app or a simulator
```

Scan the QR code Expo prints with the **Expo Go** app (iOS/Android) to run on a physical device
without any native build tooling.

## Storybook

Storybook runs inside the same Expo app (toggled by an env var), so it works on every platform
with zero extra bundler config:

```bash
npm run storybook:web      # Storybook in a browser
npm run storybook:ios      # Storybook in Expo Go / simulator
npm run storybook:android
```

Stories live in `.rnstorybook/stories/`. Add a new `*.stories.tsx` file there for any new
component in `src/components/`.

## Updating design tokens from Figma

`src/design-system/tokens.ts` is the single source of truth for color, typography, spacing, and
radii. It's deliberately shaped like a [Tokens Studio](https://tokens.studio/) JSON export, so
syncing from Figma is a matter of:

1. Export tokens from the Tokens Studio Figma plugin (or copy values straight from Figma's
   variables panel).
2. Update the corresponding values in `tokens.ts`.
3. Nothing else needs to change — `tailwind.config.js` reads this file directly, and every
   component using NativeWind's `className` picks up the new values automatically (e.g.
   `bg-accent-500`, `text-neutral-900`).

If this gets unwieldy later, a small `scripts/sync-tokens.ts` script that reads a raw Tokens
Studio JSON export and regenerates `tokens.ts` would slot in without touching anything
downstream.

## Deploy / republish

The web build is a static export deployed to Vercel.

```bash
npm run build:web          # exports static site to dist/
npx vercel                 # preview deployment
npx vercel --prod          # deploy to the live production URL
```

The project is already linked (`.vercel/project.json`), so `npx vercel --prod` is a one-command
republish any time you want to push updates live.

For native app updates (once a dev/production build exists on a device), `eas update` pushes
JS-only changes over the air without an app store review — not yet configured here, since no
native build has been created, but the common next step once we move past web-only testing.

## Current state / what's implemented

- Onboarding → email sign-up (local-only, no backend yet) → habit selection/creation → morning
  Yes/No check-in → per-habit metrics view.
- Habits and check-ins persist locally (AsyncStorage / localStorage on web) per browser/device —
  there is no shared backend yet, so data does not sync across devices.
- Responsive from phone width up through desktop browser widths.

## Next steps to consider

- A real backend (e.g. Supabase) for auth + cross-device sync, replacing the local-only sign-up.
- EAS Build + EAS Update for real iOS/Android builds and OTA updates.
- Push notifications for the morning check-in reminder.
