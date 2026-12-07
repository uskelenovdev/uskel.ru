'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
const keys = ['source', 'medium', 'campaign', 'term', 'content']
const storageKey = 'uskel-attribution-v1'
export function readAttribution() {
  const query = new URLSearchParams(location.search)
  const utm = Object.fromEntries(
    keys.map((key) => [key, query.get(`utm_${key}`)?.slice(0, 200) || '']),
  )
  const current = {
    landingPage: location.pathname,
    referrer: document.referrer
      ? (() => {
          try {
            const u = new URL(document.referrer)
            return u.origin + u.pathname
          } catch {
            return ''
          }
        })()
      : '',
    utm,
  }
  try {
    const stored = JSON.parse(sessionStorage.getItem(storageKey) || 'null')
    const value = stored && !Object.values(utm).some(Boolean) ? stored : current
    sessionStorage.setItem(storageKey, JSON.stringify(value))
    return value as typeof current
  } catch {
    return current
  }
}
export function Attribution() {
  const pathname = usePathname()
  useEffect(() => {
    readAttribution()
  }, [pathname])
  return null
}
