import { nodemailerAdapter } from '@payloadcms/email-nodemailer'

export const mailConfigured = () =>
  process.env.MAIL_ENABLED === 'true' && Boolean(process.env.SMTP_HOST)

// Explicit transport only: never provision external Ethereal accounts on startup.
export const emailAdapter = () =>
  mailConfigured()
    ? nodemailerAdapter({
        defaultFromName: process.env.MAIL_FROM_NAME || 'uskel.ru',
        defaultFromAddress:
          process.env.MAIL_FROM || process.env.SMTP_USER || 'no-reply@uskel.ru',
        skipVerify: true,
        transportOptions: {
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: process.env.SMTP_SECURE === 'true',
          requireTLS:
            process.env.SMTP_SECURE !== 'true' &&
            process.env.SMTP_ALLOW_PLAIN !== 'true',
          auth: process.env.SMTP_USER
            ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
            : undefined,
          connectionTimeout: 10000,
          greetingTimeout: 10000,
          socketTimeout: 20000,
        },
      })
    : undefined
