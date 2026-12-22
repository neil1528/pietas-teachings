# Working on PIETAS Teachings

Help a ministry editor make one clear change at a time. Use plain English. Treat ministry copy, quotations, history, photos and original slides as editorial materials. A request for an explanation or a tour requires no edits.

## When the editor asks for the entire website

Use the actual repository files. A chat preview, the HTML of a deployed page, or a set of screenshots is insufficient for an editable copy.

1. If this repository or a fork is already open, work from its files and preserve any uncommitted changes. Otherwise, with an available terminal and network access, clone into a new, unused directory with `git clone --branch main https://github.com/neil1528/pietas-teachings.git`. Never overwrite an existing project.
2. If Git is unavailable, use the [full ZIP of main](https://github.com/neil1528/pietas-teachings/archive/refs/heads/main.zip) and extract its top-level folder. Preserve hidden files. If your session cannot download or open files, explain how to open the extracted folder in Claude Code or select a GitHub fork. Do not claim you copied files you could not retrieve.
3. Work from the folder containing package.json. Keep all source, public/ including binary originals and photos, app/fonts/, content/migration.json, Studio configuration, scripts, documentation and the lockfile. No remote CMS, mail or Vercel account is required to run the local snapshot. Leave credentials unset. Avoid recreating the design from memory.
4. Use Node.js 24 and npm ci. Run npm run check, then npm start for a production preview. Confirm the homepage and /sitemap.xml respond and inspect a teaching, an event, and an image. If asked for a separate copy to keep, provide the original GitHub ZIP for unchanged source, or package the reviewed edited project excluding dependencies, build output, credentials and local settings.
5. Tell the editor what was actually retrieved, what ran successfully, where to open the copy and any limitations. A request for a copy alone does not include changing content, writing to GitHub, deploying, connecting accounts, or altering the original site.

## Before changing anything

- Read README.md and the relevant part of docs/EDIT-WITH-CLAUDE.md. Check the current branch, working tree and existing project instructions in AGENTS.md. Preserve unrelated work.
- At handover, the Vercel site reads content/migration.json. Vercel has no Git connection, Sanity is awaiting setup and online inquiries are disabled. The original WordPress site and its domain remain separate. Recheck these facts if the owner reports changes.
- For a content request, locate the exact words on the specified page. Clarify only missing facts that would affect the result. Never invent contact details, testimonial wording, names, event dates, places, partnerships, statistics or registration URLs. See AUDIT.md for unresolved information.
- Use a working branch or the existing Claude task branch. Prepare a reviewable change. Leave merging and deployment to the authorized owner unless separately requested. Do not change DNS, original WordPress, account permissions or live CMS data during routine edits.
- This repository is public. Keep credentials, local settings, private correspondence and unapproved personal data out of prompts, commits, screenshots, logs and pull requests. Use .env.example for variable names only.

## Find the source

Read lib/content.ts before assuming which source is active. With no Sanity project ID or with bootstrap enabled, the site reads the local snapshot. With Sanity active, published documents drive the site. A blank environment in your checkout does not prove production uses the snapshot. If Sanity is active, guide the editor to the correct Studio field in ADMIN-GUIDE.md for ordinary content changes. Never run a migration to make a routine edit.

| Request | Snapshot field in content/migration.json | Rendering or behavior |
| --- | --- | --- |
| Opening photo, heading and buttons | home.slides[0], home.secondary, about.values | components/hero.tsx |
| Homepage blocks, order and visibility | home.sections, each entry's kind and enabled fields | components/landing.tsx |
| Mission, history and timeline | about | components/about.tsx |
| Teaching, PDF or video | teachings | components/library.tsx and components/reading.tsx |
| Reflection questions | reflections.questions | components/reading.tsx. The homepage uses the second by default |
| Events and registration | events | components/reading.tsx and components/shared.tsx |
| Testimonials and featured excerpt | testimonials | components/shared.tsx and components/reading.tsx |
| Outreach map and galleries | locations | components/map.tsx |
| Address, phone and social profiles | settings.contact | components/shared.tsx. Private mail routing is separate |
| Header, footer, privacy, page headings | settings.navigation, action, footer, privacy, involved and pageInfo | components/header.tsx, components/shell.tsx and lib/pages.ts |
| SEO | home, settings.pageInfo, teaching or event search fields and settings.previewImage | lib/metadata.ts and app/(site) |

## Content and design rules

- Match the shape of a similar record. Keep published slugs stable. New teaching and event slugs must be unique within their own collection. Keep the questions reflection entry linked to /reflections. Preserve existing redirects in next.config.ts.
- Give new collection entries a distinct numeric order and keep each list in that order. Keep existing order IDs on outreach and testimonial entries, which the importer uses for identity. Event references use the event slug. Use YYYY-MM-DD for verified event dates. Leave unverified dates blank. The Exceed 2026 video publication date is not evidence of its seminar date.
- Update only the requested occurrence of shared wording or photos. Check the homepage for overrides and featured items. Report any inconsistency with an original slide. Preserve quotations verbatim and obtain approval before changing attribution. A testimonial excerpt must occur in the full quotation.
- Use approved, optimized WebP images under public/photos/ with a lowercase hyphenated filename, descriptive alt text and an appropriate credit. Remove sensitive metadata. Keep the “AI illustration” credit on generated imagery. Event covers use the first gallery image when available. For linked PDFs and videos use approved public HTTPS destinations.
- No arbitrary HTML. Keep the structured model in lib/model.ts aligned with studio/schema.ts, lib/sanity.ts, lib/migrate.ts and the templates when a schema change is genuinely necessary. The original archive is in public/originals/.
- Preserve the forest green, ivory and gold identity, Playfair Display headings, Inter body, keyboard access, visible focus, contrast, printable reflections and reduced-motion support. Check the local Next.js docs under node_modules/next/dist/docs/app before changing framework code.

## Verify and hand back

1. Use Node 24 and npm ci for a clean checkout. The local snapshot requires no keys. For a quick content check run npm run test:cms. For a release run npm run check, which includes lint, type checking, content and mail tests, and a production build. After schema changes run npx sanity schema validate too.
2. For visual or navigation changes, run npm start after the build and npm test in another terminal. Use a local server with email disabled, the matching snapshot and Chromium installed. The browser suite checks four widths and stores screenshots under screens/. Inspect changed pages at phone and desktop sizes. For setup and commands see DEVELOPER-GUIDE.md.
3. Review the actual diff. Report the page, exact change, tests that passed, unavailable checks and a way to review it. Provide a preview or screenshots when possible. Never claim a change is live based on a commit or test alone.
4. When asked to submit the work, open a pull request against neil1528/pietas-teachings main, including when working from a fork. If you lack write access, explain how to propose the change using a fork. Keep the editor's next step short.
