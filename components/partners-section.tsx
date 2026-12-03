import { PARTNERS } from "@/lib/home-content"

export function PartnersSection() {
  return (
    <section className="partners-a" aria-label="Technology partners">
      <p className="wrap t-small muted text-center">
        We work with {PARTNERS.slice(0, -1).join(", ")}, and {PARTNERS[PARTNERS.length - 1]}.
      </p>
    </section>
  )
}
