# Chat interface

A static, local chat UI prototype. Replies are scripted, not produced by AI or a real person. The seeded Luca conversation is sample content, not a testimonial. Messages and selected images stay in the page and disappear on reload. No accounts, backend, uploads, calls, settings, or durable memory are implemented.

## Run

Serve this directory with `python3 -m http.server 4187 --bind 127.0.0.1` and open http://127.0.0.1:4187. There is no build step or runtime dependency.

Enter or Send submits trimmed plain text (maximum 4,000 characters). Prompt buttons fill an empty draft without replacing existing text. Images support PNG, JPEG, WebP and GIF up to 5 MB and 25 megapixels. Invalid images show an error; attaching an image never sends or clears the text draft. Preview URLs are released after image decoding.

## Validate

Use Node 22 and Python 3:

```sh
npm ci
npx playwright install chromium
npm run check
npm test
npm audit
```

Chromium tests cover keyboard submission, literal HTML-like text, blank inputs, invalid/oversized image recovery, draft preservation, scripted replies, unavailable controls, and 320/768/1280px layouts. CI installs Chromium on Ubuntu 24.04. No TypeScript, bundler, or separate lint configuration exists. Safari/Firefox and assistive technology testing remain manual follow-ups.

## Release

No existing Pages configuration or deployment integration was found during this work. This branch is for review; no production deployment is claimed. Static hosting requires only index.html, styles.css, script.js and assets/. Before publishing, confirm reuse rights for the inherited avatar/sample image, choose an existing free host, and verify keyboard sending, image error recovery and mobile layout at the actual deployed URL. Do not publish node_modules, test output or private files.
