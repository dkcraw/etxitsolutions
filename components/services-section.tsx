"use client"

import Link from "next/link"
import type React from "react"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SERVICES, SERVICES_HEADING } from "@/lib/home-content"

function spotlight(e: React.PointerEvent<HTMLAnchorElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`)
}

export function ServicesSection() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="t-h2 max-w-2xl">{SERVICES_HEADING}</h2>
        </Reveal>
        <div className="bento-c">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 60} className={`bento-c-cell bento-c-${index + 1}`}>
              <Link href={service.href} className="bento-c-card group" onPointerMove={spotlight}>
                <service.icon className="bento-c-icon w-6 h-6" />
                <div className="bento-c-body">
                  <h3 className="t-h3">{service.title}</h3>
                  <p className="t-card muted mt-2">{service.text}</p>
                  <span className="link-arrow mt-5">
                    {service.cta}
                    <ArrowRight className="arrow w-4 h-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
