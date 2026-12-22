# UniNexus Frontend

Frontend foundation for UniNexus, built with Next.js App Router, React, strict TypeScript, and Tailwind CSS.

## Requirements

- Node.js 20.9 or later
- npm

## Getting started

```bash
cd fe
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

After dependencies are installed, you can also run `npm run dev` from the repository root; the root script forwards the command to `fe/`.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Project structure

```text
app/                  App Router routes, layout, global styles, and app icon
components/           Shared brand and application-shell components
features/              Feature-specific UI, organized by domain
messages/              User-facing copy by locale
public/brand/          UniNexus brand assets
public/images/         Local image assets organized by feature
engineering-standards.md  Frontend engineering rules
stitch_uninexus_.../   Existing Stitch screen references; kept unchanged
```

The initial home route is a visual foundation only. It does not connect to a backend or claim to display live student data.
Reusable status states are defined in `components/ui/status-states.tsx` and connected to the App Router loading, error, and not-found boundaries. Use `EmptyState` when a feature's real result set is empty.

Brand images and place photography are included under `public/`. Spline Sans, Source Sans 3, and Source Code Pro are installed as local font packages so production builds do not need to fetch Google Fonts.
