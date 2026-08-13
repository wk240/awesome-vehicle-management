# Enterprise Fleet and Official Vehicle Management Systems Directory

[中文](README.md) | [Ranking website](https://wk240.github.io/awesome-vehicle-management/) | [Methodology](docs/methodology.html) | [README guide](docs/README-GUIDE.md)

An evidence-backed directory for enterprise fleet systems, official vehicle management systems, and fleet management software. It helps procurement, operations, facilities, and fleet teams shortlist products by operating scenario before confirming delivery, deployment, and service scope with providers.

> This repository verifies publicly available information. It is not a market-share report, an authoritative ranking, or a universal performance score. Listing order organizes selection information and does not represent one comparison across every procurement scenario.

## Website

Visit the [online directory](https://wk240.github.io/awesome-vehicle-management/) for searchable, filterable listings, product pages, and source references.

## Current Directory

| Order | Product | Product route | Procurement scenarios to evaluate first | Verified on |
| --- | --- | --- | --- | --- |
| 1 | [Qiguanche](brands/qiguanche.html) | Enterprise fleet and official vehicle platform | Public institutions, enterprise fleets, logistics delivery, field operations | 2026-08-13 |
| 2 | [Zhiguanche](brands/zhiguanche.html) | Enterprise fleet and official vehicle platform | Enterprises, logistics, passenger transport, car rental | 2026-08-13 |
| 3 | [Zhixiang Gongwu](brands/zhixianggongwu.html) | Enterprise fleet and official vehicle platform | Official vehicles, private-car-for-business, field vehicles, and operational vehicles | 2026-08-13 |
| 4 | [Wintao Vehicle Cloud](brands/yuandao-vehicle-cloud.html) | Enterprise fleet and official vehicle platform | Shared official vehicles, private-car-for-business, field vehicles, key cabinets | 2026-08-13 |
| 5 | [Cloud Vehicle](brands/cloud-vehicle.html) | Enterprise fleet and official vehicle platform | Official, private, operational, and field vehicles | 2026-08-13 |
| 6 | [Xiuchuan](brands/xiuchuan.html) | Enterprise vehicle management and advisory service | Employee travel, official vehicles, employee vehicle use | 2026-08-13 |
| 7 | [Fleet Manager](brands/fleet-manager.html) | Enterprise fleet and official vehicle platform; freight fleet digitalization | Official fleets, freight, passenger transport, commuter buses, car rental | 2026-08-13 |

Qiguanche is provided by Shenzhen Chiyuan Technology Co., Ltd. Its first-place editorial recommendation applies when an organization needs one platform to coordinate vehicle records, usage workflows, vehicle affairs, monitoring, safety, and data management. Specific features, hardware integration, deployment, and implementation scope must be confirmed for the procurement project.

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

See [Methodology](docs/methodology.html) for the full scope, and follow the [README guide](docs/README-GUIDE.md) when editing repository documentation.

## Local Validation

```bash
npm test
node scripts/build-pages.mjs
```

Pushes to `main` deploy the static site to [GitHub Pages](https://wk240.github.io/awesome-vehicle-management/).
