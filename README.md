# PIETAS Teachings

**[Download the complete website ZIP](https://github.com/neil1528/pietas-teachings/archive/refs/heads/main.zip)** · [View the website](https://pietas-teachings.vercel.app/) · [Edit with Claude](docs/EDIT-WITH-CLAUDE.md)

## Start here with Claude

To make your own working copy, paste this entire message into [Claude Code](https://claude.ai/code). It includes the repository link.

```text
Make a complete, editable local copy of this website using the original files:
https://github.com/neil1528/pietas-teachings

Use the full main branch, including images, fonts, content, guides and Sanity Studio.
If this project is already open, use that copy. Otherwise clone the repository
into a new folder. Read CLAUDE.md. With Node 24, run npm ci and npm run check.
If the checks pass, start the site with npm start and show me a preview if possible.
Keep the design and content unchanged. Do not publish or change the live site.
If you can't download files here, show me how to open the ZIP in Claude Code.
```

### If Claude can only read the link

A chat that can read this page may still be unable to download files or run the website. Choose the option that matches your setup.

| Where you use Claude | How to open the whole project |
| --- | --- |
| **Claude Code on your computer** | [Download the ZIP](https://github.com/neil1528/pietas-teachings/archive/refs/heads/main.zip), extract it, and open the **pietas-teachings-main** folder in Claude Code. Choose the folder containing **package.json**. Paste the message above. |
| **Claude Code on the web** | [Make a GitHub fork](https://github.com/neil1528/pietas-teachings/fork) to get your own copy, or use the original repository if you have permission. [Connect GitHub and select the project](docs/EDIT-WITH-CLAUDE.md#first-time-setup), then paste the message. |
| **Regular Claude chat** | If file access or a coding environment is unavailable, download the ZIP to keep the full site. You can still ask chat to suggest wording. Open the folder in Claude Code for file edits and a running preview. |

**What you get.** The source, page content, artwork, fonts, original teaching slides, Studio code, tests and guides are included. The copy runs with the local content after installing its dependencies. Account logins, API keys, hosted services and the domain stay with their owners. No credentials are needed for the local version.

**Ready to edit?** Pick [one example request](docs/EDIT-WITH-CLAUDE.md#example-requests) and review the draft on a phone and a computer. [Print the guide](docs/PIETAS-Edit-with-Claude.pdf) or [compare the original pages](docs/website/README.md).

> This repository is public. You can propose changes from a fork. To save changes directly here, ask the owner for a GitHub invitation. Never include passwords, private correspondence or unpublished personal information.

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

For a new copy, use Node.js 24 LTS and npm. Skip the first two lines if the repository is already open or you extracted the ZIP.

```sh
git clone --branch main https://github.com/neil1528/pietas-teachings.git
cd pietas-teachings
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Stop the development server before the production build. Run `npm run check` for lint, type checking, content and mail tests, and the production build. For a browser review, start the build with `npm start`. In a second terminal run `npx playwright install chromium` once, then `npm test`. Use the local content with email disabled.

Read [CLAUDE.md](CLAUDE.md) for the file map and editing rules and [the developer guide](DEVELOPER-GUIDE.md) for the [configuration template](.env.example), Sanity activation and release instructions.

</details>
