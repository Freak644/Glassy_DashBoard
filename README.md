# Glassy Dashboard 2.6 — Retro Racing Edition

A customizable glassmorphism new-tab dashboard by [TheCoding Freak](https://github.com/Freak644). [Source repository](https://github.com/Freak644/Glassy_DashBoard) · MIT license.

## Getting started

```bash
npm install
npm run dev
```

For Chrome or Brave, run `npm run build`, open the extensions manager, enable Developer Mode and load the `dist` directory as an unpacked extension.

## Features

- Four glass themes, day/night modes, image and video wallpapers.
- Customizable widgets, smart search, weather, calendar, notes, tasks, clipboard and shortcuts.
- Focus timer with 25-minute focus, 5-minute break and 15-minute long break.
- Pixel Arcade with Neon Courier and Pixel Highway.
- Local settings, scores and timer state; no account or backend required.

## V2.6 changelog

- Selecting a timer mode no longer resets the active countdown. The active mode is indicated with a dot and a status line.
- Starting another mode requires confirmation; accepting stops and resets the previous running mode. Cancel leaves it running. Paused modes retain their remaining time.
- Timer deadlines are persisted, and legacy V2.5 timer data is migrated. Completion is reconciled on return to the widget. This is not a background alarm service or cross-tab synchronization system.
- Pixel Highway: two lanes, increasing traffic speed, jumping, keyboard/touch controls, local distance records. Use A/D or arrows, Space to jump, R to restart.
- Neon Courier remains available in the arcade selector.
- V2.5 calendar fixes, visible bookmark close button, `my-scroll` styling and developer credits retained.

## V3.0 roadmap

Server-side score storage and global leaderboards are planned, not implemented. Local scores are untrusted and should not be imported as verified competitive scores.
