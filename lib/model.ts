import { z } from 'zod'
const str = z.string().trim()
const text = str.min(1)
const optional = str.default('')
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
const url = z.url({ protocol: /^https$/ })
const external = url.or(z.literal('')).default('')
const path = z
  .string()
  .regex(/^\/(?!\/)[^\s\\]*$/)
  .or(url)
const button = z.object({ label: text, path })
const photo = z.object({
  src: z
    .string()
    .regex(/^\/photos\/[a-z0-9.-]+$/)
    .or(z.string().regex(/^https:\/\/cdn\.sanity\.io\/images\/[\w/-]+\.[a-z0-9]+$/)),
  alt: text,
  credit: optional,
})
const gallery = z.array(photo).default([])
const date = z.iso.date().or(z.literal('')).default('')
const seo = { seoTitle: optional, seoDescription: optional }
const base = z.object({ slug, title: text, summary: text, featured: z.boolean().default(false), ...seo })
const paragraph = z.object({ title: text, description: text, button: button.optional() })
const section = z.object({
  kind: z.enum([
    'mission',
    'focus',
    'story',
    'teachings',
    'event',
    'outreach',
    'testimony',
    'reflection',
    'cta',
  ]),
  title: text,
  enabled: z.boolean().default(true),
  accent: optional,
  label: optional,
  description: optional,
  button: button.optional(),
  photo: photo.optional(),
  detailLabel: optional,
  items: z.array(z.object({ title: text, description: text, path })).default([]),
})
export const schema = z
  .object({
    home: z.object({
      ...seo,
      secondary: button,
      slides: z
        .array(z.object({ first: text, second: optional, intro: text, photo, button }))
        .min(1)
        .max(5),
      sections: z.array(section).default([]),
    }),
    about: z.object({
      values: z.array(text).min(1),
      mission: text,
      image: photo,
      missionBody: z.array(text),
      history: z.array(text),
      timelineTitle: text,
      historyTitle: text,
      timeline: z.array(z.object({ date: text, title: text, description: text })),
      photos: gallery,
    }),
    settings: z.object({
      footer: text,
      action: button,
      previewImage: photo,
      contact: z.object({
        church: text,
        address: text,
        email: z.email().or(z.literal('')).default(''),
        phone: optional,
        socials: z.array(z.object({ label: text, url })).default([]),
      }),
      navigation: z.array(button.extend({ items: z.array(button).default([]) })).min(1),
      pageInfo: z.array(z.object({ path, title: text, description: optional, ...seo })),
      involved: z.array(paragraph).default([]),
      privacy: z.array(paragraph).default([]),
    }),
    reflections: z.object({ questions: z.array(text).default([]) }),
    teachings: z.array(
      base
        .extend({
          category: text,
          format: z.enum(['Article', 'PDF', 'Video', 'Reflection']),
          url: external,
          paragraphs: z
            .array(z.object({ style: z.enum(['heading', 'paragraph', 'step']), text }))
            .default([]),
          originals: z
            .array(
              z
                .number()
                .int()
                .min(10)
                .max(27)
                .refine((n) => ![11, 12, 16].includes(n)),
            )
            .default([]),
          gallery,
        })
        .transform((t) => ({ ...t, body: t.paragraphs.map((p) => p.text).join(' ') })),
    ),
    events: z.array(
      base.extend({
        start: date,
        end: date,
        place: optional,
        video: external,
        registration: external,
        documents: z.array(z.object({ label: text, url })).default([]),
        gallery,
      }),
    ),
    testimonials: z.array(
      z.object({
        name: text,
        role: optional,
        event: optional,
        quote: text,
        excerpt: optional,
        featured: z.boolean().default(false),
      }),
    ),
    locations: z.array(
      z.object({
        name: text,
        region: text,
        latitude: z.number().min(-65).max(85),
        longitude: z.number().min(-180).max(180),
        summary: text,
        event: optional,
        gallery,
      }),
    ),
  })
  .transform((d) => ({ ...d, contact: d.settings.contact, questions: d.reflections.questions }))
export type Content = z.infer<typeof schema>
export type Teaching = Content['teachings'][number]
export type Seminar = Content['events'][number]
export type Section = Content['home']['sections'][number]
export type PhotoData = z.infer<typeof photo>
