/** Public Turnstile site key (invisible widget "etxitsolutions.com contact form"). Not a secret. */
export const TURNSTILE_SITE_KEY = "0x4AAAAAAGbMk0I9gqpR9y-o"

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"
const REQUEST_CONTEXT_SYMBOL = Symbol.for("__cloudflare-request-context__")

function getSecret(): string | undefined {
  const context = (globalThis as Record<symbol, unknown>)[REQUEST_CONTEXT_SYMBOL] as
    | { env?: { TURNSTILE_SECRET_KEY?: unknown } }
    | undefined
  const secret = context?.env?.TURNSTILE_SECRET_KEY
  return typeof secret === "string" && secret.length > 0 ? secret : undefined
}

/** Server-side Turnstile check. Fails closed: missing secret, missing token, network error or a bad answer all return false. */
export async function verifyTurnstile(token: unknown, remoteIp: string | null): Promise<boolean> {
  const secret = getSecret()
  if (!secret) {
    console.error("Turnstile secret is not configured")
    return false
  }
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) return false

  const form = new FormData()
  form.append("secret", secret)
  form.append("response", token)
  if (remoteIp) form.append("remoteip", remoteIp)

  try {
    const response = await fetch(SITEVERIFY_URL, {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) return false
    const result = (await response.json()) as { success?: boolean; action?: string }
    return result.success === true && (result.action === undefined || result.action === "contact")
  } catch {
    console.error("Turnstile siteverify could not be reached")
    return false
  }
}
