"use client"

import { useSyncExternalStore } from "react"

const KEY = "bms-cookie-consent"
const EVENT = "bms-consent-change"
let memory = "" // fallback when storage is blocked

const read = () => {
  try {
    return window.localStorage.getItem(KEY) ?? memory
  } catch {
    return memory
  }
}

export function setConsent(value) {
  memory = value
  try {
    if (value) window.localStorage.setItem(KEY, value)
    else window.localStorage.removeItem(KEY)
  } catch {}
  window.dispatchEvent(new Event(EVENT))
}

const subscribe = (onChange) => {
  window.addEventListener(EVENT, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(EVENT, onChange)
    window.removeEventListener("storage", onChange)
  }
}

/** "accepted" | "declined" | "" (not chosen yet) | null (during server render) */
export const useConsent = () => useSyncExternalStore(subscribe, read, () => null)
