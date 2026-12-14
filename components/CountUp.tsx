'use client'

import { useEffect, useRef, useState } from 'react'

/*
 * Counts up to a value like "500+" when it scrolls into view.
 * The server renders the final value (so search engines and no-JS visitors see the real number).
 */
export default function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const m = /^(\D*)(\d[\d,]*)(.*)$/.exec(value)
  const [text, setText] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!m) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const [, pre, num, post] = m
    const target = parseInt(num.replace(/,/g, ''), 10)
    const comma = num.includes(',')
    const fmt = (v: number) => pre + (comma ? v.toLocaleString('en') : String(v)) + post
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / duration)
        setText(fmt(Math.round(target * (1 - Math.pow(1 - p, 3)))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      setText(fmt(0))
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration])

  return <span ref={ref}>{text}</span>
}
