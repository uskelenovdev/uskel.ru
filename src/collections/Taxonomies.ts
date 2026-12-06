import { APIError, type CollectionConfig, type CollectionSlug } from 'payload'
import { adminOnly, authenticated } from '../access'
import { seoFields, slugField } from '../fields/common'
import {
  preventReferencedDeletion,
  refreshRelatedURLs,
  validateParent,
  validateCaseCategoryPath,
} from '../hooks/taxonomy'
import { relationID } from '../lib/cms/types'

const taxonomy = (
  slug: CollectionSlug,
  singular: string,
  plural: string,
  parent = false,
): CollectionConfig => ({
  slug,
  labels: { singular, plural },
  admin: { group: 'Справочники', useAsTitle: 'title' },
  access: {
    read: () => true,
    create: authenticated,
    update: authenticated,
    delete: adminOnly,
  },
  hooks: {
    beforeChange: [
      ...(parent ? [validateParent] : []),
      ...(slug === 'case-categories' ? [validateCaseCategoryPath] : []),
    ],
    beforeDelete: [preventReferencedDeletion],
    afterChange: [refreshRelatedURLs],
  },
  fields: [
    {
      name: 'title',
      label: 'Название',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      ...slugField(
        slug === 'case-categories' ? ['page', 'category'] : ['page'],
      ),
      unique: true,
    },
    {
      name: 'description',
      label: 'Описание',
      type: 'textarea',
      localized: true,
    },
    ...(parent
      ? [
          {
            name: 'parent',
            label:
              slug === 'case-categories'
                ? 'Родительская категория'
                : 'Родительское направление',
            type: 'relationship',
            relationTo: slug,
          } as const,
        ]
      : []),
    seoFields(),
  ],
})

export const ServiceDirections = taxonomy(
  'service-directions',
  'Направление услуг',
  'Направления услуг',
  true,
)
export const CaseCategories = taxonomy(
  'case-categories',
  'Категория кейсов',
  'Категории кейсов',
  true,
)
export const Tags = taxonomy('tags', 'Тег', 'Теги')
export const ContentTypes: CollectionConfig = {
  ...taxonomy('content-types', 'Тип контента', 'Типы контента'),
  hooks: {
    beforeDelete: [preventReferencedDeletion],
    beforeChange: [
      async ({ data, originalDoc, req }) => {
        if (
          originalDoc?.id &&
          data.categoryMode &&
          data.categoryMode !== originalDoc.categoryMode
        ) {
          const posts = await req.payload.count({
            collection: 'posts',
            where: { contentType: { equals: originalDoc.id } },
            req,
          })
          if (posts.totalDocs)
            throw new APIError(
              'Сначала перенесите публикации этого типа: изменение правила категории изменит их структуру.',
              400,
            )
        }
        return data
      },
    ],
    afterChange: [refreshRelatedURLs],
  },
  fields: [
    {
      name: 'title',
      label: 'Название',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      ...slugField([
        'authors',
        'tags',
        'search',
        'page',
        'categories',
        'en',
        'ru',
      ]),
      unique: true,
    },
    {
      name: 'schemaType',
      label: 'Тип Schema.org',
      type: 'select',
      defaultValue: 'BlogPosting',
      options: ['BlogPosting', 'Article', 'NewsArticle'],
    },
    {
      name: 'categoryMode',
      label: 'Категория',
      type: 'select',
      required: true,
      defaultValue: 'none',
      options: [
        { label: 'Обязательна', value: 'required' },
        { label: 'Не используется', value: 'none' },
      ],
    },
    {
      name: 'description',
      label: 'Описание',
      type: 'textarea',
      localized: true,
    },
    seoFields(),
  ],
}

export const BlogCategories: CollectionConfig = {
  ...taxonomy('blog-categories', 'Категория блога', 'Категории блога'),
  hooks: {
    beforeDelete: [preventReferencedDeletion],
    beforeValidate: [
      async ({ data, originalDoc, req }) => {
        if (!data) return data
        const typeID = relationID(data.contentType ?? originalDoc?.contentType)
        if (typeID) {
          const type = await req.payload.findByID({
            collection: 'content-types',
            id: typeID,
            req,
          })
          if (type.categoryMode !== 'required')
            throw new APIError(
              'У этого типа контента категории не используются.',
              400,
            )
          data.key = `${typeID}:${data.slug ?? originalDoc?.slug}`
        }
        if (originalDoc?.id && typeID !== relationID(originalDoc.contentType)) {
          const count = await req.payload.count({
            collection: 'posts',
            where: { category: { equals: originalDoc.id } },
            req,
          })
          if (count.totalDocs)
            throw new APIError(
              'Категорию с публикациями нельзя переносить в другой тип.',
              400,
            )
        }
        return data
      },
    ],
    afterChange: [refreshRelatedURLs],
  },
  fields: [
    {
      name: 'title',
      label: 'Название',
      type: 'text',
      required: true,
      localized: true,
    },
    slugField(['page']),
    {
      name: 'contentType',
      label: 'Тип контента',
      type: 'relationship',
      relationTo: 'content-types',
      required: true,
      filterOptions: { categoryMode: { equals: 'required' } },
    },
    { name: 'key', type: 'text', unique: true, admin: { hidden: true } },
    {
      name: 'description',
      label: 'Описание',
      type: 'textarea',
      localized: true,
    },
    seoFields(),
  ],
}
