# SV Altbach website

The SV Altbach club website: [Astro](https://astro.build) with the [EmDash](https://docs.emdashcms.com) CMS, deployed as a Cloudflare Worker (`sv-altbach-website`, served at `next.svaltbach.de`). Content lives in D1 and media in R2, so content is never edited in this repo. The club's editors use the admin UI at `/_emdash/admin`. The repo holds code, the content schema (`seed/seed.json`), and design only.

The site is intentionally empty for now: one blank page and no collections.

## Commands

```bash
bun install
bun dev                # Astro dev server at http://localhost:4321 (admin at /_emdash/admin)
bun run verify         # Type check (astro check, then svelte-check), oxlint, oxfmt --check, in parallel. Run before committing.
bun run fix            # oxlint --fix, oxfmt, then type check
bun run build          # Production build
bun run skills:update  # Update the agent skills (EmDash, UI SDK, Impeccable; skills.sh, pinned in skills-lock.json)
bunx emdash types      # Regenerate emdash-env.d.ts from a running dev server (also happens on dev start)
```

Use `bun`, not npm/pnpm/yarn. Chain script steps with `bun run --sequential` or `--parallel`, not `&&`. When the last step must receive CLI arguments (like `deploy --dry-run`), put the earlier step in a `pre<name>` script instead, because `--sequential` treats extra arguments as tasks.

## Key files

| File                 | Purpose                                                                            |
| -------------------- | ---------------------------------------------------------------------------------- |
| `astro.config.ts`    | Astro config: Cloudflare adapter, Tailwind, `emdash()` with D1 + R2                |
| `wrangler.jsonc`     | Worker name, route, bindings, cron; `previews` points PRs at preview-only D1/R2/KV |
| `seed/seed.json`     | Content schema (collections, fields, taxonomies, menus, widgets) + settings        |
| `src/live.config.ts` | EmDash loader registration (boilerplate, don't modify)                             |
| `src/worker.ts`      | Worker entry re-exporting EmDash's worker and Durable Objects (don't modify)       |
| `src/pages/`         | Astro pages, all server-rendered                                                   |
| `src/styles.css`     | Tailwind entry point and the colour tokens from `DESIGN.md`                        |
| `PRODUCT.md`         | Who the site is for and what it must do; read by the `impeccable` skill            |
| `DESIGN.md`          | The chosen visual direction and colours; read by the `impeccable` skill            |
| `emdash-env.d.ts`    | Generated collection types (committed; regenerate, don't hand-edit)                |

## Rules

- All content pages are server-rendered (`output: "server"`). No `getStaticPaths()` for CMS content.
- The site is German: `lang="de"`, German UI strings, `de-DE` date formatting.
- Style with Tailwind utility classes in `.astro` and `.svelte` components. Use the colour tokens from `src/styles.css` (`bg-background`, `text-link`), not raw palette colours or `dark:` overrides.
- Build interactive UI in Svelte with [UI SDK](https://ui-sdk.dev) (`@ui-sdk/svelte`, headless and unstyled) instead of hand-rolling dialogs, menus, tabs and the like. Follow the `ui-sdk` skill, and read `node_modules/@ui-sdk/svelte/docs/llms.txt` for the docs matching the installed version. Import each component from its own entry (`@ui-sdk/svelte/dialog`) and style it with Tailwind; the default theme (`@ui-sdk/core/web.css`) is deliberately not imported. It is in beta, so `@ui-sdk/svelte` and `@ui-sdk/core` are pinned to the same exact version: bump them together.
- For interactive components, load both the `ui-sdk` and `impeccable` skills. Impeccable and `DESIGN.md` decide how it looks. UI SDK decides behaviour, markup, ARIA, state attributes and how entry and exit animations hook in (`data-starting-style`, `data-ending-style`). Where they disagree on those, UI SDK wins: when Impeccable suggests a native `<dialog>`, the popover API or a portal, use the matching UI SDK component.
- Shared styled components follow the shadcn pattern: thin wrappers we own in `src/components/ui/`, built on `@ui-sdk/svelte`. Add one only when a page needs it. Don't install `shadcn-svelte` or `bits-ui`, which would add a second behaviour library, and don't copy shadcn's default look.
- Use the `impeccable` skill for design work (new pages, redesigns, `critique`, `audit`, `polish`). It follows `PRODUCT.md` and `DESIGN.md`; update those when a design decision changes. Its launcher downloads a checksum-verified binary to `~/.impeccable` on first use. Its named subagents (such as `impeccable-finish-reviewer`) aren't registered here, because the `skills` CLI doesn't install them. When the skill asks for one, start a fresh general-purpose subagent and tell it to read and follow `developer_instructions` in the matching `.agents/skills/impeccable/agents/*.toml` (`impeccable-finish-reviewer` is `impeccable_finish_reviewer.toml`).
- React is not a direct dependency: `react` and `react-dom` come in as peers of `emdash`, and `@astrojs/react` stays only because EmDash's admin UI won't hydrate without it. Don't write React components for the site unless asked.
- Schema changes go into `seed/seed.json` and must stay backwards compatible with content already in production D1.
- Don't commit `.env`, `.dev.vars`, or anything under `.wrangler/`. `EMDASH_ENCRYPTION_KEY` is a secret (`bunx wrangler secret put EMDASH_ENCRYPTION_KEY`).

## MCP servers

Two servers are registered for each supported agent, in its native project file: `.mcp.json` (Claude Code), `.codex/config.toml` (Codex, trusted projects only), `opencode.json` (OpenCode), and `.agents/mcp_config.json` (Antigravity). Keep the four files in sync.

- **emdash-docs** (`https://docs.emdashcms.com/mcp`): the live EmDash docs. Use it to verify an API, hook, config option, or field type instead of relying on training-data recall.
- **emdash-site** (`http://localhost:4321/_emdash/api/mcp`): the local site's own MCP server for reading and managing content and schema. It needs `bun dev` running and an admin login (OAuth in the browser on first use). Only point it at production when the user asks.
