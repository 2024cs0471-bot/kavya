# Project memory

## Product intent & audience

- Complaint-reporting app (users file complaints, which can be queued offline and submitted when connectivity returns).
- Must work as a PWA: installable, offline-capable app shell, offline submission queue with background retry when back online.

## Brand personality & voice

- User-facing tone is friendly and action-oriented (e.g. "New version available — tap to refresh" toast).

## Visual design & UX direction

- Palette: teal on cream (theme/background colors reflect this in the manifest).
- Includes an update-notification toast/banner pattern for new service worker versions ("tap to refresh").

## Decisions, constraints & rationale

- PWA plumbing lives in `public/`: `manifest.webmanifest` (name, short_name, start_url "/", display standalone, teal/cream theme & background colors, two SVG icons including a maskable one) and `sw.js`.
- Service worker strategy: network-first for navigation (falls back to cached index.html offline shell), cache-first for hashed `/assets/*`, **never** cache `/api`. Versioned cache name; old caches deleted on activate; skipWaiting + clients.claim; posts a message so the app shows the update toast.
- SW registration only in production builds.
- `index.html` links the manifest, theme-color meta, and Apple touch settings (home-screen icon, status bar style, app title) — Apple settings were the most recently added piece.
- Offline queue: complaints saved on-device and sent when connectivity returns.

## Open questions & assumptions

- Offline behavior verified via production build and file inspection only — not yet tested in a live offline browser session (load app, go offline, reload; confirm shell loads and queued complaints sync on reconnect).