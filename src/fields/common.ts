import type { Field, TextField } from 'payload'
import { safeHref } from '../lib/cms/types'

export const slugField = (reserved: string[] = []): TextField => ({
  name: 'slug',
  label: 'Адрес (slug)',
  type: 'text',
  required: true,
  index: true,
  admin: {
    description:
      'Строчные латинские буквы, цифры и дефисы. Например: yandex-direct.',
  },
  validate: (value: string | null | undefined) =>
    !value ||
    (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && !reserved.includes(value)) ||
    'Этот адрес недопустим или зарезервирован.',
})
export const linkFields = (): Field[] => [
  { name: 'label', label: 'Текст ссылки', type: 'text', required: true },
  {
    name: 'href',
    label: 'Адрес ссылки',
    type: 'text',
    required: true,
    validate: (value: string | null | undefined) =>
      !value ||
      safeHref(value) !== '#' ||
      'Используйте путь /… или ссылку https, mailto, tel.',
  },
]
export const seoFields = (): Field => ({
  name: 'seo',
  label: 'SEO',
  type: 'group',
  fields: [
    {
      name: 'indexReady',
      label: 'Готово к индексации',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description:
          'Включайте только для реальных готовых материалов. Dev всегда закрыт от индексации.',
      },
    },
    { name: 'title', label: 'SEO-заголовок', type: 'text', localized: true },
    {
      name: 'description',
      label: 'Описание',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'image',
      label: 'Изображение для соцсетей',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'noIndex',
      label: 'Исключить из индексации',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
})
export const chromeFields = (): Field[] => [
  {
    name: 'header',
    label: 'Шапка',
    type: 'relationship',
    relationTo: 'headers',
    admin: {
      position: 'sidebar',
      description:
        'Оставьте пустым для наследования настроек раздела или сайта.',
    },
  },
  {
    name: 'footer',
    label: 'Подвал',
    type: 'relationship',
    relationTo: 'footers',
    admin: {
      position: 'sidebar',
      description:
        'Оставьте пустым для наследования настроек раздела или сайта.',
    },
  },
]
export const localeField = (): Field => ({
  name: 'enabledLocales',
  label: 'Готовые языковые версии',
  type: 'select',
  hasMany: true,
  required: true,
  defaultValue: ['ru'],
  options: [
    { label: 'Русский', value: 'ru' },
    { label: 'English', value: 'en' },
  ],
  admin: {
    position: 'sidebar',
    description: 'Переводы появляются на сайте только для выбранных языков.',
  },
})
