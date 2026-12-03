import { PARTNERS } from "@/lib/home-content"

export function PartnersSection() {
  const row = [...PARTNERS, ...PARTNERS]
  return (
    <section className="partners-c" aria-label="Technology partners">
      <p className="sr-only">We work with {PARTNERS.join(", ")}.</p>
      <div className="partners-c-track" aria-hidden="true">
        {row.map((name, i) => (
          <span key={i}>{name}</span>
        ))}
      </div>
    </section>
  )
}
