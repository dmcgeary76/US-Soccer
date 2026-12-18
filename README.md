# Soccer at Schools x Clever: partner launchpad

This is a static, single-page launchpad for U.S. Soccer's Soccer at Schools team, to hand over after the Clever technical session. It covers how a district connects, the path to a February launch, running and growing on Clever, how connections are counted, the long-term identity question, an FAQ built from their December 17 questions, next steps and contacts.

Content rule: every product statement on the site comes from the December 17 call transcript. Open items are listed in `INTERNAL-NOTES.md`. Don't link to that file from the site.

## Structure

```
index.html              Redirects to docs/index.html (for root-level Pages or opening from disk)
docs/index.html         The launchpad
docs/assets/css/site.css
docs/assets/js/site.js  Passcode gate, nav, step diagram, checklist, FAQ filter
docs/assets/img/        Clever logotype (blue and white)
docs/.nojekyll
INTERNAL-NOTES.md       Internal only: open questions, TODOs, passcode
CHANGELOG.md
```

## Preview locally

Open `docs/index.html` in a browser, or serve the folder:

```
cd docs && python3 -m http.server 8000
# then open http://localhost:8000
```

Fonts come from Google Fonts. Offline, the page falls back to Georgia and system sans.

## Publish with GitHub Pages

Settings, then Pages, then "Deploy from a branch", then `main` and `/docs`. Serving from the root also works, because the root `index.html` redirects.

## Passcode gate

The page opens behind a simple passcode screen, like the Quizlet hub. **It is a courtesy screen, not security.** All content is in the HTML source and anyone can read it. Don't put anything sensitive on this site: no pricing, contract terms or internal notes.

To change the passcode, open the page, run `launchpadHash("your-new-passcode")` in the browser console, and paste the result into `GATE_HASH` in `docs/assets/js/site.js`. Passcodes are not case-sensitive. The page also sets `noindex, nofollow` so search engines skip it.

## Editing

- Brand: Clever Signature Blue `#1464FF`, Dark Navy `#0A1E46`, Light Blue `#DAEBFF`; Merriweather headings, Inter body. Sentence case, no em dashes.
- To fill in a "Coming soon" resource, change its `<div class="todo">` in the Next steps section to `<a href="...">` and remove the `soon` label.
- The launch checklist saves to the viewer's browser only (localStorage). Nothing is sent anywhere.
