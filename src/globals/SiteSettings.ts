import type { GlobalConfig } from 'payload'
import { authenticated } from '../access'
import { chromeFields } from '../fields/common'
import { invalidateGlobal } from '../hooks/content'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Настройки сайта',
  access: {
    read: () => true,
    update: authenticated,
  },
  fields: [
    { name: 'siteName', label: 'Название сайта', type: 'text', defaultValue: 'USKEL', required: true },
    { name: 'description', label: 'Описание', type: 'textarea', localized: true },
    { name: 'phone', label: 'Телефон организации', type: 'text' },
    { name: 'email', label: 'Почта организации', type: 'email' },
    { name: 'defaultHeader', label: 'Основная шапка', type: 'relationship', relationTo: 'headers' },
    { name: 'defaultFooter', label: 'Основной подвал', type: 'relationship', relationTo: 'footers' },
    { name: 'sections', label: 'Оформление разделов', type: 'group', fields: [
      { name: 'pages', label: 'Страницы', type: 'group', fields: chromeFields() },
      { name: 'services', label: 'Услуги', type: 'group', fields: chromeFields() },
      { name: 'cases', label: 'Кейсы', type: 'group', fields: chromeFields() },
      { name: 'blog', label: 'Блог', type: 'group', fields: chromeFields() },
    ] },
  ],
  hooks: { afterChange: [invalidateGlobal] },
}
