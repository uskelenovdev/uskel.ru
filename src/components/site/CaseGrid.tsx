'use client'
import { useState, type ReactNode } from 'react'
export function CaseGrid({
  cards,
  moreLabel,
}: {
  cards: ReactNode[]
  moreLabel?: string | null
}) {
  const [visible, setVisible] = useState(5)
  return (
    <>
      <div className="case-grid">{cards.slice(0, visible)}</div>
      {visible < cards.length && (
        <div className="load-more">
          <button
            className="button"
            onClick={() => setVisible((value) => value + 4)}
          >
            {moreLabel}
          </button>
        </div>
      )}
    </>
  )
}
