import { getPayload, type CollectionSlug, type Where } from 'payload'
import sharp from 'sharp'
import config from '../src/payload.config'
import { jobsToken } from '../src/lib/cms/scheduling'
if (
  process.env.DEPLOYMENT_ENV === 'production' ||
  process.env.SITE_INDEXING === 'true'
)
  throw new Error('Demo seeding is forbidden in indexing-enabled production')
const payload = await getPayload({ config })
const text = (value: string) => ({
  root: {
    type: 'root',
    version: 1,
    format: '' as const,
    indent: 0,
    direction: 'ltr' as const,
    children: [
      {
        type: 'paragraph',
        version: 1,
        format: '' as const,
        indent: 0,
        direction: 'ltr' as const,
        children: [
          {
            type: 'text',
            version: 1,
            format: 0,
            detail: 0,
            mode: 'normal',
            style: '',
            text: value,
          },
        ],
      },
    ],
  },
})
const definitions = {
  services: [
    'yandex-direct',
    'website-development',
    'web-design',
    'digital-marketing',
    'analytics',
    'graphic-design',
    'crm-integration',
    'it-solutions',
  ],
  cases: Array.from({ length: 8 }, (_, i) => `showcase-${i + 1}`),
  posts: Array.from({ length: 12 }, (_, i) => `editorial-demo-${i + 1}`),
  pages: ['home', 'privacy', 'about', 'contacts'],
}
try {
  for (const [slug, titleRU, titleEN, bodyRU, bodyEN] of [
    [
      'about',
      'Об агентстве — демо',
      'About the agency — demo',
      'Демонстрационная страница агентства. Здесь можно рассказать о подходе, специализации и принципах работы. Реальные сведения о компании, команде и реквизитах добавляются перед выпуском.',
      'Demo agency page. Replace this introduction with verified information about the company, team and approach.',
    ],
    [
      'contacts',
      'Контакты — демо',
      'Contacts — demo',
      'Демонстрационная страница контактов. Актуальные телефон, почта и Telegram задаются в настройках сайта. Форма ниже сохраняет обращение в админке.',
      'Demo contacts page. Contact details are managed in site settings. The form below saves requests in the admin.',
    ],
  ]) {
    const found = await payload.find({
      collection: 'pages',
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
      draft: true,
    })
    if (found.totalDocs) continue
    const data = (title: string, body: string, locale: string) => ({
      title,
      slug,
      enabledLocales: ['ru', 'en'] as ('ru' | 'en')[],
      _status: 'published' as const,
      layout: [
        { blockType: 'text', heading: title, body: text(body) },
        ...(slug === 'contacts'
          ? [
              {
                blockType: 'contactPanel',
                nameLabel: locale === 'ru' ? 'Имя' : 'Name',
                phoneLabel: locale === 'ru' ? 'Телефон' : 'Phone',
                messageLabel: locale === 'ru' ? 'Сообщение' : 'Message',
                submitLabel: locale === 'ru' ? 'Отправить' : 'Send',
                successMessage:
                  locale === 'ru' ? 'Заявка сохранена' : 'Request saved',
                consentLabel:
                  locale === 'ru'
                    ? 'Согласен с политикой конфиденциальности'
                    : 'I agree to the privacy policy',
                privacyLink: '/privacy',
                heading:
                  locale === 'ru'
                    ? 'Обсудим задачу'
                    : 'Tell us about your project',
                description:
                  locale === 'ru'
                    ? 'Тестовая форма обратной связи'
                    : 'Demo contact form',
              },
            ]
          : [
              {
                blockType: 'cta',
                heading:
                  locale === 'ru' ? 'Познакомимся ближе' : 'Get in touch',
                links: [
                  {
                    label: locale === 'ru' ? 'Услуги' : 'Services',
                    href: '/services',
                  },
                  {
                    label: locale === 'ru' ? 'Кейсы' : 'Case studies',
                    href: '/cases',
                  },
                  {
                    label: locale === 'ru' ? 'Контакты' : 'Contacts',
                    href: '/contacts',
                  },
                ],
              },
            ]),
      ],
    })
    const page = await payload.create({
      collection: 'pages',
      locale: 'ru',
      data: data(titleRU, bodyRU, 'ru') as never,
    })
    await payload.update({
      collection: 'pages',
      id: page.id,
      locale: 'en',
      data: data(titleEN, bodyEN, 'en') as never,
    })
  }
  let files = 0,
    updates = 0
  for (const [collection, slugs] of Object.entries(definitions)) {
    const found = await payload.find({
      collection: collection as CollectionSlug,
      where: { slug: { in: slugs } } as Where,
      pagination: false,
      depth: 0,
      draft: true,
    })
    for (const base of found.docs) {
      if (
        !('slug' in base) ||
        !('title' in base) ||
        !('seo' in base) ||
        !('cover' in base)
      )
        continue
      const filename = `stage4-${collection}-${base.slug}.png`
      let image = (
        await payload.find({
          collection: 'media',
          where: { filename: { equals: filename } },
          limit: 1,
        })
      ).docs[0]
      if (!image) {
        const number = slugs.indexOf(base.slug) + 1
        const buffer = await sharp(
          Buffer.from(
            `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="720"><rect width="1200" height="720" fill="#121212"/><circle cx="1000" cy="180" r="330" fill="#ff5a30"/><circle cx="1020" cy="600" r="200" fill="#cf36a4"/><text x="72" y="180" fill="white" font-family="sans-serif" font-size="62">USKEL / DEMO ${number}</text><text x="72" y="370" fill="white" font-family="sans-serif" font-size="40">${collection.toUpperCase()}</text><text x="72" y="600" fill="#bbbbbb" font-family="sans-serif" font-size="26">PLACEHOLDER / NOT A CLIENT PROJECT</text></svg>`,
          ),
        )
          .png()
          .toBuffer()
        image = await payload.create({
          collection: 'media',
          data: {
            alt: `Демонстрационная обложка: ${base.title}`,
            caption: 'Тестовое изображение, не материалы реального проекта.',
          },
          file: {
            name: filename,
            mimetype: 'image/png',
            size: buffer.length,
            data: buffer,
          },
        })
        await payload.update({
          collection: 'media',
          id: image.id,
          locale: 'en',
          data: {
            alt: `Demo cover: ${collection} ${number}`,
            caption: 'Placeholder, not an actual client project.',
          },
        })
        files++
      }
      for (const locale of ['ru', 'en'] as const) {
        const doc = await payload.findByID({
          collection: collection as CollectionSlug,
          id: base.id,
          locale,
          fallbackLocale: false,
          depth: 0,
          draft: true,
        })
        if (
          !('title' in doc) ||
          !doc.title ||
          !('seo' in doc) ||
          !('cover' in doc)
        )
          continue
        const seo = doc.seo || {}
        const nextSEO = {
          ...seo,
          title:
            !seo.title || seo.title === `${doc.title} — USKEL`
              ? doc.title
              : seo.title,
          description:
            seo.description ||
            (locale === 'ru'
              ? `Демонстрационный материал «${doc.title}» для проверки сайта USKEL. Тестовые сведения заменяются перед выпуском.`
              : `Demo content: ${doc.title}. Placeholder content for testing USKEL, to be replaced before launch.`),
          image: seo.image || image.id,
        }
        if (
          !doc.cover ||
          !seo.title ||
          seo.title === `${doc.title} — USKEL` ||
          !seo.description ||
          !seo.image
        ) {
          await payload.update({
            collection: collection as CollectionSlug,
            id: doc.id,
            locale,
            data: {
              cover: doc.cover || image.id,
              seo: nextSEO,
              ...('_status' in doc ? { _status: doc._status } : {}),
            } as never,
            draft: '_status' in doc && doc._status === 'draft',
          })
          updates++
        }
      }
    }
  }
  for (const [collection, slugs] of [
    [
      'service-directions',
      ['marketing', 'development', 'design', 'automation'],
    ],
    ['case-categories', ['websites', 'yandex-direct', 'branding']],
    ['content-types', ['articles', 'news']],
    ['blog-categories', ['marketing']],
    ['authors', ['usk-editorial']],
    ['tags', ['digital']],
  ] as const) {
    const found = await payload.find({
      collection,
      where: { slug: { in: [...slugs] } },
      pagination: false,
      depth: 0,
    })
    for (const item of found.docs)
      for (const locale of ['ru', 'en'] as const) {
        const doc = await payload.findByID({
          collection,
          id: item.id,
          locale,
          fallbackLocale: false,
          depth: 0,
        })
        if (
          !doc.title ||
          (doc.seo?.title &&
            doc.seo.title !== `${doc.title} — USKEL` &&
            doc.seo?.description)
        )
          continue
        await payload.update({
          collection,
          id: doc.id,
          locale,
          data: {
            seo: {
              ...doc.seo,
              title:
                !doc.seo?.title || doc.seo.title === `${doc.title} — USKEL`
                  ? doc.title
                  : doc.seo.title,
              description:
                doc.seo?.description ||
                (locale === 'ru'
                  ? `Демонстрационный раздел «${doc.title}» сайта USKEL.`
                  : `Demonstration section: ${doc.title}, USKEL.`),
            },
          },
        })
        updates++
      }
  }
  console.log(
    `Stage 4 demo ready: ${files} new covers, ${updates} records enriched. Existing nonempty content preserved.`,
  )
  const baseURL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  try {
    await fetch(new URL('/api/revalidate', baseURL), {
      method: 'POST',
      headers: { Authorization: `Bearer ${jobsToken()}` },
      signal: AbortSignal.timeout(5000),
    })
  } catch {
    /* Server may be offline during CLI seeding. */
  }
} finally {
  await payload.destroy()
}
