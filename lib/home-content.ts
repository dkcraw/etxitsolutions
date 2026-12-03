import { Cable, FileCheck, Globe, Monitor, Shield } from "lucide-react"

/** Homepage copy, trimmed from the live site's wording. No new claims or numbers. */
export const HERO = {
  title: "Managed IT support for East Texas",
  lead: "From managed IT support to cybersecurity, we keep your business running.",
}

export const SERVICES_HEADING = "Tech services for every stage of your business"

export const SERVICES = [
  {
    icon: Monitor,
    title: "Managed IT Support",
    text: "Outsource your IT to us, from day-to-day support to projects and network growth.",
    href: "/#contact",
    cta: "Talk to us",
  },
  {
    icon: Shield,
    title: "Infrastructure & Security",
    text: "Cameras, access control, network security, and cybersecurity that keep your information protected.",
    href: "/cybersecurity",
    cta: "Cybersecurity",
  },
  {
    icon: FileCheck,
    title: "HIPAA Compliance",
    text: "We secure your patients' ePHI and guide you through compliance from start to finish.",
    href: "/cybersecurity",
    cta: "HIPAA",
  },
  {
    icon: Globe,
    title: "Websites & Social Media",
    text: "Websites, social media, and online advertising that bring in leads and sales.",
    href: "/#contact",
    cta: "Talk to us",
  },
  {
    icon: Cable,
    title: "Structured Cabling & Projects",
    text: "Cat6, Cat6A, and fiber, dressed, labeled, tested, and documented. Network room build-outs too.",
    href: "/structured-cabling",
    cta: "Cabling",
  },
] as const

export const ABOUT = {
  title: "Your trusted digital partner in East Texas",
  text: "We guide you through the world of information technology, so you can make informed decisions that solve today's needs and keep your business growing.",
  features: ["Proactive monitoring", "24/7 technical support", "Effective security responses", "Customized IT roadmaps"],
}

export const PARTNERS = ["Dell", "IT Glue", "Datto", "Kaseya", "Ubiquiti", "Autotask"]

export const CONTACT = {
  title: "Let\u2019s discuss your IT needs",
  text: "Schedule a consultation and get the IT support your business deserves.",
}
