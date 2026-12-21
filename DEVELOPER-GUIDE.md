# PIETAS Teachings | Developer and ownership guide

## Release status

The Vercel project is `pietas-teachings` at [pietas-teachings.vercel.app](https://pietas-teachings.vercel.app). The Vercel deployment uses the audited content snapshot. It has no runtime dependency on WordPress. The public [GitHub repository](https://github.com/neil1528/pietas-teachings) contains the site and its [Claude editing guide](docs/EDIT-WITH-CLAUDE.md). At handover it is independent of Vercel deployments. The next owner can connect Git for automatic deployments, finish Sanity authorization and import, run live acceptance, and configure inquiry delivery. The public WordPress site, its accounts and DNS remain unchanged.

Keep the [source audit](AUDIT.md), [staff guide](ADMIN-GUIDE.md) and [acceptance record](TESTING.md) with the project. Follow the consent and content review checklist before importing. Use separate test and production datasets. A local test using a mock service cannot validate account roles or the production workflow.

## Local development

Use Node.js 24 LTS and npm with the included lockfile. On first checkout, run the following commands from the directory containing package.json.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Use the example settings as supplied for local development. Visit [localhost](http://localhost:3000). Do not overwrite an existing environment file. When switching Sanity projects or environments, restart Next and rebuild any production bundle. The two public Sanity identifiers are included at build time.

| Command | Purpose |
| --- | --- |
| `npm run check` | Run lint, type checking, both test suites and a production build in sequence |
| `npm run typecheck` | Generate route types and check strict TypeScript |
| `npm run lint` | Check Next, React and TypeScript rules |
| `npx sanity schema validate` | Validate the local Studio configuration |
| `npm run test:cms` | Exercise migration, GROQ projections, edits, removal and safe links in memory |
| `npm run test:mail` | Exercise inquiry validation and a simulated provider |
| `npm run build` then `npm start` | Build and serve a production version |
| `npx playwright install chromium` then `npm test` | Run against a separately started local snapshot server with mail off. The browser suite writes screenshots to screens/ |

The browser tests read the current local snapshot and assume matching content on the server and a running server at port 3000. Override the origin with `BASE_URL` and optionally use an existing browser via `CHROMIUM`. Avoid running the fixture tests against a live ministry deployment.

## Code map

| Location | Responsibility |
| --- | --- |
| `app/(site)` | Public layout, homepage, server metadata and catch-all routes. New event and teaching URLs resolve at request time |
| `app/studio/[[...tool]]`, `sanity.config.ts`, `studio/` | Embedded Studio, nine content areas, validation, desktop and phone previews, file library and initial import |
| `app/preview` | Empty same-origin frame used by Studio. Draft data enters through a React portal after hydration |
| `components/` | Shared navigation, homepage sections, history, map, teaching and event views, forms and reading layouts |
| `lib/model.ts`, `lib/sanity.ts`, `lib/content.ts` | Zod model, GROQ projection and server-only published content client |
| `lib/pages.ts`, `lib/metadata.ts`, `next.config.ts` | Public routes and metadata, permanent redirects and image host allowlist |
| `content/migration.json`, `lib/migrate.ts`, `scripts/migrate.ts` | Audited starting content, asset conversion, one-time transaction and optional command-line import |
| `app/api` | Inquiry delivery and signed cache invalidation |
| `app/globals.css`, `app/fonts`, `public/` | Tailwind styles, responsive/print rules, licensed local fonts, media, and Natural Earth map. Regenerate the outline with `node scripts/map.mjs` |

Preserve IDs for the four single records `homepage`, `about`, `reflections` and `settings`. Studio protects these records from accidental duplication, deletion or unpublishing. The other document types are `teaching`, `seminar`, `testimonial` and `outreach`. Event links are weak references so an event can be unpublished without taking a quote or country offline. The form restricts page addresses to lowercase letters, numbers and hyphens. Preserve existing addresses. The special reflection library entry with address `questions` points to the dedicated /reflections page.

For schema changes, update Studio fields, GROQ projection, Zod model, display components, migration and tests together. First make new fields optional, migrate existing records, then tighten validation. Keep the previous deployment compatible during rollout. For a very large library, split the current shared query into list summaries and individual detail reads.

## Accounts and configuration

1. Create a Sanity project under the ministry's organization at [Sanity Manage](https://www.sanity.io/manage). Alternatively, authorize the Sanity integration in the ministry's Vercel account. The account owner reviews the terms, plan and limits. Record the project ID and create an empty dataset such as `production`. Use a separate project or dataset for training. Check the plan for private dataset, additional user and role support.
2. Under the Sanity project's **API → CORS origins**, add the exact Studio origin, such as `https://pietas-teachings.vercel.app`, with credentials enabled. The origin excludes /studio and trailing paths. For local testing add `http://localhost:3000` separately. Use a fixed, protected staging domain for preview testing. Remove unused origins. Never allow credentials for a wildcard.
3. Invite named accounts through **Members**. Keep at least two ministry administrators with recovery access. Give regular staff the least privileged role that supports the needed editing and publishing. Use a contributor or equivalent role for staff who may draft only, if available. Verify actual permissions in Sanity. Hiding a button in Studio is a convenience and does not enforce access control. If a plan lacks a suitable role, check with the owner before changing plans or assigning broader access.
4. Put environment settings in **Vercel → Project → Settings → Environment Variables**. Use Production scope for production, separate Preview settings for staging, and an ignored local file for development. A marketplace integration can use different variable names. Map the actual values to the names below. Mark private values sensitive and rotate any credentials shared during setup. Environment changes require a deployment.

| Variable | Use |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Public identifier. Blank selects the local snapshot and setup message |
| `NEXT_PUBLIC_SANITY_DATASET` | Public dataset name. Defaults to production |
| `SANITY_BOOTSTRAP` | Temporarily set to 1 for the Studio import only. This keeps the public site on the snapshot. Remove it after import |
| `SANITY_API_READ_TOKEN` | Server-only viewer credential for a private dataset. Omit for a public dataset |
| `SANITY_REVALIDATE_SECRET` | Optional random secret shared only by Vercel and the Sanity webhook |
| `SITE_URL` | Full canonical origin with scheme. Defaults to the Vercel production URL on Vercel. Set explicitly for the approved domain |
| `RESEND_API_KEY`, `INQUIRY_FROM`, `INQUIRY_TO` | Server-only sending credential, verified sender and approved recipient. Use plain addresses |
| `SANITY_MIGRATION_TOKEN` | Optional CLI import only. Supply through a temporary local process environment, then revoke. Never deploy it |

No write credentials belong in the website, Git, chat, browser storage configured by the application or the public environment. Sanity Studio uses the signed-in member's Sanity session. Treat assets and deployment files as public. Private datasets alone do not protect a shared asset URL. Do not upload confidential files.

## First import

**Before importing**, confirm the source rights and review the unresolved items in [AUDIT.md](AUDIT.md). The initial package contains named quotations and archived slides. Make any required exclusions in the snapshot, static files, import list, screenshots and releases before distributing them. Preserve the source WordPress backup separately.

### Option A · Signed-in Studio administrator

1. Set the two public identifiers and `SANITY_BOOTSTRAP=1`. Add a viewer token if the dataset is private. Deploy to the intended environment. The public pages continue to use the snapshot during this step.
2. Sign in at **/studio** with a Sanity administrator account. Before editing any documents choose **Initial setup → Import ministry content**. Confirm the correct project and empty dataset. This action publishes the snapshot into that dataset.
3. Expect 29 documents and 28 distinct uploaded files in the original handover version. Check four single records, ten teaching resources, two events, seven testimonials and six outreach locations. Check the seven editable questions, timeline, slide links and media credits. Review **Preview** at both sizes.
4. Remove `SANITY_BOOTSTRAP` from the relevant environment and redeploy. Verify a published edit on the public URL using the tests below. Future publishing requires no Git push or rebuild. Repeat with an approved clean production dataset once staging has passed.

### Option B · Temporary command-line import

Instead of the Studio import, run `npm run migrate -- --confirm-empty` from the checkout with the two identifiers and a short-lived write-capable `SANITY_MIGRATION_TOKEN` supplied by a trusted secret manager in the shell. This script reads the process environment directly. Never store the token in a command history or a repository. Revoke it immediately after use. Deploy with the same project and dataset, without bootstrap, and with only the read credential when needed.

Both methods check for existing ministry records, upload images, then create all content in one transaction. They refuse to overwrite ministry documents. An interrupted upload can leave unattached assets. Check the dataset before retrying. If the transaction succeeded but readback failed, verify the published content and access settings before doing anything else. Never clear a populated dataset to bypass the check.

## Content updates and preview

The public server selects only the published perspective with a 60-second Next cache interval. The first page request after expiry may serve the previous version while regeneration runs. No manual deploy is needed after a publish or unpublish. Newly generated detail pages are also available through the catch-all route. An incomplete or inaccessible configured dataset raises an error. The server will not silently switch back to obsolete snapshot content.

For faster updates, configure a Sanity GROQ webhook for the production dataset.

1. Generate a strong random secret privately, store it in Vercel as `SANITY_REVALIDATE_SECRET` and redeploy. Use the identical secret in the webhook signature setting.
2. Choose POST to the current canonical origin plus `/api/revalidate`. Enable create, update and delete, with draft and version events excluded. A small projection such as `{_id, _type}` is sufficient. Leave the filter empty to include deletion events.
3. Publish a test change in staging. Look for an HTTP 200 delivery and verify the public page in a signed-out session. The route verifies the body with `next-sanity/webhook`, expires the ministry tag and invalidates the layout and sitemap. Missing configuration returns 404. A missing or invalid signature is rejected.
4. Confirm that draft-only edits remain private. Preview reads the drafts perspective directly using the Studio member's session. The public /preview route contains only a frame. It does not accept preview tokens or queries. Editor preview suppresses external navigation and mail delivery.

Static logos and archived slide files also exist in public/. In CMS mode, the grouped testimonial slides are kept in the media archive instead of linking them from the public quotation list. When consent changes, remove the relevant public files, asset versions, snapshot content and links as well as unpublishing the record. Check caches, previous deployments and releases for the affected files.

## Inquiry delivery and abuse controls

Use a ministry-owned [Resend](https://resend.com) account. Verify the sending domain with its approved DNS records. Configure the three mail variables with a send-only key. Publish the public email separately in Website Settings. Review the privacy wording, provider retention and the approved inbox before enabling mail.

The API requires valid JSON fields, rejects an unexpected Origin host, checks a honeypot, bounds input, and allows five attempts per client IP in ten minutes per process. The process limit is shared only within a single server instance. Add a Vercel Firewall rate-limit rule for POST /api/inquiry or a shared distributed limiter before enabling public delivery. Monitor rejection and provider error rates without logging message bodies. Rotate keys, test from a permitted address and check the actual inbox and reply address. Disabled delivery returns 503. Provider acceptance requires a message ID and does not guarantee inbox receipt.

## GitHub and Vercel

The existing repository is [neil1528/pietas-teachings](https://github.com/neil1528/pietas-teachings). It is public. For editing and review, see [the owner checklist](docs/OWNER-SETUP.md). To start from a fresh checkout, run the following commands.

```sh
git clone https://github.com/neil1528/pietas-teachings.git
cd pietas-teachings
npm ci
npm run check
```

1. **Repository ownership.** To move ownership to the ministry, use **Settings → General → Transfer ownership** with the approved destination. Verify invitations, visibility, branch rules, app permissions, hyperlinks, Git remotes and webhooks after transfer. Store backups outside Git. For a private repository, invite the ministry editor before relying on the shared link. Previously public files may still exist in forks or downloads.
2. **Manual deployment.** In a trusted checkout of the approved version, run `npx vercel link` and select the existing ministry team and **pietas-teachings** project. Verify the link, then run `npx vercel deploy` for a preview. Review the preview and environment. After approval, run `npx vercel deploy --prod` on the same reviewed revision and check the production URL.
3. **Optional automatic deployment.** In the existing Vercel project use **Settings → Git → Connect Git Repository**. Grant the Vercel app access to this repository, select it and verify the production branch is main. Review Vercel's permissions for fork previews before enabling them. Protect production secrets and require code review where supported. A merge into main may now publish immediately. Update the status in README.md, CLAUDE.md and the editing guides once connected.
4. **Recreating the project if needed.** Use the Next.js preset at the repository root, npm and the default Next build and output. The local checks use Node 24. Confirm the runtime supported by your Vercel project and verify dependency compatibility before changing it. Configure environment scopes before building. Avoid attaching the same production domain to multiple projects.
5. **Hosting transfer.** Add the receiving owners and use the project transfer control under **Settings → General**. Verify the team, billing eligibility, resources, integrations, Git access, domains and environment scopes. Recreate any missing secrets from the ministry vault. Verify the preview build, production logs, HTTPS, canonical URLs, social image, Studio origin, webhook and mail settings.

## Ownership and domain checklist

- [ ] Record the ministry's primary and backup owners for GitHub, Vercel, Sanity, registrar, DNS, email, Resend and any media channels. Invite separate named accounts with multifactor authentication. Store recovery codes, service IDs and emergency procedures in a ministry-controlled vault.
- [ ] Under Sanity project management, transfer the project to the ministry's organization if needed. Verify the dataset, asset access, members, roles, billing, CORS origins, webhooks and read tokens. For a marketplace-managed resource, confirm integration ownership with the receiving team before transferring the associated Vercel project. Test transfer with a backup first.
- [ ] Record account plans, billing contacts, payment method owners, renewal dates, usage limits, overage alerts, invoices and cancellation rules. Check licensing, seat limits, asset bandwidth, Vercel function use and sending limits. Obtain approval before subscriptions or paid plan changes.
- [ ] Keep the domain registration under the ministry's control. Verify registrar contact, auto-renewal, DNS provider, recovery and transfer lock. Export the DNS zone and record the current website targets, TTLs, nameservers, mail and verification records. Back up WordPress before launch. No DNS switch or shutdown is authorized by this handover.
- [ ] After explicit launch approval, add the approved apex and www domains in Vercel. Use the exact records Vercel shows for this project. Lower web-record TTLs ahead of cutover where appropriate. Change only the required website records. Preserve MX, SPF, DKIM, DMARC and other unrelated records. Avoid changing nameservers for a simple website move.
- [ ] Set SITE_URL, allow the new Studio origin in Sanity, update the webhook destination, redeploy and check HTTPS on both hostnames. Test the primary redirect, legacy URLs, robots, sitemap, contact delivery and CMS edits. Monitor errors and indexing. Restore normal TTLs when stable. If cutover fails, restore previous DNS targets and confirm the prior host is healthy.
- [ ] Have the receiving owners sign in independently, recover a test account, publish and undo an edit, restore a backup in isolation and acknowledge acceptance. Rotate temporary credentials. Remove former developers only after the ministry confirms it has control. Preserve the original WordPress service until separately authorized to retire it.

## Maintenance and recovery

Before migration or schema changes and on a regular schedule, run `npx sanity dataset export production ../pietas-backup.tar.gz` from a trusted signed-in environment with the correct Sanity project selected. Use versioned filenames, include assets, encrypt exports and keep them outside Git. Verify a restore to a **new isolated dataset** with `npx sanity dataset import ../pietas-backup.tar.gz restore-test`. Inspect the restored site before relying on the backup. Retain a Git mirror, DNS export and environment inventory separately.

For a code regression, use Vercel's production rollback to a known compatible deployment, then correct main. A code rollback does not undo published data. For content issues, use Studio history where available or restore the reviewed document from an isolated backup. Avoid switching to a stale snapshot because it could republish withdrawn material. Review dependencies, security updates, team access, broken links, captions, accessible image descriptions, usage and billing regularly.

| Symptom | Investigation |
| --- | --- |
| Studio setup message | Check the public project ID, deployment scope and build time. Redeploy after changing environment variables |
| Login repeats or access denied | Check invited email, identity provider, exact credentialed CORS origin and role. Try a fresh browser profile |
| Import blocked | Confirm the correct empty dataset. Check for existing drafts or imported records. Do not delete data to retry |
| Preview missing a field | Open the specified record and complete required fields. Preview includes other members' unfinished drafts |
| Published change absent | Check the dataset, bootstrap flag, publishing state, page overrides and webhook deliveries. Request the page again after regeneration |
| Build or CMS read fails | Check project ID, dataset, viewer permissions, network reachability, singleton documents and the first validation error. Inspect server logs without printing credentials |
| Photo absent | Confirm upload, image description, asset permissions and Sanity CDN URL. Check the Vercel image response |
| Inquiry unavailable | Verify all three mail variables, sender verification, edge rules and provider dashboard. Test actual delivery after redeploying |
