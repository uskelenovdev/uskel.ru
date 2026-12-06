import type { Access, PayloadRequest, Where } from 'payload'

export const isAdmin = (user: PayloadRequest['user']) => Boolean(user && user.role === 'admin')
export const authenticated: Access = ({ req }) => Boolean(req.user)
export const adminOnly: Access = ({ req }) => isAdmin(req.user)
export const published: Access = ({ req }) => {
  if (req.user) return true
  if (req.locale === 'all') return false
  return { and: [{ _status: { equals: 'published' } }, { enabledLocales: { contains: req.locale || 'ru' } }] } as Where
}
