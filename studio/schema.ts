import { z } from 'zod'
import { defineType, defineField, type FieldDefinition } from 'sanity'
import BookIcon from '@sanity/icons/Book'
import CalendarIcon from '@sanity/icons/Calendar'
import EarthGlobeIcon from '@sanity/icons/EarthGlobe'
import HomeIcon from '@sanity/icons/Home'
import UsersIcon from '@sanity/icons/Users'
import CommentIcon from '@sanity/icons/Comment'
import CogIcon from '@sanity/icons/Cog'

function line(name: string, title: string, max = 120, description = '', mandatory = true) {
  return defineField({
    name,
    title,
    type: 'string',
    description,
    validation: (r) =>
      mandatory ? r.required().max(max).regex(/\S/, { name: 'visible text' }) : r.max(max),
  })
}
function paragraph(name = 'description', title = 'Description', mandatory = true, max = 1500) {
  return defineField({
    name,
    title,
    type: 'text',
    rows: 4,
    validation: (r) =>
      mandatory ? r.required().max(max).regex(/\S/, { name: 'visible text' }) : r.max(max),
  })
}
function object(name: string, title: string, fields: FieldDefinition[]) {
  return defineType({ name, title, type: 'object', fields })
}
function list(name: string, title: string, type: string, description = '', minimum = 0, maximum = 500) {
  return defineField({
    name,
    title,
    type: 'array',
    description,
    of: [{ type }],
    validation: (r) => (minimum ? r.required().min(minimum).max(maximum) : r.max(maximum)),
  })
}
function destination() {
  return defineField({
    name: 'path',
    title: 'Link destination',
    type: 'string',
    description: 'Use a page path like /teachings or a full https:// address.',
    validation: (r) =>
      r.required().custom((v) => {
        if (!v || /^\/(?!\/)[^\s\\]*$/.test(v) || (/^https:\/\//.test(v) && URL.canParse(v))) return true
        return 'Enter a page path beginning with / or an https:// link.'
      }),
  })
}
const https = (name: string, title: string) =>
  defineField({ name, title, type: 'url', validation: (r) => r.uri({ scheme: ['https'] }) })
const photo = (name: string, title: string) =>
  defineField({ name, title, type: 'picture', validation: (r) => r.required() })
const pdf = defineField({
  name: 'pdf',
  title: 'Upload PDF',
  type: 'file',
  options: { accept: 'application/pdf' },
  description: 'Choose a readable, accessible PDF.',
})
const button = defineField({ name: 'button', title: 'Button', type: 'actionLink' })
const linkFields = [line('label', 'Link text', 28), destination()]
const gallery = list('gallery', 'Photo gallery', 'picture', 'Drag photos into the order you want.')
const seo = [
  line('seoTitle', 'Search title', 70, 'Leave blank to use the page heading.', false),
  paragraph('seoDescription', 'Search description', false, 180),
]
const order = defineField({
  name: 'order',
  title: 'List order',
  type: 'number',
  description: 'Smaller numbers appear first. Leave blank to use the default order.',
  validation: (r) => r.integer().min(0),
})
const featured = defineField({
  name: 'featured',
  type: 'boolean',
  title: 'Feature on homepage',
  initialValue: false,
  description:
    'For events and testimonials, only the first featured record is shown. Use List order to choose priority.',
})
const event = defineField({
  name: 'event',
  title: 'Related event',
  type: 'reference',
  weak: true,
  to: [{ type: 'seminar' }],
  description: 'Optional. Select an event if this item belongs to a specific seminar.',
})
const common = [
  line('title', 'Title'),
  defineField({
    name: 'slug',
    type: 'slug',
    title: 'Page address',
    options: { source: 'title', maxLength: 80 },
    description: 'Click Generate once. Keep this address after publishing so saved links work.',
    validation: (r) =>
      r
        .required()
        .custom(
          (v) =>
            !v?.current ||
            /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v.current) ||
            'Use lowercase letters, numbers and single hyphens.',
        ),
  }),
  paragraph('summary', 'Short introduction', true, 460),
]
function record(
  name: string,
  title: string,
  icon: typeof BookIcon,
  fields: FieldDefinition[],
  titleField = 'title',
  subtitle = 'summary',
  media?: string,
) {
  return defineType({
    name,
    title,
    icon,
    type: 'document',
    fields,
    preview: { select: { title: titleField, subtitle, ...(media ? { media } : {}) } },
  })
}
const kinds = {
  mission: 'Mission introduction',
  focus: 'Three ministry focuses',
  story: 'Photo and story',
  teachings: 'Featured teachings',
  event: 'Featured event',
  outreach: 'Outreach map',
  testimony: 'Testimonial',
  reflection: 'Reflection question',
  cta: 'Invitation to connect',
}
const picture = defineType({
  name: 'picture',
  type: 'object',
  title: 'Photograph',
  fields: [
    defineField({
      name: 'image',
      type: 'image',
      title: 'Choose or upload image',
      options: { accept: 'image/jpeg,image/png,image/webp' },
      validation: (r) => r.required().assetRequired(),
    }),
    line(
      'alt',
      'Description for people using screen readers',
      190,
      'Explain what someone needs to know about the image.',
    ),
    line(
      'credit',
      'Caption or credit',
      70,
      'Keep the “AI illustration” credit on generated images. Use only photos approved for publication.',
      false,
    ),
  ],
  preview: { select: { title: 'alt', media: 'image', subtitle: 'credit' } },
})
const section = defineType({
  name: 'section',
  title: 'Homepage section',
  type: 'object',
  fields: [
    defineField({ name: 'enabled', type: 'boolean', title: 'Show on homepage', initialValue: true }),
    defineField({
      name: 'kind',
      type: 'string',
      title: 'Layout',
      options: { list: Object.entries(kinds).map(([value, title]) => ({ value, title })) },
      validation: (r) => r.required(),
    }),
    line('title', 'Heading', 80),
    {
      ...line('label', 'Small heading', 40, '', false),
      hidden: ({ parent }) => !['mission', 'story'].includes(parent?.kind),
    },
    {
      ...line('accent', 'Italic heading ending', 55, '', false),
      hidden: ({ parent }) => !['mission', 'story'].includes(parent?.kind),
    },
    {
      ...paragraph('description', 'Optional introduction', false, 490),
      description:
        'Leave blank to use the linked ministry text, reflection question or event description where available.',
    },
    defineField({
      name: 'photo',
      title: 'Section photo',
      type: 'picture',
      hidden: ({ parent }) => !['mission', 'story', 'reflection'].includes(parent?.kind),
      validation: (r) =>
        r.custom((v, ctx) =>
          !['story', 'reflection'].includes((ctx.parent as { kind: string })?.kind) || v
            ? true
            : 'Choose a photo.',
        ),
    }),
    {
      ...list('items', 'Ministry focuses', 'focusItem', 'Select exactly three items.', 0, 3),
      hidden: ({ parent }) => parent?.kind !== 'focus',
      validation: (r) =>
        r.custom(
          (v, c) =>
            (c.parent as { kind: string })?.kind !== 'focus' ||
            (Array.isArray(v) && v.length === 3) ||
            'Add three ministry focuses.',
        ),
    },
    {
      ...line(
        'detailLabel',
        'Event details button',
        28,
        'The destination follows the selected event.',
        false,
      ),
      hidden: ({ parent }) => parent?.kind !== 'event',
    },
    button,
  ],
  preview: {
    select: { title: 'title', kind: 'kind', enabled: 'enabled', media: 'photo.image' },
    prepare({ title, kind, enabled, media }) {
      return {
        title,
        subtitle: (enabled === false ? 'Hidden · ' : '') + kinds[kind as keyof typeof kinds],
        media,
      }
    },
  },
})
const resourceLink = defineType({
  name: 'documentLink',
  title: 'Resource',
  type: 'object',
  fields: [line('label', 'Document title'), pdf, https('url', 'Or link to a document')],
  validation: (r) => r.custom((v) => (v?.pdf || v?.url ? true : 'Upload a PDF or enter a link.')),
})
export const types = [
  defineType({
    name: 'shortValue',
    title: 'Core value',
    type: 'string',
    validation: (r) => r.required().max(24).regex(/\S/),
  }),
  picture,
  section,
  resourceLink,
  object('actionLink', 'Link', linkFields),
  object('socialLink', 'Official social account', [
    line('label', 'Network name'),
    { ...https('url', 'Profile URL'), validation: (r) => r.required().uri({ scheme: ['https'] }) },
  ]),
  object('navItem', 'Menu item', [
    line('label', 'Link text', 18),
    destination(),
    list('items', 'Dropdown links', 'actionLink', 'Leave empty for a single link.', 0, 8),
  ]),
  object('focusItem', 'Ministry focus', [
    line('title', 'Heading', 55),
    paragraph('description', 'Introduction', true, 150),
    destination(),
  ]),
  object('milestone', 'Milestone', [
    line('date', 'Date or period'),
    line('title', 'Milestone heading'),
    paragraph(),
  ]),
  object('infoBlock', 'Information section', [line('title', 'Heading'), paragraph(), button]),
  object('pageInfo', 'Page headings and search information', [
    defineField({ name: 'path', title: 'Page', type: 'string', hidden: true }),
    line('title', 'Page heading', 65),
    paragraph('description', 'Introduction', false, 420),
    ...seo,
  ]),
  object('passage', 'Teaching paragraph', [
    defineField({
      name: 'style',
      title: 'Display as',
      type: 'string',
      initialValue: 'paragraph',
      options: {
        layout: 'radio',
        list: [
          { title: 'Paragraph', value: 'paragraph' },
          { title: 'Heading', value: 'heading' },
          { title: 'Numbered step', value: 'step' },
        ],
      },
      validation: (r) => r.required(),
    }),
    paragraph('text', 'Text', true, 5000),
  ]),
  defineType({
    name: 'slide',
    title: 'Welcome slide',
    type: 'object',
    fields: [
      line('first', 'Main heading', 40),
      line('second', 'Italic heading', 40, '', false),
      paragraph('intro', 'Short introduction', true, 300),
      photo('photo', 'Background photo'),
      { ...button, validation: (r) => r.required() },
    ],
    preview: { select: { title: 'first', subtitle: 'second', media: 'photo.image' } },
  }),
  record(
    'homepage',
    'Homepage',
    HomeIcon,
    [
      list(
        'slides',
        'Welcome slides',
        'slide',
        'The first slide is the main homepage image. Drag to reorder.',
        1,
        5,
      ),
      defineField({
        name: 'secondary',
        title: 'Second welcome button',
        type: 'actionLink',
        validation: (r) => r.required(),
      }),
      list(
        'sections',
        'Homepage sections',
        'section',
        'Drag to reorder. Switch off “Show on homepage” to hide a section. Select featured items in Teachings, Events and Testimonials.',
        0,
        16,
      ),
      ...seo,
    ],
    'slides.0.first',
    'slides.0.second',
    'slides.0.photo.image',
  ),
  record(
    'about',
    'About the Ministry',
    UsersIcon,
    [
      list('values', 'Core values', 'shortValue', 'Shown above the welcome heading.', 1, 3),
      paragraph('mission', 'Mission statement', true, 500),
      photo('image', 'Mission photograph'),
      list('missionBody', 'Mission page paragraphs', 'text', 'Add one paragraph per item.', 1),
      line('timelineTitle', 'Timeline heading'),
      list('timeline', 'Timeline', 'milestone', 'Arrange in chronological order.', 1),
      list('photos', 'History photographs', 'picture'),
      line('historyTitle', 'History heading'),
      list(
        'history',
        'Original history paragraphs',
        'text',
        'Preserve the original account when editing.',
        1,
      ),
    ],
    'historyTitle',
    'mission',
    'image.image',
  ),
  record(
    'reflections',
    'Reflections',
    BookIcon,
    [
      list(
        'questions',
        'Reflection questions',
        'string',
        'One question per item. The second question is highlighted by default. Drag to reorder.',
        1,
      ),
    ],
    'questions.0',
    'questions.1',
  ),
  defineType({
    name: 'teaching',
    title: 'Teaching',
    type: 'document',
    icon: BookIcon,
    fields: [
      ...common,
      line('category', 'Category', 55, 'Examples include Scripture and Pastoral leadership.'),
      defineField({
        name: 'format',
        title: 'Resource format',
        type: 'string',
        initialValue: 'Article',
        options: { list: ['Article', 'Video', 'PDF', 'Reflection'] },
        validation: (r) => r.required(),
      }),
      list(
        'paragraphs',
        'Teaching content',
        'passage',
        'Add a heading, paragraph or numbered step. Drag to reorder.',
      ),
      { ...pdf, hidden: ({ parent }) => parent?.format !== 'PDF' },
      https('url', 'Video or resource link'),
      gallery,
      featured,
      order,
      ...seo,
      defineField({
        name: 'originals',
        title: 'Archived slide numbers',
        type: 'array',
        of: [{ type: 'number' }],
        hidden: true,
      }),
    ],
    validation: (r) =>
      r.custom((v) => {
        if (v?.format === 'Video' && !v.url) return 'Add a video link.'
        if (v?.format === 'PDF' && !v.pdf && !v.url) return 'Upload a PDF or provide a document link.'
        if (v?.format === 'Article' && (!Array.isArray(v.paragraphs) || !v.paragraphs.length) && !v.url)
          return 'Add some teaching content or a resource link.'
        if (
          v?.format === 'Reflection' &&
          (v.slug as { current?: string })?.current !== 'questions' &&
          (!Array.isArray(v.paragraphs) || !v.paragraphs.length) &&
          !v.url
        )
          return 'Add reflection material.'
        return true
      }),
    preview: { select: { title: 'title', subtitle: 'category', media: 'gallery.0.image' } },
  }),
  record(
    'seminar',
    'Event',
    CalendarIcon,
    [
      ...common,
      defineField({
        name: 'start',
        title: 'First day',
        type: 'date',
        description: 'Leave blank until confirmed. A post date is not an event date.',
      }),
      defineField({
        name: 'end',
        title: 'Last day',
        type: 'date',
        validation: (r) =>
          r.custom((end, ctx) => {
            const start = (ctx.parent as { start?: string })?.start
            return !end || Boolean(start && end >= start) || 'Enter a first day on or before this date.'
          }),
      }),
      line('place', 'Venue or location', 140, '', false),
      https('registration', 'Registration link'),
      https('video', 'Seminar video link'),
      list('documents', 'Supporting materials', 'documentLink'),
      gallery,
      featured,
      order,
      ...seo,
    ],
    'title',
    'place',
    'gallery.0.image',
  ),
  record(
    'outreach',
    'Outreach location',
    EarthGlobeIcon,
    [
      line('name', 'Country or region'),
      line('region', 'Continent or broader region'),
      paragraph('summary', 'Verified activity or location details'),
      defineField({
        name: 'latitude',
        title: 'Latitude',
        description: 'North is positive. Use a representative point for a country.',
        type: 'number',
        validation: (r) => r.required().min(-65).max(85),
      }),
      defineField({
        name: 'longitude',
        title: 'Longitude',
        description: 'East is positive, west is negative.',
        type: 'number',
        validation: (r) => r.required().min(-180).max(180),
      }),
      event,
      gallery,
      order,
    ],
    'name',
    'region',
    'gallery.0.image',
  ),
  record(
    'testimonial',
    'Testimonial',
    CommentIcon,
    [
      line('name', 'Approved name', 100, 'Use Anonymous when attribution is not authorized.'),
      line('role', 'Role or affiliation', 180, '', false),
      paragraph('quote', 'Exact approved quotation', true, 3500),
      {
        ...paragraph('excerpt', 'Optional homepage excerpt', false, 600),
        validation: (r) =>
          r.custom(
            (v, c) =>
              !v ||
              (c.parent as { quote: string }).quote?.includes(String(v)) ||
              'Copy an exact excerpt from the quotation.',
          ),
      },
      event,
      featured,
      order,
    ],
    'name',
    'quote',
  ),
  record(
    'settings',
    'Website Settings',
    CogIcon,
    [
      defineField({
        name: 'contact',
        title: 'Contact information',
        type: 'object',
        validation: (r) => r.required(),
        fields: [
          line('church', 'Headquarters name'),
          line('address', 'Full postal address', 210),
          defineField({
            name: 'email',
            title: 'Public email',
            type: 'string',
            validation: (r) =>
              r.custom((v) => !v || z.email().safeParse(v).success || 'Enter a valid email address.'),
          }),
          line('phone', 'Public telephone', 40, '', false),
          list('socials', 'Social media profiles', 'socialLink'),
        ],
      }),
      list(
        'navigation',
        'Main navigation',
        'navItem',
        'Keep labels short. Drag items to change the menu.',
        1,
        7,
      ),
      defineField({
        name: 'action',
        title: 'Header button',
        type: 'actionLink',
        validation: (r) =>
          r
            .required()
            .custom(
              (button) =>
                ((button as { label?: string })?.label?.length ?? 0) <= 16 ||
                'Use 16 characters or fewer for the header button.',
            ),
      }),
      paragraph('footer', 'Footer introduction', true, 300),
      photo('previewImage', 'Social sharing image'),
      {
        ...list(
          'pageInfo',
          'Page headings and SEO',
          'pageInfo',
          'Choose a page, then edit its title and description.',
          11,
          11,
        ),
        options: { disableActions: ['add', 'remove', 'duplicate'] },
      },
      list('involved', 'Get Involved page', 'infoBlock'),
      list('privacy', 'Privacy policy', 'infoBlock'),
    ],
    'contact.church',
    'contact.address',
  ),
]
