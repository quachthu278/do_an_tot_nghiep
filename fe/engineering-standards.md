# UniNexus Engineering Standards & Development Workflow

**Scope:** Mandatory for all team members, developers, AI Agents, and AI Coding Assistants with access to the UniNexus repository. Rules apply equally to human-written and AI-generated code.

**Priority Order:** Safety, security, and data integrity → approved product decisions → approved stack and architecture → these standards → task requirements → implementer best practices. Version-matched official documentation (`package.json`, `package-lock.json`, and the installed packages in `node_modules/`) is the source of technical truth. If equal-priority requirements conflict, pause the affected part and request a decision; never silently lower standards.

---

## 1. Context, Tech Stack & Product Scope

- **Frontend Stack:** Express 5 + EJS 7 server-side rendering, Tailwind CSS v4, and minimal vanilla JS. There is no Next.js, React, or TypeScript in the working frontend; the old Next.js build is kept only in git history. `fe/package.json`, `fe/server.js`, and `fe/README.md` are the source of truth for scripts, structure, and versions.
- **Version-Matched Docs:** Before using or changing a dependency's API, check the installed version in `fe/package-lock.json` / `node_modules/` and its official documentation. Do not rely on assumptions from another framework or an older version.
- **Mock Data & Backend:** UniNexus is a UI prototype with mock data in `fe/src/data/mock.json` and a small in-memory demo store in `fe/src/data/store.js`. There is no backend, API, authentication, real-time channel, or database. Never present mock data as real user data or assume a server layer already exists.
- **No Real-Money Transactions:** `SERVICE`, `TEXTBOOK`, `TEAM_MENTOR`, and `TASK` flows only record agreements and lifecycle statuses (`PENDING -> ACCEPTED -> PENDING_CONFIRMATION -> COMPLETED` / `DISPUTED` / `REJECTED`). Never integrate real-money payment gateways or escrow.
- **Forms & Unconnected Actions:** Forms that have no backend must use the shared `sendResult` helper and return the "not connected" notice pattern. Interactive controls without a handler use `data-notice` with text from `vi.json`. Comments and messages may be kept in memory only, as documented in `fe/README.md`.
- **Fonts & Assets:** Fonts are bundled locally through `@fontsource-variable/*` packages; runtime pages must not depend on external font or icon CDNs. Icons are inline SVGs from `fe/src/lib/icons.js`. Keep assets under `fe/public/` or `fe/public/brand/` with clear names, and remove unused or duplicate files.
- **Tooling & Lockfile:** Use `npm` only. Do not add another package manager or a second lockfile. Only `fe/package.json` checks are configured (`check` and `build`); lint, typecheck, and test runners are not configured—never report unconfigured checks as having passed.

---

## 2. Localization, Formatting & Multi-Campus Readiness

### 2.1 Codebase Language & UI Text
- **English in Code & Docs:** All variable names, function names, route names, comments, Git commit messages, and technical documentation must be written in clear, standard English (e.g., `exchangePost`, `campusPlace`, `studentInfo` — never accentless Vietnamese such as `TinTraoDoi` or `DiaDiem`). Vietnamese identifiers in existing Stitch folders or existing routes are legacy and must not be copied into new code.
- **No Hardcoded UI Strings:** All static interface text (headings, buttons, labels, empty/error messages, notices) must live in `fe/src/locales/vi.json` and be read through `t.*` in EJS templates and routes. Demo content displayed as data (post bodies, course titles, user names, item descriptions) stays in `fe/src/data/mock.json`. Add new interface text to the locale file instead of writing Vietnamese text directly in views. Client-side JS reads messages from `data-*` attributes set from the locale (e.g., `data-network-error`). Structure keys so a second locale (e.g., `en.json`) can be added later without touching templates.
- **Locale Scope:** The current UI is Vietnamese. Keep text length flexible for future translations (20–30% expansion) and use `truncate` / `line-clamp` only where text can safely be shortened.

### 2.2 Country-Ready Formatting (Locale, Timezone, Currency & Units)
- **Time:** Store future timestamps in UTC (ISO-8601) and format them on the server or client with `Intl.DateTimeFormat` and the user's locale/timezone (e.g., `Asia/Ho_Chi_Minh`). Existing mock display strings such as `"2 giờ trước"` are presentation data only and must not be treated as source timestamps.
- **Currency & Distance:** Prefer numeric fields (`minPrice`, `maxPrice`) plus an ISO 4217 currency code (`"VND"`, `"USD"`) or a price tier (`PRICE_TIER: "$" | "$$" | "$$$"`), and format with `Intl.NumberFormat` (see the existing `fontForPrice` formatter in `fe/src/routes/portal.js`). Use standard metric units (`meters` / `km`) or coordinates (`latitude`, `longitude`) for distances and places instead of hardcoded formatted strings.
- **Locale File Order:** Keep keys in `fe/src/locales/vi.json` sorted alphabetically at every nesting level so diffs stay small and related keys are easy to find.

### 2.3 Multi-Tenant & Campus Isolation (when a backend is added)
- **Tenant & Campus Scoping:** Every future domain entity (`User`, `ExchangePost`, `CampusPlace`, `StudentInfo`, `Report`) must include `tenantId` (university ID) and optionally `campusId`. Every database query, API response, and cache key must be scoped by `tenantId`.
- **Academic Domain Verification:** Store allowed email domains per institution (`allowedEmailDomains`, e.g., `["edu.vn", "ac.uk", "edu"]`) in tenant configuration instead of hardcoding a single domain suffix in application logic.

---

## 3. Architecture, Directory Structure & Naming Conventions

### 3.1 Architecture Boundaries
- Organize by feature/domain. Keep routes, views, presentation data, and reusable UI separated enough to test and replace independently. Avoid single-use wrapper abstractions.
- Render pages on the server with EJS. Use partials (`fe/src/views/partials/`) for shared layout, navigation, headers, and context panels. Do not repeat shell markup inside pages.
- Client-side behavior goes in `fe/public/js/app.js` as small progressive enhancements (theme toggle, filters, tabs, dialogs, switches, toast, form submit, audio recording for AI speaking). Prefer existing delegated `data-*` hooks over page-specific scripts; do not add a client framework or build step.
- UI templates never enforce access control. When authentication or roles are added, verify them on the server for every read/write operation.

### 3.2 Directory Structure
- `fe/server.js`: Express app setup, EJS view engine, static assets, shared locals (`t`, `icon`, `currentUser`, `email`, `counts`, `nav`), 404/500 handlers.
- `fe/src/routes/`: `public.js` (`/`, `/login`, `/login/forgot-password`, `/verify`) and `portal.js` (`/portal/...`). Route files only parse input and pass locals to views.
- `fe/src/views/pages/`: one EJS page per screen (`kebab-case.ejs`, e.g., `event-detail.ejs`).
- `fe/src/views/partials/`: shared partials (`head.ejs`, `portal-top.ejs`, `portal-bottom.ejs`, `portal-sidebar.ejs`, `portal-topbar.ejs`, `context-*.ejs`, `ai-tabs.ejs`, etc.).
- `fe/src/data/`: `mock.json` for presentation mock data and `store.js` for in-memory demo state.
- `fe/src/locales/`: UI dictionaries (`vi.json`).
- `fe/src/lib/`: server utilities (`icons.js`, `navigation.js`, `http.js`).
- `fe/src/styles/`: Tailwind CSS v4 entry and design tokens; compiled output in `fe/public/css/app.css`.
- `fe/public/`: static assets (`css/`, `js/`, `fonts/`, `images/`, `brand/`).
- `fe/scripts/`: development helper scripts.
- `fe/engineering-standards.md`: this document.
- `stitch_uninexus_student_portal_frontend/` and `Admin_frontend/`: reference UI designs (`code.html`, `screen.png`, images). Treat them as design sources, not runtime code; copy patterns and content into `fe` instead of linking their files from the app.

### 3.3 Naming Conventions
- **Files & Folders:** `kebab-case` (e.g., `theme-toggle.ejs`, `event-detail.ejs`, `market-history.ejs`, `engineering-standards.md`), including page views, partials, routes, and assets.
- **EJS Locals & JS Functions/Variables:** `camelCase` (e.g., `activeNav`, `searchPlaceholder`, `backLink`, `contextHtml`, `sendResult`).
- **Constants & Domain Enums:** `UPPER_SNAKE_CASE` (e.g., `SERVICE`, `TEXTBOOK`, `TEAM_MENTOR`, `TASK`, `PENDING`, `COMPLETED`, `DISPUTED`).
- **CSS Tokens & Utility Names:** `kebab-case` for custom CSS classes and variables (e.g., `motion-state-change`, `--surface-container`, `bg-surface-container-lowest`). Follow the existing Tailwind token names from the UniNexus design system.
- **Route Slugs:** Standard English `kebab-case` for new routes (e.g., `/feed`, `/team-mentor`, `/projects`, `/places`). Existing Vietnamese-derived Stitch folder names are reference-only; do not expose them as new route slugs.
- **Mock Data Keys:** `UPPER_SNAKE_CASE` top-level collections in `mock.json` (e.g., `EVENTS`, `MARKET_LISTINGS`) with `camelCase` fields.

---

## 4. Code Quality & International UX

### EJS, Express & Vanilla JS
- Keep templates small and single-purpose. Move reusable markup into partials and repeated copy into `vi.json`. Conditional classes and data preparation belong in the route or a small EJS block at the top of the page, not repeated inline.
- Escape all dynamic content with `<%= %>`. Use `<%- %>` only for trusted, self-produced fragments such as `icon()` output or shared partial markup. Never pass raw `req.query`, `req.body`, or mock user input into `<%- %>`.
- Validate and normalize all server-side input before using it (see the duration check in `/ai/speaking/evaluate` and the text checks in comment/message handlers). Return consistent responses through `sendResult`; never fake a successful persisted action.
- Follow the existing vanilla JS style in `public/js/app.js` (IIFE, `"use strict"`, `var`, delegated event handlers, data attributes). Do not add frameworks, bundlers, or CDN scripts for new pages.
- Do not swallow errors with empty `catch` blocks or return misleading success fallbacks. Keep `console.error` in the Express error handler; do not log secrets or personal data and do not leave debug logging in views or client code.

### Accessibility & International UX (WCAG / ARIA)
- Follow the UniNexus design system (color tokens, typography, spacing, light/dark mode, mobile-first + desktop responsive layouts). Use the shared Tailwind tokens (`bg-surface`, `text-on-surface`, `border-outline-variant`, `text-primary`, etc.) instead of hardcoded colors.
- Use semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`), visible keyboard focus (`focus-visible`), form labels, `aria-label` on icon-only buttons, `aria-current="page"` for active navigation, `aria-pressed` / `aria-checked` for toggles and switches, and WCAG-compliant contrast in both light and dark themes.
- **Text Expansion Safe:** Design buttons, cards, and nav items to accommodate 20–30% longer translations without layout breakage; use `truncate` or `line-clamp` where text may be shortened.
- Respect `prefers-reduced-motion`, provide loading, empty, and error states (see `/portal/states` and `/portal/loading`), and use meaningful `alt` text on images (`alt=""` only for decorative images). Use internal links and static asset paths as `/...` (no `next/link` or `next/image`).

### Responsive & Theme Checks
- Every screen must cover desktop (`lg:`) and mobile layouts and stay consistent in light and dark mode. Reuse the existing `portal-top`, `portal-topbar`, `portal-sidebar`, and `portal-bottom` partials so navigation and theme toggles behave the same on every page.
- Use the existing spacing and typography utilities (`px-gutter-md`, `p-gutter-lg`, `text-title-lg`, `text-headline-md`, `rounded-lg`) rather than introducing new one-off scales.

---

## 5. Full-Stack, Data & Security

Applies when backend/API/database layers are introduced:
- Review API contracts before connecting UI to backend. Validate all inputs on the server using runtime schema validation.
- Enforce server-side authorization (ownership, role, `tenantId` isolation); never trust client-supplied user IDs, roles, or statuses.
- Return consistent error shapes without exposing stack traces, queries, or secrets. Use parameterized queries/ORM safely (prevent injection, IDOR, XSS, CSRF, SSRF).
- Pair every schema change with a reviewed migration and rollback plan; use transactions for atomic operations.
- Never commit `.env`, private keys, tokens, passwords, cookies, or real student data.

Even in the current mock-only frontend:
- Keep secrets and credentials out of EJS templates, mock data, and client JS. Anything stored in `fe/public/` or sent to the browser is public.
- Do not introduce external trackers, third-party scripts, or remote API calls without an approved product decision.
- In-memory demo state (`fe/src/data/store.js`) is not durable storage; document anything that resets on restart.

---

## 6. Moderation, Operations & Reliability

- **Moderation, Soft Deletes & Audit Trails:** Use soft deletes (`deletedAt`) for user-generated content (`ExchangePost`, `CampusPlace`, `Report`) and maintain immutable audit logs for faculty moderation and `DISPUTED` resolution actions when persistence is added.
- **API Pagination & Rate Limiting:** Paginate all list endpoints (prefer cursor-based pagination) and apply rate limiting on authentication, search, and mutation endpoints.
- **Error Boundaries & Logging:** The app-level fallback pages are `fe/src/views/pages/error.ejs`, wired through the Express 404 handler and error handler in `fe/server.js`. Keep a single error handler, log errors with `console.error`, and use structured logging with request/tenant context once a backend exists. Never log PII or tokens.
- **Feature Flags:** Gate incomplete or phased modules (e.g., Faculty Moderation) behind simple configuration or environment flags so they can be rolled out per tenant without disrupting student flows.

---

## 7. Workflow, Testing & Change Governance

### Change Tiers
- **Tier 1 — Routine:** Scoped bug fixes, approved UI/behavior implementation, non-breaking refactors, docs updates.
- **Tier 2 — Significant:** API contract changes, module structure changes, new dependencies, auth, or data schema changes. Requires approval before implementation.
- **Tier 3 — Critical:** Core stack/architecture changes (e.g., replacing Express/EJS with another framework), core authorization changes, production data/infra operations. Requires explicit confirmation and rollback plan.

### Required Workflow
1. **Inspect:** Read this document, check Git status (preserve others' work), and trace call sites/patterns in routes, views, partials, locales, and mock data.
2. **Scope:** Define requirements, affected files, acceptance criteria, and risks. Ask targeted questions if requirements are ambiguous. For new screens, read the matching design under `stitch_uninexus_student_portal_frontend/` or `Admin_frontend/` (`code.html` + `screen.png`) before writing code.
3. **Implement:** Make minimal, scoped changes; do not add packages, alter lockfiles, or leave placeholders in requested features. Add text to `vi.json`, data to `mock.json`, routes to `src/routes/`, and views to `src/views/pages/`.
4. **Verify:** Run the configured checks: `npm --prefix fe run check` (syntax check for `server.js`, route/lib/store modules, and `public/js/app.js`) and `npm --prefix fe run build` (Tailwind CSS build). There is no typecheck, lint, or test runner yet—state that limitation honestly. For UI changes, run the server (`npm --prefix fe run start` or `dev`), check the affected routes return 200, and review desktop/mobile and light/dark rendering when possible.
5. **Handoff / PR:** Summarize changes, verification commands/results, and remaining risks. Multi-person teams require at least 1 non-author reviewer; solo developers may self-review using the checklist below.

### AI Agent Rules
- Follow all engineering rules equally; never fabricate repo state, test results, or tool capabilities.
- Only modify files within scope; do not edit generated files (`fe/public/css/app.css` is generated from `src/styles/app.css` via the build) without changing the source.
- Never commit changes unless explicitly requested. If blocked by permissions or missing tools, stop safely and report the blocker.
- **Resource Organization:** Whenever provided with any resource (e.g., images, assets, files), keep things organized while working—clearly name the items, place assets in `fe/public/images/` or the matching `brand/` folder, and either arrange them properly or delete unused ones.
- **Design Fidelity:** Follow the reference design's layout, content hierarchy, and states, but implement them with the project's existing EJS partials, Tailwind tokens, icons, locales, and mock data. Do not copy Stitch HTML verbatim or include CDN script tags.
- **Replace & Clean Up:** When pasting or copying any resource, always handle the old version (delete, replace, or clean up) so no duplicate or stale files remain. Do not copy design folders into `fe/public/`.

---

## 8. Pull Request / Handoff Checklist

- [ ] **Purpose & Changes:** Clear summary of the problem, scope, and modified routes/views/partials/locales/mock data.
- [ ] **Checks & Build:** Ran `npm --prefix fe run check` and `npm --prefix fe run build` (record exact commands and results).
- [ ] **Tests & Lint:** Ran relevant tests/lint, or noted that none are configured yet.
- [ ] **UI & Accessibility:** Verified responsive layout (mobile/desktop), keyboard/focus, text expansion, and light/dark mode (if UI changed).
- [ ] **Data & Security:** No secrets, real personal data, debug code, or out-of-scope changes; no external CDN scripts added; new interface text lives in `src/locales/vi.json` and demo content stays in `src/data/mock.json`.
- [ ] **Design Reference:** New or changed screens match the corresponding Stitch/Admin design and reuse the shared shell partials.
