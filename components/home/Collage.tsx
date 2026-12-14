import Link from 'next/link'
import Image from 'next/image'
import Reveal from '@/components/Reveal'
import { photos } from '@/lib/photos'
import type { Settings } from '@/lib/settings'

export default function Collage({ settings }: { settings: Settings }) {
  const { collageMain: a, collagePledge: b, collageFacil: c } = photos
  return (
    <section className="collage-section" id="about">
      <div className="wrap collage-grid">
        <Reveal className="collage">
          <div className="accent-strip"></div>
          <Image className="c1" src={a.src} alt={a.alt} width={1080} height={810} sizes="(max-width: 960px) 60vw, 400px" style={{ objectPosition: a.pos }} />
          <Image className="c2" src={b.src} alt={b.alt} width={1080} height={810} sizes="(max-width: 960px) 46vw, 320px" style={{ objectPosition: b.pos }} />
          <Image className="c3" src={c.src} alt={c.alt} width={810} height={1080} sizes="(max-width: 960px) 34vw, 240px" style={{ objectPosition: c.pos }} />
        </Reveal>
        <Reveal delay={120} className="collage-text">
          <span className="tag">Our story</span>
          <h2>What have we done with your support so far?</h2>
          <p>Since our first workshop in February 2026, Ecolara has reached {settings.studentsReached} students across Osogbo, delivering structured climate education on plastic waste, environmental health, and the 3Rs, in partnership with organizations like Kits on Earth.</p>
          <p>Every session runs on a pre and post-assessment model, so we know, not guess, whether students actually understood more by the end.</p>
          <div className="btn-row">
            <Link href="/about" className="btn btn-ghost">Read our full story</Link>
            <Link href="/donate" className="btn btn-primary">Donate now</Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
