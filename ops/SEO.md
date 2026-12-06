# SEO and analytics operations

The code is prepared locally. Do not mark the external integrations verified until the deployment checks below pass.

## Environments and first public release

Build each environment with its own `NEXT_PUBLIC_SERVER_URL`. Keep `DEPLOYMENT_ENV=local|dev|test` and `SITE_INDEXING=false` for local, dev and testing. Public indexing requires all three conditions: `DEPLOYMENT_ENV=production`, `SITE_INDEXING=true`, canonical origin `https://uskel.ru`. Set these before the production build and runtime. A checkbox in Payload cannot override this environment gate.

In Payload mark only real finished content `SEO → Готово к индексации`. Demo content remains unmarked. `Исключить из индексации` overrides readiness. Set section SEO in site settings and taxonomy/profile SEO separately. Empty lists stay noindex. Ready English pages additionally require a published enabled translation. Sitemap and fresh RSS contain no unready content.

Connecting search webmaster accounts, verifying their ownership and submitting feeds/sitemaps in those accounts are outside the agreed work. The generated sitemap and feeds remain available for the owner to use independently.

## Routes and page types

| Route | Schema | Indexing rule |
| --- | --- | --- |
| `/`, information pages | WebPage, Organization, WebSite | Production + published ready locale |
| `/services/`, directions, `/cases/`, case categories | CollectionPage | Ready section/taxonomy and nonempty list |
| service | Service | Published ready locale |
| case | WebPage | Published ready locale |
| `/blog/`, type, category | CollectionPage | Ready section/taxonomy and nonempty list |
| post | BlogPosting / Article / NewsArticle from content type | Published ready locale |
| author | Person | Ready profile and published material |
| tag, author/tag lists | CollectionPage | Ready nonempty list |
| `.../page/N/` | CollectionPage + BreadcrumbList | Own canonical, valid page, same readiness rule |
| search `?q=`, query category/direction | Noindex | Never in sitemap |
| preview, admin, API, upload endpoints | Noindex | Authenticated preview, no public draft leakage |

Every public HTML page except home has visible breadcrumbs starting with Home/Главная and corresponding JSON-LD. Paths and previous steps are links; current item is text. Unknown pages use a real 404. XML, API and files are excluded from public slash redirects. Uploaded PDFs default to noindex via their API endpoint; intentionally indexable standalone documents need an explicit public route and content review.

`?page=N` has a 301 to `/page/N/`, first page to list root. Ref and UTM attribution is retained in navigation redirects and removed from canonical. The currently supported content parameters are q, category, direction. Unknown parameters do not change rendering; review any new content parameter before implementing it. Repeated recognized query parameters and invalid page numbers are rejected.

## RSS

`/feeds/ru.xml` and `/feeds/en.xml`: ordinary RSS for all published blog posts of every content type/category, independent of SEO readiness, noindex and special Yandex export flags. No 200-item or age cutoff is applied to these archive feeds; unpublished/disabled locale content is excluded. A published mutation invalidates the shared content tag immediately; feeds have no browser/proxy freshness cache. Draft edits continue to use the published version; deletion or unpublication removes the item. The same applies to scheduled publishing through the Payload worker. RSS never requires a code deploy.

`/feeds/yandex-fresh.xml`: Russian editorial feed for the Yandex “Свежее и актуальное” program. Require ready post + explicit export checkbox, real publishedAt, fresh content within 8 days, complete editorial text, title/URL limits and feed size under 10 MB. Do not alter publication dates to stay in the window. Shared published text blocks are included; site chrome, CTA, contacts and related lists are excluded. The code cannot judge editorial eligibility; check the official restrictions including blog/forum messages, advertising, translations, publication frequency and first-screen requirements. Publish real publisher/contact information. Registration in Yandex Webmaster is outside the agreed work; approval and inclusion are not guaranteed. Docs: https://yandex.ru/support/webmaster/ru/search-appearance/fresh-content .

## IndexNow

Generate a separate public verification key (8–128 alphanumeric/hyphen characters). Set `INDEXNOW_KEY` and `INDEXNOW_ENABLED=true` only on indexing-enabled production. `/api/indexnow-key` serves it as plain text; the protocol's keyLocation points there. Never use PAYLOAD_SECRET for this token.

Publication/update/removal hooks queue durable events. Payload jobs send notifications after commit; the public URL is checked before sending. Shared content/chrome/taxonomy edits also scan affected public candidates. Identical event fingerprints are not re-created; task concurrency prevents simultaneous sends for one event. Jobs retry five times. Look at “Уведомления IndexNow” and the Payload job logs for failures. A queueing error logs without rolling back content. The worker calls the authenticated `/api/indexnow-dispatch` endpoint to recover pending events that have no job after a queueing incident. Permanently failed jobs stay visible for operator review; the dispatcher does not bypass their retry limit. Google is not notified through this protocol.

Run `npm run jobs:work` persistently (systemd/container restart policy) for both scheduled publications and IndexNow. Queues and tokens are environment-specific. Failed jobs and long pending-event queues require an operational alert.

## Metrika

Counter 114905541 runs on uskel.ru and dev.uskel.ru. Localhost is not tracked. One deferred init + one explicit page hit per URL prevents initial duplicate views. Counter data from both hosts is shared; filter host when reviewing production. Admin and preview are excluded from the public component. Verify Metrika initialization, navigation hits and lead/contact goals after launch. Webvisor stays enabled in the supplied counter, but checking Webvisor is excluded. Select JSON-LD for content analytics in counter settings. Server's successful form response triggers `lead_submit` once per submission ID; contact goals are `contact_phone`, `contact_email`, `contact_telegram`. No form values are attached. `ecommerce: dataLayer` is prepared; purchase events are not emitted.

## Deployment and monitoring

1. Follow plan 4.1: versioned migrations, separate dev/prod DB and persistent uploads, backups, compatibility-aware rollback, no automatic seeding of production.
2. Adapt `ops/nginx/uskel.ru.conf.example`: real upstream, certificates for both names, gzip, 301 host/scheme. The app supplies public slash 301. Keep proxy caching off for previews, errors and feeds. Verify the complete redirect chain on actual infrastructure.
3. Protect dev with noindex headers and chosen access controls. Ensure Google/Yandex/Bing/OpenAI crawlers can access production without CAPTCHA or accidental 403/429; verify bots before granting WAF exceptions. Training permissions for GPTBot are independent of OAI-SearchBot search access.
4. Run `SEO_AUDIT_URL=https://uskel.ru SEO_AUDIT_EXPECT_INDEXABLE=1 npm run seo:audit`. Review `reports/seo-report.json`, warnings and rendered pages. To check a local instance whose canonical is another origin use SEO_CANONICAL_ORIGIN explicitly.
5. The supplied systemd examples are not installed or active. Adapt account/path, review the timer interval and configure failure notification channel at deployment. Independently monitor health endpoint, DNS/TLS expiry, robots/sitemap/feed reachability, 5xx, accidental production noindex and dev indexing. Rotate/redact crawl logs with restricted retention; the nginx example logs URL paths without query values.
6. Validate structured data and Telegram previews externally. Check publication + RSS + sitemap + IndexNow end to end on production. Performance measurements, recorded speed baselines and Core Web Vitals are excluded from the agreed scope.

No local test proves production indexing, an AI citation or search positions. `llms.txt` and Google Indexing API for ordinary posts/services are not used.
