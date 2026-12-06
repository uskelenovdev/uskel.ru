import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Настройки сайта',
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'siteName', label: 'Название сайта', type: 'text', defaultValue: 'USKEL', required: true },
    { name: 'description', label: 'Описание', type: 'textarea', localized: true },
  ],
}
