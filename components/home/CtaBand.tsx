import Link from 'next/link'
import Reveal from '@/components/Reveal'
import { volunteerUrl } from '@/lib/links'

export default function CtaBand() {
  return (
    <section className="cta-band" id="get-involved">
      <div className="blob"></div>
      <Reveal className="wrap">
        <h2>Climate action needs more hands.</h2>
        <p>Whether you can teach a session, join an outreach, or support the work with a donation, there&rsquo;s a place for you at Ecolara.</p>
        <div className="cta-actions">
          <a href={volunteerUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">Volunteer with us</a>
          <Link href="/donate" className="btn btn-amber">Donate</Link>
        </div>
      </Reveal>
    </section>
  )
}
