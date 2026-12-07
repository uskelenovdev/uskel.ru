import type { GlobalConfig } from 'payload'
import { adminOnly } from '../access'
export const MailSettings: GlobalConfig = {
  slug: 'mail-settings',
  label: 'Почтовые уведомления',
  admin: { group: 'Настройки' },
  access: { read: adminOnly, update: adminOnly },
  fields: [
    {
      name: 'fromAddress',
      label: 'Адрес отправителя',
      type: 'email',
      admin: {
        description:
          'Должен быть разрешён вашим SMTP-провайдером. Пустое поле использует MAIL_FROM из .env.',
      },
    },
    {
      name: 'fromName',
      label: 'Имя отправителя',
      type: 'text',
      defaultValue: 'uskel.ru',
    },
    {
      name: 'toAddress',
      label: 'Получатель заявок',
      type: 'email',
      defaultValue: 'info@uskelenov.ru',
      required: true,
    },
  ],
}
