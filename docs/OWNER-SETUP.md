# Owner checklist

[Repository home](../README.md) · [Editing with Claude](EDIT-WITH-CLAUDE.md) · [Technical instructions](../DEVELOPER-GUIDE.md)

The editor can propose changes today using a fork. You can review her work before it affects the ministry's website.

## Give the editor access

| What she needs | What to do |
| --- | --- |
| Read the guides or download the code | Share [the public repository](https://github.com/neil1528/pietas-teachings). No invitation is needed |
| Suggest edits for approval | Have her [work in a fork](EDIT-WITH-CLAUDE.md#first-time-setup) and send a pull request |
| Save changes directly in this repository | Confirm her GitHub username privately. In [GitHub settings](https://github.com/neil1528/pietas-teachings/settings/access), select **Collaborators → Add people**, verify the account and send the invitation. She must accept it |
| Edit in Sanity later | After [setup and import](../DEVELOPER-GUIDE.md#first-import), send a separate Sanity invitation with an appropriate editing role |
| Manage hosting, billing or domains | Grant separate access in the relevant service only when it is part of her role. See [ownership transfer](../DEVELOPER-GUIDE.md#ownership-and-domain-checklist) |

A personal GitHub repository gives collaborators write access. For review-only proposals, a fork is sufficient. If Claude Code needs its GitHub app installed, review the requested permissions and select only the intended repository. Each person should use their own sign-in.

## Review one proposed change

1. Open [Pull requests](https://github.com/neil1528/pietas-teachings/pulls) and check the proposed destination is **neil1528/pietas-teachings → main**.
2. In **Files changed**, confirm the changes match the request. Look for unexpected email addresses, credentials, unrelated files, package changes or deployment settings. Do not run unreviewed changes with production secrets.
3. Ask for test results and a preview. Check both screen sizes and changed links. Verify the source and permission for names, photos and quotations. Check unconfirmed details against the [ministry review list](../AUDIT.md#administrator-review-before-launch).
4. Request corrections on the pull request if necessary. Once approved, choose **Merge pull request** and confirm. If automatic production deployments have since been enabled, merging may publish immediately.

## Publish to Vercel

At handover, the existing Vercel project **pietas-teachings** has no Git connection. GitHub changes alone will leave the public site as it is.

- **For manual publishing**, have the authorized Vercel maintainer deploy the approved version of main to the existing project. Use the [manual deployment instructions](../DEVELOPER-GUIDE.md#github-and-vercel).
- **For automatic publishing**, the project owner can use **Vercel → pietas-teachings → Settings → Git → Connect Git Repository**. Select **neil1528/pietas-teachings**. Confirm the intended production branch, environment and access. Enable this when the owner is ready for approved merges to publish. Review Vercel's access rules for contributions from forks and your plan's deployment permissions. Keep production secrets away from preview builds.
- Check **Deployments** for a successful production build of the approved version. Open [the redesigned website](https://pietas-teachings.vercel.app/) in a signed-out window. Verify the change and let the editor know.

Do not point the original ministry domain at Vercel without separate launch approval. Changing the Git connection does not connect Sanity or enable the inquiry form.

## Undo an unwanted change

- **Before merging**, close the pull request or ask for another revision.
- **After merging**, use **Revert** on the merged pull request if available. Review and merge the resulting correction, then publish the fixed version. Avoid rewriting shared history.
- **For a broken production release**, restore the previous working deployment in Vercel, then correct the GitHub version. Verify the public site. For a Sanity content issue, correct and republish the affected document in Studio.

When publishing arrangements change, update the status in [README.md](../README.md) and [CLAUDE.md](../CLAUDE.md) so the next editor gets current instructions.
