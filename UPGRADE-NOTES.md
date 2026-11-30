# Aurum Bespoke — upgrade record

## Source of truth established
- Live production site: https://aurumbespoke.com (Cloudflare Worker serving a static export)
- Repository: https://github.com/AB0-loop/AB, branch `main`
- The GitHub repository **is** the source of the live site — `main` @ `0b3c735`
  ("Improve mobile-first tailoring site") matches production: identical robots.txt,
  identical 16-URL sitemap, identical Worker routing and legacy redirects.
- Baseline commit preserved locally as the parent of this branch, so the original
  state is recoverable with `git checkout 0b3c735 -- .` or `git diff 0b3c735`.

## Branch
- `aurum/bespoke-upgrade` — one controlled branch; `main` untouched.

## Recoverable backup
- `/tmp/aurum-app-backup` — full snapshot of the upgraded workspace.
- `git stash`/`git diff 0b3c735` — full diff against the production baseline.

## Layout note (important for release)
The upstream repository keeps the Next.js app under `website/` so that
`wrangler.jsonc` (`"main": "worker/index.ts"`, `"directory": "./out"`) and
`scripts/build-static.mjs` resolve correctly. This preview workspace is the same
application flattened to the repository root, because the preview platform
expects `package.json` and `src/` at the root.

**To release to production, restore the `website/` prefix** (or run the deploy
scripts from inside the `website/` directory). No file contents differ — only the
path prefix. Nothing in this change set alters the Cloudflare deployment
architecture, the Worker's routing, or the static-export build path.
