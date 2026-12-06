import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const config: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  // Limit parallel prerendering on small build machines.
  experimental: { cpus: 2 },
}

export default withPayload(withNextIntl(config))
