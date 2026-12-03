"use client"

import { useEffect, useRef } from "react"
import { ArrowRight } from "lucide-react"
import { HERO } from "@/lib/home-content"

const layers = [
  { src: "/brand/forest-row1.webp", speed: 0.12 },
  { src: "/brand/forest-row2.webp", speed: 0.24 },
  { src: "/brand/forest-row3.webp", speed: 0.4 },
]

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf = 0
    let px = 0
    const update = () => {
      raf = 0
      el.style.setProperty("--sy", String(Math.min(window.scrollY, window.innerHeight)))
      el.style.setProperty("--mx", String(px))
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const onMove = (e: PointerEvent) => {
      px = e.clientX / window.innerWidth - 0.5
      queue()
    }
    update()
    window.addEventListener("scroll", queue, { passive: true })
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("scroll", queue)
      window.removeEventListener("pointermove", onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="home" ref={ref} className="hero-c">
      <div className="hero-c-layers" aria-hidden="true">
        {layers.map((layer, i) => (
          <div
            key={layer.src}
            className="hero-c-layer"
            style={{ backgroundImage: `url(${layer.src})`, ["--speed" as string]: layer.speed, ["--depth" as string]: i + 1 }}
          />
        ))}
      </div>
      <div className="wrap hero-c-inner">
        <h1 className="t-h1 rise">{HERO.title}</h1>
        <p className="t-lead hero-c-lead rise rise-1">{HERO.lead}</p>
        <div className="hero-c-actions rise rise-2">
          <a href="#contact" className="btn btn-lg btn-primary">
            Schedule a consultation
            <ArrowRight className="arrow w-4 h-4" />
          </a>
          <a href="tel:+19366745440" className="btn btn-lg btn-ghost">
            936-674-5440
          </a>
        </div>
      </div>
    </section>
  )
}
