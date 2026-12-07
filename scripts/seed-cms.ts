import { getPayload, type CollectionSlug, type Where } from 'payload'
import sharp from 'sharp'
import config from '../src/payload.config'

if (process.env.DEPLOYMENT_ENV === 'production' || process.env.SITE_INDEXING === 'true') throw new Error('Demo seeding is forbidden in indexing-enabled production')
const payload = await getPayload({ config })
// Only create missing demo records; never replace the owner's existing content.
async function ensure(collection: CollectionSlug, where: Where, data: Record<string, unknown>) {
  const found = await payload.find({ collection, where, limit: 1, depth: 0 })
  return found.docs[0]?.id ?? (await payload.create({ collection, data: data as never, locale: 'ru' })).id
}
const bySlug = (slug: string): Where => ({ slug: { equals: slug } })
try {
  let mediaID = (await payload.find({ collection: 'media', where: { filename: { equals: 'demo-project.png' } }, limit: 1 })).docs[0]?.id
  if (!mediaID) {
    const data = await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="720"><rect width="1200" height="720" fill="#222222"/><circle cx="920" cy="360" r="220" fill="#ff5a30"/><text x="80" y="340" fill="white" font-family="sans-serif" font-size="80">USKEL</text><text x="80" y="430" fill="white" font-family="sans-serif" font-size="32">DEMO PROJECT</text></svg>')).png().toBuffer()
    mediaID = (await payload.create({ collection: 'media', data: { alt: 'Демонстрационное изображение проекта' }, file: { data, name: 'demo-project.png', mimetype: 'image/png', size: data.length } })).id
  }
  const header = await ensure('headers', { title: { equals: 'Основная — демо' } }, { title: 'Основная — демо', variant: 'default', brand: 'USKEL', links: [{ label: 'Демо CMS', href: '/cms-demo' }] })
  const footer = await ensure('footers', { title: { equals: 'Основной — демо' } }, { title: 'Основной — демо', variant: 'default', brand: 'USKEL', description: 'Тестовый контент для проверки конструктора. Не является описанием реальных проектов.', copyright: '© USKEL — демонстрация' })
  const blogHeader = await ensure('headers', { title: { equals: 'Блог — демо' } }, { title: 'Блог — демо', variant: 'blog', brand: 'USKEL / Блог', links: [{ label: 'Главная', href: '/' }, { label: 'Демо CMS', href: '/cms-demo' }] })
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  await payload.updateGlobal({ slug: 'site-settings', data: {
    defaultHeader: settings.defaultHeader || header,
    defaultFooter: settings.defaultFooter || footer,
    sections: { ...settings.sections, blog: { ...settings.sections?.blog, header: settings.sections?.blog?.header || blogHeader } },
  } })
  const direction = await ensure('service-directions', bySlug('demo-marketing'), { title: 'Маркетинг — демо', slug: 'demo-marketing' })
  const caseCategory = await ensure('case-categories', bySlug('demo-direct'), { title: 'Яндекс Директ — демо', slug: 'demo-direct' })
  const service = await ensure('services', bySlug('demo-direct'), { title: 'Настройка рекламы — демо', slug: 'demo-direct', direction, _status: 'published', enabledLocales: ['ru'], excerpt: 'Пример услуги для проверки связей и блоков.', layout: [{ blockType: 'features', heading: 'Состав услуги', items: [{ title: 'Анализ' }, { title: 'Настройка' }, { title: 'Отчётность' }] }] })
  const project = await ensure('cases', bySlug('demo-project'), { title: 'Демонстрационный кейс', slug: 'demo-project', category: caseCategory, services: [service], _status: 'published', enabledLocales: ['ru'], cover: mediaID, year: 2026, layout: [{ blockType: 'media', file: mediaID, caption: 'Тестовое изображение; реальные материалы будут добавлены позже.' }] })
  const articleType = await ensure('content-types', bySlug('articles'), { title: 'Статьи', slug: 'articles', categoryMode: 'required' })
  const newsType = await ensure('content-types', bySlug('news'), { title: 'Новости', slug: 'news', categoryMode: 'none' })
  const category = await ensure('blog-categories', bySlug('demo-marketing'), { title: 'Маркетинг — демо', slug: 'demo-marketing', contentType: articleType })
  const author = await ensure('authors', bySlug('demo-author'), { title: 'Демонстрационный автор', slug: 'demo-author', bio: 'Тестовый профиль, не реальный сотрудник.' })
  const tag = await ensure('tags', bySlug('demo'), { title: 'Демо', slug: 'demo' })
  const shared = await ensure('shared-sections', { title: { equals: 'Общий CTA — демо' } }, { title: 'Общий CTA — демо', enabledLocales: ['ru'], _status: 'published', layout: [{ blockType: 'cta', heading: 'Обсудим ваш проект', description: 'Этот блок меняется в одном месте на всех страницах, где он выбран.', links: [{ label: 'Посмотреть услугу', href: '/services/demo-marketing/demo-direct' }] }] })
  for (const [slug, title, type, postCategory] of [['demo-guide', 'Пример статьи', articleType, category], ['demo-launch', 'Пример новости', newsType, undefined]] as const) {
    await ensure('posts', bySlug(slug), { title, slug, contentType: type, category: postCategory, authors: [author], tags: [tag], _status: 'published', enabledLocales: ['ru'], layout: [{ blockType: 'hero', heading: 'Тестовая публикация', description: 'Контент полностью редактируется через админку.' }, { blockType: 'shared', section: shared }] })
  }
  const page = await ensure('pages', bySlug('cms-demo'), { title: 'Конструктор страниц — демо', slug: 'cms-demo', enabledLocales: ['ru', 'en'], _status: 'published', layout: [
    { blockType: 'hero', heading: 'Локальные и общие блоки', description: 'Тестовая страница второго этапа. Дизайн из Figma будет перенесён на следующем этапе.', image: mediaID },
    { blockType: 'services', heading: 'Услуги', items: [service] },
    { blockType: 'cases', heading: 'Кейсы', items: [project] },
    { blockType: 'shared', section: shared },
  ] })
  const english = await payload.findByID({ collection: 'pages', id: page, locale: 'en', fallbackLocale: false, depth: 0 })
  if (!english.title) await payload.update({ collection: 'pages', id: page, locale: 'en', data: { title: 'Page builder — demo', layout: [{ blockType: 'hero', heading: 'Editable page builder', description: 'Demo content for testing. Figma design follows in the next stage.', image: mediaID }], _status: 'published' } })
  console.log('Demo CMS content is ready: /cms-demo and /en/cms-demo. Existing records were preserved.')
} finally { await payload.destroy() }
