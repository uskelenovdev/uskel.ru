'use client'
import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
const COUNTER = 114905541
const allowed = () => ['uskel.ru', 'dev.uskel.ru'].includes(location.hostname)
declare global {
  interface Window {
    ym?: ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number }
    __uskelMetrika?: { last?: string; initialized: boolean }
  }
}
export function reachGoal(goal: string, submission?: string) {
  if (!allowed()) return
  if (submission) {
    const key = `uskel-goal:${goal}:${submission}`
    try {
      if (sessionStorage.getItem(key)) return
      sessionStorage.setItem(key, '1')
    } catch {}
  }
  window.ym?.(COUNTER, 'reachGoal', goal)
}
export function Metrika({ disabled = false }: { disabled?: boolean }) {
  const path = usePathname()
  const search = useSearchParams().toString()
  useEffect(() => {
    if (!allowed() || disabled) return
    if (!window.ym) {
      const ym: NonNullable<Window['ym']> = (...args: unknown[]) => {
        ;(ym.a ||= []).push(args)
      }
      ym.l = Date.now()
      window.ym = ym
    }
    if (!window.__uskelMetrika) {
      window.__uskelMetrika = { initialized: true }
      if (!document.querySelector('script[data-uskel-metrika]')) {
        const script = document.createElement('script')
        script.async = true
        script.src = `https://mc.yandex.ru/metrika/tag.js?id=${COUNTER}`
        script.dataset.uskelMetrika = 'true'
        document.head.append(script)
      }
      window.ym(COUNTER, 'init', {
        ssr: true,
        defer: true,
        webvisor: true,
        clickmap: true,
        ecommerce: 'dataLayer',
        accurateTrackBounce: true,
        trackLinks: true,
      })
    }
    const url = location.href
    if (window.__uskelMetrika.last !== url) {
      window.ym(COUNTER, 'hit', url, {
        title: document.title,
        referer: window.__uskelMetrika.last || document.referrer,
      })
      window.__uskelMetrika.last = url
    }
  }, [path, search, disabled])
  useEffect(() => {
    if (disabled) return
    const listener = (event: MouseEvent) => {
      const link = (event.target as Element)?.closest?.(
        'a[href]',
      ) as HTMLAnchorElement | null
      if (!link) return
      if (link.protocol === 'tel:') reachGoal('contact_phone')
      else if (link.protocol === 'mailto:') reachGoal('contact_email')
      else if (link.hostname === 't.me') reachGoal('contact_telegram')
    }
    document.addEventListener('click', listener)
    return () => document.removeEventListener('click', listener)
  }, [disabled])
  return null
}
