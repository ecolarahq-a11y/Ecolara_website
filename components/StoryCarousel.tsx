'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

export type Slide = { src: string; alt: string; pos?: string }

const MAX_SLIDES = 4

/*
 * Photo slideshow used on the home page story cards. Shows at most 4 photos.
 * - Auto-advances slowly; pauses on hover, focus, when off screen, when the tab is hidden,
 *   and never auto-plays for people who have "reduce motion" turned on.
 * - Has a visible Pause button, arrow buttons, dots, keyboard arrows and touch swipe.
 */
export default function StoryCarousel({
  slides,
  label,
  startDelay = 0,
  interval = 5500,
}: {
  slides: Slide[]
  label: string
  startDelay?: number
  interval?: number
}) {
  const items = slides.slice(0, MAX_SLIDES)
  const n = items.length
  const [i, setI] = useState(0)
  const [hover, setHover] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(true) // assume reduced until we know, so nothing moves on first paint
  const [tabHidden, setTabHidden] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  const drag = useRef<number | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onMq = () => setReduced(mq.matches)
    const onVis = () => setTabHidden(document.hidden)
    mq.addEventListener('change', onMq)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      mq.removeEventListener('change', onMq)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  useEffect(() => {
    const el = root.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const playing = n > 1 && !userPaused && !hover && !reduced && !tabHidden && visible

  useEffect(() => {
    if (!playing) return
    const wait = first.current ? interval + startDelay : interval
    const t = setTimeout(() => {
      first.current = false
      setI((v) => (v + 1) % n)
    }, wait)
    return () => clearTimeout(t)
  }, [playing, i, n, interval, startDelay])

  const go = (k: number) => setI(((k % n) + n) % n)

  if (n === 0) {
    return <div className="sc sc-empty">Photos coming soon</div>
  }

  return (
    <div
      ref={root}
      className="sc"
      role="group"
      aria-roledescription="carousel"
      aria-label={`${label} photos`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(i + 1)
        if (e.key === 'ArrowLeft') go(i - 1)
      }}
      onPointerDown={(e) => { drag.current = e.clientX }}
      onPointerUp={(e) => {
        if (drag.current === null) return
        const dx = e.clientX - drag.current
        drag.current = null
        if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1)
      }}
      onPointerCancel={() => { drag.current = null }}
    >
      <div className="sc-track" style={{ transform: `translateX(-${i * 100}%)` }} aria-live={playing ? 'off' : 'polite'}>
        {items.map((s, k) => (
          <div
            key={s.src + k}
            className="sc-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${k + 1} of ${n}`}
            aria-hidden={k !== i}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="(max-width: 960px) 100vw, 380px"
              style={{ objectFit: 'cover', objectPosition: s.pos || '50% 50%' }}
              draggable={false}
              unoptimized={s.src.startsWith('http')} // Sanity's own CDN already resizes
            />
          </div>
        ))}
      </div>

      {n > 1 && (
        <>
          <button type="button" className="sc-btn sc-prev" aria-label="Previous photo" onClick={() => go(i - 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" className="sc-btn sc-next" aria-label="Next photo" onClick={() => go(i + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>

          <div className="sc-bar">
            <div className="sc-dots">
              {items.map((_, k) => (
                <button
                  key={k}
                  type="button"
                  className={'sc-dot' + (k === i ? ' on' : '')}
                  aria-label={`Show photo ${k + 1} of ${n}`}
                  aria-current={k === i}
                  onClick={() => go(k)}
                />
              ))}
            </div>
            {!reduced && (
              <button
                type="button"
                className="sc-pause"
                aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
                onClick={() => setUserPaused((v) => !v)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {userPaused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
                </svg>
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
