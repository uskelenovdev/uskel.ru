import assert from 'node:assert/strict'
import { randomBytes, createHash } from 'node:crypto'
import { setTimeout } from 'node:timers/promises'
import sharp from 'sharp'

// Used only with SMOKE_ADMIN_BOOTSTRAP=1 against a disposable database.
export async function runCMSChecks({ request, headers, token, user }) {
  const suffix = randomBytes(4).toString('hex')
  const slug = (name) => `${name}-${suffix}`
  async function save(
    collection,
    data,
    { id, query = '', expected = 200, auth = headers } = {},
  ) {
    const res = await request(
      `/api/${collection}${id ? `/${id}` : ''}${query}`,
      {
        method: id ? 'PATCH' : 'POST',
        headers: auth,
        body: JSON.stringify(data),
      },
    )
    const body = await res.json()
    assert.equal(
      res.status,
      expected,
      `${collection}: ${JSON.stringify(body).slice(0, 1000)}`,
    )
    return body.doc || body
  }
  async function html(path, expected, options) {
    const res = await request(path, options)
    const text = await res.text()
    assert.equal(res.status, expected, `${path}: ${text.slice(0, 200)}`)
    return text
  }
  const articleType = await save(
    'content-types',
    { title: 'Articles', slug: slug('articles'), categoryMode: 'required' },
    { expected: 201 },
  )
  const newsType = await save(
    'content-types',
    { title: 'News', slug: slug('news'), categoryMode: 'none' },
    { expected: 201 },
  )
  await save(
    'content-types',
    { title: 'Reserved', slug: 'authors', categoryMode: 'none' },
    { expected: 400 },
  )
  const category = await save(
    'blog-categories',
    { title: 'Category', slug: slug('category'), contentType: articleType.id },
    { expected: 201 },
  )
  const otherType = await save(
    'content-types',
    { title: 'Other', slug: slug('other'), categoryMode: 'required' },
    { expected: 201 },
  )
  const otherCategory = await save(
    'blog-categories',
    { title: 'Other', slug: slug('other'), contentType: otherType.id },
    { expected: 201 },
  )
  const postData = {
    title: 'Visible article',
    slug: slug('post'),
    contentType: articleType.id,
    category: category.id,
    enabledLocales: ['ru'],
    _status: 'published',
  }
  await save('posts', { ...postData, category: null }, { expected: 400 })
  await save(
    'posts',
    { ...postData, category: otherCategory.id },
    { expected: 400 },
  )
  await save(
    'posts',
    { ...postData, contentType: newsType.id },
    { expected: 400 },
  )
  const post = await save('posts', postData, { expected: 201 })
  assert.equal(
    post.url,
    `/blog/${articleType.slug}/${category.slug}/${post.slug}`,
  )
  assert.ok((await html(post.url, 200)).includes('Visible article'))
  const news = await save(
    'posts',
    {
      title: 'Visible news',
      slug: slug('news-post'),
      contentType: newsType.id,
      enabledLocales: ['ru'],
      _status: 'published',
    },
    { expected: 201 },
  )
  assert.equal(news.url, `/blog/${newsType.slug}/${news.slug}`)
  assert.ok((await html(news.url, 200)).includes('Visible news'))
  await save(
    'content-types',
    { categoryMode: 'required' },
    { id: newsType.id, expected: 400 },
  )
  const forbiddenDelete = await request(`/api/blog-categories/${category.id}`, {
    method: 'DELETE',
    headers,
  })
  assert.equal(
    forbiddenDelete.status,
    400,
    'cannot delete a referenced category',
  )
  console.log(
    'PASS configurable content types, required/absent category, reserved slugs and public URLs',
  )

  const direction = await save(
    'service-directions',
    { title: 'Direction', slug: slug('direction') },
    { expected: 201 },
  )
  const child = await save(
    'service-directions',
    { title: 'Child', slug: slug('child'), parent: direction.id },
    { expected: 201 },
  )
  await save(
    'service-directions',
    { parent: child.id },
    { id: direction.id, expected: 400 },
  )
  const service = await save(
    'services',
    {
      title: 'Service',
      slug: slug('service'),
      direction: direction.id,
      _status: 'published',
      enabledLocales: ['ru'],
    },
    { expected: 201 },
  )
  assert.equal(service.url, `/services/${direction.slug}/${service.slug}`)
  const caseCategory = await save(
    'case-categories',
    { title: 'Case category', slug: slug('case-category') },
    { expected: 201 },
  )
  const project = await save(
    'cases',
    {
      title: 'Project',
      slug: slug('project'),
      category: caseCategory.id,
      services: [service.id],
      _status: 'published',
      enabledLocales: ['ru'],
    },
    { expected: 201 },
  )
  assert.equal(project.url, `/cases/${caseCategory.slug}/${project.slug}`)
  const projectHTML = await html(project.url, 200)
  assert.ok(
    projectHTML.includes(`/cases/${caseCategory.slug}/`),
    'case breadcrumb links to category',
  )
  const categoryHTML = await html(`/cases/${caseCategory.slug}/`, 200)
  assert.ok(
    categoryHTML.includes(project.url),
    'archive card links to category case URL',
  )
  for (const reserved of ['page', 'category'])
    await save(
      'case-categories',
      { title: 'Reserved', slug: reserved },
      { expected: 400 },
    )
  const renamedCaseCategory = await save(
    'case-categories',
    { slug: slug('case-renamed') },
    { id: caseCategory.id },
  )
  const renamedProjectURL = `/cases/${renamedCaseCategory.slug}/${project.slug}`
  await html(renamedProjectURL, 200)
  for (const old of [
    project.url,
    `/cases/${caseCategory.slug}`,
    `/cases/category/${caseCategory.slug}`,
  ]) {
    const response = await request(old, { redirect: 'manual' })
    assert.equal(response.status, 301, old)
    assert.equal(
      new URL(response.headers.get('location'), 'http://test').pathname,
      old === project.url
        ? renamedProjectURL + '/'
        : `/cases/${renamedCaseCategory.slug}/`,
    )
  }
  const oldArchivePage = await request(
    `/cases/category/${caseCategory.slug}/page/2?utm_source=case-test`,
    { redirect: 'manual' },
  )
  assert.equal(oldArchivePage.status, 301)
  const archiveDestination = new URL(
    oldArchivePage.headers.get('location'),
    'http://test',
  )
  assert.equal(
    archiveDestination.pathname,
    `/cases/${renamedCaseCategory.slug}/page/2/`,
  )
  assert.equal(archiveDestination.search, '?utm_source=case-test')
  await save(
    'case-categories',
    { title: 'Conflicting', slug: caseCategory.slug },
    { expected: 400 },
  )
  const moveCategory = await save(
    'case-categories',
    {
      title: 'Destination category',
      slug: slug('case-destination'),
      parent: renamedCaseCategory.id,
    },
    { expected: 201 },
  )
  const moved = await save(
    'cases',
    { category: moveCategory.id, slug: slug('project-renamed') },
    { id: project.id },
  )
  assert.equal(
    moved.url,
    `/cases/${moveCategory.slug}/${moved.slug}`,
    'selected category determines URL, parent is breadcrumb only',
  )
  const movedHTML = await html(moved.url, 200)
  assert.ok(
    movedHTML.includes(`/cases/${renamedCaseCategory.slug}/`),
    'parent category breadcrumb',
  )
  const chained = await request(project.url, { redirect: 'manual' })
  assert.equal(chained.status, 301)
  assert.equal(
    new URL(chained.headers.get('location'), 'http://test').pathname,
    moved.url + '/',
    'old case redirects in one hop after multiple moves',
  )
  await save(
    'cases',
    { category: null, _status: 'published' },
    { id: project.id, expected: 400 },
  )
  await html(`/cases/${caseCategory.slug}/${moved.slug}`, 404)
  await save(
    'cases',
    {
      title: 'Conflicting historical case',
      slug: project.slug,
      category: renamedCaseCategory.id,
      _status: 'published',
      enabledLocales: ['ru'],
    },
    { expected: 400 },
  )
  await save(
    'cases',
    { title: 'CASE PENDING DRAFT', _status: 'draft' },
    { id: moved.id, query: '?draft=true' },
  )
  await save(
    'case-categories',
    { slug: slug('blocked-case-category') },
    { id: moveCategory.id, expected: 400 },
  )
  assert.ok(!(await html(moved.url, 200)).includes('CASE PENDING DRAFT'))
  await save(
    'cases',
    { title: 'Project', _status: 'published' },
    { id: moved.id },
  )
  console.log(
    'PASS category case URLs, archives, reserved/conflicting slugs, parent breadcrumbs and single-hop 301 after category/slug changes',
  )
  console.log(
    'PASS independent case/service categories and parent cycle validation',
  )

  const globalHeader = await save(
    'headers',
    { title: 'Default header', brand: 'GLOBAL HEADER' },
    { expected: 201 },
  )
  const sectionHeader = await save(
    'headers',
    { title: 'Blog header', variant: 'blog', brand: 'BLOG HEADER' },
    { expected: 201 },
  )
  const pageHeader = await save(
    'headers',
    { title: 'Page header', brand: 'PAGE HEADER' },
    { expected: 201 },
  )
  const footer = await save(
    'footers',
    { title: 'Default footer', brand: 'GLOBAL FOOTER' },
    { expected: 201 },
  )
  await save('globals/site-settings', {
    defaultHeader: globalHeader.id,
    defaultFooter: footer.id,
    sections: { blog: { header: sectionHeader.id } },
  })
  const shared = await save(
    'shared-sections',
    {
      title: 'Shared',
      _status: 'published',
      enabledLocales: ['ru'],
      layout: [{ blockType: 'cta', heading: 'SHARED BEFORE' }],
    },
    { expected: 201 },
  )
  const png = await sharp({
    create: { width: 16, height: 16, channels: 3, background: '#ff5a30' },
  })
    .png()
    .toBuffer()
  const form = new FormData()
  form.set('file', new Blob([png], { type: 'image/png' }), `test-${suffix}.png`)
  form.set('_payload', JSON.stringify({ alt: 'Test local upload' }))
  const upload = await request('/api/media', {
    method: 'POST',
    headers: { Authorization: `JWT ${token}` },
    body: form,
  })
  const uploadBody = await upload.json()
  assert.equal(
    upload.status,
    201,
    `media upload: ${JSON.stringify(uploadBody)}`,
  )
  const media = uploadBody.doc
  assert.equal((await request(media.url)).status, 200, 'local media is served')
  const page = await save(
    'pages',
    {
      title: 'Visible CMS page',
      slug: slug('cms'),
      _status: 'published',
      enabledLocales: ['ru'],
      layout: [
        { blockType: 'media', file: media.id },
        { blockType: 'shared', section: shared.id },
      ],
    },
    { expected: 201 },
  )
  let pageHTML = await html(page.url, 200)
  assert.ok(
    pageHTML.includes('GLOBAL HEADER') &&
      pageHTML.includes('GLOBAL FOOTER') &&
      pageHTML.includes('SHARED BEFORE') &&
      pageHTML.includes(media.filename),
  )
  assert.ok((await html(post.url, 200)).includes('BLOG HEADER'))
  await save('posts', { header: pageHeader.id }, { id: post.id })
  assert.ok((await html(post.url, 200)).includes('PAGE HEADER'))
  await save('posts', { header: null }, { id: post.id })
  assert.ok((await html(post.url, 200)).includes('BLOG HEADER'))
  await save(
    'shared-sections',
    {
      layout: [{ blockType: 'cta', heading: 'SHARED AFTER' }],
      _status: 'published',
    },
    { id: shared.id },
  )
  assert.ok(
    (await html(page.url, 200)).includes('SHARED AFTER'),
    'shared content updates cached page',
  )
  await html(`/en${page.url}`, 404)
  await save(
    'pages',
    {
      title: 'English CMS page',
      enabledLocales: ['ru', 'en'],
      _status: 'published',
      layout: [{ blockType: 'hero', heading: 'English block' }],
    },
    { id: page.id, query: '?locale=en' },
  )
  assert.ok((await html(`/en${page.url}`, 200)).includes('English block'))
  assert.ok(
    (await html(page.url, 200)).includes('Visible CMS page'),
    'English edit preserves Russian',
  )
  console.log(
    'PASS media upload, reusable blocks, header inheritance and independent localized content',
  )

  await save(
    'pages',
    { title: 'SECRET DRAFT', _status: 'draft' },
    { id: page.id, query: '?draft=true' },
  )
  assert.ok(
    !(await html(page.url, 200)).includes('SECRET DRAFT'),
    'draft cannot leak to public page',
  )
  const publicDraft = await request(`/api/pages/${page.id}?draft=true`)
  assert.ok(
    !(await publicDraft.text()).includes('SECRET DRAFT'),
    'draft cannot leak through REST',
  )
  const unauthorizedPreview = await request(
    `/api/preview?collection=pages&id=${page.id}`,
    { redirect: 'manual' },
  )
  assert.equal(unauthorizedPreview.status, 401)
  const preview = await request(`/api/preview?collection=pages&id=${page.id}`, {
    headers,
    redirect: 'manual',
  })
  assert.equal(preview.status, 307)
  const draftCookie = preview.headers
    .getSetCookie()
    .map((value) => value.split(';')[0])
    .join('; ')
  pageHTML = await html(page.url, 200, {
    headers: { Authorization: `JWT ${token}`, Cookie: draftCookie },
  })
  assert.ok(
    pageHTML.includes('SECRET DRAFT'),
    'authorized preview displays draft',
  )
  const exit = await request('/api/preview/exit', {
    method: 'POST',
    headers: {
      Cookie: draftCookie,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: `path=${encodeURIComponent(page.url)}`,
    redirect: 'manual',
  })
  assert.equal(exit.status, 303)
  await save(
    'pages',
    { title: 'Published again', _status: 'published' },
    { id: page.id },
  )
  assert.ok((await html(page.url, 200)).includes('Published again'))
  const newSlug = slug('renamed')
  await save('pages', { slug: newSlug, _status: 'published' }, { id: page.id })
  const redirect = await request(page.url, { redirect: 'manual' })
  assert.equal(redirect.status, 301, 'renamed documents use an HTTP 301')
  assert.equal(
    new URL(redirect.headers.get('location'), 'http://test').pathname,
    `/${newSlug}/`,
  )
  const savedRedirects = await (
    await request(
      `/api/redirects?where[from][equals]=${encodeURIComponent(page.url)}`,
    )
  ).json()
  assert.equal(savedRedirects.docs[0]?.to, `/${newSlug}`)
  await save(
    'posts',
    { title: 'PENDING POST DRAFT', _status: 'draft' },
    { id: post.id, query: '?draft=true' },
  )
  await save(
    'blog-categories',
    { slug: slug('renamed-category') },
    { id: category.id, expected: 400 },
  )
  assert.ok(!(await html(post.url, 200)).includes('PENDING POST DRAFT'))
  await save(
    'posts',
    { title: 'Published article', _status: 'published' },
    { id: post.id },
  )
  const renamedCategory = await save(
    'blog-categories',
    { slug: slug('renamed-category') },
    { id: category.id },
  )
  assert.ok(
    (
      await html(
        `/blog/${articleType.slug}/${renamedCategory.slug}/${post.slug}`,
        200,
      )
    ).includes('Published article'),
  )
  console.log(
    'PASS protected preview, draft isolation, publishing, cache invalidation and URL redirects',
  )

  assert.equal(user.role, 'admin', 'first registered user is admin')
  await save('users', { role: 'editor' }, { id: user.id, expected: 400 })
  assert.equal(
    (await request(`/api/users/${user.id}`, { method: 'DELETE', headers }))
      .status,
    400,
  )
  const password = randomBytes(32).toString('hex')
  const email = `editor-${suffix}@example.invalid`
  const editor = await save(
    'users',
    { email, password, role: 'editor' },
    { expected: 201 },
  )
  const editorLogin = await request('/api/users/login', {
    method: 'POST',
    headers,
    body: JSON.stringify({ email, password }),
  })
  const editorToken = (await editorLogin.json()).token
  const editorHeaders = { ...headers, Authorization: `JWT ${editorToken}` }
  const deniedUsers = await request('/api/users', {
    method: 'POST',
    headers: editorHeaders,
    body: JSON.stringify({ email: `bad-${email}`, password, role: 'admin' }),
  })
  assert.equal(deniedUsers.status, 403)
  await save('users', { role: 'admin' }, { id: editor.id, auth: editorHeaders })
  const editorSelf = await (
    await request(`/api/users/${editor.id}`, { headers: editorHeaders })
  ).json()
  assert.equal(editorSelf.role, 'editor', 'editor cannot elevate own role')
  assert.equal(
    (await request('/api/leads', { headers: editorHeaders })).status,
    403,
  )
  await save(
    'pages',
    { title: 'Editor page', slug: slug('editor-page'), _status: 'draft' },
    { auth: editorHeaders, expected: 201 },
  )
  console.log('PASS first-admin preservation and editor privilege boundaries')

  const scheduled = await save(
    'posts',
    {
      title: 'Scheduled publication',
      slug: slug('scheduled'),
      contentType: newsType.id,
      _status: 'draft',
      enabledLocales: ['ru'],
    },
    { expected: 201 },
  )
  await html(scheduled.url, 404) // Cache a miss before publication.
  assert.ok(
    [401, 403].includes((await request('/api/payload-jobs/run')).status),
  )
  const publishAt = new Date(Date.now() + 5000).toISOString()
  const firstJob = await save(`posts/${scheduled.id}/schedule`, {
    publishAt,
    locale: 'ru',
  })
  const secondJob = await save(`posts/${scheduled.id}/schedule`, {
    publishAt,
    locale: 'ru',
  })
  assert.notEqual(firstJob.id, secondJob.id)
  const jobs = await (
    await request('/api/payload-jobs?limit=100', { headers })
  ).json()
  assert.ok(
    jobs.docs.find((job) => job.id === firstJob.id)?.error?.cancelled,
    'reschedule cancels the previous job',
  )
  await request(`/api/posts/${scheduled.id}/schedule`, {
    method: 'DELETE',
    headers,
  })
  const cancelledJobs = await (
    await request('/api/payload-jobs?limit=100', { headers })
  ).json()
  assert.ok(
    cancelledJobs.docs.find((job) => job.id === secondJob.id)?.error?.cancelled,
    'schedule cancellation persists',
  )
  await save(`posts/${scheduled.id}/schedule`, { publishAt, locale: 'ru' })
  await request('/api/payload-jobs/run', { headers })
  await html(scheduled.url, 404)
  await setTimeout(
    Math.max(0, new Date(publishAt).getTime() - Date.now() + 500),
  )
  const workerToken = createHash('sha256')
    .update(`uskel-jobs:${process.env.PAYLOAD_SECRET}`)
    .digest('hex')
  const run = await request('/api/payload-jobs/run?limit=20', {
    headers: { Authorization: `Bearer ${workerToken}` },
  })
  assert.equal(run.status, 200)
  for (let attempt = 0; attempt < 20; attempt++) {
    const result = await request(scheduled.url)
    if (
      result.status === 200 &&
      (await result.text()).includes('Scheduled publication')
    )
      break
    assert.ok(
      attempt < 19,
      'scheduled post must replace previously cached 404 within one minute',
    )
    await setTimeout(1000)
  }
  const published = await (await request(`/api/posts/${scheduled.id}`)).json()
  assert.equal(published._status, 'published')
  console.log(
    'PASS persistent schedule, reschedule/cancel, worker authorization and minute-accurate publication',
  )
}
