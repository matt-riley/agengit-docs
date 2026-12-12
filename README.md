# agengit-docs

Documentation site for **[agengit](https://github.com/matt-riley/agengit)** — the CLI that records AI-agent coding activity so you can inspect what happened between commits.

**Live site:** [https://agengit.mattriley.tools](https://agengit.mattriley.tools)

## What is this?

This Astro site hosts the official documentation for `agit` (agengit). It covers:

- Installation and quick start
- All CLI commands (setup, inspection, search, analysis, maintenance, remotes, advanced)
- Architecture and design decisions
- Data formats

See the [main agengit repository](https://github.com/matt-riley/agengit) for the CLI source, releases, and full feature details.

## Stack

- [Astro](https://astro.build/) — SSR via Cloudflare Workers
- [Tailwind CSS](https://tailwindcss.com/) v4
- [oxlint](https://oxc.rs/) — linting
- [oxfmt](https://oxc.rs/) — formatting
- [vitest](https://vitest.dev/) — testing
- [Cloudflare Workers](https://workers.cloudflare.com/) — hosting

## Development

```bash
pnpm install
pnpm dev          # Start dev server (http://localhost:4321)
pnpm build        # Build for production
pnpm preview      # Preview production build locally
```

## Testing

```bash
pnpm test         # Run tests once
pnpm test:watch   # Run tests in watch mode
```

## Linting & Formatting

```bash
pnpm lint         # Lint with oxlint
pnpm format       # Format with oxfmt
pnpm format:check # Check formatting (CI uses this)
```

## Deployment

Check both [GitHub CI](.github/workflows/ci.yml) and Cloudflare Workers Builds on the pull request. After merge, verify the production deployment before considering a manual deploy. For a manual release from a clean main checkout, run the following.

```bash
pnpm build
pnpm exec wrangler deploy --dry-run
pnpm exec wrangler deploy
```

The production site is served at `https://agengit.mattriley.tools`.

## License

[MIT](LICENSE)

## Walkthroughs and browser checks

See [video production](video/README.md) for the narration, the Remotion source and R2 verification. Site builds use the checked-in manifest and need no media credentials.

With the site running locally, run `pnpm exec playwright install chromium webkit` once and then `BASE=http://127.0.0.1:4321 pnpm test:browser`. The browser suite checks the public media, captions, command copy buttons, navigation, responsive layouts and chapter controls.
