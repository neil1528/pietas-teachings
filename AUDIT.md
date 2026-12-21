# PIETAS source audit and migration

Read-only audit of [pietasteachings.com](https://pietasteachings.com/). No pre-existing project files were present. The eight requested URLs, the welcome menu’s seven sections, the public REST pages and media list, and original uploads were reviewed before building the frontend. No live administrative or write operation was performed.

## Source inventory

| Original path | Finding | Destination |
| --- | --- | --- |
| / | WordPress blog listing with a welcome post and 2026 seminar entry, redundant sidebars and generic social URLs | / |
| /sample-page/ | Four paragraphs of first-person PIETAS Holistic Ministry History and its ministry mandate | /about |
| /foreign-outreaches/ | Slide 9, Asian map with a European inset | /outreach |
| /headquarters/ | Slide 8, Christ Enrichment Church, 15508 Portland Ave. SW, Lakewood, WA 98498 | /headquarters and /contact |
| /basic-questions-for-reflections/ | Slide 10, seven questions | /reflections |
| /testimonials/ | Slides 28–31, seven quotations including one anonymous account, Palawan, June 11–12, 2025 | /testimonials and /events/palawan-2025 |
| /pietas-exceed-seminar-2026/ | Embedded [YouTube video](https://www.youtube.com/watch?v=LCUDjHWZInM). December 13, 2026 is the WordPress publication date | /events/exceed-2026 |
| /welcome-to-pietas-teachings/ | Welcome sentence about pursuing excellence to honor Christ Jesus | /teachings/welcome |

Unchanged paths are served directly, with Next.js standard slash normalization. Legacy post and teaching paths have permanent redirects in next.config.ts. The library also indexes the reflection questions and seminar video.

| Original menu section | Slides | Teaching slug |
| --- | --- | --- |
| I. PIETAS General Idea | 13 | meaning |
| II. Birth & Confirmation | 14, 15, 17, 18 | birth |
| III. Ministry Mandate | 19 | mandate |
| IV. Biblical Basis | 20–22 | biblical-basis |
| V. Seven Steps of Ministry Preparation | 23 | preparation |
| VI. Ministry Focus | 24 | focus |
| VII. Ministry Curriculum | 25–27 | curriculum |

The welcome and historical text retain the original wording, normalizing whitespace. Reflections and testimonials are HTML transcriptions with typographic cleanup. Published speaker attributions are retained as printed, including unusual source spellings. The seven teaching pages are accessible editorial adaptations, with original slide links for full wording, scripture panels and illustrations. No separate downloadable PDFs, registration form, church phone, official public email, biographies, verified social accounts or ministry activity galleries were located on the audited pages.

## Media and interpretation

- Source files are in [WordPress uploads for August 2025](https://pietasteachings.com/wp-content/uploads/2025/08/). The server returned WebP for original PNG URLs. Original teaching and testimonial images are stored as public/originals/N.webp from image-N.png. Other uploads included duplicate slides and title panels. The original map screenshots were replaced with accessible data and a locally rendered world outline.
- The full original PietasLogo.png is saved as public/logo.webp. The footer displays it over green. The compact header adapts the official lettering and cross, makes the black backing transparent, and sets Teachings under the mark. The cross is used as the site icon. Request brand sign-off for this treatment.
- The rainbow, sunrise and Petra photographs were cropped from ministry slides 15, 17 and 18. They illustrate the 2023 journey, not outreach destinations. The four other images in public/photos (worship, study, chapel and bible) are AI-generated illustrations produced for the redesign. They are visibly labeled and do not document PIETAS events, people or venues. Replace with approved assets, captions and descriptive alt text. Remove credits only when the corresponding images are changed. Check Welcome slides, Homepage sections, About the Ministry, Website Settings → Social sharing image and each event gallery separately. The chapel placeholder appears on events without a cover photo.
- Outreach locations follow the explicit labels Philippines, India, Indo-China, Finland, Belgium and UK. The interactive map uses representative coordinates and leader lines for nearby controls. No individual country in the regional outline, city, ministry office, venue or partner was inferred. Palawan is linked to the Philippines from the testimonial heading. Base-map place names do not establish ministry activity.
- The history says February 2023 while slide 14 says January. The timeline uses early 2023. Both source accounts remain accessible. The 2025 Palawan gathering spans two days even though the general seminar overview describes a one-day format. The archive follows the specific testimonial heading.
- The 2026 video link comes from the embedded iframe. YouTube playback and metadata could not be independently checked from the audit environment. The post and media list did not establish a date, venue, registration status or whether the event was completed. The seminar is kept separate from dated upcoming and past listings.

## Administrator review before launch

- [ ] Confirm the legal/public ministry name, logo adaptation and rights to redistribute originals, travel photos, scripture excerpts and named quotations. Confirm spelling of names and affiliations, author permissions, source typos and whether any attributions should be removed. No testimonial portraits were assumed.
- [ ] Verify the postal address is current, confirm visits or mailing instructions and provide public phone, email, official social URLs and approved inquiry recipient. Supply a verified sender and email provider through secure configuration.
- [ ] Confirm the founding month, original narrative wording and scripture references. Review edited teaching summaries and supply approved articles, accessible PDFs, translations and any additional teaching videos.
- [ ] Confirm 2026 event dates, timezone, status, venue, video availability, captions, transcript, registration, event documents and photo permissions. Check the older seminar dates and names as well.
- [ ] Confirm each outreach profile, boundaries and preferred regional terminology. Supply descriptions, specific activities, consented photographs and approved captions. Confirm whether additional past trips can be listed.
- [ ] Supply approved replacement imagery, any authorized leadership details, participation options, privacy terms, retention policy and legal notices. No invented impact figures, financial appeals or registration links have been added.

## Transcriptions to verify

Check slides 28–31 for “Elder Julio M Conception Jr.”, “Gd’s Flock” and “re-ignited by desire” before approving edits. Confirm the January versus February 2023 accounts and compare quotations with the speakers’ permissions. The 2026 post date must stay separate from event dates. The imported location names describe labels on the published map. They do not confirm individual destinations within Indo-China.

## Migration checklist

- [x] Record source URLs, locate the logo and original slides, transcribe questions, quotations and address, structure the ministry narrative, and retain redirects.
- [x] Stage 29 Sanity documents and 28 unique image uploads from the archived snapshot. Verify the document conversion, links and content query locally. This step does not write to a hosted dataset.
- [ ] Have the owner back up the WordPress database, theme, plugins and uploads. Compare newly published, private and unlinked items separately. Do not alter the original site.
- [ ] Confirm rights and the review items above. Exclude any unapproved material from the snapshot, public originals, training documents, asset uploads and deployments. Treat files at public URLs as accessible even after a record is unpublished.
- [ ] Create the ministry’s Sanity project, grant staff access and import into a clean test dataset using [the setup guide](DEVELOPER-GUIDE.md#first-import). Verify the asset inventory, references, dates, formatting, gallery credits and reading order in Studio.
- [ ] Complete the [editor exercises](TESTING.md) with a ministry staff member. Review urgent removals and verify originals too. Review the actual pages with assistive technology, mobile devices and print. Confirm captions and alternate resources for video.
- [ ] Import the approved version into production once. Confirm that each document type appears, switch off bootstrap, enable revalidation, and test publishing and unpublishing without a build. Confirm canonical URLs, redirects, sitemap, robots and HTTPS.
- [ ] Set up mail and edge limits. Verify authorized test delivery. Check backups, ownership, billing and recovery. Obtain written approval for any future DNS change. Keep the previous site available during validation and monitor errors, email and indexing after cutover.
