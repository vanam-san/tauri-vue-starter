/** Umami Cloud's tracker; set PUBLIC_UMAMI_SCRIPT_URL for a self-hosted instance. */
export const DEFAULT_UMAMI_SCRIPT_URL = 'https://cloud.umami.is/script.js'

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i

export interface UmamiScript {
  tag: 'script'
  attrs: Record<string, string | boolean>
}

/**
 * The Umami tracking script for Starlight's `head`, or nothing when no website ID is set.
 * Malformed values stop the build, because a typo would otherwise just record no visits.
 */
export function umamiHead(env: Record<string, string | undefined>, siteOrigin: string): UmamiScript[] {
  const websiteId = env.PUBLIC_UMAMI_WEBSITE_ID?.trim()
  if (!websiteId) return []
  if (!UUID.test(websiteId)) throw new Error('PUBLIC_UMAMI_WEBSITE_ID must be the website ID (a UUID) from Umami, not the whole script tag')

  const src = env.PUBLIC_UMAMI_SCRIPT_URL?.trim() || DEFAULT_UMAMI_SCRIPT_URL
  if (!URL.canParse(src) || new URL(src).protocol !== 'https:') throw new Error('PUBLIC_UMAMI_SCRIPT_URL must be a full https:// address')

  const domains = env.PUBLIC_UMAMI_DOMAINS?.trim() || new URL(siteOrigin).hostname
  if (/[/\s]/.test(domains)) throw new Error('PUBLIC_UMAMI_DOMAINS must be hostnames separated by commas, without https://, paths or spaces')

  return [
    {
      tag: 'script',
      attrs: { defer: true, src, 'data-website-id': websiteId, 'data-domains': domains, 'data-do-not-track': 'true' },
    },
  ]
}
