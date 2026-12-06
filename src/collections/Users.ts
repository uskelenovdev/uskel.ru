import { APIError, type CollectionConfig } from 'payload'
import { adminOnly, isAdmin } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Пользователь', plural: 'Пользователи' },
  auth: true,
  admin: { useAsTitle: 'email' },
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: adminOnly,
    read: ({ req }) => isAdmin(req.user) ? true : req.user ? { id: { equals: req.user.id } } : false,
    update: ({ req }) => isAdmin(req.user) ? true : req.user ? { id: { equals: req.user.id } } : false,
    delete: adminOnly,
  },
  fields: [
    { name: 'name', label: 'Имя', type: 'text' },
    { name: 'role', label: 'Роль', type: 'select', required: true, defaultValue: 'editor', saveToJWT: true,
      options: [{ label: 'Администратор', value: 'admin' }, { label: 'Редактор', value: 'editor' }],
      access: { create: ({ req }) => isAdmin(req.user), update: ({ req }) => isAdmin(req.user) },
    },
  ],
  hooks: {
    beforeChange: [async ({ data, operation, req, originalDoc }) => {
      if (operation === 'create' && !(await req.payload.count({ collection: 'users', overrideAccess: true, req })).totalDocs) data.role = 'admin'
      if (originalDoc?.role === 'admin' && data.role && data.role !== 'admin') {
        const admins = await req.payload.count({ collection: 'users', where: { role: { equals: 'admin' } }, req })
        if (admins.totalDocs <= 1) throw new APIError('Нельзя изменить роль последнего администратора.', 400)
      }
      return data
    }],
    beforeDelete: [async ({ id, req }) => {
      const user = await req.payload.findByID({ collection: 'users', id, req })
      if (user.role === 'admin' && (await req.payload.count({ collection: 'users', where: { role: { equals: 'admin' } }, req })).totalDocs <= 1) throw new APIError('Нельзя удалить последнего администратора.', 400)
    }],
  },
}
