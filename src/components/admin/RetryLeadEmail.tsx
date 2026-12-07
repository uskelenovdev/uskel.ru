'use client'
import { useDocumentInfo } from '@payloadcms/ui'
import { useState } from 'react'
export function RetryLeadEmail() {
  const { id } = useDocumentInfo()
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  if (!id) return null
  return (
    <div style={{ marginBottom: 24 }}>
      <button
        className="btn btn--style-secondary btn--size-small"
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true)
          try {
            const response = await fetch(`/api/leads/${id}/retry-email`, {
              method: 'POST',
            })
            if (!response.ok) throw new Error()
            setMessage(
              'Уведомление поставлено на повторную отправку. Обработчик отправит его после настройки SMTP.',
            )
          } catch {
            setMessage(
              'Не удалось поставить уведомление на отправку. Попробуйте позже.',
            )
          } finally {
            setBusy(false)
          }
        }}
      >
        {busy ? 'Сохраняем…' : 'Отправить уведомление повторно'}
      </button>
      {message && <p role="status">{message}</p>}
    </div>
  )
}
