import { queueIndexNow, deleteIndexNow } from '../lib/seo/indexnow'
import type { CollectionConfig } from 'payload'
import { adminOnly, authenticated, published } from '../access'
import { pageBlocks } from '../blocks'
import {
  chromeFields,
  localeField,
  seoFields,
  slugField,
} from '../fields/common'
import {
  buildContentURL,
  invalidateContent,
  maintainRedirects,
} from '../hooks/content'
import type { ContentCollection } from '../lib/cms/types'
import { scheduleEndpoints } from '../lib/cms/scheduling'

const content = (
  slug: ContentCollection,
  singular: string,
  plural: string,
): CollectionConfig => ({
  slug,
  labels: { singular, plural },
  admin: {
    group: 'Контент',
    useAsTitle: 'title',
    defaultColumns: ['title', 'url', '_status', 'updatedAt'],
    preview: (doc, { locale }) =>
      `/api/preview?collection=${slug}&id=${doc.id}&locale=${locale}`,
  },
  access: {
    read: published,
    create: authenticated,
    update: authenticated,
    delete: adminOnly,
    readVersions: authenticated,
  },
  versions: { drafts: true, maxPerDoc: 30 },
  hooks: {
    beforeValidate: [buildContentURL(slug)],
    afterChange: [maintainRedirects, queueIndexNow],
    afterDelete: [
      () => {
        invalidateContent()
      },
      deleteIndexNow,
    ],
  },
  fields: [
    {
      name: 'title',
      label: 'Заголовок',
      type: 'text',
      required: true,
      localized: true,
    },
    slugField(
      slug === 'pages'
        ? [
            'admin',
            'api',
            'en',
            'ru',
            'blog',
            'services',
            'cases',
            '_next',
            'page',
            'feeds',
            'sitemaps',
            'robots',
            'og',
          ]
        : ['page', 'category'],
    ),
    {
      name: 'url',
      label: 'Адрес страницы',
      type: 'text',
      unique: true,
      index: true,
      admin: { readOnly: true, position: 'sidebar' },
    },
    localeField(),
    {
      name: 'excerpt',
      label: 'Краткое описание',
      type: 'textarea',
      localized: true,
    },
    { name: 'cover', label: 'Обложка', type: 'upload', relationTo: 'media' },
    {
      name: 'layout',
      label: 'Блоки страницы',
      type: 'blocks',
      localized: true,
      blocks: pageBlocks(),
    },
    ...chromeFields(),
    seoFields(),
    {
      name: 'publishedAt',
      label: 'Дата публикации',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
          displayFormat: 'dd.MM.yyyy HH:mm',
          timeFormat: 'HH:mm',
        },
      },
    },
  ],
})

export const Pages = content('pages', 'Страница', 'Страницы')
export const Services: CollectionConfig = {
  ...content('services', 'Услуга', 'Услуги'),
  fields: [
    ...content('services', 'Услуга', 'Услуги').fields,
    {
      name: 'direction',
      label: 'Направление',
      type: 'relationship',
      relationTo: 'service-directions',
      required: true,
    },
  ],
}
export const Cases: CollectionConfig = {
  ...content('cases', 'Кейс', 'Кейсы'),
  fields: [
    ...content('cases', 'Кейс', 'Кейсы').fields,
    {
      name: 'category',
      label: 'Категория кейса',
      type: 'relationship',
      relationTo: 'case-categories',
      required: true,
    },
    {
      name: 'services',
      label: 'Оказанные услуги',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
    },
    { name: 'year', label: 'Год', type: 'number', min: 1990, max: 2200 },
  ],
}
export const Posts: CollectionConfig = {
  ...content('posts', 'Публикация', 'Публикации'),
  versions: {
    drafts: { schedulePublish: { timeFormat: 'HH:mm', timeIntervals: 1 } },
    maxPerDoc: 30,
  },
  endpoints: scheduleEndpoints,
  fields: [
    ...content('posts', 'Публикация', 'Публикации').fields,
    {
      name: 'freshFeed',
      label: 'Экспорт в Яндекс «Свежее и актуальное»',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description:
          'Только подходящие редакционные материалы; требуется ручная проверка условий Яндекса. Черновики и тестовый контент не экспортируются.',
      },
    },
    {
      name: 'video',
      label: 'Видео для разметки',
      type: 'group',
      fields: [
        { name: 'name', label: 'Название', type: 'text', localized: true },
        {
          name: 'description',
          label: 'Описание',
          type: 'textarea',
          localized: true,
        },
        {
          name: 'thumbnail',
          label: 'Превью',
          type: 'upload',
          relationTo: 'media',
        },
        { name: 'file', label: 'Видео', type: 'upload', relationTo: 'media' },
        { name: 'uploadedAt', label: 'Дата загрузки', type: 'date' },
      ],
    },
    {
      name: 'contentType',
      label: 'Тип контента',
      type: 'relationship',
      relationTo: 'content-types',
      required: true,
    },
    {
      name: 'category',
      label: 'Категория',
      type: 'relationship',
      relationTo: 'blog-categories',
      filterOptions: ({ data }) => ({
        contentType: {
          equals:
            typeof data.contentType === 'object'
              ? data.contentType?.id
              : data.contentType,
        },
      }),
    },
    {
      name: 'authors',
      label: 'Авторы',
      type: 'relationship',
      relationTo: 'authors',
      hasMany: true,
    },
    {
      name: 'tags',
      label: 'Теги',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
    },
  ],
}
