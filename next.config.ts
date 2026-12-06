import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const config: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  // Blocking metadata also lets missing routes resolve before streaming starts.
  htmlLimitedBots: /.*/,
  async headers() {
    return [
      {
        source: '/admin/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/api/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ]
  },
  // Limit parallel prerendering on small build machines.
  experimental: { cpus: 2 },
}

export default withPayload(withNextIntl(config))
