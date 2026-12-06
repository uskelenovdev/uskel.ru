'use client'
import Image from 'next/image'
import { useRef, useState, type ReactNode } from 'react'
export function SiteHeader({
  brand,
  links,
  button,
  translation,
  locale,
  variant,
  headerID,
}: {
  brand: ReactNode
  links: Array<{ label: string; href: string }>
  button?: { label: string; href: string } | null
  translation?: string
  locale: string
  variant: string
  headerID?: number
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const close = () => {
    dialog.current?.close()
    setOpen(false)
    toggle.current?.focus()
  }
  return (
    <header className={`site-header chrome-${variant}`} data-header={headerID}>
      {brand}
      <div className="header-actions">
        {translation && (
          <a
            className="language-switch"
            href={translation}
            hrefLang={locale === 'ru' ? 'en' : 'ru'}
          >
            {locale === 'ru' ? 'EN' : 'RU'}
          </a>
        )}
        <button
          ref={toggle}
          className="menu-toggle"
          aria-label={locale === 'ru' ? 'Открыть меню' : 'Open menu'}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => {
            dialog.current?.showModal()
            setOpen(true)
          }}
        >
          <Image
            unoptimized
            src="/design/menu.svg"
            alt=""
            width={55}
            height={55}
          />
        </button>
      </div>
      <dialog
        ref={dialog}
        className="site-menu"
        onClose={() => {
          setOpen(false)
          toggle.current?.focus()
        }}
        aria-label={locale === 'ru' ? 'Навигация по сайту' : 'Site navigation'}
      >
        <div className="menu-top">
          <span>USK DEV.</span>
          <button
            onClick={close}
            className="close-menu"
            aria-label={locale === 'ru' ? 'Закрыть меню' : 'Close menu'}
          >
            ×
          </button>
        </div>
        <nav>
          {links.map((link, i) => (
            <a href={link.href} key={i} onClick={close}>
              <small>({String(i + 1).padStart(2, '0')})</small>
              {link.label}
            </a>
          ))}
        </nav>
        {button && (
          <a className="button" href={button.href} onClick={close}>
            {button.label}
          </a>
        )}
      </dialog>
    </header>
  )
}
