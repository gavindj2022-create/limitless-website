<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Limitless Website

Marketing site for **Limitless** (Gav's AI-automation agency; formerly DAWGS AGI — never use the old name). Next.js App Router + Prisma, sonder-style hero.

- Repo: https://github.com/gavindj2022-create/limitless-website (branch `main`)
- Status: verified deploy-ready 2026-07-02 (11/11 tests, clean build, graceful no-DB degrade). Deployment target: Vercel import + env vars — steps in vault `Projects/Go-Live Runbook — All Web Properties.md`.

## Commands

```bash
npm run dev        # dev server
npm run build      # production build (must stay clean)
npm run lint       # eslint
node --test "tests/**/*.mjs"   # test suite. NOTE: the bare `node --test tests/`
                               # form fails on Node 25 (MODULE_NOT_FOUND) — it
                               # needs the glob.
```

## Layout

- `app/` — App Router pages · `components/` — UI · `lib/` — shared logic
- `prisma/` — schema (`postinstall` runs `prisma generate`; app must degrade gracefully with no DB)
- `tests/` — node:test suites · `scripts/preview-emails.mjs` — email template preview


<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
