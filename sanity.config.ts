'use client'
import { defineConfig } from 'sanity'
import { structureTool, type StructureResolver } from 'sanity/structure'
import { types } from './studio/schema'
import { Media, Preview, Import } from './studio/tools'
import { projectId, dataset } from './lib/sanity'
import ImageIcon from '@sanity/icons/Image'
import { Eye as EyeIcon } from 'lucide-react'
const singletons = ['homepage', 'about', 'reflections', 'settings']
const structure: StructureResolver = (S) => {
  const page = (id: string, label: string) =>
    S.documentTypeListItem(id)
      .title(label)
      .child(S.document().schemaType(id).documentId(id).title(label))
  return S.list()
    .title('PIETAS Teachings')
    .items([
      page('homepage', 'Homepage'),
      page('about', 'About the Ministry'),
      S.divider(),
      S.documentTypeListItem('teaching').title('Teachings'),
      page('reflections', 'Reflections'),
      S.documentTypeListItem('seminar').title('Events'),
      S.documentTypeListItem('outreach').title('Outreaches'),
      S.documentTypeListItem('testimonial').title('Testimonials'),
      S.divider(),
      S.listItem()
        .id('media')
        .title('Media Library')
        .icon(ImageIcon)
        .child(S.component(Media).title('Media Library')),
      page('settings', 'Website Settings'),
    ])
}
export default defineConfig({
  name: 'pietas',
  title: 'PIETAS Teachings',
  releases: { enabled: false },
  basePath: '/studio',
  projectId: projectId || 'unconfigured',
  dataset,
  plugins: [structureTool({ title: 'Content', structure })],
  tools: (prev, ctx) => [
    ...prev,
    { name: 'preview', title: 'Preview', component: Preview, icon: EyeIcon },
    { name: 'media', title: 'Media Library', component: Media, icon: ImageIcon },
    ...(ctx.currentUser?.roles.some((r) => r.name === 'administrator')
      ? [{ name: 'import', title: 'Initial setup', component: Import }]
      : []),
  ],
  schema: { types, templates: (prev) => prev.filter((t) => !singletons.includes(t.schemaType)) },
  document: {
    actions: (prev, { schemaType }) =>
      singletons.includes(schemaType)
        ? prev.filter((action) => !['unpublish', 'delete', 'duplicate'].includes(action.action || ''))
        : prev,
  },
})
