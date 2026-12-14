import Link from 'next/link'
import Reveal from '@/components/Reveal'
import StoryCarousel from '@/components/StoryCarousel'
import type { StoryData } from '@/lib/photos'

// Rule: every outreach report is its own card. Never merge schools.
export default function Stories({ stories }: { stories: StoryData[] }) {
  return (
    <section className="stories">
      <div className="wrap">
        <Reveal className="stories-head">
          <div>
            <span className="tag" style={{ color: 'var(--green-leaf)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Stories from the field</span>
            <h2>What students are learning and doing</h2>
          </div>
          <Link href="/impact" className="btn btn-ghost">Read more stories</Link>
        </Reveal>
        <div className="story-grid">
          {stories.map((s, k) => (
            <Reveal key={s.href + s.title} delay={k * 110} className="story-card">
              <div className="story-photo">
                <StoryCarousel slides={s.slides} label={s.title} startDelay={k * 1400} />
              </div>
              <div className="story-body">
                {s.meta && <span className="story-meta">{s.meta}</span>}
                <h3>{s.title}</h3>
                {s.blurb && <p>{s.blurb}</p>}
                <Link href={s.href}>Read the story <span aria-hidden="true">→</span></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
