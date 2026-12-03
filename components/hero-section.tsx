import { ArrowRight } from "lucide-react"
import { CardTilt } from "@/components/card-tilt"
import { HERO } from "@/lib/home-content"

export function HeroSection() {
  return (
    <section id="home" className="hero-b">
      <div className="wrap hero-b-grid">
        <div>
          <h1 className="t-h1 rise">{HERO.title}</h1>
          <p className="t-lead muted hero-b-lead rise rise-1">{HERO.lead}</p>
          <div className="hero-b-actions rise rise-2">
            <a href="#contact" className="btn btn-lg btn-primary">
              Schedule a consultation
              <ArrowRight className="arrow w-4 h-4" />
            </a>
            <a href="tel:+19366745440" className="btn btn-lg btn-ghost">
              936-674-5440
            </a>
          </div>
        </div>
        <CardTilt />
      </div>
    </section>
  )
}
