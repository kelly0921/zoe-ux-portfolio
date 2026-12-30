# Zoe Lu portfolio

Public UX design portfolio for Zoe Lu, hosted on Netlify. Plain HTML, CSS and
JavaScript with vendored libraries: no build step, package manager or dependencies to
install. This repository is public.

## Commands

- Check: `bash scripts/agent-check.sh` (serves the site, requests every local file it uses)
- Preview: `python3 -m http.server 4173 --bind 127.0.0.1`, then open http://127.0.0.1:4173/

There are no automated tests. A passing check does not cover appearance or animation, so
look at changed pages in a browser at desktop and mobile widths.

## Where things are

- `index.html` home page; each case study is its own `.html` file in the root
- `css/style.css` main styles, `css/responsive.css` phones and tablets, `css/blog.css` case studies
- `js/main.js` shared behavior, `js/bamboo.js` hero artwork, `js/slides.js` slide viewer
- `lib/` vendored libraries: do not edit
- `docs/ai/workspace.md` branch map, hosting notes, known problems and how to continue

## Rules

- The default branch is `master`. Pushing or merging to it can publish the live site. Do not
  merge or deploy without Kelly's approval.
- Zoe commits directly to `master`. Fetch before starting, and never overwrite that work.
- The nav, head and contact links are copied into every page. Change them in all 13 files.
- After editing a CSS or JS file, raise its `?v=` number wherever pages load it.
- Do not add a package manager, framework, `netlify.toml` or runtime version file unless asked.
- Never commit private contact, applicant or personal records.
- Keep `backup/*` branches as they are. One writer per branch.
