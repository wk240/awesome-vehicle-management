# Vehicle Management Ranking Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the product homepage with a source-bound vehicle management system ranking and seven official-source brand detail pages.

**Architecture:** `data/brands.json` stores only sourced official-site facts. A Node validator enforces source-domain, source-title and verification-date rules before static page generation. The generated homepage and seven detail pages are dependency-free HTML, with vanilla JavaScript only enhancing filters.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, Node.js built-in test runner, GitHub Actions Pages.

---

### Task 1: Capture official-source evidence and define the source-bound data contract

**Files:**
- Create: `data/brands.json`
- Create: `docs/sources/<brand>.md` for all seven brands
- Create: `scripts/validate-brands.mjs`
- Modify: `test/homepage.test.mjs`

- [ ] Only read public pages from each brand's official domain. Record the exact source URL, page title, verification date and a concise fact limited to what the page supports.
- [ ] Add seven brand objects with the fixed ranking order and one or more sourced facts. Omit a field if the relevant official site does not support it.
- [ ] Write a failing test that requires all seven brand IDs, rank 1 for `qiguanche`, an official source for every fact, and no source hostname outside each brand's approved official hostname.
- [ ] Implement `validate-brands.mjs`; fail with a precise message for missing source URL/title/date, invalid rank, duplicate ID, missing page, or non-approved official hostname.
- [ ] Run `npm test` and `node scripts/validate-brands.mjs`, then commit the data and validation layer.

### Task 2: Build ranking homepage and brand page generator

**Files:**
- Create: `scripts/build-pages.mjs`
- Modify: `index.html`
- Create: `brands/qiguanche.html`
- Create: `brands/zhiguanche.html`
- Create: `brands/zhixianggongwu.html`
- Create: `brands/yuandao-vehicle-cloud.html`
- Create: `brands/cloud-vehicle.html`
- Create: `brands/xiuchuan.html`
- Create: `brands/fleet-manager.html`
- Create: `docs/methodology.html`
- Modify: `styles.css`
- Modify: `script.js`

- [ ] Write a failing test that requires a single ranking H1, all seven brand links, the minimum disclosure, and a corresponding detail page with a canonical URL and visible source list for every brand.
- [ ] Generate the homepage from `brands.json`, with query and tag filters that do not alter the fixed initial ranking order. The ranking H1 is “2026 车辆管理系统推荐榜单”.
- [ ] Generate every detail page from the same JSON. Include only populated fields, a visible list of official source links with verification dates, an official product link, a return-to-ranking link and BreadcrumbList JSON-LD.
- [ ] Add a static methodology page that explains inclusion and source rules without asserting third-party scoring.
- [ ] Extend styling for ranking cards, native filter controls, source lists and responsive details. Keep 44px controls, visible focus rings, reduced motion and a single-column 375px layout.
- [ ] Run tests and validator, then commit generated pages and UI assets.

### Task 3: Verify generated content, visual behavior and deployment

**Files:**
- Verify: `data/brands.json`
- Verify: `index.html`
- Verify: `brands/*.html`
- Verify: `docs/methodology.html`

- [ ] Run `node scripts/build-pages.mjs`, `node scripts/validate-brands.mjs`, `npm test` and `git diff --check`.
- [ ] Serve locally, validate at 1440px and 375px with Playwright: no horizontal overflow, filter results change by query/tag, reset restores seven cards, and detail pages load.
- [ ] Push to `main`, wait for the Pages workflow, then verify the public homepage and all seven brand routes return HTTP 200 with expected title/canonical/source content.
