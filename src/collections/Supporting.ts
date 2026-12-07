import path from 'node:path'
import { APIError, type CollectionConfig } from 'payload'
import { adminOnly, authenticated, published } from '../access'
import { contentBlocks } from '../blocks'
import { linkFields, localeField, seoFields, slugField } from '../fields/common'
import { invalidateCollection, invalidateContent } from '../hooks/content'

const editable = {
  read: () => true,
  create: authenticated,
  update: authenticated,
  delete: adminOnly,
}

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Медиафайл', plural: 'Медиафайлы' },
  admin: { group: 'Контент', useAsTitle: 'filename' },
  access: editable,
  upload: {
    staticDir: process.env.MEDIA_DIR || path.resolve(process.cwd(), 'media'),
    mimeTypes: [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'image/avif',
      'video/mp4',
      'video/webm',
      'application/pdf',
    ],
    imageSizes: [{ name: 'thumbnail', width: 480, withoutEnlargement: true }],
  },
  fields: [
    {
      name: 'alt',
      label: 'Альтернативный текст',
      type: 'text',
      localized: true,
    },
    { name: 'caption', label: 'Подпись', type: 'textarea', localized: true },
  ],
  hooks: {
    afterChange: [invalidateCollection],
    afterDelete: [
      () => {
        invalidateContent()
      },
    ],
  },
}
export const Authors: CollectionConfig = {
  slug: 'authors',
  labels: { singular: 'Автор', plural: 'Авторы' },
  admin: { group: 'Блог', useAsTitle: 'title' },
  access: editable,
  fields: [
    {
      name: 'title',
      label: 'Имя',
      type: 'text',
      required: true,
      localized: true,
    },
    { ...slugField(), unique: true },
    { name: 'photo', label: 'Фотография', type: 'upload', relationTo: 'media' },
    { name: 'bio', label: 'Об авторе', type: 'textarea', localized: true },
    {
      name: 'links',
      label: 'Ссылки',
      type: 'array',
      fields: linkFields(),
      localized: true,
    },
    seoFields(),
  ],
  hooks: { afterChange: [invalidateCollection] },
}
export const SharedSections: CollectionConfig = {
  slug: 'shared-sections',
  labels: { singular: 'Общий блок', plural: 'Общие блоки' },
  admin: { group: 'Конструктор', useAsTitle: 'title' },
  access: { ...editable, read: published, readVersions: authenticated },
  versions: { drafts: true, maxPerDoc: 30 },
  fields: [
    {
      name: 'title',
      label: 'Внутреннее название',
      type: 'text',
      required: true,
    },
    localeField(),
    {
      name: 'layout',
      label: 'Содержимое',
      type: 'blocks',
      localized: true,
      blocks: contentBlocks(),
    },
  ],
  hooks: {
    afterChange: [invalidateCollection],
    afterDelete: [
      () => {
        invalidateContent()
      },
    ],
  },
}
const chrome = (
  slug: 'headers' | 'footers',
  singular: string,
  plural: string,
): CollectionConfig => ({
  slug,
  labels: { singular, plural },
  admin: { group: 'Оформление', useAsTitle: 'title' },
  access: editable,
  fields: [
    {
      name: 'title',
      label: 'Внутреннее название',
      type: 'text',
      required: true,
    },
    {
      name: 'variant',
      label: 'Визуальный шаблон',
      type: 'select',
      required: true,
      defaultValue: 'default',
      options: [
        { label: 'Основной', value: 'default' },
        { label: 'Для блога', value: 'blog' },
      ],
    },
    { name: 'logo', label: 'Логотип', type: 'upload', relationTo: 'media' },
    {
      name: 'brand',
      label: 'Текстовый логотип',
      type: 'text',
      defaultValue: 'USKEL',
    },
    {
      name: 'description',
      label: 'Описание',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'links',
      label: 'Меню / ссылки',
      type: 'array',
      localized: true,
      fields: linkFields(),
    },
    {
      name: 'button',
      label: 'Кнопка',
      type: 'group',
      localized: true,
      fields: [
        { name: 'label', label: 'Текст', type: 'text' },
        { name: 'href', label: 'Адрес', type: 'text' },
      ],
    },
    ...(slug === 'footers'
      ? [
          {
            name: 'copyright',
            label: 'Подпись',
            type: 'text',
            localized: true,
          } as const,
        ]
      : []),
  ],
  hooks: {
    afterChange: [invalidateCollection],
    afterDelete: [
      () => {
        invalidateContent()
      },
    ],
  },
})
export const Headers = chrome('headers', 'Шапка', 'Шапки')
export const Footers = chrome('footers', 'Подвал', 'Подвалы')

export const Leads: CollectionConfig = {
  slug: 'leads',
  endpoints: [
    {
      path: '/:id/retry-email',
      method: 'post',
      handler: async (req) => {
        if (!req.user || req.user.role !== 'admin')
          return Response.json({ error: 'Forbidden' }, { status: 403 })
        const active = await req.payload.find({
          collection: 'payload-jobs',
          where: {
            and: [
              { taskSlug: { equals: 'leadEmail' } },
              { 'input.leadID': { equals: Number(req.routeParams?.id) } },
              { processing: { equals: true } },
            ],
          },
          limit: 1,
          req,
        })
        if (active.totalDocs)
          return Response.json(
            { error: 'Уведомление уже отправляется' },
            { status: 409 },
          )
        await req.payload.update({
          collection: 'leads',
          id: Number(req.routeParams?.id),
          req,
          data: {
            notification: {
              status: 'pending',
              requestedAt: new Date().toISOString(),
              sentAt: null,
              lastError: null,
            },
          },
        })
        return Response.json({ queued: true })
      },
    },
  ],
  labels: { singular: 'Заявка', plural: 'Заявки' },
  admin: { group: 'Обращения', useAsTitle: 'name' },
  access: {
    create: adminOnly,
    read: adminOnly,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    { name: 'name', label: 'Имя', type: 'text', required: true },
    {
      name: 'submissionID',
      label: 'Идентификатор отправки',
      type: 'text',
      unique: true,
      admin: { readOnly: true },
    },
    { name: 'phone', label: 'Телефон', type: 'text' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'message', label: 'Сообщение', type: 'textarea' },
    { name: 'source', label: 'Страница', type: 'text' },
    { name: 'landingPage', label: 'Первая страница визита', type: 'text' },
    { name: 'referrer', label: 'Источник перехода', type: 'text' },
    {
      name: 'consentAt',
      label: 'Согласие получено',
      type: 'date',
      admin: { readOnly: true },
    },
    {
      name: 'notification',
      label: 'Почтовое уведомление',
      type: 'group',
      admin: {
        description:
          'Письма отправляет фоновый обработчик. При сбое заявка остаётся здесь. Для повторной отправки используйте кнопку ниже.',
      },
      fields: [
        {
          name: 'status',
          label: 'Доставка',
          type: 'select',
          defaultValue: 'pending',
          options: [
            { label: 'Ожидает отправки', value: 'pending' },
            { label: 'Отправлено', value: 'sent' },
            { label: 'Ошибка отправки', value: 'error' },
          ],
          admin: { readOnly: true },
        },
        {
          name: 'requestedAt',
          label: 'Поставлено на отправку',
          type: 'date',
          admin: { readOnly: true },
        },
        {
          name: 'sentAt',
          label: 'Отправлено',
          type: 'date',
          admin: { readOnly: true },
        },
        {
          name: 'lastError',
          label: 'Последняя ошибка',
          type: 'text',
          admin: { readOnly: true },
        },
      ],
    },
    {
      name: 'retryNotification',
      type: 'ui',
      admin: {
        components: {
          Field: '/components/admin/RetryLeadEmail#RetryLeadEmail',
        },
      },
    },
    {
      name: 'utm',
      label: 'Рекламные метки',
      type: 'group',
      fields: ['source', 'medium', 'campaign', 'term', 'content'].map(
        (name) => ({ name, type: 'text' }),
      ),
    },
    {
      name: 'status',
      label: 'Статус',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'Новая', value: 'new' },
        { label: 'В работе', value: 'contacted' },
        { label: 'Закрыта', value: 'closed' },
      ],
    },
  ],
}
export const Redirects: CollectionConfig = {
  slug: 'redirects',
  labels: { singular: 'Перенаправление', plural: 'Перенаправления' },
  admin: { group: 'Настройки', useAsTitle: 'from' },
  access: {
    read: () => true,
    create: adminOnly,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    {
      name: 'from',
      label: 'Старый путь',
      type: 'text',
      required: true,
      unique: true,
    },
    { name: 'to', label: 'Новый путь', type: 'text', required: true },
  ],
  hooks: {
    beforeValidate: [
      async ({ data, originalDoc, req }) => {
        if (!data) return data
        const { from, to } = { ...originalDoc, ...data }
        if (
          !/^\/(?!\/)/.test(from) ||
          !/^\/(?!\/)/.test(to) ||
          from.includes('\\') ||
          to.includes('\\')
        )
          throw new APIError('Укажите внутренние пути, начинающиеся с /.', 400)
        const visited = new Set([from])
        let next = to
        for (let hop = 0; hop < 20; hop++) {
          if (visited.has(next))
            throw new APIError(
              'Перенаправления не могут образовывать цикл.',
              400,
            )
          visited.add(next)
          const found = await req.payload.find({
            collection: 'redirects',
            where: { from: { equals: next } },
            req,
            limit: 1,
          })
          if (!found.docs[0]) return data
          next = found.docs[0].to
        }
        throw new APIError('Слишком длинная цепочка перенаправлений.', 400)
      },
    ],
    afterChange: [invalidateCollection],
  },
}
