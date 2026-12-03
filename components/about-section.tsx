import { Check } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { ABOUT } from "@/lib/home-content"

export function AboutSection() {
  return (
    <section id="about" className="section about-a">
      <div className="wrap about-a-grid">
        <Reveal>
          <h2 className="t-h2">{ABOUT.title}</h2>
          <p className="t-body muted mt-6 max-w-lg">{ABOUT.text}</p>
        </Reveal>
        <Reveal delay={80}>
          <ul className="about-a-list">
            {ABOUT.features.map((feature) => (
              <li key={feature}>
                <Check className="w-4 h-4" />
                {feature}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
