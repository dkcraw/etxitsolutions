"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { CONCEPT } from "@/lib/concept"

const nav = [
  { name: "Services", href: "/#services" },
  { name: "Cabling", href: "/structured-cabling" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
]

const utilityLinks = [
  { name: "Client Portal", href: "https://etxitsolutions.itclientportal.com/ClientPortal/Login.aspx" },
  { name: "Bill Pay", href: "https://pay.etxitsolutions.com" },
]

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const overlay = CONCEPT.headerOverlayHome && pathname === "/" && !scrolled && !open
  const onDark = CONCEPT.dark || overlay

  return (
    <header className="site-header" data-overlay={overlay} data-scrolled={scrolled || open}>
      <div className="wrap header-row">
        <Link href="/" className="header-logo" aria-label="ETX IT Solutions home">
          <img
            src={onDark ? "/brand/logo-reverse.svg" : "/brand/logo.svg"}
            alt="ETX IT Solutions"
            width={128}
            height={67}
          />
        </Link>

        <nav className="header-nav" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.name} href={item.href} className="nav-link">
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          {utilityLinks.map((link) => (
            <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="util-link">
              {link.name}
            </a>
          ))}
          <a href="tel:+19366745440" className="btn btn-sm header-call">
            936-674-5440
          </a>
        </div>

        <button
          type="button"
          className="menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open ? (
        <div className="mobile-menu">
          <nav className="wrap" aria-label="Mobile">
            {nav.map((item) => (
              <Link key={item.name} href={item.href} className="mobile-link" onClick={() => setOpen(false)}>
                {item.name}
              </Link>
            ))}
            <div className="mobile-utility">
              {utilityLinks.map((link) => (
                <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.name}
                </a>
              ))}
            </div>
            <a href="tel:+19366745440" className="btn btn-primary w-full mt-6">
              Call 936-674-5440
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
