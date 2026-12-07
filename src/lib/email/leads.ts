import { createHash } from 'node:crypto'
import type { Payload, TaskConfig } from 'payload'
import { mailConfigured } from './config'

export async function dispatchLeadNotifications(payload: Payload) {
  if (!mailConfigured()) return { queued: 0, configured: false }
  let queued = 0,
    page = 1,
    more = true
  while (more && queued < 20) {
    const leads = await payload.find({
      collection: 'leads',
      where: {
        and: [
          { 'notification.requestedAt': { exists: true } },
          { 'notification.status': { not_equals: 'sent' } },
        ],
      },
      sort: 'createdAt',
      limit: 50,
      page,
      depth: 0,
    })
    for (const lead of leads.docs) {
      if (queued >= 20) break
      const requestedAt = lead.notification!.requestedAt!
      const existing = await payload.find({
        collection: 'payload-jobs',
        where: {
          and: [
            { taskSlug: { equals: 'leadEmail' } },
            { 'input.leadID': { equals: lead.id } },
            { 'input.requestedAt': { equals: requestedAt } },
          ],
        },
        limit: 1,
        depth: 0,
      })
      if (existing.totalDocs) continue
      await payload.jobs.queue({
        task: 'leadEmail',
        input: { leadID: lead.id, requestedAt },
      })
      queued++
    }
    more = leads.hasNextPage
    page++
  }
  return { queued, configured: true }
}

export const leadEmailTask: TaskConfig<{
  input: { leadID: number; requestedAt: string }
  output: Record<string, never>
}> = {
  slug: 'leadEmail',
  label: 'Отправить заявку на почту',
  retries: 5,
  inputSchema: [
    { name: 'leadID', type: 'number', required: true },
    { name: 'requestedAt', type: 'text', required: true },
  ],
  concurrency: ({ input }) => `lead-email:${input.leadID}`,
  handler: async ({ input, req }) => {
    const lead = await req.payload.findByID({
      collection: 'leads',
      id: input.leadID,
      depth: 0,
      disableErrors: true,
    })
    if (
      !lead ||
      lead.notification?.status === 'sent' ||
      lead.notification?.requestedAt !== input.requestedAt
    )
      return { output: {} }
    try {
      if (!mailConfigured()) throw new Error('Mail is not configured')
      const settings = await req.payload.findGlobal({
        slug: 'mail-settings',
        depth: 0,
      })
      const fromAddress =
        settings.fromAddress || process.env.MAIL_FROM || process.env.SMTP_USER
      if (!fromAddress || !settings.toAddress)
        throw new Error('Mail addresses missing')
      const origin =
        process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
      const fingerprint = createHash('sha256')
        .update(`${lead.id}:${input.requestedAt}`)
        .digest('hex')
      await req.payload.sendEmail({
        to: settings.toAddress,
        from: { name: settings.fromName || 'uskel.ru', address: fromAddress },
        subject: `Новая заявка с uskel.ru №${lead.id}`,
        messageId: `<lead-${fingerprint}@${new URL(origin).hostname}>`,
        text: [
          `Заявка №${lead.id}`,
          `Имя: ${lead.name}`,
          `Телефон: ${lead.phone || '—'}`,
          `Сообщение: ${lead.message || '—'}`,
          `Страница: ${lead.source || '—'}`,
          `Первый вход: ${lead.landingPage || '—'}`,
          `Источник перехода: ${lead.referrer || '—'}`,
          ...Object.entries(lead.utm || {})
            .filter(([, value]) => value)
            .map(([key, value]) => `utm_${key}: ${value}`),
          `Админка: ${origin}/admin/collections/leads/${lead.id}`,
        ].join('\n\n'),
      })
      await req.payload.update({
        collection: 'leads',
        id: lead.id,
        data: {
          notification: {
            status: 'sent',
            sentAt: new Date().toISOString(),
            lastError: null,
          },
        },
      })
    } catch {
      await req.payload.update({
        collection: 'leads',
        id: lead.id,
        data: {
          notification: {
            status: 'error',
            lastError:
              'Не удалось отправить письмо. Проверьте настройки почты и очередь заданий.',
          },
        },
      })
      // Do not leak credentials or personal data into job logs.
      throw new Error('Lead email delivery failed')
    }
    return { output: {} }
  },
}
