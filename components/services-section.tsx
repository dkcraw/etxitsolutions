import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SERVICES, SERVICES_HEADING } from "@/lib/home-content"

export function ServicesSection() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="t-h2 max-w-2xl">{SERVICES_HEADING}</h2>
        </Reveal>

        <div className="svc-a-grid">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 60} className={index === 0 ? "svc-a-feature-wrap" : ""}>
              <Link href={service.href} className={`svc-a-card group ${index === 0 ? "svc-a-feature" : ""}`}>
                <span className="svc-a-icon">
                  <service.icon className="w-5 h-5" />
                </span>
                <h3 className="t-h3">{service.title}</h3>
                <p className="t-card svc-a-text">{service.text}</p>
                <span className="link-arrow svc-a-link">
                  {service.cta}
                  <ArrowRight className="arrow w-4 h-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
