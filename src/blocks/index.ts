import { lexicalEditor } from '@payloadcms/richtext-lexical'
import type { Block } from 'payload'
import { linkFields } from '../fields/common'
import { agencyBlocks } from './agency'

export const contentBlocks = (): Block[] => [
  ...agencyBlocks(),
  { slug: 'hero', labels: { singular: 'Первый экран', plural: 'Первые экраны' }, fields: [
    { name: 'eyebrow', label: 'Надзаголовок', type: 'text' },
    { name: 'heading', label: 'Заголовок', type: 'text', required: true },
    { name: 'description', label: 'Описание', type: 'textarea' },
    { name: 'image', label: 'Изображение', type: 'upload', relationTo: 'media' },
    { name: 'links', label: 'Кнопки', type: 'array', fields: linkFields(), maxRows: 2 },
  ] },
  { slug: 'text', labels: { singular: 'Текст', plural: 'Тексты' }, fields: [
    { name: 'heading', label: 'Заголовок', type: 'text' },
    { name: 'body', label: 'Содержимое', type: 'richText', editor: lexicalEditor(), required: true },
  ] },
  { slug: 'media', labels: { singular: 'Изображение, видео или документ', plural: 'Медиа' }, fields: [
    { name: 'file', label: 'Файл', type: 'upload', relationTo: 'media', required: true },
    { name: 'caption', label: 'Подпись', type: 'text' },
  ] },
  { slug: 'gallery', labels: { singular: 'Галерея', plural: 'Галереи' }, fields: [
    { name: 'heading', label: 'Заголовок', type: 'text' },
    { name: 'images', label: 'Изображения', type: 'upload', relationTo: 'media', hasMany: true, required: true },
  ] },
  { slug: 'features', labels: { singular: 'Преимущества', plural: 'Преимущества' }, fields: [
    { name: 'heading', label: 'Заголовок', type: 'text' },
    { name: 'items', label: 'Пункты', type: 'array', fields: [
      { name: 'title', label: 'Заголовок', type: 'text', required: true },
      { name: 'description', label: 'Описание', type: 'textarea' },
      { name: 'icon', label: 'Иконка', type: 'upload', relationTo: 'media' },
    ] },
  ] },
  { slug: 'cta', labels: { singular: 'Призыв к действию', plural: 'Призывы к действию' }, fields: [
    { name: 'heading', label: 'Заголовок', type: 'text', required: true },
    { name: 'description', label: 'Описание', type: 'textarea' },
    { name: 'links', label: 'Кнопки', type: 'array', fields: linkFields() },
  ] },
  { slug: 'services', labels: { singular: 'Подборка услуг', plural: 'Подборки услуг' }, fields: [
    { name: 'heading', label: 'Заголовок', type: 'text' },
    { name: 'items', label: 'Выбранные услуги', type: 'relationship', relationTo: 'services', hasMany: true },
  ] },
  { slug: 'cases', labels: { singular: 'Подборка кейсов', plural: 'Подборки кейсов' }, fields: [
    { name: 'heading', label: 'Заголовок', type: 'text' },
    { name: 'items', label: 'Выбранные кейсы', type: 'relationship', relationTo: 'cases', hasMany: true },
  ] },
]
export const pageBlocks = (): Block[] => [...contentBlocks(), {
  slug: 'shared', labels: { singular: 'Общий блок', plural: 'Общие блоки' },
  fields: [{ name: 'section', label: 'Выберите общий блок', type: 'relationship', relationTo: 'shared-sections', required: true }],
}]
