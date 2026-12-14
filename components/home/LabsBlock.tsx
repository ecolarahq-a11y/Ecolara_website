import Link from 'next/link'
import Image from 'next/image'
import Reveal from '@/components/Reveal'

export default function LabsBlock() {
  return (
    <section className="labs" id="labs">
      <div className="blob"></div>
      <div className="wrap labs-grid">
        <Reveal>
          <span className="tag">Ecolara Labs</span>
          <h2>The app we&rsquo;re building, so learning never stops at the classroom door.</h2>
          <p>A gamified platform where students keep learning after the workshop ends, complete eco missions, and earn recognition for real environmental action.</p>
          <ul className="labs-feature-list">
            <li><span className="dot"></span>Daily climate lessons and quizzes</li>
            <li><span className="dot"></span>An AI mentor for questions along the way</li>
            <li><span className="dot"></span>EcoPoints for verified environmental actions</li>
            <li><span className="dot"></span>Streaks, levels, and community leaderboards</li>
          </ul>
          <Link href="/labs/app" className="btn btn-amber">Join the waitlist</Link>
        </Reveal>
        <Reveal delay={120} className="phone-wrap">
          <div className="phone" aria-label="Preview of the Ecolara app, currently in pilot testing">
            <div className="phone-notch"></div>
            <div className="phone-screen">
              <Image src="/images/ecolara-logo.png" alt="" width={56} height={56} />
              <p className="phone-title">Ecolara</p>
              <span className="phone-pill">In pilot testing</span>
              <ul>
                <li>Daily lessons</li>
                <li>Eco missions</li>
                <li>EcoPoints</li>
                <li>Streaks</li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
