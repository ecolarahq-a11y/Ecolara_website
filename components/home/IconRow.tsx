import Reveal from '@/components/Reveal'

const items = [
  ['01', 'School Outreach', 'Interactive workshops taken directly into classrooms.'],
  ['02', 'Community Action', 'Cleanups, tree planting, and local campaigns.'],
  ['03', 'Ecolara Labs', 'A gamified app where learning continues daily.'],
  ['04', 'Real Impact Data', 'Pre and post assessments on every programme.'],
]

export default function IconRow() {
  return (
    <section className="icon-row">
      <div className="wrap icon-grid">
        {items.map(([n, t, d], k) => (
          <Reveal key={n} delay={k * 90} className="icon-item">
            <div className="icon-glyph">{n}</div>
            <h3>{t}</h3>
            <p>{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
