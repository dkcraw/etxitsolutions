import { ArrowRight } from "lucide-react"
import { HERO } from "@/lib/home-content"

export function HeroSection() {
  return (
    <section id="home" className="hero-a">
      <div className="hero-a-forest" aria-hidden="true" />
      <div className="wrap hero-a-inner">
        <h1 className="t-h1 rise">{HERO.title}</h1>
        <p className="t-lead hero-a-lead rise rise-1">{HERO.lead}</p>
        <div className="hero-a-actions rise rise-2">
          <a href="#contact" className="btn btn-lg btn-light">
            Schedule a consultation
            <ArrowRight className="arrow w-4 h-4" />
          </a>
          <a href="tel:+19366745440" className="hero-a-call">
            or call 936-674-5440
          </a>
        </div>
      </div>
    </section>
  )
}
