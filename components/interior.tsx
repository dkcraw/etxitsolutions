import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

export function InteriorShell({ jsonLd, children }: { jsonLd: unknown; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-background interior">
      <Header />
      {children}
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
    </main>
  )
}

/** Decorative kicker labels were cut in the redesign (rule 11). Kept as a no-op so pages compile. */
export function Eyebrow(_props: { children: ReactNode }) {
  return null
}

export function InfoCards({
  title,
  items,
}: {
  title: string
  items: { title: string; text: string; href?: string }[]
}) {
  return (
    <section className="mt-20">
      <h2 className="t-h2 mb-8">{title}</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.title} className="card">
            <h3 className="t-h3 mb-2">{item.title}</h3>
            <p className="t-card muted">{item.text}</p>
            {item.href ? (
              <Link href={item.href} className="link-arrow mt-5">
                Read more <ArrowRight className="arrow w-4 h-4" />
              </Link>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  )
}

export function ContactCta({ heading, body }: { heading: string; body: string }) {
  return (
    <section className="cta-panel mt-20">
      <h2 className="t-h2">{heading}</h2>
      <p className="t-body cta-muted mt-4 max-w-2xl">{body}</p>
      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <a href="tel:+19366745440" className="btn cta-primary">
          Call 936-674-5440
        </a>
        <Link href="/#contact" className="btn cta-ghost">
          Send a message
        </Link>
      </div>
      <p className="mt-6 t-small cta-muted">ETX IT Solutions, 315 E. Lufkin Ave., Lufkin, Texas 75901</p>
    </section>
  )
}
