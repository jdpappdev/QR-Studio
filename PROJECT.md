# QR Studio

A client-side URL QR code studio built with React, TypeScript, Tailwind CSS, and `qr-code-styling`. QR rendering, image processing, export, theme choice, and recent configurations run in the browser. The Manrope variable font is bundled with the app.

## Development

- Install dependencies: `bun install`
- Start the local app: `bun run dev`
- Typecheck: `bun run typecheck`
- Run unit tests: `bun test`
- Build production assets: `bun run build`

## Project layout

- `src/components/` contains URL, style, preview, download, and recent-code UI.
- `src/hooks/` owns QR settings, recent-code persistence, and theme state.
- `src/lib/` contains URL normalization, QR options, contrast guidance, logo resizing, and presets.
- `src/types/` defines the typed settings and history shapes.
- `tests/` covers URL handling, preset/config mapping, and contrast calculations.

Settings and up to eight saved configurations are stored in browser localStorage. Logo images are resized to at most 256 pixels per side before storage. Browser storage can still be cleared or become unavailable. Clipboard image copy depends on browser support and a secure context; the app reports failures in the download panel.

Contrast guidance compares the selected QR colors and is not a scan or print reliability test.
