"use client"

import { useEffect, useRef } from "react"
import { Reveal } from "@/components/reveal"
import { ABOUT } from "@/lib/home-content"

/** The statement lights up word by word as it scrolls through the viewport. */
export function AboutSection() {
  const ref = useRef<HTMLParagraphElement>(null)
  const words = ABOUT.text.split(" ")

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--lit", String(words.length))
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55)))
      el.style.setProperty("--lit", String(Math.round(p * words.length)))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [words.length])

  return (
    <section id="about" className="section about-c">
      <div className="wrap">
        <Reveal>
          <h2 className="t-h2 max-w-xl">{ABOUT.title}</h2>
        </Reveal>
        <p ref={ref} className="about-c-statement">
          {words.map((word, i) => (
            <span key={i} style={{ ["--i" as string]: i }}>
              {word}{" "}
            </span>
          ))}
        </p>
        <ul className="about-c-features">
          {ABOUT.features.map((feature, index) => (
            <li key={feature}>
              <Reveal delay={index * 70}>{feature}</Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
