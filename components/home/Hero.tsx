import Link from 'next/link'
import Image from 'next/image'
import { photos } from '@/lib/photos'
import type { Settings } from '@/lib/settings'

export default function Hero({ settings }: { settings: Settings }) {
  return (
    <section className="hero">
      <div className="hero-bg-shape"></div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow-badge"><span className="dot"></span>Osogbo, Osun State, Nigeria</span>
          <h1>Climate action, made something young Nigerians actually want to do.</h1>
          <p className="lead">Ecolara combines school outreach, community action, and a gamified digital platform to turn climate education into daily habits, not one-off lectures.</p>
          <div className="hero-ctas">
            <Link href="/get-involved" className="btn btn-amber">Volunteer with us</Link>
            <Link href="/programs" className="btn btn-ghost">See our programmes</Link>
          </div>
        </div>
        <div className="hero-map-wrap">
          <div className="splash splash-amber"></div>
          <div className="splash splash-green"></div>
          <div className="splash splash-green-2"></div>
          <div className="map-photo">
            <Image
              src={photos.ogidanSign.src}
              alt={photos.ogidanSign.alt + ', shown masked in the shape of Nigeria'}
              fill
              priority
              sizes="(max-width: 960px) 90vw, 560px"
              style={{ objectFit: 'cover', objectPosition: '50% 60%' }}
            />
          </div>
          <div className="float-tape">Green Health Workshop</div>
          <div className="float-card float-card-stat">
            <div className="n">{settings.studentsReached}</div>
            <div className="l">students reached<br />across Osun State</div>
          </div>
        </div>
      </div>
    </section>
  )
}
