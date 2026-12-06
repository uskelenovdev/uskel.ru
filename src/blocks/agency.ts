import type { Block } from 'payload'
import { linkFields } from '../fields/common'

export const agencyBlocks = (): Block[] => [
  {
    slug: 'agencyHero',
    labels: { singular: 'Главный экран агентства', plural: 'Главные экраны' },
    fields: [
      {
        name: 'lines',
        label: 'Строки заголовка',
        type: 'array',
        required: true,
        minRows: 1,
        maxRows: 5,
        fields: [
          { name: 'accent', label: 'Акцент', type: 'text' },
          { name: 'text', label: 'Текст', type: 'text', required: true },
        ],
      },
      { name: 'title', label: 'Подзаголовок', type: 'text', required: true },
      { name: 'description', label: 'Описание', type: 'textarea' },
      { name: 'link', label: 'Кнопка', type: 'group', fields: linkFields() },
    ],
  },
  {
    slug: 'agencyIntro',
    labels: { singular: 'О подходе агентства', plural: 'О подходе' },
    fields: [
      { name: 'eyebrow', label: 'Надзаголовок', type: 'text' },
      {
        name: 'heading',
        label: 'Заголовок (перенос строки через Enter)',
        type: 'textarea',
        required: true,
      },
      {
        name: 'items',
        label: 'Пункты',
        type: 'array',
        fields: [
          { name: 'text', label: 'Текст', type: 'textarea', required: true },
          { name: 'highlight', label: 'Фраза оранжевым', type: 'text' },
          {
            name: 'icon',
            label: 'Иконка из макета',
            type: 'select',
            options: [
              'direct',
              'design',
              'development',
              'experience',
              'products',
              'process',
            ],
          },
          {
            name: 'image',
            label: 'Своя иконка',
            type: 'upload',
            relationTo: 'media',
          },
        ],
      },
    ],
  },
  {
    slug: 'serviceCatalog',
    labels: { singular: 'Каталог услуг (главная)', plural: 'Каталоги услуг' },
    fields: [
      { name: 'heading', label: 'Заголовок', type: 'textarea', required: true },
      {
        name: 'items',
        label: 'Услуги',
        type: 'relationship',
        relationTo: 'services',
        hasMany: true,
      },
      {
        name: 'link',
        label: 'Кнопка каталога',
        type: 'group',
        fields: linkFields(),
      },
    ],
  },
  {
    slug: 'caseShowcase',
    labels: { singular: 'Витрина кейсов', plural: 'Витрины кейсов' },
    fields: [
      { name: 'heading', label: 'Заголовок', type: 'textarea', required: true },
      { name: 'introTitle', label: 'Подзаголовок', type: 'text' },
      { name: 'description', label: 'Вступление', type: 'textarea' },
      {
        name: 'items',
        label: 'Кейсы',
        type: 'relationship',
        relationTo: 'cases',
        hasMany: true,
      },
      { name: 'moreLabel', label: 'Текст «Показать ещё»', type: 'text' },
      {
        name: 'link',
        label: 'Кнопка каталога',
        type: 'group',
        fields: linkFields(),
      },
    ],
  },
  {
    slug: 'benefits',
    labels: { singular: 'Что вы получаете', plural: 'Преимущества агентства' },
    fields: [
      { name: 'heading', label: 'Заголовок', type: 'text', required: true },
      { name: 'description', label: 'Описание', type: 'textarea' },
      {
        name: 'items',
        label: 'Преимущества',
        type: 'array',
        fields: [
          { name: 'text', label: 'Текст', type: 'text', required: true },
        ],
      },
    ],
  },
  {
    slug: 'contactPanel',
    labels: { singular: 'Форма обращения', plural: 'Формы обращения' },
    fields: [
      { name: 'heading', label: 'Заголовок', type: 'textarea', required: true },
      { name: 'description', label: 'Описание', type: 'textarea' },
      ...[
        ['nameLabel', 'Подпись поля имени'],
        ['phoneLabel', 'Подпись поля телефона'],
        ['messageLabel', 'Подпись поля сообщения'],
        ['submitLabel', 'Текст кнопки отправки'],
        ['successMessage', 'Сообщение об успешной отправке'],
        ['consentLabel', 'Текст согласия'],
      ].map(([name, label]) => ({
        name,
        label,
        type: 'text' as const,
        required: true,
      })),
      {
        name: 'privacyLink',
        label: 'Адрес политики',
        type: 'text',
        required: true,
      },
    ],
  },
]
