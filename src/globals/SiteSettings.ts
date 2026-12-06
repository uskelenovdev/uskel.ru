import type { GlobalConfig, Field } from 'payload'
import { authenticated } from '../access'
import { chromeFields, seoFields } from '../fields/common'
import { invalidateGlobal } from '../hooks/content'

const sectionFields = (): Field[] => [
  seoFields(),
  ...chromeFields(),
  {
    name: 'heading',
    label: 'Заголовок раздела',
    type: 'text',
    localized: true,
  },
  {
    name: 'description',
    label: 'Описание раздела',
    type: 'textarea',
    localized: true,
  },
]

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Настройки сайта',
  access: {
    read: () => true,
    update: authenticated,
  },
  fields: [
    {
      name: 'siteName',
      label: 'Название сайта',
      type: 'text',
      defaultValue: 'USKEL',
      required: true,
    },
    {
      name: 'description',
      label: 'Описание',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'organization',
      label: 'Организация для SEO',
      type: 'group',
      fields: [
        { name: 'name', label: 'Официальное название', type: 'text' },
        {
          name: 'logo',
          label: 'Логотип организации',
          type: 'upload',
          relationTo: 'media',
        },
        { name: 'address', label: 'Адрес', type: 'textarea' },
      ],
    },
    { name: 'phone', label: 'Телефон организации', type: 'text' },
    { name: 'email', label: 'Почта организации', type: 'email' },
    {
      name: 'telegram',
      label: 'Ссылка Telegram',
      type: 'text',
      validate: (value: string | null | undefined) =>
        !value ||
        /^https:\/\/t\.me\/[a-z\d_/?=+-]+$/i.test(value) ||
        'Укажите ссылку https://t.me/…',
    },
    {
      name: 'defaultHeader',
      label: 'Основная шапка',
      type: 'relationship',
      relationTo: 'headers',
    },
    {
      name: 'defaultFooter',
      label: 'Основной подвал',
      type: 'relationship',
      relationTo: 'footers',
    },
    {
      name: 'sections',
      label: 'Оформление разделов',
      type: 'group',
      fields: [
        {
          name: 'pages',
          label: 'Страницы',
          type: 'group',
          fields: sectionFields(),
        },
        {
          name: 'services',
          label: 'Услуги',
          type: 'group',
          fields: sectionFields(),
        },
        {
          name: 'cases',
          label: 'Кейсы',
          type: 'group',
          fields: sectionFields(),
        },
        {
          name: 'blog',
          label: 'Блог',
          type: 'group',
          fields: [
            ...sectionFields(),
            {
              name: 'authorsHeading',
              label: 'Заголовок списка авторов',
              type: 'text',
              localized: true,
            },
            {
              name: 'tagsHeading',
              label: 'Заголовок списка тегов',
              type: 'text',
              localized: true,
            },
          ],
        },
      ],
    },
  ],
  hooks: { afterChange: [invalidateGlobal] },
}
