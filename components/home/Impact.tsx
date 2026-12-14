import Reveal from '@/components/Reveal'
import CountUp from '@/components/CountUp'
import type { Settings } from '@/lib/settings'

export default function Impact({ settings }: { settings: Settings }) {
  const stats: [string, string, boolean][] = [
    [settings.studentsReached, 'Students reached', true],
    [settings.schoolsEngaged, 'Schools engaged so far', true],
    [settings.firstWorkshop, 'First workshop delivered', false],
    [settings.partnersCount, 'Active outreach partner (Kits on Earth)', true],
  ]
  return (
    <section className="impact">
      <div className="blob blob-a"></div>
      <div className="wrap impact-grid">
        <Reveal className="impact-text">
          <span className="tag">Where we work</span>
          <h2>We go where the classrooms are, not where the cameras are.</h2>
          <p>
            Ecolara&rsquo;s work is rooted in Osun State, in public schools and communities that formal climate
            education rarely reaches. Every number below comes from a session we actually ran.
          </p>
          <div className="impact-stats">
            {stats.map(([v, l, animate]) => (
              <div className="impact-stat" key={l}>
                <div className="n">{animate ? <CountUp value={v} /> : v}</div>
                <div className="l">{l}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="map-panel">
          <svg className="map-ring" viewBox="0 0 200 200" fill="none" aria-hidden="true">
            <circle cx="100" cy="100" r="88" stroke="#43A047" strokeWidth="1" strokeDasharray="3 4" opacity="0.5" />
          </svg>
          <div className="impact-nigeria-map" role="img" aria-label="Map of Nigeria with our outreach locations in Osun State"></div>
          <div className="pin" style={{ top: '44%', left: '47%' }}></div>
          <div className="pin" style={{ top: '52%', left: '56%' }}></div>
          <div className="pin" style={{ top: '58%', left: '44%' }}></div>
        </Reveal>
      </div>
    </section>
  )
}
