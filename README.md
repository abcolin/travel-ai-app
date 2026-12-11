# travel-ai-app

Built with Next.js (App Router), strict TypeScript, and Tailwind CSS. No AI SDKs, MCP clients, or agent logic are included yet.

## Project structure

```
app/
  page.tsx              Landing page (hero: "Welcome to Travel AI App")
  dashboard/page.tsx    Placeholder dashboard for future features
  layout.tsx            Root layout, fonts, metadata
  globals.css           Tailwind CSS + design tokens
components/
  button.tsx            Button (re-exports components/ui/button)
  card.tsx              Card, CardTitle, CardDescription
  navbar.tsx            Top navigation
  hero.tsx              Landing hero section
  feature-grid.tsx      Dashboard placeholder cards
lib/
  db.ts                 Database placeholder (reads DATABASE_URL)
  auth/index.ts         Authentication stub (always signed out)
  utils.ts              cn() class helper
```

## 1. Install dependencies

Requires Node.js 20+ and pnpm.

```bash
pnpm install
```

## 2. Set environment variables

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

| Variable          | Purpose                                                     |
| ----------------- | ----------------------------------------------------------- |
| `DATABASE_URL`    | Postgres connection string, used by `lib/db.ts` later       |
| `NEXTAUTH_SECRET` | Session signing secret. Generate: `openssl rand -base64 32` |

`.env.local` is git-ignored; only `.env.example` is committed.

## 3. Run the dev server

```bash
pnpm dev
```

Open http://localhost:3000. Other scripts:

```bash
pnpm lint          # ESLint (next/core-web-vitals + typescript + prettier)
pnpm typecheck     # tsc --noEmit
pnpm format        # Prettier write
pnpm format:check  # Prettier check
pnpm build         # Production build
```

## 4. Next steps for AI features

This scaffold intentionally has no AI code. A suggested path:

1. **Pick real auth and a database.** Replace the bodies in `lib/auth/index.ts` and `lib/db.ts` with a real provider; keep the exported function signatures so pages don't change.
2. **Run or choose an MCP server** that exposes travel tools (flight/hotel search, maps, weather, itinerary storage).
3. **Add a server-side MCP client**, e.g. `lib/mcp/client.ts`, that connects to that server. Keep it server-only (Route Handlers / Server Actions) and add its URL and credentials to `.env.example`.
4. **Add an AI layer** (for example the Vercel AI SDK) in a Route Handler such as `app/api/chat/route.ts` that passes the MCP tools to the model.
5. **Replace the "旅行助手" placeholder card** in `components/feature-grid.tsx` with a chat UI that calls that route, gated by `getSession()`.
