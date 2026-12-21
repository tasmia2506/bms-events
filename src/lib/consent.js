"use client"

import { useSyncExternalStore } from "react"

const KEY = "bms_consent"
const EVENT = "bms-consent-change"
const SIX_MONTHS = 60 * 60 * 24 * 182

const read = () => document.cookie.match(new RegExp(`(?:^|; )${KEY}=(accepted|declined)`))?.[1] ?? ""

/** Saves the choice in a first-party cookie for six months; pass "" to forget it. */
export function setConsent(value) {
  const secure = window.location.protocol === "https:" ? "; Secure" : ""
  const maxAge = value ? SIX_MONTHS : 0
  document.cookie = `${KEY}=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`
  window.dispatchEvent(new Event(EVENT))
}

const subscribe = (onChange) => {
  window.addEventListener(EVENT, onChange)
  return () => window.removeEventListener(EVENT, onChange)
}

/** "accepted" | "declined" | "" (not chosen yet) | null (during server render) */
export const useConsent = () => useSyncExternalStore(subscribe, read, () => null)
