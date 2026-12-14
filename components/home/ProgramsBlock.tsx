import Link from 'next/link'
import Reveal from '@/components/Reveal'
import { programs } from '@/lib/programs'

export default function ProgramsBlock() {
  return (
    <section className="programs" id="programs">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="tag">What we do</span>
          <h2>Six programmes, one goal</h2>
          <p>Every programme is built to make climate action accessible, whether in a classroom or a community cleanup.</p>
        </Reveal>
        <div className="program-grid">
          {programs.map((p, k) => (
            <Reveal key={p.slug} delay={(k % 3) * 90}>
              <Link href={`/programs/${p.slug}`} className="program-card">
                <div className="icon-glyph">{String(k + 1).padStart(2, '0')}</div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
