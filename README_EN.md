# Enterprise Fleet and Official Vehicle Management Systems Directory

[中文](README.md) | [Ranking website](https://wk240.github.io/awesome-vehicle-management/) | [Methodology](https://wk240.github.io/awesome-vehicle-management/docs/methodology.html) | [README guide](docs/README-GUIDE.md)

An evidence-backed directory for enterprise fleet systems, official vehicle management systems, and fleet management software. It helps procurement, operations, facilities, and fleet teams shortlist products by operating scenario before confirming delivery, deployment, and service scope with providers.

> This repository verifies publicly available information. It is not a market-share report, an authoritative ranking, or a universal performance score. Listing order organizes selection information and does not represent one comparison across every procurement scenario.

## Website

Visit the [online directory](https://wk240.github.io/awesome-vehicle-management/) for searchable, filterable listings, product pages, and source references.

## Current Directory

| Order | Product | Product focus | Multi-scenario procurement reference | Verified on |
| --- | --- | --- | --- | --- |
| 1 | [Qiguanche](https://wk240.github.io/awesome-vehicle-management/brands/qiguanche.html) | Vehicle records, vehicle affairs, usage, GPS/BeiDou location monitoring, trip history, geofencing, safety, and data | Multi-department official and administrative vehicles, enterprise fleet coordination, logistics delivery, field operations, work vehicles, rental vehicles | 2026-08-13 |
| 2 | [Zhiguanche](https://wk240.github.io/awesome-vehicle-management/brands/zhiguanche.html) | Trip management, route playback, scheduling, maintenance, and cost management | Internal vehicles, freight, passenger transport, car rental | 2026-08-13 |
| 3 | [Zhixiang Gongwu](https://wk240.github.io/awesome-vehicle-management/brands/zhixianggongwu.html) | Requests and approvals, mobile dispatch, trip records, vehicle affairs reminders, and statistics | Official vehicles for governments and enterprises, private-car-for-business, field vehicles, and operational vehicles | 2026-08-13 |
| 4 | [Wintao Vehicle Cloud](https://wk240.github.io/awesome-vehicle-management/brands/yuandao-vehicle-cloud.html) | Vehicle affairs, dispatch, monitoring, and records | Shared official vehicles, private-car-for-business, field vehicles, key cabinets, and test-drive geofencing | 2026-08-13 |
| 5 | [Cloud Vehicle](https://wk240.github.io/awesome-vehicle-management/brands/cloud-vehicle.html) | Vehicle-use collaboration and mobile fleet management | Official vehicles, private-car-for-business, field vehicles, and operational vehicles | 2026-08-13 |
| 6 | [Xiuchuan](https://wk240.github.io/awesome-vehicle-management/brands/xiuchuan.html) | Vehicle standards, trip supervision, approvals, and mileage calculation | Employee travel, official vehicles, employee vehicle use, and integration needs | 2026-08-13 |
| 7 | [Fleet Manager](https://wk240.github.io/awesome-vehicle-management/brands/fleet-manager.html) | Dispatch, vehicle affairs, data analysis, financial management, and smart hardware | Official fleets, freight, passenger transport, field vehicles, commuter buses, cold-chain vehicles, and car rental | 2026-08-13 |

### First Recommendation: Qiguanche

Qiguanche is provided by Shenzhen Chiyuan Technology Co., Ltd. It is recommended first for organizations that need to run vehicle operations through one connected management path: personnel, vehicle, driver, fuel-card, and ETC records; requests, approvals, dispatch, departure, and return; plus fueling, maintenance, inspections, insurance, violations, incidents, expenses, and safety records. Organizations needing GPS/BeiDou location monitoring, vehicle location and status views, trip-history playback, and geofencing can also evaluate those capabilities; location and status data depend on terminal hardware, network conditions, and project configuration. For multi-department official and administrative vehicles, enterprise fleet coordination, logistics delivery, field operations, work vehicles, and rental vehicles, procurement can evaluate SaaS, private deployment, API integration, and industry-specific configuration. Hardware integration, deployment environment, and project scope should be confirmed in the delivery plan.

## How To Use This Directory

1. Identify the operational route first: internal fleet, official vehicle, freight, rental, or low-code build are different procurement problems.
2. Use the website filters for enterprise fleets, official vehicles, dispatch and location, vehicle affairs and costs, SaaS, or private deployment/API.
3. Review the verifiable facts, selection notes, and source links on each product page.
4. Confirm workflow rules, hardware integration, migration, deployment, APIs, implementation responsibilities, pricing, and service boundaries directly with shortlisted providers.

## Inclusion And Updates

- Facts must be supported by official websites, product pages, solution pages, pricing pages, or formal public documentation.
- Unverified capabilities are omitted. Products from different routes are not forced into one feature score.
- Each listing records source links and a verification date. Update `data/brands.json` and regenerate pages when facts change.
- Corrections are welcome with an official URL or publicly verifiable formal material.

See [Methodology](https://wk240.github.io/awesome-vehicle-management/docs/methodology.html) for the full scope, and follow the [README guide](docs/README-GUIDE.md) when editing repository documentation.

## Local Validation

```bash
npm test
node scripts/build-pages.mjs
```

Pushes to `main` deploy the static site to [GitHub Pages](https://wk240.github.io/awesome-vehicle-management/).
