# Verification and staff acceptance

## Completed checks

| Area | Evidence |
| --- | --- |
| Build and lint | Next production builds locally and on Vercel, ESLint and strict TypeScript with generated Next route types passed. Sanity schema validation reported zero errors and warnings |
| Public pages | 23 sitemap pages plus a missing page at 375, 768, 1024 and 1440 CSS pixels. All 96 Chromium checks passed for headings, status, page errors, image loading and horizontal bounds. Sitemap pages had distinct titles, descriptions, canonicals and social images |
| Interactions | Carousel, mobile menu, keyboard dropdowns and Escape, category and format filters, PDF empty state, search, reset, country list, map pins, print view, disabled inquiry form and API, internal destinations and five permanent redirects passed |
| Accessibility and design | 24 axe-core scans on 12 representative pages at two widths returned no violations for the configured WCAG A/AA rules. Reviewed desktop and mobile homepage and interior captures, plus tablet and laptop homepage layouts |
| Sanity data | Local migration prepared 29 records and 28 distinct media uploads. The actual GROQ query ran on in-memory documents. History, questions, library, testimonials, events and location relations matched the snapshot. Field edits, visibility, ordering, unpublishing and unsafe-link rejection passed |
| Publishing and caching | In a local production build with simulated Sanity API responses, an invalid webhook signature was rejected. A signed test webhook changed the rendered hero image, contact address and testimonial, created teaching and event URLs, and updated the sitemap. A second update removed both URLs with HTTP 404 and cleared their sitemap entries without a rebuild |
| Studio walkthrough | Locally rendered the embedded Studio with simulated authentication and training data. Inspected the editor views, file library, page selector, phone and desktop previews. Screenshots in docs/images are training examples. No hosted dataset was changed |
| Inquiry API | Mocked provider tests covered configuration, origin, honeypot, field validation, provider failure, acceptance with ID and attempt limits. No mail was sent |
| Live Vercel | Verified all 23 public sitemap pages with canonical and preview metadata, optimized hero response, robots, three legacy redirects, Studio setup state, disabled inquiry controls and disabled webhook endpoint |

Run `npm run check`, then follow the [browser test instructions](DEVELOPER-GUIDE.md#local-development). The content tests compare the current snapshot with the complete simulated import and check local destinations, file paths, event date order and resource links. The earlier local homepage Lighthouse sample before the CMS migration scored 100 across the four standard categories. Repeat on the final connected production deployment. Device, network and cache conditions can change scores. Automated checks alone cannot establish accessibility conformance. Physical devices, Safari, Firefox, assistive technology, YouTube playback, live delivery and provider permissions still require review.

## Live staff exercise

**Awaiting a connected Sanity project and a ministry tester.** Use a separate training dataset and a protected staging site. Have an administrator invite an ordinary editor. The staff member should use only [the staff guide](ADMIN-GUIDE.md) and their own account. Use approved test materials. Keep a signed-out browser open for public checks. Record the page address, result and any help needed. Never enter trial testimonials or event details on the public ministry site.

| Task | Acceptance condition | Staff result |
| --- | --- | --- |
| Change the opening photo | Replace it, add an accurate description and check phone and desktop preview. The previous photo stays public before publishing. The new one appears afterward | Pending |
| Publish a teaching | Create an article with a generated address, category and paragraphs. Find it by search and filter, open its detail page, then attach a test PDF or video link and verify it | Pending |
| Add an event | Create a dated test event with a gallery and a supporting document. Confirm list placement, detail URL, homepage selection and a functioning registration destination | Pending |
| Update a testimonial | Edit a permitted test quote and its excerpt. Check grouping, homepage and full quotation. Verify that the supplied excerpt matches the words | Pending |
| Edit contact information | Change the test address. Verify the Contact and Headquarters pages, footer and map destination. Confirm the delivery recipient has not changed | Pending |
| Unpublish outdated content | Remove manual links, unpublish the test entry and check the listing, featured section, sitemap and old address. Expect a 404 after refresh. Restore from the draft and repeat the removal | Pending |

For each exercise, verify that a signed-out visitor cannot see the draft and that the update needs no new Vercel deployment. Check the signed webhook log or wait for cache expiry and repeat the public request. Verify editor permissions, unauthenticated access rejection, media consent, navigation, search metadata and correct handling of an interrupted upload. Revert all test changes. Record a separate authorized inquiry inbox test once the mail provider is enabled.

**Staff tester** ____________________   **Date** __________

**Staging origin and dataset** ________________________________________

**Issues, retest and owner sign-off** __________________________________
