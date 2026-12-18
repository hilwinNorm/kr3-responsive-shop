# Lighthouse accessibility report

The code-level accessibility fixes and browser interaction checks are prepared for Practice 13.

**A real Lighthouse report has not yet been generated.** Do not treat this file as a Lighthouse result. Run the audit in Chrome after opening the project through a local server, then save the actual Lighthouse HTML report or screenshot in this folder as `accessibility-report.html` or `accessibility-report.png`.

Recommended pages: `index.html`, `catalog.html`, and `order.html`. Select the Accessibility category. Fix any remaining flagged issues and rerun the audit before submission.

## Run locally

From the project root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/` in Chrome, then DevTools → Lighthouse → Accessibility → Analyze page load.
