'use client'
import { reachGoal } from '../seo/Metrika'
import { useRef, useState, type FormEvent } from 'react'
export function ContactForm({
  labels,
  locale,
}: {
  labels: {
    nameLabel: string
    phoneLabel: string
    messageLabel: string
    submitLabel: string
    successMessage: string
    consentLabel: string
    privacyLink: string
  }
  locale: string
}) {
  const [state, setState] = useState<'idle' | 'pending' | 'success' | 'error'>(
    'idle',
  )
  const submission = useRef<string | null>(null)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'pending') return
    const data = new FormData(event.currentTarget)
    submission.current ||= crypto.randomUUID()
    setState('pending')
    try {
      const utm = Object.fromEntries(
        ['source', 'medium', 'campaign', 'term', 'content'].map((key) => [
          key,
          new URLSearchParams(location.search).get(`utm_${key}`) || '',
        ]),
      )
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          submissionID: submission.current,
          source: location.pathname,
          utm,
        }),
      })
      if (!response.ok) throw new Error('Rejected')
      const result = await response.json()
      if (result.saved === true) reachGoal('lead_submit', submission.current)
      setState('success')
    } catch {
      setState('error')
    }
  }
  if (state === 'success')
    return (
      <p className="form-success" role="status">
        {labels.successMessage}
      </p>
    )
  return (
    <form className="contact-form ym-disable-keys" onSubmit={submit}>
      <div className="form-row">
        <label>
          <span>{labels.nameLabel}</span>
          <input
            name="name"
            className="ym-disable-keys"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            placeholder={labels.nameLabel}
          />
        </label>
        <label>
          <span>{labels.phoneLabel}</span>
          <input
            name="phone"
            className="ym-disable-keys"
            type="tel"
            autoComplete="tel"
            required
            minLength={8}
            maxLength={24}
            placeholder={labels.phoneLabel}
          />
        </label>
      </div>
      <label>
        <span>{labels.messageLabel}</span>
        <textarea
          name="message"
          className="ym-disable-keys"
          maxLength={4000}
          placeholder={labels.messageLabel}
          rows={2}
        />
      </label>
      <label className="honeypot" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="consent">
        <input type="checkbox" name="consent" required value="yes" />
        <a href={labels.privacyLink}>{labels.consentLabel}</a>
      </label>
      <button className="button" disabled={state === 'pending'} type="submit">
        {state === 'pending'
          ? locale === 'ru'
            ? 'Отправляем…'
            : 'Sending…'
          : labels.submitLabel}
      </button>
      {state === 'error' && (
        <p role="alert">
          {locale === 'ru'
            ? 'Не удалось отправить. Проверьте поля и попробуйте ещё раз.'
            : 'Unable to send. Check your details and try again.'}
        </p>
      )}
    </form>
  )
}
