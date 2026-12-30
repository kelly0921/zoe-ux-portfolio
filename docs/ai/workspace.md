# Workspace notes for Claude and Codex

Detailed context behind the short [AGENTS.md](../../AGENTS.md). This repository is
public: keep personal, contact and credential details out of this file.

## Migration plan (2026-12-29, America/Chicago)

Goal: let either assistant continue this portfolio from a fresh clone, with no change
to the site or its hosting.

1. Record this plan, the research and the source map before any other edit.
2. Add a short `AGENTS.md`, and a `CLAUDE.md` that only imports it.
3. Add `scripts/agent-check.sh`, which serves the site locally and requests every local
   file the pages reference. It uses only Python's standard library.
4. Run the check from a clean clone and record the results, including existing failures.
5. Open one PR against `master` for operator review. Do not merge.

Out of scope: HTML, CSS, JavaScript, images, hosting settings, a package manager or
framework, and fixes for problems that already exist on `master`. There is no setup
script because the site has nothing to install.

### Research

| Source | What it decides here |
| --- | --- |
| [Claude Code best practices](https://code.claude.com/docs/en/best-practices) | Keep instructions short, import `AGENTS.md`, and give the assistant a check to run. |
| [AGENTS.md discussion](https://github.com/anthropics/claude-code/issues/995) | Community basis for one shared instruction file (read by the operator, not re-read in this session). |
| [Python http.server](https://docs.python.org/3/library/http.server.html) | Enough for a local preview. Bind it to `127.0.0.1`, because the default is every interface. Not for production. |
| [Netlify build configuration](https://docs.netlify.com/build/configure-builds/overview.md) | A linked repository deploys on push. The base directory defaults to the repository root, and everything in the publish directory is deployed. |
| [Netlify Deploy Previews](https://docs.netlify.com/deploy/deploy-types/deploy-previews/) | Opening a PR against the production branch creates a preview by default. |

## Source and branch map (read 2026-12-29)

The default branch is `master`; there is no `main`.

| Ref | Commit | Meaning |
| --- | --- | --- |
| `master` | `655713c9443319a7b9ec9143ea9b09d6c80ed4f2` | Latest site source (2026-11-14), base of this migration. |
| `backup/ai-workspace-2026-12-29` | `655713c9443319a7b9ec9143ea9b09d6c80ed4f2` | Preservation ref, identical to `master` when read. |
| `redesign-featured-projects` | `a534f22548cd1156f94eb27525e42ee8db73bc68` | Fully contained in `master`, which is 17 commits ahead. |
| `remove-hotjar` | `c9efd6458628c1f81baef65536929ba2d8e4d155` | Fully contained in `master`, which is 18 commits ahead. |

No branch holds work that is missing from `master`.
