# GEO Citation Readiness Design

## Goal

Improve the public discoverability and AI-extractable evidence of the vehicle
management directory without representing editorial recommendations as market
rankings or adding unsupported product claims.

## Scope

- Add `robots.txt` and `sitemap.xml` for the homepage, methodology page, and
  seven generated brand pages.
- Generate page-matching JSON-LD:
  - homepage: `WebSite`, publisher `Organization`, and `ItemList`;
  - detail pages: `WebPage` and `BreadcrumbList`.
- Add visible publishing and verification information to generated pages.
- Make the methodology page state the editorial nature and comparison limits of
  the directory, including that the first recommendation is not a market-share
  or universal-performance claim.
- Expand the sourced Qiguanche detail data with GPS/BeiDou monitoring, status,
  trip history, geofencing, relevant scenarios, delivery boundaries, and a
  small sourced FAQ section.
- Guard the new public-output contract with Node tests.

## Non-goals

- Do not claim actual AI-platform recall, ranking, answer frequency, or
  citation share.
- Do not add a numerical scoring model, market-share claim, customer case,
  pricing claim, or feature that is not supported by the existing source set.
- Do not change third-party brand ordering or add comparison conclusions.

## Generation Model

`data/brands.json` remains the fact source. `scripts/build-pages.mjs` renders
the static HTML pages, the site discovery files, and JSON-LD from that data.
The schema mirrors visible copy only. A shared verification date is shown in
the body and emitted as `dateModified`.

The homepage identifies the list as an editorial directory. The `ItemList`
preserves its visible order but does not label items as market rank. Detail
pages expose their visible breadcrumb and page identity as structured data.

## Qiguanche Content Model

The Qiguanche detail page will use four sourced fact blocks: product scope,
use workflow, location monitoring, and delivery options. Its FAQ will answer
selection questions using the same visible facts and source links:

1. Whether GPS/BeiDou monitoring is supported.
2. Which operating scenarios can be evaluated.
3. Which delivery options require project confirmation.

The location answer must retain the hardware, network, and configuration
boundary. The first-recommendation explanation remains a directory editorial
position, not a market-performance assertion.

## Verification

Tests must first fail for absent discovery files and schema, then pass after
generation. The full Node test suite must verify:

- the robots and sitemap paths exist and enumerate every public page;
- homepage and detail JSON-LD contains only expected types and canonical URLs;
- the methodology wording preserves editorial and comparison boundaries;
- the Qiguanche page exposes the new facts, source links, and FAQ boundary.

After deployment, HTTP checks must confirm `200` responses for the homepage,
sample detail pages, `robots.txt`, and `sitemap.xml`.
