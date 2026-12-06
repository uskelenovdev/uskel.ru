import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['ru', 'en'],
  defaultLocale: 'ru',
  localePrefix: 'as-needed',
  // Russian stays at / regardless of the browser's preferred language.
  localeDetection: false,
})
