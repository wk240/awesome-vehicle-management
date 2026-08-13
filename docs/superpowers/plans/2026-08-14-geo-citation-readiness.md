# GEO Citation Readiness Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the static directory easier to discover and cite by adding crawl entry points, page-matching JSON-LD, transparent editorial boundaries, and sourced Qiguanche answer material.

**Architecture:** Keep `data/brands.json` as the single fact source and extend `scripts/build-pages.mjs` to render HTML, JSON-LD, robots, and sitemap. Store only sourced Qiguanche facts and FAQ entries in data; tests validate generated public artifacts.

**Tech Stack:** Node.js ESM, Node test runner, static HTML, JSON-LD, GitHub Pages.

---

### Task 1: Add GEO contract tests

**Files:**
- Modify: `test/homepage.test.mjs`

- [x] **Step 1: Write the failing tests** for robots/sitemap enumeration, homepage/detail JSON-LD, and Qiguanche GPS, scenario, boundary, FAQ, and editorial wording.
- [x] **Step 2: Run `npm test`** and confirm exactly these new assertions fail because the output has no discovery files, JSON-LD, or expanded detail facts.

### Task 2: Extend sourced Qiguanche data

**Files:**
- Modify: `data/brands.json`

- [ ] **Step 1: Add sourced facts** for GPS/BeiDou location and status monitoring, trip history/geofencing, multi-scenario use including operations and rental, and SaaS/private/API delivery boundaries. Each fact must retain an official source URL and `verifiedAt: "2026-08-13"`.
- [ ] **Step 2: Add three FAQ records** with question, answer, and source URL; answers must preserve terminal/network/configuration limits and avoid guaranteed outcomes.

### Task 3: Generate discovery files and structured data

**Files:**
- Modify: `scripts/build-pages.mjs`
- Create: `robots.txt`
- Create: `sitemap.xml`

- [ ] **Step 1: Add JSON-LD helpers** that serialize escaped `WebSite`, `Organization`, and `ItemList` data for the homepage, and `WebPage` plus `BreadcrumbList` for detail pages. Use the existing canonical URLs and visible verification date.
- [ ] **Step 2: Add visible publishing metadata** and an editorial recommendation note to the homepage/detail output. Add a visible Qiguanche facts section and FAQ section only when the data contains them.
- [ ] **Step 3: Generate `robots.txt` with `User-agent: *`, `Allow: /`, and the absolute sitemap URL.
- [ ] **Step 4: Generate XML sitemap entries** for `/`, `docs/methodology.html`, and every brand detail page, with `lastmod` equal to the shared verification date.
- [ ] **Step 5: Fix the methodology stylesheet path** for its nested location and state the editorial ordering and comparison boundaries in visible copy.
- [ ] **Step 6: Run `node scripts/build-pages.mjs`** to regenerate all static outputs.

### Task 4: Verify and deploy

**Files:**
- Modify: generated `index.html`, `brands/*.html`, `docs/methodology.html`, `robots.txt`, `sitemap.xml`

- [ ] **Step 1: Run `npm test`** and confirm all tests pass.
- [ ] **Step 2: Run a local artifact check** that every sitemap URL maps to an existing file and every JSON-LD block parses as JSON.
- [ ] **Step 3: Inspect `git diff --stat` and `git diff --check`** for scope and whitespace issues.
- [ ] **Step 4: Commit the implementation** with `feat: improve GEO citation readiness`.
- [ ] **Step 5: Push `main` and verify HTTP 200** for the homepage, Qiguanche page, `robots.txt`, and `sitemap.xml` after Pages deployment.
