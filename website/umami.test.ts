import { describe, expect, it } from 'bun:test'
import { DEFAULT_UMAMI_SCRIPT_URL, umamiHead } from './umami.ts'

describe('umamiHead', () => {
  const id = '00000000-0000-4000-8000-000000000000'
  const origin = 'https://docs.example.com'

  it('adds nothing without a website ID', () => {
    expect(umamiHead({}, origin)).toEqual([])
    // GitHub passes a missing secret as an empty string.
    expect(umamiHead({ PUBLIC_UMAMI_WEBSITE_ID: ' ' }, origin)).toEqual([])
  })

  it('defaults to Umami Cloud and the site hostname, and respects Do Not Track', () => {
    expect(umamiHead({ PUBLIC_UMAMI_WEBSITE_ID: `${id}\n`, PUBLIC_UMAMI_SCRIPT_URL: '', PUBLIC_UMAMI_DOMAINS: '' }, origin)).toEqual([
      { tag: 'script', attrs: { defer: true, src: DEFAULT_UMAMI_SCRIPT_URL, 'data-website-id': id, 'data-domains': 'docs.example.com', 'data-do-not-track': 'true' } },
    ])
  })

  it('uses a self-hosted script and custom domains', () => {
    const env = { PUBLIC_UMAMI_WEBSITE_ID: id, PUBLIC_UMAMI_SCRIPT_URL: 'https://stats.example.com/script.js', PUBLIC_UMAMI_DOMAINS: 'a.example.com,b.example.com' }
    expect(umamiHead(env, origin)[0]!.attrs).toMatchObject({ src: 'https://stats.example.com/script.js', 'data-domains': 'a.example.com,b.example.com' })
  })

  it('stops the build on malformed values', () => {
    expect(() => umamiHead({ PUBLIC_UMAMI_WEBSITE_ID: '<script defer>' }, origin)).toThrow('UUID')
    expect(() => umamiHead({ PUBLIC_UMAMI_WEBSITE_ID: id, PUBLIC_UMAMI_SCRIPT_URL: 'stats.example.com' }, origin)).toThrow('https://')
    expect(() => umamiHead({ PUBLIC_UMAMI_WEBSITE_ID: id, PUBLIC_UMAMI_DOMAINS: 'https://a.example.com' }, origin)).toThrow('hostnames')
  })
})
