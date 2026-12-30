# Current browser baseline repair

The [browser baseline follow-up](browser-baseline-followup.md) records the active repair and acceptance plan. The original findings below are retained as migration history; missing local references and shared-script startup errors have been patched. Hosted browser acceptance is pending.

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

## Hosting facts

- The repository's homepage field is `https://zoe-lu-portfolio.netlify.app/`. No hosting
  file is committed, so all settings are in the Netlify dashboard, which was not inspected.
- GitHub shows no checks, deployments or branch protection on `master`. That does not rule
  out automatic deploys, so assume a push to `master` publishes the site.
- If Netlify publishes the repository root, which fits a site with no build step, merging
  also makes `AGENTS.md`, `docs/` and `scripts/` reachable by URL. They are already public here.
- Commits in this migration and the PR title carry `[skip ci]`. Netlify
  [skips a push](https://www.netlify.com/blog/2018/10/08/get-more-control-over-netlify-continuous-deployment-with-deploy-skipping.md)
  whose last commit has that tag, and a
  [forum answer](https://answers.netlify.com/t/skip-ci-in-commit-message-should-prevent-ci-that-runs-on-pr/135971)
  says previews follow the PR title. Keep the tag in the merge commit to avoid a redeploy.

## Known problems on `master`

Found during this migration and left unfixed on purpose:

- Every page loads `lib/ionicons/css/ionicons.min.css` and `contactform/contactform.js`,
  and neither file is in the repository.
- `metrohacks.html` asks for `metrohacks.jpg`, but the file is `METROHACKS.jpg`. It is
  missing on any server that treats upper and lower case as different.
- `js/main.js` runs its slideshow code on all 13 pages, but none has a slideshow, so each
  logs an error and the image pop-up setup after it never runs.
- The 12 case study pages also log `Swiper is not defined`, or `Identifier 'swiper' has
  already been declared` on three of them. Six log that `typed` and `isotope` are missing.
- `band`, `bbqfestival`, `calendar`, `metrohacks`, `soundsculpt` and `walldecor` are not
  linked from any page. Whether that is intended is a question for Zoe.

The check prints the missing files on every run and fails only on new ones.

## Verified results

Linux cloud container, Python 3.13.18, 2026-12-29 (2026-12-30 UTC):

| Command | Result |
| --- | --- |
| `bash scripts/agent-check.sh` | Passed in a clean clone: 13 pages and 135 other local files served, 3 known missing files reported. |
| Same check with a broken image, a broken section link and an extra slide (then reverted) | Failed on all three, as intended. |
| One-off headless Chrome pass, all 13 pages at 1280 and 390 px wide | Rendered without sideways scrolling. Slide viewer (House IQ) and phone menu worked. Only the errors listed above. Not part of the check script. |

Not verified: Windows, Safari or Firefox, animation quality, Google Fonts and Font Awesome
(blocked in the container), external links, and the live site.

## Continue from here

1. `git fetch origin`, then branch from current `master`. Confirm nobody else is writing to
   the branch you pick.
2. Run `bash scripts/agent-check.sh`. On Windows use Git Bash with `python3` available.
3. Edit the page or stylesheet, then preview with `python3 -m http.server 4173 --bind 127.0.0.1`.
4. Run the check again, look at the changed pages at both widths, and open a PR against `master`.
5. Good first fixes are the known problems above. Remove a file from `KNOWN_MISSING` in the
   check when it is fixed.
6. Update this file only when a branch, check or hosting fact changes.
