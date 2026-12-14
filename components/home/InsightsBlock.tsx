import Link from 'next/link'
import Image from 'next/image'
import Reveal from '@/components/Reveal'
import type { InsightItem } from '@/lib/home'

export default function InsightsBlock({ items }: { items: InsightItem[] }) {
  if (!items.length) return null // nothing published yet: hide the section rather than show empty cards
  return (
    <section className="insights" id="insights">
      <div className="wrap">
        <Reveal className="insights-head">
          <div>
            <span className="tag" style={{ color: 'var(--green-leaf)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Ecolara Insights</span>
            <h2>Research, reports, and stories</h2>
          </div>
          <Link href="/insights" className="btn btn-ghost">Explore Insights</Link>
        </Reveal>
        <div className="post-grid">
          {items.map((p, k) => (
            <Reveal key={p.href + p.title} delay={k * 100}>
              <Link href={p.href} className="post-card">
                <div className="post-thumb">
                  {p.cover ? <Image src={p.cover} alt="" fill sizes="(max-width: 960px) 100vw, 380px" style={{ objectFit: 'cover' }} unoptimized /> : p.thumbLabel}
                </div>
                <div className="post-body">
                  <span className="post-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  {p.summary && <p>{p.summary}</p>}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
