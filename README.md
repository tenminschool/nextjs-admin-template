# Next.js Admin Template

Production-ready admin starter. Clone, configure env, ship.

## Stack

- **Next.js 16** — App Router, Turbopack, React 19
- **Tailwind v4** + **`@tenminuteschool/design-system`** — UI components
- **SWR** — client-side data fetching
- **Zod 4** — form validation
- **sonner** — toasts
- **Auth** — "Login with 10MS Admin" via `@tenminuteschool/auth-admin-react`, localStorage session, no cookies or Server Actions

## Quick start

```bash
git clone <repo>
cd nextjs-admin-template
cp .env.example .env.local
# Edit .env.local
pnpm install
pnpm dev
```

## Configuration

| Variable                            | Description                                                      |
| ----------------------------------- | ---------------------------------------------------------------- |
| `NEXT_PUBLIC_API_PREFIX`            | URL prefix: `""` (prod) / `"stage-"` / `"local-"`                |
| `NEXT_PUBLIC_DOMAIN`                | TLD: `".com"` (prod) / `".net"` (stage/local)                    |
| `NEXT_PUBLIC_ENVIRONMENT`           | `prod` \| `stage` \| `local`                                     |
| `NEXT_PUBLIC_APP_NAME`              | Displayed in the navbar and page titles (defaults to `10MS APP`) |
| `NEXT_PUBLIC_TENMS_CLIENT_ID`       | Client ID registered with "Login with 10MS Admin"                |
| `NEXT_PUBLIC_TENMS_SOURCE_PLATFORM` | Sent as `X-TENMS-SOURCE-PLATFORM` header on every request        |

## Layout

Top navbar + a floating left rail (three modes: pinned open, icon-only, or peek-on-hover — persisted per browser, default pinned open; `⌘/Ctrl + B` toggles). Below `lg` the rail becomes a drawer. See `CLAUDE.md` → "Layout shell".

## Embedding

Inside 10MS HQ — an iframe, or `?source=hq` on the URL — the app drops the chrome the host already provides:

- the **navbar is not rendered** at all (HQ draws its own, with the account menu)
- the left rail becomes a **flat secondary nav**: flush to the top edge, pinned open, headed by `NEXT_PUBLIC_APP_NAME`, with no mode picker

Standalone, everything renders as normal — it is the same build either way, with no flag to set. See `CLAUDE.md` → "Embedded in 10MS HQ".

**Sign-in inside HQ.** HQ signs the app in by adding `?tenms_token=…` to the iframe URL. That token lasts about an hour and cannot be refreshed by the app, and the sign-in popup does not work inside a frame. The auth SDK (0.9.1+) handles it: when the token expires, `auth.getAccessToken()` asks HQ for a fresh one, so the app stays signed in for as long as HQ does — nothing to wire up. If HQ cannot give one (signed out of HQ), the sign-in page asks the user to reload instead of showing a button that cannot work.

**Who may embed the app.** `next.config.ts` sends `Content-Security-Policy: frame-ancestors` allowing only HQ (`hq` and `local-hq.10minuteschool.net`, plus `localhost` in development). Add an origin there if another page legitimately embeds the app.

## Adding features

See `CLAUDE.md` for the full architecture guide and step-by-step instructions.
