# Sona Frontend

Independent pnpm/Turborepo frontend repository for Sona.

## Applications

| Path            | Surface                      | Port |
| --------------- | ---------------------------- | ---- |
| `apps/web`      | Patient application          | 3000 |
| `apps/provider` | Provider workspace           | 3001 |
| `apps/admin`    | Administrative control plane | 3002 |
| `apps/blog`     | Public health content        | 3003 |

Shared packages provide the typed API client, browser-safe wire types, and UI system. The backend URL is configured through `VITE_API_URL`; there is no filesystem or package dependency on the backend repository.

## Run locally

```bash
cp .env.example .env
pnpm install
pnpm dev
```

## Verify

```bash
pnpm typecheck
pnpm test
pnpm build
pnpm format:check
```

## Patient web sign-in

The patient app restores a short-lived access token through the same-origin `/api/session` function. Only the refresh token is persistent, in a host-only Secure, HttpOnly, SameSite cookie scoped to that function. Access tokens are only held in memory. Sign out clears the cookie and requests revocation of its refresh token; the proxy and all session responses are non-cacheable.

Deploy the auth API changes before enabling the web branch. For the Vercel project rooted at `apps/web`, keep `VITE_API_URL` configured and set server-side `SONA_API_URL` only if it differs. The server URL must be HTTPS and include the API prefix (for example, `https://your-api.example/api/v1`). Vite supplies the same session proxy for local development with the loopback backend. Use localhost for local Secure cookie support. Test signed-in navigation, hard refresh, and sign-out in a deploy preview with a synthetic account before production.
