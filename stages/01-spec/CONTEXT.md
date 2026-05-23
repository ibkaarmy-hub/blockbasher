# Stage 01 — Spec → Build Contract

**Job:** Turn the raw game spec into a precise, unambiguous build contract. Define
WHAT and WHEN, not HOW. This is the source of truth stage 03 builds against.

## Inputs
| Source | File/Location | Scope | Why |
|--------|---------------|-------|-----|
| Raw spec | `../../shared/game-spec.md` | Full | User's original intent |
| Tuning | `../../_config/game-domain.md` | Constants + core loop | Canonical numbers |
| Brand | `../../_config/brand.md` | Voice section | Frame UI states |

## Process
1. Read the raw spec and game-domain.
2. Enumerate every entity (cannon, player cube, steps, grey blocks, rails, arches) with its required behavior.
3. Specify each mechanic as testable rules (inputs → effects), referencing the canonical constants by name.
4. Define states: launch, descending, bash, rail-hit, level-up, run-end.
5. Define what's IN v1 vs deferred to stage 04 (castles, multiplayer, skins, earnable blocks).
6. List acceptance criteria a tester could check.
7. Save to `output/build-contract.md`.

## Checkpoints
- After enumerating entities + states: present the v1-vs-deferred cut line for confirmation before writing full contract.

## Audit
- [ ] Every mechanic references a named constant from game-domain (no invented magic numbers).
- [ ] v1 scope excludes castles/multiplayer/skins/earnable blocks (those are stage 04).
- [ ] Each mechanic has a clear, testable effect.
- [ ] No implementation/code details (that's stage 03's freedom).
- [ ] Acceptance criteria are present and checkable.

## Outputs
| Artifact | Location | Format |
|----------|----------|--------|
| Build contract | `output/build-contract.md` | Markdown, sectioned by entity & mechanic |
