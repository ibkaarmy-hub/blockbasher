# Stage 05 — Package & Deploy

**Job:** Get the game online. It's a static site (plus an optional backend if stage 04
multiplayer happened), so hosting is simple.

## Inputs
| Source | File/Location | Scope | Why |
|--------|---------------|-------|-----|
| Game build | `../03-build/output/` | Full | What to deploy |
| Features | `../04-features/output/` | If present | Extra assets/backend |

## Process
1. Confirm the game runs from a clean static serve of the build output.
2. Choose a host (e.g. GitHub Pages, Netlify, or Vercel for static; add backend if multiplayer).
3. Write `output/deploy-notes.md`: exact steps to build/serve, host config, env vars (if any), and the live URL once deployed.
4. If a backend exists, document its setup separately and how the client points at it.
5. Do NOT push or deploy to any remote without explicit user confirmation.

## Audit
- [ ] Game loads and plays from the production URL (or a clean local static serve if not yet pushed).
- [ ] No hardcoded local paths; all asset references are relative.
- [ ] deploy-notes.md is reproducible by someone who's never seen the project.

## Outputs
| Artifact | Location | Format |
|----------|----------|--------|
| Deploy notes | `output/deploy-notes.md` | Markdown |
| Host config | `output/` | e.g. `netlify.toml` / `vercel.json` as needed |
