## What this project is

- Nuxt 4 SPA (`ssr: false`, `srcDir: app/`) styled with Quasar; state via Pinia, routing via Nuxt pages/layouts, and i18n via `@nuxtjs/i18n`.
- UI uses Quasar components (see `app/layouts/main.vue`, `app/pages/**/*.vue`), so prefer Quasar form/feedback components and `ClientOnly` when needed.
- Quasar plugin configured in `app/plugins/quasar.client.ts` with brand colors and Sass vars from `assets/quasar-variables.sass`.

## Architecture and data flow

- Auth is Pinia store `app/composables/auth.ts` storing `{name,email}` in localStorage; session cookie (`auth_email`) set on server (`app/server/utils/session.ts`).
- Abilities use CASL: client hook `app/composables/ability.ts` and server helper `app/server/utils/ability.ts`. Superadmin email is hard-coded (`wahbehw@gmail.com`) and only that user can `manage`/`update` inventory.
- Inventory Pinia store `app/stores/inventory.ts` fetches via `$fetch` from `/api/inventory` and `/api/inventory/adjust`. Adjust is guarded by `app/middleware/inventory-auth.ts` (redirects unauthenticated to `/login` and checks CASL ability).
- Server data persistence uses NeDB at `server/data/*.db` (see `app/server/utils/db.ts`), with seed data for inventory and a seeded superadmin password (`SUPERADMIN_PASSWORD`).
- API handlers live in `app/server/api/**`: auth login/signup, inventory listing/adjustment; adjust endpoint re-validates session + CASL before applying changes.
- i18n messages live in `locales/*.json` (see consolidated keys in `consolidated_locales.yml`); strategy `prefix_except_default` with default locale `he` (RTL) and `en`.

## Conventions and patterns

- Work only inside `app/` because `srcDir` points there; similarly named files at repo root are leftovers.
- Use `useAuthStore()` and `useAppAbility()` for auth/permission checks; never bypass ability checks when changing inventory actions.
- When adding API routes, prefer `$fetch` on client and NeDB helpers (`findOne/insertDoc/updateDoc/findMany`) on server; keep seeds intact.
- For RTL awareness use `locale.startsWith('he')` pattern already present in pages/layouts.
- Keep navigation labels and page strings in i18n files; do not hardcode text in templates.

## Development and builds

- Install via `pnpm install` (or npm/yarn/bun if you must). Dev server: `pnpm dev` (served at :3000). Build/preview: `pnpm build && pnpm preview`.
- Quasar and Nuxt are bundled via Vite; avoid server-only packages on client since SSR is off but Nitro server endpoints still run in Node.

## Testing

- E2E tests: `pnpm test:e2e` (Playwright). Default server command is `npm run build && npm run preview` unless `E2E_SKIP_WEBSERVER` is set.
- Tests rely on superadmin credentials: env `SUPERADMIN_PASSWORD` (default `change-me`). Login helpers in `tests/e2e/inventory.spec.ts` expect the superadmin email.

## Environment

- Required env: `SUPERADMIN_PASSWORD` (seeded superadmin). Example added in `.env`; change for real runs/CI.
- `BASE_URL` can override Playwright base URL; `E2E_SKIP_WEBSERVER` skips starting preview server when you run tests against an already running instance.

## Handy references

- Layout/navigation/i18n: `app/layouts/main.vue`, `consolidated_locales.yml` (source), `locales/*.json` (runtime).
- Stores/hooks: `app/composables/{auth,ability}.ts`, `app/stores/inventory.ts`.
- Server logic: `app/server/utils/{db,authStore,inventoryStore,session,ability}.ts`, API handlers in `app/server/api/**`.
