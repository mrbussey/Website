# Source audit

The public homepage, About, Projects, SQL & Data Platforms, Contact, Files, Six Pillars overview, and each of the six pillar pages were inspected on November 27, 2026. The website sitemap confirmed the 13 public content routes. The linked reporting address without the numeric suffix returned 404. The version with the suffix returned 200 and is the working page in this package.

- Home now directs visitors to selected projects, relevant experience, the six pillars, and contact choices.
- Experience keeps the published roles, dates, quantified achievements, and technology details. The local CV is the public PDF downloaded from the live Files page. The public monogram, favicon, and portrait are packaged locally.
- Projects retain both active-development descriptions and separate EPAF development objectives from existing engineering work. The site makes no claim that the jewelry business is operating.
- The Six Pillars keeps the named framework and its individual detail pages. Broad guarantees in promotional copy were rephrased as engineering objectives.
- Contact retains the published phone, email, LinkedIn profile, and HubSpot meeting link. The old hosted contact form and attachment widget were replaced by an email link. Visitors can attach files through their own email app. The old analytics and cookie banner were removed.
- The preferred paths for the pillars overview and data platforms are `/six-pillars/` and `/sql-data-platforms/`. Their former URL paths and the broken reporting path have included fallback pages and Netlify redirect rules. On another host, configure equivalent permanent redirects if its URL mapper does not support directory indexes or if you want status 301 before rendering the fallback. Verify both trailing-slash and slashless links on your chosen host.
- All four public HTTP and HTTPS homepage variants resolved to the current apex homepage during the audit. The proposed deployment uses www as the primary hostname for the recommended Netlify setup with external DNS.

The separate online-store sitemap listed `/ols/products`. That address served the same portfolio homepage with no visible product listing, so the package routes it to the homepage. The legacy application sitemap pointed to the homepage.

## Revised design and image sources

The homepage now leads with services grouped around three visitor needs, followed by engineering projects and enterprise experience. The Six Pillars page uses the same groups. Each pillar detail page pairs its original photo with distinct sections for benefits, process, and example.

The original six photos were retrieved from the public GoDaddy-hosted pages and are bundled locally for review. The CDN identified them as Getty assets. Confirm that your GoDaddy/Getty usage terms cover reuse on a different host before publishing those images.

| Pillar                    | Public GoDaddy CDN image ID |
| ------------------------- | --------------------------- |
| Smart Workflow Automation | 2187118644                  |
| Instant Insight Reporting | 840650660                   |
| Precision Data Integrity  | 2160811416                  |
| Seamless System Sync      | 2179705717                  |
| Scalable Data Foundations | 2222854853                  |
| High-Speed Custom Tooling | 687797800                   |

The EPAF Technical Reference comes from the local Home Menu edition. The build wraps the original reference articles in the shared website header and footer, applies the site palette and typography, and keeps the reference’s search, contents, and interactive examples. Both the homepage project card and the EPAF project section link to its landing page.

The About & Experience and CV download pages were updated from the supplied comprehensive CV. The bundled PDF matches the supplied file byte for byte.
