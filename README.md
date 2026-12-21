# PIETAS Teachings

[Visit the redesigned website](https://pietas-teachings.vercel.app/) · **[Edit with Claude](docs/EDIT-WITH-CLAUDE.md)** · [Print the Claude guide](docs/PIETAS-Edit-with-Claude.pdf) · [See all pages](docs/website/README.md)

## Start here

Welcome! This is where the ministry keeps the website files. **You can describe the change you want in ordinary words.** Claude Code can prepare a draft for you to review.

1. Open [Claude Code on the web](https://claude.ai/code) and select **neil1528/pietas-teachings**. If it isn't listed, [follow the first-time setup](docs/EDIT-WITH-CLAUDE.md#first-time-setup).
2. Copy the message below into Claude. It asks for a tour without changing anything.
3. Pick **one small edit**. Use a [ready-to-copy example](docs/EDIT-WITH-CLAUDE.md#example-requests) and ask to see the result on a phone and a computer.

```text
I'm editing the PIETAS Teachings website for the first time.
Read README.md and CLAUDE.md. Show me where the opening headline,
photograph and event details come from. Explain in plain language
how I can review a change before it goes live. Don't change anything yet.
```

> **Who can make changes?** Anyone can read this public repository. You can propose edits using your own copy, called a fork. To save changes directly here, ask the owner for a GitHub invitation. Never include passwords, private correspondence or unpublished personal information.

[![PIETAS Teachings homepage with a labeled illustration and links to the mission and teaching library](docs/homepage.jpg)](https://pietas-teachings.vercel.app/)

## How changes reach the website

At handover, the redesigned site on Vercel reads the content stored here. **Saving a change on GitHub does not automatically update the site.** Send the proposed change to the website owner for review and deployment. The [owner checklist](docs/OWNER-SETUP.md) explains the publishing steps.

The original WordPress website remains separate. Sanity Studio is waiting for setup, and online inquiries are disabled until email delivery is configured.

## Choose a guide

| I want to… | Go here |
| --- | --- |
| Change a photo, add a teaching, update an event or fix wording with Claude | [Editing guide and prompts](docs/EDIT-WITH-CLAUDE.md) |
| Check how a page looks on a phone or computer | [Page gallery](docs/website/README.md) |
| Confirm dates, photos, quotations and contact details | [Ministry review checklist](AUDIT.md#administrator-review-before-launch) |
| Give someone access, review a change or publish it | [Owner checklist](docs/OWNER-SETUP.md) |
| Use Sanity after it is connected | [Illustrated staff guide](ADMIN-GUIDE.md) · [Printable PDF](docs/PIETAS-Staff-Guide.pdf) |
| Set up hosting, backups, email and ownership | [Developer guide](DEVELOPER-GUIDE.md) · [Testing record](TESTING.md) |

<details>
<summary><strong>Technical quick start for Claude Code and developers</strong></summary>

Use Node.js 24 LTS and npm. The local snapshot works without accounts or secrets.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Stop the development server before the production build. Run `npm run check` for lint, type checking, content and mail tests, and the production build. For a browser review, start the build with `npm start`. In a second terminal run `npx playwright install chromium` once, then `npm test`. Use the local content with email disabled.

Read [CLAUDE.md](CLAUDE.md) for the file map and editing rules and [the developer guide](DEVELOPER-GUIDE.md) for the [configuration template](.env.example), Sanity activation and release instructions.

</details>
