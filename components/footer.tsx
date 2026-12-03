import Link from "next/link"
import { TOWNS, townPath } from "@/lib/towns"
import { CONCEPT } from "@/lib/concept"

const servedPlaces = [{ name: "Lufkin", href: "/" }, ...TOWNS.map((town) => ({ name: town.city, href: townPath(town) }))]

const footerLinks = {
  services: [
    { name: "Managed IT Support", href: "/#services" },
    { name: "Infrastructure & Security", href: "/#services" },
    { name: "HIPAA Compliance", href: "/#services" },
    { name: "Websites & Social Media", href: "/#services" },
    { name: "Structured Cabling & Projects", href: "/structured-cabling" },
  ],
  company: [
    { name: "About Us", href: "/#about" },
    { name: "Contact", href: "/#contact" },
    { name: "Client Portal", href: "https://etxitsolutions.itclientportal.com/ClientPortal/Login.aspx" },
    { name: "Bill Pay", href: "https://pay.etxitsolutions.com" },
  ],
}

export function Footer() {
  return (
    <footer className="site-footer">
      {CONCEPT.footerForest ? <div className="footer-forest" aria-hidden="true" /> : null}
      <div className="wrap footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" aria-label="ETX IT Solutions home">
              <img
                src={CONCEPT.footerDark ? "/brand/logo-reverse.svg" : "/brand/logo.svg"}
                alt="ETX IT Solutions"
                width={140}
                height={73}
              />
            </Link>
            <p className="t-card footer-muted">Your dedicated digital partner for East Texas businesses.</p>
            <address className="t-card footer-address">
              315 E. Lufkin Ave., Lufkin, Texas 75901
              <br />
              <a href="tel:+19366745440">936-674-5440</a>
            </address>
          </div>

          <div>
            <h4 className="footer-h">Services</h4>
            <ul className="footer-list">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-h">Company</h4>
            <ul className="footer-list">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom t-small">
          <p>
            © 2026 ETX IT Solutions. All rights reserved.
            <br />
            Business Security License Number: B31253001
          </p>
          <p className="footer-serving">
            Serving{" "}
            {servedPlaces.map((place, index) => (
              <span key={place.href}>
                {index > 0 ? ", " : null}
                <Link href={place.href}>{place.name}</Link>
              </span>
            ))}{" "}
            and surrounding areas · <Link href="/cybersecurity">Cybersecurity &amp; HIPAA</Link>.
          </p>
        </div>
      </div>
    </footer>
  )
}
