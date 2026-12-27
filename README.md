# CKBdapps

The directory of projects in the Nervos CKB ecosystem: wallets, apps, assets and identity, infrastructure and ecosystem partners, in English and Chinese. Maintained by CKBFans DAO.

This repository is the rewrite that replaces the current site at [ckbdapps.com](https://ckbdapps.com). Besides the directory it has a live CKB halving countdown and a CKB stats page.

## Add or update a project

1. Fork `CKBFansDAO/ckbdapps` on GitHub, clone your fork, and open it in your AI coding assistant.
2. Copy the prompt from the site's **Add a project** page (`/en/submit` or `/zh/submit`), fill in the project name, official website, and GitHub repository URL, and send it to your assistant.
3. Run `pnpm install` and `pnpm dev`. Check the logo, website link, and project details at the local URL your assistant provides.
4. After reviewing the listing, ask your assistant to commit and push to a branch in your fork. Open a pull request from that branch to `CKBFansDAO/ckbdapps:main`.

### Project submission guide

- Visit the official website and read the GitHub repository README. Use those sources to establish what the project does and how it uses CKB. Check `content/projects/` for an existing listing under the same name, website, or repository.
- Create one Markdown file at `content/projects/<slug>.md`. Write a factual one-sentence tagline, choose categories from [`content/taxonomy.yaml`](content/taxonomy.yaml), and use `owner/repo` for `github`. Follow the inclusion rules in [`CLAUDE.md`](CLAUDE.md) for projects available only on testnet.
- Use the official logo or site icon when available. Convert it to a square WebP at `public/logos/<slug>.webp` with a maximum size of 256 × 256 pixels. If an official asset is unavailable, the site displays its generated icon.
- Run `pnpm validate:content` and share the preview URL, such as `http://localhost:3000/en/projects/<slug>`. Let the developer review the listing before pushing.

The smallest valid file:

```yaml
---
name: Your Project
url: https://your-project.example
tagline: One sentence on what it does.
categories: [Wallet]
verified: 2026-10-28
listed: 2026-10-28
---
```

- Name the file after the project in lowercase letters, digits and dashes (`your-project.md`); that is its URL.
- `categories` take ids from [`content/taxonomy.yaml`](content/taxonomy.yaml).
- `verified` is the day the page was last confirmed as current; after a year the page shows an "out of date" notice. `listed` is the day it joined, and drives "Newly listed" on the home page.
- Optional: `links` (x, telegram, discord, docs), `github: owner/repo` (shows public GitHub activity), `community: true` (an independent builder, see below), `contracts`, `audits`, a logo at `public/logos/<file name>.webp` (square, at most 256 px), and an About text in Markdown after the closing `---`.

**Independent builders** (`community: true`): built and run by an individual or a small independent team, not by a foundation or one of its affiliates, and not by a company with outside investment. Declare it in your pull request; maintainers check it in review.

Every week a read-only workflow ([`discover.yml`](.github/workflows/discover.yml)) checks [CKB Pulse](https://pulse.lusocryptolabs.com/), recent [CKB Ecosystem Biweekly Update](https://talk.nervos.org/t/9821) posts and recent [Applications & Ecosystem](https://talk.nervos.org/c/applications-ecosystem/70) topics for projects that are not listed. It saves a report of heuristic leads and held-back candidates, not project files or pull requests. A separate AI-assisted review examines those original sources, including testnet and prototype leads, checks each project against the inclusion rules and current catalog, and may open reviewed draft PRs for Explore and Proofs separately. A maintainer decides whether to merge; a turned-down candidate can be recorded in [`content/discovery-ignore.yaml`](content/discovery-ignore.yaml) so it is not proposed again.

To update a listed project, open its page on the site and use **Edit on GitHub**. Every pull request is checked automatically (`pnpm validate:content`) and reviewed by a maintainer.

## Data sources and credits

| What | Where it comes from |
| --- | --- |
| Projects | The files in `content/projects/`, added and updated by pull request |
| Halving countdown, epochs, blocks | A public CKB node over JSON-RPC (`mainnet.ckb.dev`), read in the browser |
| Stats (supply, price, hash rate, occupied CKB) | The CKBdapps backend API, refreshed hourly; a committed snapshot is shown if it is down |
| Project activity (latest GitHub events, stars) | [CKB Pulse](https://pulse.lusocryptolabs.com/), for projects with a `github` line that Pulse follows |
| "More projects in the making" | [CKB Pulse](https://pulse.lusocryptolabs.com/) by [LusoCryptoLabs](https://github.com/LusoCryptoLabs/ckb-pulse) (MIT): live GitHub activity of everyone building on CKB |

Thanks to LusoCryptoLabs for building CKB Pulse and making it open source.

The directory is also available as data: `/projects.json` (every project with its fields), `/llms.txt` (a short index for AI tools) and `/sitemap.xml`.

## Development

Requirements: Node.js 22 and pnpm (the version is pinned in `package.json`; `corepack enable` picks it up).

```bash
pnpm install
pnpm dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `pnpm build` | Validate content, then build the site |
| `pnpm validate:content` | Check every project file and the taxonomy; fails on any error |
| `pnpm lint` | ESLint |
| `pnpm test` | Unit tests: halving and chart maths, home picks, activity parsing, number formats, the submit template, problem reports |
| `pnpm test:e2e` | Playwright smoke and quality tests against a production build (run `pnpm build` first) |
| `pnpm check:links` | Request every external URL in the content; runs weekly in CI |
| `pnpm snapshot:stats` | Refresh the committed stats snapshot shown when the API is down |
| `pnpm discover:projects` | List CKB projects not yet in the directory (from CKB Pulse, the biweekly update and Applications & Ecosystem); `--write` adds starter files. Runs weekly in CI in read-only report mode |

Environment variables (all optional):

| Variable | Use |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata, the sitemap and share images (default `https://ckbdapps.com`) |
| `PULSE_URL` | Base URL of the CKB Pulse instance that serves project activity (default `https://pulse.lusocryptolabs.com`) |
| `GITHUB_APP_ID`, `GITHUB_APP_PRIVATE_KEY` | The GitHub App that turns problem reports into issues. Server-only; without them the report form offers a prefilled GitHub issue instead |

Stack: Next.js (App Router, static generation) with TypeScript, Tailwind CSS v4, `next-intl` for `/en` and `/zh`, and content as Markdown validated with zod. Design and engineering rules for contributors are in [`CLAUDE.md`](CLAUDE.md).

## Deployment

The site runs on Netlify with its Next.js runtime: build command `pnpm build`, publish directory `.next`, Node 22. A draft deploy from a local checkout:

```bash
netlify deploy
```

Pull requests and pushes to `main` run the checks in [`.github/workflows/ci.yml`](.github/workflows/ci.yml): content validation, lint, typecheck, unit tests, build and the end-to-end tests.
