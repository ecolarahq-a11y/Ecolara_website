import type { StructureResolver } from 'sanity/structure'

/*
 * This controls the LEFT SIDEBAR of the Ecolara Panel.
 * - "Site settings" is a single page (not a list), so nobody can create a second copy by mistake.
 * - Everything else is grouped the way the website is grouped.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Ecolara Panel')
    .items([
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Site settings')),
      S.divider(),
      S.documentTypeListItem('outreachReport').title('Outreach reports (Impact)'),
      S.divider(),
      S.listItem()
        .title('Insights')
        .child(
          S.list()
            .title('Insights')
            .items([
              S.documentTypeListItem('post').title('Blog posts'),
              S.documentTypeListItem('report').title('Research and papers'),
              S.documentTypeListItem('book').title('Books'),
              S.documentTypeListItem('comic').title('Comics'),
              S.documentTypeListItem('release').title('New releases'),
            ])
        ),
      S.documentTypeListItem('game').title('Labs: Games'),
    ])
