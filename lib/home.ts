import { q, img, hasSanity } from './sanity'
import { staticStories, type StoryData, type Photo } from './photos'

/* ---------- Stories from the field (Sanity type: outreachReport) ---------- */
export async function getStories(): Promise<StoryData[]> {
  const rows: any[] = await q(
    `*[_type=="outreachReport" && defined(slug.current)]|order(publishedAt desc)[0...3]{
      title, school, summary, "slug": slug.current, studentsReached, cover,
      "gallery": gallery[0...4]
    }`
  )
  if (!rows?.length) return staticStories

  return rows.map((r) => {
    const name = r.school || r.title
    const fromGallery: Photo[] = (r.gallery || [])
      .map((g: any) => {
        const src = img(g)?.width(900).height(675).fit('crop').auto('format').url()
        return src ? { src, alt: g.caption || `${name} outreach photo` } : null
      })
      .filter(Boolean)
    const cover = r.cover ? img(r.cover)?.width(900).height(675).fit('crop').auto('format').url() : null
    const slides: Photo[] = fromGallery.length ? fromGallery : cover ? [{ src: cover, alt: `${name} outreach` }] : []
    return {
      title: r.title,
      blurb: r.summary || '',
      href: `/impact/${r.slug}`,
      meta: r.studentsReached ? `${r.studentsReached.toLocaleString('en')} students reached` : undefined,
      slides,
    }
  })
}

/* ---------- Latest from Insights (Sanity types: post, report, comic) ---------- */
export type InsightItem = { tag: string; title: string; summary?: string; href: string; cover?: string; thumbLabel?: string }

const sample: InsightItem[] = [
  { tag: 'Outreach', thumbLabel: 'Field notes', title: 'What 500+ students taught us about climate literacy', summary: 'Early results from our pre and post-session assessments.', href: '/insights/blog' },
  { tag: 'Report', thumbLabel: 'Research', title: 'Why gamification works for climate education', summary: "The thinking behind Ecolara's learn, act, earn model.", href: '/insights/research' },
  { tag: 'Ecolara Comics', thumbLabel: 'Comics', title: 'Guardians of the Green Future, Issue 1', summary: 'Our first environmental comic for young readers.', href: '/insights/comics' },
]

const routes: Record<string, { base: string; tag: (r: any) => string }> = {
  post: { base: '/insights/blog', tag: () => 'Blog' },
  report: { base: '/insights/research', tag: (r) => r.kind || 'Report' },
  comic: { base: '/insights/comics', tag: () => 'Ecolara Comics' },
}

export async function getInsights(): Promise<InsightItem[]> {
  // No Sanity connected yet (local preview): show sample cards so the layout is visible.
  if (!hasSanity) return sample
  const rows: any[] = await q(
    `*[_type in ["post","report","comic"] && defined(slug.current)]|order(publishedAt desc)[0...3]{
      _type, title, summary, kind, "slug": slug.current, cover
    }`
  )
  // Sanity connected but nothing published yet: return nothing and the home page hides this section.
  return (rows || []).map((r) => ({
    tag: routes[r._type].tag(r),
    title: r.title,
    summary: r.summary,
    href: `${routes[r._type].base}/${r.slug}`,
    cover: r.cover ? img(r.cover)?.width(720).height(300).fit('crop').auto('format').url() : undefined,
  }))
}
