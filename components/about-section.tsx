import { Reveal } from "@/components/reveal"
import { ABOUT } from "@/lib/home-content"

export function AboutSection() {
  return (
    <section id="about" className="section about-b">
      <div className="wrap about-b-grid">
        <div className="about-b-sticky">
          <Reveal>
            <h2 className="t-h2">{ABOUT.title}</h2>
          </Reveal>
        </div>
        <div>
          <Reveal>
            <p className="t-lead about-b-text">{ABOUT.text}</p>
          </Reveal>
          <div className="about-b-features">
            {ABOUT.features.map((feature, index) => (
              <Reveal key={feature} delay={index * 60}>
                <div className="about-b-feature">
                  <span className="about-b-dot" aria-hidden="true" />
                  {feature}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
