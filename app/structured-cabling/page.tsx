import type { Metadata } from "next"
import { CablingPage } from "@/components/cabling-page"
import { pageMetadata } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Low-Voltage & Structured Cabling Contractor | Lufkin, TX",
  description:
    "Low-voltage and structured cabling subcontractor in Lufkin, TX for East Texas new construction: Cat6/Cat6A, fiber, racks, testing. Call 936-674-5440.",
  path: "/structured-cabling",
  imageAlt: "ETX IT Solutions structured cabling and low-voltage installation in Lufkin, Texas",
})

export default function Page() {
  return <CablingPage />
}
