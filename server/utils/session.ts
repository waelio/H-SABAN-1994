import type { H3Event } from 'h3'
import { getCookie, setCookie, deleteCookie } from 'h3'

const SESSION_COOKIE = 'auth_email'

export function setSessionUser(event: H3Event, email: string) {
  setCookie(event, SESSION_COOKIE, email, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
  })
}

export function getSessionUser(event: H3Event): string | null {
  const email = getCookie(event, SESSION_COOKIE)
  return email || null
}

export function clearSessionCookie(event: H3Event) {
  deleteCookie(event, SESSION_COOKIE, { path: '/' })
}
