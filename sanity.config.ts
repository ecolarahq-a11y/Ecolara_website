import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './sanity/schemas'
import { structure } from './sanity/structure'

export default defineConfig({
  name: 'ecolara',
  title: 'Ecolara Panel',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'missing',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  basePath: '/studio',
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    // Site settings is a single page, so hide it from the "Create new" menu.
    templates: (prev) => prev.filter((t) => t.schemaType !== 'siteSettings'),
  },
  document: {
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === 'global' ? prev.filter((o) => o.templateId !== 'siteSettings') : prev,
    actions: (prev, { schemaType }) =>
      schemaType === 'siteSettings' ? prev.filter((a) => !['unpublish', 'delete', 'duplicate'].includes(a.action as string)) : prev,
  },
})
