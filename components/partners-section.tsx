import { PARTNERS } from "@/lib/home-content"

export function PartnersSection() {
  return (
    <section className="partners-b" aria-label="Technology partners">
      <div className="wrap partners-b-row">
        {PARTNERS.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
    </section>
  )
}
