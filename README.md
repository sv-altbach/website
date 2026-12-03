# website

Built with [TanStack Start](https://tanstack.com/start), React, and [Tailwind CSS](https://tailwindcss.com/), deployed to Cloudflare Workers.

## Getting Started

```bash
bun install
bun run dev
```

The dev server runs at http://localhost:3000.

## Scripts

| Command           | Description                                       |
| ----------------- | ------------------------------------------------- |
| `bun run dev`     | Start the dev server                              |
| `bun run build`   | Build for production                              |
| `bun run preview` | Preview the production build                      |
| `bun run deploy`  | Build and deploy to Cloudflare Workers            |
| `bun run verify`  | Type check, lint, and check formatting (parallel) |
| `bun run fix`     | Apply lint fixes, format, then type check         |

## Project Structure

- `src/routes/`: file-based routes. Add a file here to add a route; `src/routeTree.gen.ts` is regenerated automatically.
- `src/routes/__root.tsx`: root layout shared by all routes.
- `wrangler.jsonc`: Cloudflare Workers configuration (vars, bindings).

## Deployment

Authenticate once with `bunx wrangler login`, then run `bun run deploy`. Set secrets with `bunx wrangler secret put <NAME>`.

## Learn More

- [TanStack Start](https://tanstack.com/start)
- [TanStack Router](https://tanstack.com/router)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
