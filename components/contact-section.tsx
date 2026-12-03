"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { Reveal } from "@/components/reveal"
import { CONTACT } from "@/lib/home-content"
import { CONTACT_RECIPIENT, contactSchema, fieldErrors } from "@/lib/contact"
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile"

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string
  execute: (widgetId: string) => void
  reset: (widgetId: string) => void
  remove: (widgetId: string) => void
}

const TURNSTILE_SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"

function loadTurnstile(): Promise<TurnstileApi> {
  const w = window as unknown as { turnstile?: TurnstileApi }
  if (w.turnstile) return Promise.resolve(w.turnstile)
  return new Promise((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SCRIPT}"]`)
    if (!script) {
      script = document.createElement("script")
      script.src = TURNSTILE_SCRIPT
      script.async = true
      script.defer = true
      document.head.appendChild(script)
    }
    script.addEventListener("load", () => (w.turnstile ? resolve(w.turnstile) : reject(new Error("turnstile"))))
    script.addEventListener("error", () => reject(new Error("turnstile")))
  })
}

type FormState = {
  name: string
  email: string
  phone: string
  message: string
  company_website: string
}

const emptyForm: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
  company_website: "",
}

type Status = "idle" | "submitting" | "success" | "error"

export function ContactSection() {
  const [formData, setFormData] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>("idle")
  const [errorCode, setErrorCode] = useState<string | null>(null)
  const successRef = useRef<HTMLHeadingElement>(null)
  const turnstileRef = useRef<HTMLDivElement>(null)
  const widgetRef = useRef<{ api: TurnstileApi; id: string } | null>(null)
  const tokenWaiterRef = useRef<((token: string | null) => void) | null>(null)

  // Invisible Turnstile widget: renders nothing visible; a token is requested on submit.
  useEffect(() => {
    let cancelled = false
    const settle = (token: string | null) => {
      tokenWaiterRef.current?.(token)
      tokenWaiterRef.current = null
    }
    loadTurnstile()
      .then((api) => {
        if (cancelled || !turnstileRef.current || widgetRef.current) return
        const id = api.render(turnstileRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          action: "contact",
          execution: "execute",
          appearance: "interaction-only",
          callback: (token: string) => settle(token),
          "error-callback": () => settle(null),
          "expired-callback": () => api.reset(id),
          "timeout-callback": () => settle(null),
        })
        widgetRef.current = { api, id }
      })
      .catch(() => {})
    return () => {
      cancelled = true
      if (widgetRef.current) {
        widgetRef.current.api.remove(widgetRef.current.id)
        widgetRef.current = null
      }
    }
  }, [])

  const getTurnstileToken = () =>
    new Promise<string | null>((resolve) => {
      const widget = widgetRef.current
      if (!widget) return resolve(null)
      const timer = setTimeout(() => {
        tokenWaiterRef.current = null
        resolve(null)
      }, 15000)
      tokenWaiterRef.current = (token) => {
        clearTimeout(timer)
        resolve(token)
      }
      widget.api.reset(widget.id)
      widget.api.execute(widget.id)
    })

  useEffect(() => {
    if (status === "success") successRef.current?.focus()
  }, [status])

  const update = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setErrorCode(null)

    const parsed = contactSchema.safeParse(formData)
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error))
      setStatus("idle")
      return
    }

    setErrors({})
    setStatus("submitting")

    try {
      const turnstile_token = await getTurnstileToken()
      if (!turnstile_token) {
        setErrorCode("verification_failed")
        setStatus("error")
        return
      }
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, turnstile_token }),
      })
      const body = (await response.json().catch(() => null)) as
        | { ok?: boolean; code?: string; errors?: Record<string, string> }
        | null

      if (response.ok && body?.ok) {
        setStatus("success")
        setFormData(emptyForm)
        return
      }

      if (body?.code === "validation" && body.errors) {
        setErrors(body.errors)
        setStatus("idle")
        return
      }

      setErrorCode(body?.code ?? "delivery_failed")
      setStatus("error")
    } catch {
      setErrorCode("delivery_failed")
      setStatus("error")
    }
  }

  const fallback =
    errorCode === "not_configured"
      ? "This form is not delivering messages yet."
      : "We could not send that message."

  return (
    <section id="contact" className="section contact">
      <div className="wrap contact-grid">
        <Reveal className="contact-intro">
          <h2 className="t-h2">{CONTACT.title}</h2>
          <p className="t-body muted mt-5 max-w-md">{CONTACT.text}</p>
          <dl className="contact-details">
            <div>
              <dt>Address</dt>
              <dd>
                315 E. Lufkin Ave.
                <br />
                Lufkin, Texas 75901
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href="tel:+19366745440">936-674-5440</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:info@etxitsolutions.com">info@etxitsolutions.com</a>
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal className="contact-card" delay={80}>
          <div ref={turnstileRef} className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true" />
          {status === "success" ? (
            <div className="space-y-4" role="status">
              <h3 ref={successRef} tabIndex={-1} className="t-h3 outline-none">
                Message sent
              </h3>
              <p className="t-card muted">
                Your note is on its way to{" "}
                <a href={`mailto:${CONTACT_RECIPIENT}`} className="text-link">
                  {CONTACT_RECIPIENT}
                </a>
                . If you would rather talk now, call{" "}
                <a href="tel:+19366745440" className="text-link">
                  936-674-5440
                </a>
                .
              </p>
              <button
                type="button"
                className="text-link t-small"
                onClick={() => {
                  setStatus("idle")
                  setErrorCode(null)
                }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
              <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="company_website">Company website</label>
                <input
                  id="company_website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.company_website}
                  onChange={update("company_website")}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="field-label">
                    Full name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    autoComplete="name"
                    value={formData.name}
                    onChange={update("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="field"
                  />
                  {errors.name ? (
                    <p id="name-error" className="field-error">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="phone" className="field-label">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="(123) 456-7890"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={update("phone")}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    className="field"
                  />
                  {errors.phone ? (
                    <p id="phone-error" className="field-error">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="email" className="field-label">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="john@company.com"
                  autoComplete="email"
                  value={formData.email}
                  onChange={update("email")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="field"
                />
                {errors.email ? (
                  <p id="email-error" className="field-error">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="message" className="field-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your IT needs..."
                  rows={4}
                  value={formData.message}
                  onChange={update("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className="field"
                />
                {errors.message ? (
                  <p id="message-error" className="field-error">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {status === "error" ? (
                <div role="alert" className="form-alert">
                  <p>{fallback}</p>
                  <p className="mt-2 muted">
                    Call{" "}
                    <a href="tel:+19366745440" className="text-link">
                      936-674-5440
                    </a>{" "}
                    or email{" "}
                    <a href={`mailto:${CONTACT_RECIPIENT}`} className="text-link">
                      {CONTACT_RECIPIENT}
                    </a>
                    .
                  </p>
                </div>
              ) : null}

              <button type="submit" disabled={status === "submitting"} className="btn btn-primary w-full">
                {status === "submitting" ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
