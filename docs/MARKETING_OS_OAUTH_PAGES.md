# Marketing OS OAuth disclosures

Owner requested two public disclosure pages on nofidiary.com, outside the diary's editorial navigation. Routes: `/marketing-os` and `/marketing-os/privacy`. They identify the local owner-operated dashboard separately from the Android diary and explain Search Console, YouTube Data/Analytics, storage, AI context, revocation and deletion.

Both routes have explicit robots/googlebot noindex metadata and proxy X-Robots-Tag noindex, nofollow. The coming-soon allowlist includes the exact two routes so Google can access them under that release mode too. They are deliberately absent from the sitemap, editorial inventory and main navigation. Do not add robots Disallow for these routes in the public release: crawlers must be able to read noindex. Public URLs are not access control.

The privacy link appears on the Marketing OS homepage and dedicated footer. Existing diary privacy, navigation and root analytics remain unchanged. The Cloudflare tracker excludes these routes because its public page vocabulary has no marketing-os entry.

No OAuth secret, account report or operational dashboard is published. Adding these URLs does not itself publish the OAuth application or renew expired Google grants. The owner must complete Google Auth Platform Branding/Audience and reauthorize the existing read-only connections.

Validation: production Next.js build, typecheck, existing SEO release smoke test plus Marketing OS checks for HTTP200, noindex, canonical, privacy link, no sitemap entry and no main-navigation link. Browser visual QA unavailable in this session.
