# Edit PIETAS Teachings with Claude

[Start here](../README.md) · [Printable PDF](PIETAS-Edit-with-Claude.pdf) · [Open the site](https://pietas-teachings.vercel.app/) · [Compare page screenshots](website/README.md)

You will describe what you want, check a draft and send it for approval. **The first time, try changing a single sentence.** You can stop at the draft without changing the website.

## First-time setup

1. Sign in to [GitHub](https://github.com/) with your own account. Open [the website repository](https://github.com/neil1528/pietas-teachings). A repository is the folder that keeps the website files and the history of edits.
2. **If you received an invitation**, accept it using the invited account. **If you only have the link**, select **Fork → Create fork** on GitHub to make your own working copy. Keep the default branch. If you already have a fork, use **Sync fork → Update branch** before a new edit. Your fork and its changes are public.
3. Open [Claude Code on the web](https://claude.ai/code) with an account that includes Claude Code. Connect GitHub if prompted. Choose only the repository you will be editing. If the owner needs to approve the Claude GitHub app, use your own fork or ask the owner for help.
4. Start a task in **neil1528/pietas-teachings** if authorized, or **your-username/pietas-teachings** if using a fork. Start from **main**, the reviewed version. Ask Claude to create a separate **branch**, which keeps your proposed edits together.

**Using regular Claude chat?** A chat or read-only GitHub connection can help with wording. It may have no ability to save files. Paste the existing public text into Claude, ask for a revision, then send the approved wording and page link to the owner. A response in chat is not a saved website change.

## Your first change

Open the [homepage](https://pietas-teachings.vercel.app/). The first photograph and headline are called the opening slide. The next section introduces the mission.

![Opening slide above the mission section](homepage.jpg)

Copy this request and replace the two bracketed parts. Use the exact wording visible on the page to help Claude locate it.

```text
Read CLAUDE.md and work on a new branch. On the first homepage slide,
replace “[exact current sentence]” with “[approved new sentence]”.
Change only that sentence. Keep the other slides, photos and links intact.
Run the project checks. Show me the before and after on phone and desktop
if available. Explain what changed in plain English. Stop before merging
or deploying.
```

If Claude says the site now uses Sanity for its content, ask the owner to confirm that the switch is complete. Once confirmed, use the [illustrated Studio guide](../ADMIN-GUIDE.md) for content edits. Claude can still help prepare wording or change the design.

## Example requests

Copy one example at a time. Replace the brackets with approved information. For every task, ask Claude to use its project instructions and leave the change ready for review.

### Replace the opening photo

```text
Use the attached, approved landscape photo on the first homepage slide.
It shows [describe what is happening]. Credit [approved credit, if any].
Prepare it for the web and add a screen reader description. Check that
the text is easy to read on a phone and computer. Keep the illustration
credit wherever the old illustration is still used. Show me a preview.
```

Only share photos cleared for public use, with consent from the people shown. If your Claude session cannot accept the file, ask the owner to add it to the working branch. Avoid putting private photo links or permission records in GitHub.

### Add a teaching

```text
Add this approved teaching to the Teaching Library on a new branch.
Title [title]. Category [category]. Introduction [short summary].
Article text or public PDF or video link [material]. Feature it on
the homepage [yes or no]. Keep existing page addresses unchanged.
Show me the new page and confirm I can find it with the search box.
```

### Update a seminar

```text
Find the existing event [name]. Update only these confirmed details
[dates, location, registration link or video link]. Leave unconfirmed
fields blank. Do not use a post date as the event date. Check the
homepage, Events list and event page. Flag any related teaching or
testimonial that needs separate review.
```

### Change contact details

```text
Update the public [address, phone, email or social link] to [approved
value]. Check Contact, Headquarters, the footer and the map link.
Leave private inquiry delivery settings unchanged.
```

### Update a testimonial or reflection

```text
On [Testimonials or Reflections], find “[existing words]” and replace
them with this exact approved text “[new words]”. Preserve the approved
attribution. Check the homepage excerpt or featured question and tell me
if an archived slide still shows the earlier version.
```

## Review and send the change

1. Ask Claude to show the old and new wording, the pages affected and what it tested. Request phone and desktop screenshots or a preview link if available. A screenshot shows the draft at one moment. A preview link lets you try the buttons.
2. Check spelling, scripture references, licenses, names, dates and photo descriptions. Try each changed link. Use the [page gallery](website/README.md) to compare the original design.
3. If something looks wrong, describe it in the same Claude session. For example, “The photo hides the heading on my phone. Please adjust the crop and show me again.”
4. When satisfied, ask Claude to **create a pull request**. A pull request is the GitHub page where the owner can review and accept your proposed changes. If Claude offers **Create PR** instead, select it.
5. If you worked in a fork, check the destination. The **base** should be **neil1528/pietas-teachings → main**. The **compare** side should be your working branch. If necessary, open [New pull request](https://github.com/neil1528/pietas-teachings/compare), select **compare across forks**, pick those two sides and choose **Create pull request**. Include only information approved for public viewing.
6. Copy the pull request link and send it to the website owner. You can use the message below.

```text
I prepared an update for [page]. Here is the proposed change [link].
Please review it, publish the approved version and let me know when
I can check the website.
```

**After publication**, open [the Vercel website](https://pietas-teachings.vercel.app/) in a private browser window. Check the exact page you changed. If the old version remains, send the page link and pull request to the owner. At handover the owner must deploy approved changes separately.

## If you get stuck

| What you see | What to do |
| --- | --- |
| Claude cannot see the files | Check the chosen GitHub account, repository and Claude app access. If using a fork, select your copy |
| Claude says it cannot write | Use Claude Code with a permitted repository, or send the wording to the owner |
| The proposal has the wrong edit | Ask for a correction on the same branch. Close an unwanted pull request without merging it |
| An error is already online | Send the page address, pull request and what went wrong to the owner. Ask them to restore the last good version |
| Studio says setup is pending | Continue with this guide. The owner will let you know when Studio is ready |
| A tool requests a password or secret key in chat | Stop. Use the service's official sign-in page. Never send a password or key in a prompt, screenshot or pull request |
