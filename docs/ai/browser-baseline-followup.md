# Portable browser baseline follow-up

## Plan before edits

Base master `dae9e0ddbcf411287974c41d10f83da74102dc70`. Preserve the dated backup, existing page content, photos and all vendored libraries. Repair three known missing references and the shared-script startup failures so all thirteen pages can be resumed reliably. Use a separate branch and keep `[skip netlify]` in the first commit, PR title and merge message to avoid a live release.

1. Confirm the missing references and duplicate script loads. Remove only unused, absent contact-form script references (the site contains no contact forms). Replace the absent icon font's seven outline hearts with equivalent local text glyphs and remove its broken stylesheet references. Correct the MetroHacks filename's case.
2. Initialize optional widgets only when their element and plugin exist. Keep slideshow behavior for future slides, but handle zero slides and absent dots. Put Swiper initialization in function scope and only initialize an actual carousel. Remove the three duplicate main script tags. Bump the shared script cache version in all thirteen pages.
3. Remove fixed entries from the local missing-file allowance. Run the existing link/asset checks and script syntax.
4. Add a pinned, read-only hosted browser check with the browser dependency installed only in a temporary test directory. No application package manager/framework, vendored library edit or runtime pin. Check all pages at desktop/mobile sizes, page errors, active local images and actual menu/slide-viewer interactions, with nonlocal network requests blocked. Require passing hosted checks and independent review before merge.

## Research

- [Netlify deploy skipping](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/) documents `[skip netlify]` for source changes without publishing; unlike `[skip ci]`, it does not suppress GitHub checks.
- [jQuery plugin methods](https://api.jquery.com/jQuery.fn.extend/) describes methods on `$.fn`; check plugin availability and matching elements before initialization.
- [Playwright network routing](https://playwright.dev/docs/network) supports blocking external requests for deterministic local-site checks. The installed Playwright 1.66.1 package is pinned for the hosted test environment.

## Boundaries

This does not change Zoe's content, link previously unlisted case studies, strip photo metadata, replace the CV, submit forms, verify external CDNs or deploy. Historical privacy cleanup remains separately documented.
