# Practice 13 — Code-level accessibility preflight

**Scope:** static HTML/CSS/JavaScript checks only. This is not a Lighthouse report and does not replace keyboard testing in a browser.

## Static checks
### `catalog.html`
- [x] Page title
- [x] Exactly one h1
- [x] Single main landmark with #main
- [x] Skip link to main
- [x] Viewport metadata
- [x] No duplicate IDs
- [x] Named navigation landmarks
- [x] All images have alt attributes
- [x] All visible form controls have labels
- [x] aria-labelledby references exist
- [x] Local links resolve
### `contacts.html`
- [x] Page title
- [x] Exactly one h1
- [x] Single main landmark with #main
- [x] Skip link to main
- [x] Viewport metadata
- [x] No duplicate IDs
- [x] Named navigation landmarks
- [x] All images have alt attributes
- [x] All visible form controls have labels
- [x] Accessible form-validation script is loaded
- [x] aria-labelledby references exist
- [x] Local links resolve
### `index.html`
- [x] Page title
- [x] Exactly one h1
- [x] Single main landmark with #main
- [x] Skip link to main
- [x] Viewport metadata
- [x] No duplicate IDs
- [x] Named navigation landmarks
- [x] All images have alt attributes
- [x] All visible form controls have labels
- [x] aria-labelledby references exist
- [x] Local links resolve
### `order.html`
- [x] Page title
- [x] Exactly one h1
- [x] Single main landmark with #main
- [x] Skip link to main
- [x] Viewport metadata
- [x] No duplicate IDs
- [x] Named navigation landmarks
- [x] All images have alt attributes
- [x] All visible form controls have labels
- [x] Consent checkbox has an ID for dynamic error association
- [x] aria-labelledby references exist
- [x] Local links resolve
- [x] Accessible form-validation script is loaded
### `product.html`
- [x] Page title
- [x] Exactly one h1
- [x] Single main landmark with #main
- [x] Skip link to main
- [x] Viewport metadata
- [x] No duplicate IDs
- [x] Named navigation landmarks
- [x] All images have alt attributes
- [x] All visible form controls have labels
- [x] aria-labelledby references exist
- [x] Local links resolve
- [x] Tables have caption and scoped headers

## Key colour contrast checks

| Pair | Foreground | Background | Ratio | Result |
|---|---:|---:|---:|---|
| Body text on white | `#222222` | `#ffffff` | 15.91:1 | Pass |
| Muted text on white | `#666666` | `#ffffff` | 5.74:1 | Pass |
| Primary link on white | `#0057b8` | `#ffffff` | 6.87:1 | Pass |
| White button text on primary | `#ffffff` | `#0057b8` | 6.87:1 | Pass |
| Error text on white | `#b00020` | `#ffffff` | 7.33:1 | Pass |
| Primary text on pale accent | `#0057b8` | `#eef5ff` | 6.26:1 | Pass |
| Muted text on surface | `#666666` | `#f7f7f7` | 5.36:1 | Pass |
| Placeholder text on white | `#4b5563` | `#ffffff` | 7.56:1 | Pass |

Ratios are calculated from the explicitly declared project colours. WCAG AA normal-text target used here is 4.5:1. This small colour-pair check does not evaluate every rendered text/background combination.

## Additional checks

- `node --check js/main.js` — passed.
- PostCSS parsed `css/style.css` and `css/responsive.css` without syntax errors.
- Local links, stylesheets, scripts and image paths were checked against files in the project.
- Browser-based keyboard interaction and an actual Lighthouse run remain to be completed in Chrome. See `README.md` in this folder for the required Lighthouse steps.

## Final Practice 14 pass

- [x] Five required HTML pages are present.
- [x] `style.css` is loaded before `responsive.css` on every page.
- [x] All referenced local images, `srcset` candidates, scripts and page links resolve.
- [x] `order.html` and `contacts.html` load `js/main.js`, so accessible validation actually runs on these pages.
- [x] The required-consent checkbox has an ID, allowing the validation script to associate an error message with it.
- [x] `node --check js/main.js` passes.
- [x] CSS files parse without syntax errors.

Visual checks at the five required widths, keyboard interaction checks and an actual Lighthouse run remain manual tasks in Chrome.
