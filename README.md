# website

The SV Altbach club website, built with [Astro](https://astro.build) and the [EmDash](https://docs.emdashcms.com) CMS, styled with [Tailwind CSS](https://tailwindcss.com/), and deployed to Cloudflare Workers with D1 (content) and R2 (media).

## Getting Started

```bash
bun install
bun dev
```

Open http://localhost:4321/_emdash/admin and complete the setup wizard. EmDash runs its migrations and applies `seed/seed.json` during setup. The site runs at http://localhost:4321.

## Scripts

| Command           | Description                                            |
| ----------------- | ------------------------------------------------------ |
| `bun dev`         | Start the dev server                                   |
| `bun run build`   | Build for production                                   |
| `bun run preview` | Preview the production build                           |
| `bun run deploy`  | Build and deploy to Cloudflare Workers                 |
| `bun check`       | Generate Worker types, then type check (`astro check`) |
| `bun fmt`         | Format with oxfmt (including `.astro` files)           |
| `bun run verify`  | Type check, lint, and check formatting (parallel)      |
| `bun run fix`     | Apply lint fixes, format, then type check              |

## Project Structure

- `src/pages/`: server-rendered Astro pages that query EmDash content.
- `src/layouts/Base.astro`: the shared layout (menu, search, EmDash head/body hooks).
- `seed/seed.json`: the content schema (collections, fields, taxonomies, menus) and starter content.
- `astro.config.ts`: Astro and EmDash configuration.
- `wrangler.jsonc`: Cloudflare Workers configuration (route, D1, R2, Durable Objects, cron).

Content is edited in the admin UI at `/_emdash/admin`, not in this repository.

## Deployment

Authenticate once with `bunx wrangler login`, then run `bun run deploy`. The first deploy provisions the D1 database and R2 bucket named in `wrangler.jsonc`. Set the encryption key before the first deploy:

```bash
bunx emdash secrets generate   # prints a new EMDASH_ENCRYPTION_KEY
bunx wrangler secret put EMDASH_ENCRYPTION_KEY
```

See [Deploy to Cloudflare](https://docs.emdashcms.com/deployment/cloudflare/) and [Backups](https://docs.emdashcms.com/guides/backups/).

## AI agents

`AGENTS.md` (and `CLAUDE.md`, which imports it) describes the project for coding agents. EmDash skills live in `.agents/skills/`, and `.mcp.json` registers the EmDash docs MCP server and the local site's MCP server (`/_emdash/api/mcp`).

## Learn More

- [EmDash documentation](https://docs.emdashcms.com/)
- [Astro](https://docs.astro.build/)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
