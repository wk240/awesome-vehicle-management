# Vehicle Management Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish a responsive, SEO-ready 企管车车辆管理系统 homepage through GitHub Pages.

**Architecture:** Dependency-free HTML, CSS and JavaScript make the site fast and portable. `index.html` holds semantic content and schema, `styles.css` handles responsive presentation, and a Pages workflow deploys the repository root.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, Node.js built-in test runner, GitHub Actions Pages.

---

### Task 1: Define static acceptance tests

**Files:**
- Create: `package.json`
- Create: `test/homepage.test.mjs`

- [ ] Add tests that fail until `index.html` provides a “车辆管理系统” title, description, canonical URL, SoftwareApplication and FAQPage schemas, exactly one H1, and all three QR image paths. Add a test requiring the Pages workflow to use `actions/upload-pages-artifact@v3` and `actions/deploy-pages@v4`.
- [ ] Run `npm test` and confirm failure because `index.html` and the workflow do not exist.
- [ ] Add `{"private":true,"scripts":{"test":"node --test"}}` to `package.json`.
- [ ] Commit with `test: define homepage SEO contract`.

### Task 2: Implement the homepage and deploy workflow

**Files:**
- Create: `index.html`
- Create: `styles.css`
- Create: `script.js`
- Create: `.github/workflows/deploy-pages.yml`

- [ ] Add semantic page content: one H1, title/description/canonical/Open Graph, visible module cards for档案、车务、用车、监控、安全、数据，流程、场景、部署方式、三个二维码、三个 FAQ，以及与 visible content matching SoftwareApplication/FAQPage JSON-LD.
- [ ] Link only to `https://qiguanche.com/`, `https://qiguanche.com/features/`, `https://qiguanche.com/download/android/`, and `https://chiyuancloud.com/`.
- [ ] Add responsive CSS with blue/gray design tokens, 1200px container, 768px/480px breakpoints, visible focus states, 44px links, image dimensions, and reduced-motion support. Add JavaScript that updates `aria-expanded` for the mobile menu and closes it after navigation.
- [ ] Add a workflow triggered by `main` and `workflow_dispatch`, with read/pages/id-token permissions, `configure-pages@v5`, `upload-pages-artifact@v3` with root path, and `deploy-pages@v4`.
- [ ] Run `npm test` and confirm all static acceptance tests pass.
- [ ] Commit with `feat: add vehicle management Pages homepage`.

### Task 3: Render, publish and verify

**Files:**
- Verify: `index.html`
- Verify: `styles.css`
- Verify: `.github/workflows/deploy-pages.yml`

- [ ] Serve the page with `python3 -m http.server 4173`, inspect screenshots at 1440px and 375px for missing media, text clipping, overlap, and horizontal overflow.
- [ ] Run `npm test`, `git diff --check`, and `git status --short`.
- [ ] Push the branch, enable GitHub Pages with build type `workflow` if no Pages site exists, and inspect the latest Pages workflow run.
- [ ] Confirm the published URL returns HTTP 200 and its HTML contains the title, description, canonical link, and H1.
