import type { CollectionConfig } from 'payload'
import { adminOnly } from '../access'
export const IndexNowEvents: CollectionConfig = {
  slug: 'indexnow-events',
  labels: { singular: 'Уведомление IndexNow', plural: 'Уведомления IndexNow' },
  admin: {
    group: 'SEO',
    useAsTitle: 'url',
    defaultColumns: ['url', 'status', 'updatedAt'],
  },
  access: {
    read: adminOnly,
    create: () => false,
    update: () => false,
    delete: adminOnly,
  },
  fields: [
    {
      name: 'fingerprint',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    { name: 'url', type: 'text', required: true },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      options: ['pending', 'sent', 'skipped'],
    },
    { name: 'httpStatus', type: 'number' },
    { name: 'lastError', type: 'textarea' },
  ],
}
