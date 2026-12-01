import { normalizeOrigin } from '../shared/urls'

/**
 * Screen capture is only offered to the configured Element/Jitsi origins.
 * Embedded widgets and arbitrary navigations must not be able to obtain a
 * display stream under the app's picker label.
 */
export function screenShareOriginAllowed(
  requestingOrigin: string | null | undefined,
  allowedOrigins: Array<string | null | undefined>
): boolean {
  const requesting = normalizeOrigin(requestingOrigin ?? '')
  if (requesting === null) return false

  return allowedOrigins.some((value) => {
    const allowed = normalizeOrigin(value ?? '')
    return allowed !== null && allowed === requesting
  })
}
