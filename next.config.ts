import type { NextConfig } from 'next'
const host = process.env.CODEX_PREVIEW_HOST
const config: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: host ? [host] : [],
  images: {
    remotePatterns: 'cdn.sanity.io'
      .split(',')
      .map((hostname) => ({ protocol: 'https', hostname: hostname.trim(), pathname: '/**' })),
  },
  poweredByHeader: false,
  async redirects() {
    return Object.entries({
      'sample-page': 'about',
      'welcome-to-pietas-teachings': 'teachings/welcome',
      'foreign-outreaches': 'outreach',
      'basic-questions-for-reflections': 'reflections',
      'pietas-exceed-seminar-2026': 'events/exceed-2026',
      'i-pietas-general-idea': 'teachings/meaning',
      'ii-pietas-birth-confirmation': 'teachings/birth',
      'iii-pietas-ministry-mandate': 'teachings/mandate',
      'iv-pietas-biblical-basis': 'teachings/biblical-basis',
      'v-pietas-seven-steps-of-ministry-preparation': 'teachings/preparation',
      'vi-pietas-ministry-focus': 'teachings/focus',
      'vii-pietas-ministry-curriculum': 'teachings/curriculum',
    }).map(([source, destination]) => ({
      source: '/' + source,
      destination: '/' + destination,
      permanent: true,
    }))
  },
}
export default config
