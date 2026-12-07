import { getPayload, type CollectionSlug, type Where } from 'payload'
import config from '../src/payload.config'
import { jobsToken } from '../src/lib/cms/scheduling'
if (
  process.env.DEPLOYMENT_ENV === 'production' ||
  process.env.SITE_INDEXING === 'true'
)
  throw new Error('Demo seeding is forbidden in indexing-enabled production')
const payload = await getPayload({ config })
const ids = new Map<string, number>()
async function ensure(
  collection: CollectionSlug,
  key: string,
  data: Record<string, unknown>,
  where: Where = { slug: { equals: key } },
) {
  const found = await payload.find({
    collection,
    where,
    limit: 1,
    depth: 0,
    locale: 'ru',
  })
  const existing = found.docs[0]
  const id =
    existing?.id ??
    (await payload.create({ collection, locale: 'ru', data: data as never })).id
  ids.set(`${collection}:${key}`, id)
  return { id, created: !existing }
}
const text = (value: string) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: [
      {
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        textFormat: 0,
        textStyle: '',
        children: [
          {
            type: 'text',
            version: 1,
            text: value,
            format: 0,
            detail: 0,
            mode: 'normal',
            style: '',
          },
        ],
      },
    ],
  },
})
try {
  const serviceData = [
    [
      'yandex-direct',
      'Яндекс Директ',
      'Yandex Direct',
      'marketing',
      'Запускаем контекстную рекламу в поисковых системах и партнёрских сетях Яндекса, максимизируя охват и конверсию.',
    ],
    [
      'website-development',
      'Разработка сайтов',
      'Website development',
      'development',
      'Создаём сайты, оптимизированные для мобильных устройств, с понятной структурой и удобным интерфейсом.',
    ],
    [
      'web-design',
      'Веб-дизайн',
      'Web design',
      'design',
      'Разрабатываем актуальный дизайн, который помогает пользователям находить нужное и достигать целей.',
    ],
    [
      'digital-marketing',
      'Digital-маркетинг',
      'Digital marketing',
      'marketing',
      'Объединяем рекламные каналы, контент и аналитику в единую стратегию продвижения вашего бизнеса.',
    ],
    [
      'analytics',
      'Аналитика',
      'Analytics',
      'marketing',
      'Настраиваем веб-аналитику и отслеживание ключевых показателей, чтобы решения опирались на данные.',
    ],
    [
      'graphic-design',
      'Графический дизайн',
      'Graphic design',
      'design',
      'Создаём визуальную систему бренда, рекламные материалы и графику для цифровых площадок.',
    ],
    [
      'crm-integration',
      'Интеграция CRM',
      'CRM integration',
      'automation',
      'Автоматизируем работу с обращениями и продажами, объединяем сайт и процессы вашей команды.',
    ],
    [
      'it-solutions',
      'Разработка IT-решений',
      'Custom software',
      'development',
      'Разрабатываем цифровые инструменты под задачи бизнеса и поддерживаем их развитие.',
    ],
  ] as const
  for (const [slug, ru, en] of [
    ['marketing', 'Маркетинг', 'Marketing'],
    ['development', 'Разработка', 'Development'],
    ['design', 'Дизайн', 'Design'],
    ['automation', 'Автоматизация', 'Automation'],
  ] as const) {
    const item = await ensure('service-directions', slug, { slug, title: ru })
    const translated = await payload.findByID({
      collection: 'service-directions',
      id: item.id,
      locale: 'en',
      fallbackLocale: false,
    })
    if (!translated.title)
      await payload.update({
        collection: 'service-directions',
        id: item.id,
        locale: 'en',
        data: { title: en },
      })
  }
  const serviceIDs: number[] = []
  for (const [slug, title, en, direction, excerpt] of serviceData) {
    const item = await ensure('services', slug, {
      slug,
      title,
      excerpt,
      direction: ids.get(`service-directions:${direction}`),
      enabledLocales: ['ru', 'en'],
      _status: 'published',
      layout: [
        {
          blockType: 'text',
          heading: 'Как мы работаем',
          body: text(
            'Демонстрационное описание услуги. Анализируем задачу, предлагаем подход, согласуем этапы и проверяем результат. Содержание можно изменить в админке.',
          ),
        },
        {
          blockType: 'features',
          heading: 'Этапы работы',
          items: [
            {
              title: 'Погружение в задачу',
              description: 'Исследуем бизнес, аудиторию и текущие процессы.',
            },
            {
              title: 'Реализация',
              description: 'Согласуем решение и запускаем работу.',
            },
            {
              title: 'Развитие',
              description: 'Анализируем результат и совершенствуем решение.',
            },
          ],
        },
      ],
    })
    serviceIDs.push(item.id)
    const translated = await payload.findByID({
      collection: 'services',
      id: item.id,
      locale: 'en',
      fallbackLocale: false,
    })
    if (!translated.title)
      await payload.update({
        collection: 'services',
        id: item.id,
        locale: 'en',
        data: {
          title: en,
          excerpt:
            'Demo service: research, implementation and continuous improvement.',
          layout: [
            {
              blockType: 'text',
              heading: 'Our approach',
              body: text(
                'Demo content. We study the challenge, propose a solution, agree milestones and measure results. Edit this content in the CMS.',
              ),
            },
          ],
          _status: 'published',
        },
      })
  }
  for (const [slug, title, en] of [
    ['websites', 'Разработка сайтов', 'Websites'],
    ['yandex-direct', 'Яндекс Директ', 'Yandex Direct'],
    ['branding', 'Дизайн', 'Design'],
  ] as const) {
    const item = await ensure('case-categories', slug, { slug, title })
    const translated = await payload.findByID({
      collection: 'case-categories',
      id: item.id,
      locale: 'en',
      fallbackLocale: false,
    })
    if (!translated.title)
      await payload.update({
        collection: 'case-categories',
        id: item.id,
        locale: 'en',
        data: { title: en },
      })
  }
  const caseIDs: number[] = []
  for (const [i, title] of [
    'EasyLeads',
    'Фасадные кронштейны',
    'Аттар Электро',
    'Орхидея',
    'Реклама Dyson',
    'Сервис бронирования',
    'Интернет-магазин',
    'Бренд для стартапа',
  ].entries()) {
    const slug = `showcase-${i + 1}`
    const item = await ensure('cases', slug, {
      slug,
      title: `${title} · демо`,
      excerpt:
        'Демонстрационный кейс для проверки сайта. Названия и результаты требуют замены рабочими материалами.',
      category: ids.get(
        `case-categories:${i % 3 === 0 ? 'websites' : i % 3 === 1 ? 'yandex-direct' : 'branding'}`,
      ),
      services: [serviceIDs[i % serviceIDs.length]],
      year: i === 0 ? 2023 : 2024,
      enabledLocales: ['ru', 'en'],
      _status: 'published',
      layout: [
        {
          blockType: 'text',
          heading: 'О проекте',
          body: text(
            'Тестовый кейс. Здесь будут задача клиента, выбранный подход, этапы реализации и подтверждённые результаты. Это демонстрационное наполнение, а не отчёт о реальном проекте.',
          ),
        },
        {
          blockType: 'features',
          heading: 'Состав работ',
          items: [
            { title: 'Задача', description: 'Понять потребности аудитории.' },
            { title: 'Решение', description: 'Создать удобный цифровой опыт.' },
            {
              title: 'Результат',
              description:
                'Добавить подтверждённые показатели после завершения проекта.',
            },
          ],
        },
      ],
    })
    caseIDs.push(item.id)
    const translated = await payload.findByID({
      collection: 'cases',
      id: item.id,
      locale: 'en',
      fallbackLocale: false,
    })
    if (!translated.title)
      await payload.update({
        collection: 'cases',
        id: item.id,
        locale: 'en',
        data: {
          title: `Demo project ${i + 1}`,
          excerpt:
            'Demonstration case study, not a report of actual client results.',
          layout: [
            {
              blockType: 'text',
              heading: 'About this demo',
              body: text(
                'Placeholder case study. Replace this content with the client brief, approach and verified results.',
              ),
            },
          ],
          _status: 'published',
        },
      })
  }
  const articleType = await ensure('content-types', 'articles', {
    slug: 'articles',
    title: 'Статьи',
    categoryMode: 'required',
  })
  const newsType = await ensure('content-types', 'news', {
    slug: 'news',
    title: 'Новости',
    categoryMode: 'none',
  })
  for (const [id, title] of [
    [articleType.id, 'Articles'],
    [newsType.id, 'News'],
  ] as const) {
    const translated = await payload.findByID({
      collection: 'content-types',
      id,
      locale: 'en',
      fallbackLocale: false,
    })
    if (!translated.title)
      await payload.update({
        collection: 'content-types',
        id,
        locale: 'en',
        data: { title },
      })
  }
  const blogCategory = await ensure(
    'blog-categories',
    'marketing',
    { slug: 'marketing', title: 'Маркетинг', contentType: articleType.id },
    { key: { equals: `${articleType.id}:marketing` } },
  )
  const author = await ensure('authors', 'usk-editorial', {
    slug: 'usk-editorial',
    title: 'Редакция USK DEV.',
    bio: 'Демонстрационный профиль автора. Материалы подготовлены для проверки функциональности сайта.',
  })
  const tag = await ensure('tags', 'digital', {
    slug: 'digital',
    title: 'Digital',
  })
  for (const [collection, id, data] of [
    ['blog-categories', blogCategory.id, { title: 'Marketing' }],
    [
      'authors',
      author.id,
      {
        title: 'USK DEV. editorial',
        bio: 'Demo author profile for testing the website.',
      },
    ],
    ['tags', tag.id, { title: 'Digital' }],
  ] as const) {
    const translated = await payload.findByID({
      collection,
      id,
      locale: 'en',
      fallbackLocale: false,
    })
    if (!('title' in translated) || !translated.title)
      await payload.update({ collection, id, locale: 'en', data })
  }
  for (let i = 0; i < 12; i++) {
    const title = [
      'Как выбрать digital-стратегию',
      'Что важно при запуске сайта',
      'Зачем бизнесу сквозная аналитика',
      'Обновления агентства',
    ][i % 4]
    const item = await ensure('posts', `editorial-demo-${i + 1}`, {
      slug: `editorial-demo-${i + 1}`,
      title: `${title}${i > 3 ? ` — часть ${Math.floor(i / 4) + 1}` : ''}`,
      excerpt:
        'Тестовая публикация для проверки блога, категорий, тегов и авторов.',
      contentType: i % 4 === 3 ? newsType.id : articleType.id,
      category: i % 4 === 3 ? undefined : blogCategory.id,
      authors: [author.id],
      tags: [tag.id],
      enabledLocales: ['ru', 'en'],
      _status: 'published',
      layout: [
        {
          blockType: 'text',
          heading: 'Демонстрационный материал',
          body: text(
            'Это тестовый материал. Администратор может собирать публикацию из текстов, изображений, видео, галерей и общих блоков без редактирования кода. Замените текст перед публичным запуском сайта.',
          ),
        },
        {
          blockType: 'cta',
          heading: 'Обсудим вашу задачу',
          links: [{ label: 'Связаться с нами', href: '/#contact' }],
        },
      ],
    })
    const translated = await payload.findByID({
      collection: 'posts',
      id: item.id,
      locale: 'en',
      fallbackLocale: false,
    })
    if (!translated.title)
      await payload.update({
        collection: 'posts',
        id: item.id,
        locale: 'en',
        data: {
          title: `Digital insights — demo ${i + 1}`,
          excerpt:
            'Demo post to test the blog, categories, tags and author pages.',
          layout: [
            {
              blockType: 'text',
              heading: 'Demo content',
              body: text(
                'Editors can build posts from text, media, galleries and shared blocks without code. Replace this sample before launch.',
              ),
            },
          ],
          _status: 'published',
        },
      })
  }
  const header = await ensure(
    'headers',
    'figma-header',
    {
      title: 'Основная — Figma',
      brand: 'USK DEV.',
      variant: 'default',
      links: [
        { label: 'Главная', href: '/' },
        { label: 'Услуги', href: '/services' },
        { label: 'Кейсы', href: '/cases' },
        { label: 'Блог', href: '/blog' },
        { label: 'Контакты', href: '/#contact' },
      ],
      button: { label: 'Обсудить проект', href: '/#contact' },
    },
    { title: { equals: 'Основная — Figma' } },
  )
  const blogHeader = await ensure(
    'headers',
    'figma-blog-header',
    {
      title: 'Блог — Figma',
      brand: 'USK DEV.',
      variant: 'blog',
      links: [
        { label: 'Главная', href: '/' },
        { label: 'Блог', href: '/blog' },
        { label: 'Авторы', href: '/blog/authors' },
        { label: 'Теги', href: '/blog/tags' },
        { label: 'Услуги', href: '/services' },
      ],
    },
    { title: { equals: 'Блог — Figma' } },
  )
  const footer = await ensure(
    'footers',
    'figma-footer',
    {
      title: 'Основной — Figma',
      brand: 'USK DEV.',
      variant: 'default',
      description:
        'Рассмотрим способы повышения эффективности вашего бизнеса. Разберём все ваши вопросы.',
      button: { label: 'Связаться с нами', href: '/#contact' },
      copyright:
        '©2026 USK Development\nВсе права защищены\nВсе цены, указанные на сайте, не являются публичной офертой',
      links: [{ label: 'Политика конфиденциальности', href: '/privacy' }],
    },
    { title: { equals: 'Основной — Figma' } },
  )
  for (const [collection, id, data] of [
    [
      'headers',
      header.id,
      {
        links: [
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Work', href: '/cases' },
          { label: 'Blog', href: '/blog' },
          { label: 'Contact', href: '/#contact' },
        ],
        button: { label: 'Discuss a project', href: '/#contact' },
      },
    ],
    [
      'headers',
      blogHeader.id,
      {
        links: [
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
          { label: 'Authors', href: '/blog/authors' },
          { label: 'Tags', href: '/blog/tags' },
          { label: 'Services', href: '/services' },
        ],
      },
    ],
    [
      'footers',
      footer.id,
      {
        description:
          'Let’s explore how to make your business more effective. We will discuss your questions.',
        button: { label: 'Contact us', href: '/#contact' },
        copyright: '©2026 USK Development\nAll rights reserved',
        links: [{ label: 'Privacy policy', href: '/privacy' }],
      },
    ],
  ] as const) {
    const translated = await payload.findByID({
      collection,
      id,
      locale: 'en',
      fallbackLocale: false,
    })
    if (!('links' in translated) || !translated.links?.length)
      await payload.update({
        collection,
        id,
        locale: 'en',
        data: data as never,
      })
  }
  const home = await ensure('pages', 'home', {
    slug: 'home',
    title: 'Агентство комплексного digital-маркетинга',
    enabledLocales: ['ru', 'en'],
    _status: 'published',
    layout: [
      {
        blockType: 'agencyHero',
        lines: [
          { accent: 'U', text: '—Unique' },
          { accent: 'S', text: '—Sale' },
          { accent: 'K', text: '—Kit' },
        ],
        title: 'Агентство комплексного digital-маркетинга',
        description:
          'Предлагаем уникальные и эффективные решения в сфере маркетинга для каждого клиента. Мы относимся с уважением к вам и вашему делу.',
        link: { label: 'Перейти в каталог', href: '/services' },
      },
      {
        blockType: 'agencyIntro',
        eyebrow: 'Помогаем',
        heading: 'достигать своих\nбизнес-целей',
        items: [
          {
            icon: 'direct',
            text: 'Специализируемся на рекламе в Яндекс.Директе',
            highlight: 'Яндекс.Директе',
          },
          {
            icon: 'design',
            text: 'Разрабатываем актуальный графический и веб-дизайн',
            highlight: 'графический и веб-дизайн',
          },
          {
            icon: 'development',
            text: 'Создаём сайты, которые отвечают современным требованиям',
            highlight: 'Создаём сайты',
          },
          {
            icon: 'experience',
            text: 'Более 8 лет успешной работы на рынке digital-маркетинга',
            highlight: 'Более 8 лет',
          },
          {
            icon: 'products',
            text: 'Собственные разработки в диджитал сфере',
            highlight: 'Собственные разработки',
          },
          {
            icon: 'process',
            text: 'Гибкие рабочие процессы и методы управления проектами',
            highlight: 'управления проектами',
          },
        ],
      },
      {
        blockType: 'serviceCatalog',
        heading: 'Что мы\nумеем',
        items: serviceIDs,
        link: { label: 'Все услуги', href: '/services' },
      },
      {
        blockType: 'caseShowcase',
        heading: 'Наши\nработы',
        introTitle: 'Последние релизы',
        description:
          'В этом блоке мы должны рассказать про очередную «команду профессионалов», «нереально выгодные цены» и удивить «огромным опытом». Но не в этот раз, смотрите кейсы и делайте выводы сами.',
        items: caseIDs,
        moreLabel: 'Посмотреть ещё',
        link: { label: 'Страница всех кейсов', href: '/cases' },
      },
      {
        blockType: 'benefits',
        heading: 'Что вы получаете',
        description:
          'Вы получаете все преимущества агентства полного цикла по дизайну, разработке, рекламе и аналитике',
        items: [
          'Эффективная настройка рекламы',
          'Комплексный подход',
          'Использование внутренних разработок агентства',
          'Оперативное решение всех вопросов',
          'Актуальные и современные технические решения',
          'Контроль на всех этапах',
          'Бесплатная консультация',
          'Разработка продающего дизайна и сайта',
          'Документооборот без рутины',
        ].map((text) => ({ text })),
      },
      {
        blockType: 'contactPanel',
        heading: 'Получите индивидуального партнёра в развитии вашего бизнеса',
        description:
          'Оставьте заявку и мы свяжемся с вами, чтобы ответить на все вопросы',
        nameLabel: 'Имя',
        phoneLabel: 'Телефон',
        messageLabel: 'Расскажите о вашем проекте',
        submitLabel: 'Оставить заявку',
        successMessage: 'Спасибо! Ваша заявка принята.',
        consentLabel: 'Согласен с политикой конфиденциальности',
        privacyLink: '/privacy',
      },
    ],
  })
  const homeEN = await payload.findByID({
    collection: 'pages',
    id: home.id,
    locale: 'en',
    fallbackLocale: false,
  })
  if (!homeEN.title)
    await payload.update({
      collection: 'pages',
      id: home.id,
      locale: 'en',
      data: {
        title: 'Digital marketing agency',
        layout: [
          {
            blockType: 'agencyHero',
            lines: [
              { accent: 'U', text: '—Unique' },
              { accent: 'S', text: '—Sale' },
              { accent: 'K', text: '—Kit' },
            ],
            title: 'A full-service digital marketing agency',
            description:
              'We create practical marketing, design and technology solutions that help businesses grow.',
            link: { label: 'Explore services', href: '/services' },
          },
          {
            blockType: 'agencyIntro',
            eyebrow: 'We help you',
            heading: 'Reach your\nbusiness goals',
            items: [
              {
                icon: 'direct',
                text: 'Performance advertising driven by data',
                highlight: 'advertising',
              },
              {
                icon: 'design',
                text: 'Graphic and web design for modern brands',
                highlight: 'design',
              },
              {
                icon: 'development',
                text: 'Websites designed for your customers',
                highlight: 'Websites',
              },
              {
                icon: 'experience',
                text: 'An integrated approach to every challenge',
                highlight: 'integrated approach',
              },
              {
                icon: 'products',
                text: 'Our own digital products and tools',
                highlight: 'digital products',
              },
              {
                icon: 'process',
                text: 'Clear communication and flexible processes',
                highlight: 'Clear communication',
              },
            ],
          },
          {
            blockType: 'serviceCatalog',
            heading: 'What we\ndo',
            items: serviceIDs,
            link: { label: 'All services', href: '/services' },
          },
          {
            blockType: 'caseShowcase',
            heading: 'Our\nwork',
            introTitle: 'Latest releases',
            description:
              'Explore demonstration projects to see how case studies work. Replace these examples with verified client projects.',
            items: caseIDs,
            moreLabel: 'Show more',
            link: { label: 'All case studies', href: '/cases' },
          },
          {
            blockType: 'benefits',
            heading: 'What you get',
            description:
              'Design, development, marketing and analytics in one team.',
            items: [
              'An integrated approach',
              'Clear communication',
              'Modern technology',
              'Performance marketing',
              'Continuous improvement',
            ].map((text) => ({ text })),
          },
          {
            blockType: 'contactPanel',
            heading: 'Find a partner for your next stage of growth',
            description:
              'Tell us about your project and we will get back to you.',
            nameLabel: 'Name',
            phoneLabel: 'Phone',
            messageLabel: 'Tell us about your project',
            submitLabel: 'Send request',
            successMessage: 'Thank you! Your request has been received.',
            consentLabel: 'I agree to the privacy policy',
            privacyLink: '/privacy',
          },
        ],
        _status: 'published',
      },
    })
  const policy = await ensure('pages', 'privacy', {
    slug: 'privacy',
    title: 'Политика конфиденциальности — демо',
    enabledLocales: ['ru', 'en'],
    _status: 'published',
    layout: [
      {
        blockType: 'text',
        body: text(
          'Демонстрационная страница. В локальной версии заявки сохраняются в тестовую базу для проверки работы формы. Перед публичным запуском необходимо заменить этот текст согласованной политикой и указать данные оператора.',
        ),
      },
    ],
  })
  const policyEN = await payload.findByID({
    collection: 'pages',
    id: policy.id,
    locale: 'en',
    fallbackLocale: false,
  })
  if (!policyEN.title)
    await payload.update({
      collection: 'pages',
      id: policy.id,
      locale: 'en',
      data: {
        title: 'Privacy policy — demo',
        layout: [
          {
            blockType: 'text',
            body: text(
              'Demo policy page for local testing. Replace this text with an approved privacy policy before the public launch.',
            ),
          },
        ],
        _status: 'published',
      },
    })
  for (const locale of ['ru', 'en'] as const) {
    const settings = await payload.findGlobal({
      slug: 'site-settings',
      locale,
      depth: 0,
    })
    const oldHeader =
      typeof settings.defaultHeader === 'number'
        ? await payload.findByID({
            collection: 'headers',
            id: settings.defaultHeader,
          })
        : null
    const oldFooter =
      typeof settings.defaultFooter === 'number'
        ? await payload.findByID({
            collection: 'footers',
            id: settings.defaultFooter,
          })
        : null
    const oldBlogHeader =
      typeof settings.sections?.blog?.header === 'number'
        ? await payload.findByID({
            collection: 'headers',
            id: settings.sections.blog.header,
          })
        : null
    const nextSettings = {
      phone: settings.phone || '+7 (993) 440-46-00',
      email: settings.email || 'info@usk-dev.ru',
      telegram: settings.telegram || 'https://t.me/uskelenovru',
      defaultHeader:
        !settings.defaultHeader || oldHeader?.title === 'Основная — демо'
          ? header.id
          : settings.defaultHeader,
      defaultFooter:
        !settings.defaultFooter || oldFooter?.title === 'Основной — демо'
          ? footer.id
          : settings.defaultFooter,
      sections: {
        ...settings.sections,
        services: {
          ...settings.sections?.services,
          heading:
            settings.sections?.services?.heading ||
            (locale === 'ru' ? 'Услуги' : 'Services'),
        },
        cases: {
          ...settings.sections?.cases,
          heading:
            settings.sections?.cases?.heading ||
            (locale === 'ru' ? 'Наши работы' : 'Our work'),
        },
        blog: {
          ...settings.sections?.blog,
          header:
            !settings.sections?.blog?.header ||
            oldBlogHeader?.title === 'Блог — демо'
              ? blogHeader.id
              : settings.sections.blog.header,
          heading:
            settings.sections?.blog?.heading ||
            (locale === 'ru' ? 'Блог' : 'Blog'),
          authorsHeading:
            settings.sections?.blog?.authorsHeading ||
            (locale === 'ru' ? 'Авторы' : 'Authors'),
          tagsHeading:
            settings.sections?.blog?.tagsHeading ||
            (locale === 'ru' ? 'Теги' : 'Tags'),
        },
      },
    }
    if (
      Object.entries(nextSettings).some(
        ([key, value]) =>
          JSON.stringify(settings[key as keyof typeof settings]) !==
          JSON.stringify(value),
      )
    ) {
      await payload.updateGlobal({
        slug: 'site-settings',
        locale,
        data: nextSettings,
      })
    }
  }
  try {
    const response = await fetch(
      new URL(
        '/api/revalidate',
        process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
      ),
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${jobsToken()}` },
        signal: AbortSignal.timeout(3000),
      },
    )
    if (!response.ok) throw Error()
    console.log('Public content cache revalidated.')
  } catch {
    console.log(
      'Application is offline: clear its cached data before reviewing newly seeded content.',
    )
  }
  console.log(
    'Design demo ready: /, /services, /cases, /blog and their /en versions. Existing page content was preserved.',
  )
} finally {
  await payload.destroy()
}
