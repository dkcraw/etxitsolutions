import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SERVICES, SERVICES_HEADING } from "@/lib/home-content"

export function ServicesSection() {
  return (
    <section id="services" className="section svc-b">
      <div className="wrap">
        <Reveal>
          <h2 className="t-h2 max-w-xl">{SERVICES_HEADING}</h2>
        </Reveal>
        <ul className="svc-b-list">
          {SERVICES.map((service, index) => (
            <li key={service.title}>
              <Reveal delay={index * 50}>
                <Link href={service.href} className="svc-b-row group">
                  <h3 className="t-h3 svc-b-title">{service.title}</h3>
                  <p className="t-card muted svc-b-text">{service.text}</p>
                  <span className="svc-b-arrow" aria-hidden="true">
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
