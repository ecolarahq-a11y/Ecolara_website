import { defineType, defineField } from 'sanity'

/*
 * HOW THIS FILE WORKS (plain version)
 * Each block below is one "content type" in the Ecolara Panel (/studio).
 * Whatever an editor types into these fields is what the website shows.
 * The `description` lines are the grey help text editors see inside the panel,
 * so each one says exactly WHERE on the website that content appears.
 */

const base = [
  defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
  defineField({
    name: 'slug',
    title: 'Web address (slug)',
    description: 'Click Generate. This becomes the end of the page link.',
    type: 'slug',
    options: { source: 'title' },
    validation: (r) => r.required(),
  }),
  defineField({
    name: 'summary',
    description: 'One or two sentences. Shown on cards and in link previews.',
    type: 'text',
    rows: 3,
    validation: (r) => r.max(240).warning('Keep it under about 240 characters so cards stay tidy.'),
  }),
  defineField({
    name: 'cover',
    title: 'Cover photo',
    description: 'Shown on cards and at the top of the page.',
    type: 'image',
    options: { hotspot: true },
  }),
  defineField({ name: 'publishedAt', title: 'Publish date', type: 'datetime', initialValue: () => new Date().toISOString() }),
]

const body = defineField({ name: 'body', title: 'Body text', type: 'array', of: [{ type: 'block' }, { type: 'image' }] })
const file = defineField({ name: 'file', title: 'PDF or downloadable file', type: 'file' })

const make = (name: string, title: string, description: string, extra: any[] = []) =>
  defineType({
    name,
    title,
    description,
    type: 'document',
    fields: [...base, ...extra],
    preview: { select: { title: 'title', media: 'cover' } },
  })

export const schemaTypes = [
  make('post', 'Blog post', 'Appears on: Insights > Blog, and in the latest-posts strip on the home page.', [body]),

  make('report', 'Research report or paper', 'Appears on: Insights > Research, and in the latest-posts strip on the home page.', [
    defineField({ name: 'kind', title: 'Type', type: 'string', options: { list: ['Report', 'Paper', 'Brief'] } }),
    body,
    file,
  ]),

  make(
    'outreachReport',
    'Outreach report (one per school)',
    'Appears on: Impact page, and as a photo-slideshow card in "Stories from the field" on the home page. Make ONE report per school. Never combine schools.',
    [
      defineField({ name: 'school', title: 'School name', type: 'string' }),
      defineField({ name: 'date', title: 'Date of the outreach', type: 'date' }),
      defineField({
        name: 'studentsReached',
        title: 'Students reached at this school',
        type: 'number',
        validation: (r) => r.min(0).integer(),
      }),
      defineField({
        name: 'gallery',
        title: 'Photo gallery',
        description:
          'Drag in as many photos as you like (about 30 is ideal). The FIRST 4 photos also play as the slideshow on the home page, so put the best ones first. Only upload photos the school has given written consent for.',
        type: 'array',
        of: [{ type: 'image', options: { hotspot: true }, fields: [{ name: 'caption', title: 'Caption (also used as the image description)', type: 'string' }] }],
        options: { layout: 'grid' },
      }),
      body,
      file,
    ]
  ),

  make('book', 'Book', 'Appears on: Insights > Books.', [defineField({ name: 'buyUrl', title: 'Link to get a copy', type: 'url' }), body, file]),

  make('comic', 'Comic issue', 'Appears on: Insights > Comics, and in the latest-posts strip on the home page.', [
    defineField({ name: 'issueNumber', title: 'Issue number', type: 'number' }),
    defineField({ name: 'pages', title: 'Pages in reading order', type: 'array', of: [{ type: 'image' }] }),
    file,
  ]),

  make('release', 'New release', 'Appears on: Insights > New releases (toolkits, card games, activity books, merch).', [
    defineField({ name: 'kind', title: 'Type', type: 'string', options: { list: ['Card game', 'Toolkit', 'Activity book', 'Merch', 'Other'] } }),
    defineField({ name: 'link', title: 'Link', type: 'url' }),
    body,
    file,
  ]),

  make('game', 'Game', 'Appears on: Labs > Games. A game is a listing here plus a build folder in the code (public/games/<slug>).', [
    defineField({
      name: 'mode',
      title: 'Where does the game run?',
      type: 'string',
      options: {
        list: [
          { title: 'Hosted by Ecolara (build lives in /public/games/<slug>)', value: 'hosted' },
          { title: 'External URL', value: 'external' },
        ],
      },
      initialValue: 'hosted',
    }),
    defineField({ name: 'playUrl', title: 'Play link', type: 'url', hidden: ({ document }: any) => document?.mode !== 'external' }),
    defineField({ name: 'instructions', title: 'How to play (one short line)', type: 'text', rows: 3 }),
  ]),

  defineType({
    name: 'siteSettings',
    title: 'Site settings',
    description: 'The numbers, contact details and social links used across the whole website. Edit once, updates everywhere.',
    type: 'document',
    fields: [
      defineField({
        name: 'studentsReached',
        title: 'Total students reached',
        description: 'Shown in the home page hero, the impact section and the About page. Example: 500+',
        type: 'string',
        initialValue: '500+',
      }),
      defineField({ name: 'schoolsEngaged', title: 'Schools engaged', description: 'Home page impact section. Example: 3', type: 'string', initialValue: '3' }),
      defineField({ name: 'firstWorkshop', title: 'Year of first workshop', description: 'Home page impact section. Example: 2026', type: 'string', initialValue: '2026' }),
      defineField({ name: 'partnersCount', title: 'Active outreach partners', description: 'Home page impact section. Example: 1', type: 'string', initialValue: '1' }),
      defineField({ name: 'email', title: 'Contact email', description: 'Shown in the footer and on the Contact page.', type: 'string', initialValue: 'hello@ecolara.online' }),
      defineField({ name: 'phone', title: 'Phone number', description: 'Shown in the footer. Include the country code.', type: 'string', initialValue: '+234 708 240 2238' }),
      defineField({ name: 'location', title: 'Location line', type: 'string', initialValue: 'Osogbo, Osun State' }),
      defineField({ name: 'instagram', title: 'Instagram link', description: 'Paste the full link. Leave empty to hide the icon.', type: 'url' }),
      defineField({ name: 'linkedin', title: 'LinkedIn link', type: 'url' }),
      defineField({ name: 'x', title: 'X (Twitter) link', type: 'url' }),
      defineField({ name: 'tiktok', title: 'TikTok link', type: 'url' }),
    ],
    preview: { prepare: () => ({ title: 'Site settings' }) },
  }),
]
