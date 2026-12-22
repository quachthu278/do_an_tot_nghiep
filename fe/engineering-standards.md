# UniNexus Frontend Engineering Standards

**Scope:** These standards apply to frontend code and user-facing behavior in the UniNexus repository.

**Priority Order:** Approved product decisions → approved frontend stack and architecture → these standards → task requirements → implementer best practices. Version-matched official documentation is the source of technical truth. If equal-priority requirements conflict, pause the affected part and request a decision.

---

## 1. Frontend Stack & Product Scope

- **Frontend Stack:** Next.js 16 (App Router), React 19, TypeScript strict, and Tailwind CSS. `package.json` and `tsconfig.json` are the source of truth for exact versions.
- **Version-Matched Docs:** Before using or changing a dependency's API, verify against the installed version's documentation. For Next.js, read the relevant section in `node_modules/next/dist/docs/`; do not rely on older-version assumptions.
- **Mock Data:** When mock data is used, centralize it in `lib/data.ts`. Do not present mock data as real user data or assume a backend, API, authentication system, or database exists.
- **Product Flows:** `SERVICE`, `TEXTBOOK`, `TEAM_MENTOR`, and `TASK` flows represent agreements and lifecycle statuses (`PENDING -> ACCEPTED -> PENDING_CONFIRMATION -> COMPLETED` / `DISPUTED` / `REJECTED`). Do not imply that these flows process real-money payments.
- **Fonts & Offline Builds:** Avoid fetching fonts from Google during production builds. Use `next/font/local` or self-hosted font packages when offline or restricted CI builds are required.
- **Tooling & Lockfile:** Use the package manager specified by `package.json`; do not maintain multiple lockfiles. Typecheck, lint, and build scripts are configured; a test runner and CI are not. Never report unconfigured checks as having passed.

---

## 2. Frontend Internationalization

### 2.1 Code Language & UI Text

- Write variable, function, component, and technical documentation names in clear, standard English.
- Do not hardcode user-facing text in JSX/TSX. Keep UI strings in locale dictionaries such as `messages/vi.json` and `messages/en.json`, ready for an i18n library (e.g., `next-intl`).

### 2.2 Locale, Timezone, Currency & Units

- Format dates and times in the UI for the user's timezone and locale with `Intl.DateTimeFormat`.
- Do not use preformatted currency strings as source data. Use numeric values and an ISO 4217 currency code (or a relative price tier), then format with `Intl.NumberFormat`.
- Use metric units (`meters` / `km`) or geographic coordinates (`latitude`, `longitude`) for distances and locations.

---

## 3. Architecture, Directory Structure & Naming

### 3.1 Frontend Architecture

- Organize code by feature/domain; keep routes, UI, data access, and business rules separated enough to test and change independently. Avoid single-use wrapper abstractions.
- Use React Server Components by default in the App Router. Add `'use client'` only for interactive widgets needing state, event handlers, or browser APIs; keep client boundaries small and do not pass non-serializable values across them.
- UI components must not be treated as an authorization or data-access security boundary.

### 3.2 Directory Structure

- `app/`: Next.js App Router (`layout.tsx`, `globals.css`, route groups such as `(student)/`, and dynamic routes such as `[module]/page.tsx`).
- `messages/`: Locale dictionaries (for example, `en.json`, `vi.json`) for UI text.
- `components/`:
  - `brand/`: Brand-specific components such as the logo.
  - `ui/`: Reusable UI primitives.
  - `shell/`: Navigation shell (sidebar, topbar, mobile nav, theme toggle).
  - `dashboard/`: Overview dashboard widgets.
  - `modules/`: Feature module views (use English names for new modules, e.g., `exchange-view.tsx`, `team-mentor-view.tsx`).
- `features/`: Feature/domain-specific UI, organized by product area.
- `lib/`: Frontend utilities (`utils.ts`), navigation config (`navigation.ts`), domain types, and mock data (`data.ts`).
- `public/`: Static brand, image, and locally hosted font assets.
- `engineering-standards.md`: Frontend standards at the project root.
- `docs/`: Additional technical documentation.

### 3.3 Naming Conventions

- **Files & Folders:** `kebab-case` (e.g., `theme-toggle.tsx`, `exchange-view.tsx`), except Next.js reserved files (`page.tsx`, `layout.tsx`, `not-found.tsx`).
- **Components, Types & Interfaces:** `PascalCase` (e.g., `ThemeToggle`, `ExchangePost`, `CampusPlace`, `ClassSession`).
- **Variables, Functions & Hooks:** `camelCase` (e.g., `todayClasses`, `toggleRequest`, `useTheme`).
- **Constants & Domain Enums:** `UPPER_SNAKE_CASE` (e.g., `SERVICE`, `TEXTBOOK`, `TEAM_MENTOR`, `TASK`, `PENDING`, `COMPLETED`, `DISPUTED`).
- **Route Slugs:** Use standard English `kebab-case` for new routes (e.g., `/exchange`, `/team-mentor`, `/projects`, `/places`, `/student-info`).

---

## 4. Code Quality & User Experience

### TypeScript & React

- Keep TypeScript `strict` enabled. Declare explicit types at UI and data boundaries; prefer discriminated unions and safe inference.
- Never use `any`, `@ts-ignore`, or type assertions to bypass compiler errors.
- Never swallow errors with empty `catch` blocks or return fake success fallbacks.
- Keep components small and single-purpose; avoid derived state that can be computed from props or state.

### Accessibility & International UX

- Follow the UniNexus design system (tokens, typography, spacing, light/dark mode consistency, and mobile-first responsive layouts).
- Use semantic HTML, visible keyboard focus (`focus-visible`), input labels, `aria-label` on icon-only buttons, and WCAG-compliant color contrast.
- Design buttons, cards, and navigation to accommodate translations 20–30% longer than the source text without layout breakage; use `truncate` or `line-clamp` where appropriate.
- Respect `prefers-reduced-motion`; provide loading, empty, and error states for asynchronous UI.
- Use `next/link` and `next/image`, with meaningful `alt` text (`alt=""` for decorative images).

### Frontend Error Handling

- Use Next.js `error.tsx` and `not-found.tsx` boundaries where appropriate.
- Do not expose implementation details or sensitive information in user-facing error messages.

---

## 5. Workflow, Testing & Change Governance

### Change Tiers

- **Tier 1 — Routine:** Scoped UI bug fixes, approved behavior implementation, non-breaking refactors, and documentation updates.
- **Tier 2 — Significant:** Frontend module structure changes or new dependencies. Requires approval before implementation.
- **Tier 3 — Critical:** Core frontend stack or architecture changes. Requires explicit confirmation and a rollback plan.

### Required Workflow

1. **Inspect:** Read this document, check Git status (preserve others' work), and trace relevant call sites and existing patterns.
2. **Scope:** Define requirements, affected files, acceptance criteria, and risks. Ask targeted questions if requirements are ambiguous.
3. **Implement:** Make minimal, scoped changes; do not add packages, alter lockfiles, or leave placeholders in requested features.
4. **Verify:** Run `npx tsc --noEmit` (or the configured typecheck), lint/tests (when configured), and build. State honestly when checks are not configured. For UI changes, verify responsive layouts and light/dark mode.
5. **Handoff / PR:** Summarize changes, verification commands/results, and remaining risks. Multi-person teams require at least one non-author reviewer; solo developers may self-review using the checklist below.

### AI Agent Rules

- Follow these standards; never fabricate repository state, test results, or tool capabilities.
- Only modify files within scope; do not edit generated files without verifying their source.
- Never commit changes unless explicitly requested. If blocked by permissions or missing tools, stop safely and report the blocker.
- Keep provided resources organized, and replace or clean up stale duplicates when copying or updating resources.

---

## 6. Pull Request / Handoff Checklist

- [ ] **Purpose & Changes:** Clear summary of the problem, scope, and modified frontend components.
- [ ] **Typecheck & Build:** Ran typecheck and build; record exact commands and results.
- [ ] **Tests & Lint:** Ran relevant tests/lint, or noted if not configured.
- [ ] **UI & Accessibility:** Verified responsive layout, keyboard/focus behavior, text expansion, and light/dark mode (if UI changed).
- [ ] **Scope:** No secrets, debug code, or out-of-scope changes.
