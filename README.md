# PIETAS Teachings

A standalone ministry site built with Next.js App Router, React, TypeScript, Tailwind CSS, Lucide, Framer Motion and an embedded Sanity Studio. The public frontend has no WordPress dependency. It can run entirely from the audited local snapshot until an authorized Sanity project is connected.

[Public deployment](https://pietas-teachings.vercel.app) · [Studio](https://pietas-teachings.vercel.app/studio)

## Start locally

Use Node.js 24 LTS and npm. From the project root, install the lockfile and create a local configuration on first setup.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open [localhost](http://localhost:3000). Plain local mode needs no external accounts. In this mode Studio displays a setup message and the inquiry form is disabled. Never overwrite an existing local configuration or commit real credentials.

## Handover documents

- [Staff guide](ADMIN-GUIDE.md) covers daily editing, preview, publishing and unpublishing with screenshots.
- [Developer guide](DEVELOPER-GUIDE.md) covers Sanity setup, migration, GitHub, Vercel, inquiries, backups, DNS, billing and access transfer.
- [Source audit](AUDIT.md) lists material by URL, items needing ministry review, image credits and the migration checklist.
- [Testing and acceptance](TESTING.md) separates completed checks from the live editor exercise.
- [Configuration template](.env.example) lists site settings. The migration credential is temporary and local only.

## Release checks

```sh
npm run lint
npm run typecheck
npm run test:cms
npm run test:mail
npx sanity schema validate
npm run build
npm run start
```

In another terminal, install the Chromium browser once with `npx playwright install chromium`, then run `npm test`. The public test suite expects the unchanged local snapshot with email disabled. Set `BASE_URL` or `CHROMIUM` to override the default URL or executable.

## Activate editing

Use a ministry-owned Sanity project with an empty dataset. Follow the [first import procedure](DEVELOPER-GUIDE.md#first-import) before enabling the CMS data source. After activation, staff publish changes through Studio without a code release. Do not run the import against an existing site. No plugin installation or change to the original WordPress site is necessary.
