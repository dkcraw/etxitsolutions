"use client"

import { useEffect, useRef } from "react"

/** The business card, tilted, easing flat as you scroll and lifting toward the pointer on hover. */
export function CardTilt() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const p = Math.min(1, Math.max(0, window.scrollY / 500))
      el.style.setProperty("--scroll-tilt", String(1 - p))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5))
      el.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5))
    }
    const onLeave = () => {
      el.style.setProperty("--px", "0")
      el.style.setProperty("--py", "0")
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    el.addEventListener("pointermove", onMove)
    el.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("scroll", onScroll)
      el.removeEventListener("pointermove", onMove)
      el.removeEventListener("pointerleave", onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="card-b-stage rise rise-2" aria-hidden="true">
      <div ref={ref} className="card-b">
        <img src="/brand/logo-reverse.svg" alt="" width={260} height={136} className="card-b-logo" />
      </div>
    </div>
  )
}
