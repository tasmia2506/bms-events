"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Cookie, ShieldCheck } from "lucide-react"
import { setConsent, useConsent } from "@/lib/consent"
import Button from "./ui/Button"
import styles from "./CookieConsent.module.css"

export default function CookieConsent() {
  const consent = useConsent()
  const [confirming, setConfirming] = useState(false)
  const [customising, setCustomising] = useState(false)
  const [maps, setMaps] = useState(true)

  useEffect(() => {
    if (!confirming) return undefined
    const onKey = (e) => e.key === "Escape" && setConfirming(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [confirming])

  const choose = (value) => {
    setConsent(value)
    setCustomising(false)
    setConfirming(value === "accepted")
  }

  if (confirming) {
    return (
      <div className={styles.backdrop} onMouseDown={(e) => e.target === e.currentTarget && setConfirming(false)}>
        <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="cookie-title">
          <ShieldCheck size={40} aria-hidden="true" />
          <h2 id="cookie-title" className={styles.dialogTitle}>
            Cookies Are For Your Protection
          </h2>
          <p className={styles.text}>
            Thank you for accepting. We remember your choice for six months and do not use advertising or tracking
            cookies. Maps load only when you tap them.
          </p>
          <Button onClick={() => setConfirming(false)} variant="lemon" size="compact" pill autoFocus>
            OK, Got It
          </Button>
        </div>
      </div>
    )
  }

  if (consent !== "") return null

  return (
    <div className={styles.banner} role="region" aria-label="Cookie notice">
      <div className={styles.header}>
        <span className={styles.icon} aria-hidden="true">
          <Cookie size={20} />
        </span>
        <p className={styles.title}>{customising ? "Cookie Preferences" : "Your Privacy Matters"}</p>
      </div>

      {customising ? (
        <ul className={styles.options}>
          <li className={styles.option}>
            <span>
              <strong>Essential</strong>
              <span className={styles.hint}>Remembers your cookie choice.</span>
            </span>
            <span className={styles.always}>Always on</span>
          </li>
          <li>
            <label className={styles.option}>
              <span>
                <strong>Google Maps</strong>
                <span className={styles.hint}>Shows maps on this site. Google may set its own cookies.</span>
              </span>
              <input
                type="checkbox"
                role="switch"
                className={styles.switch}
                checked={maps}
                onChange={(e) => setMaps(e.target.checked)}
              />
            </label>
          </li>
        </ul>
      ) : (
        <p className={styles.text}>
          We use one essential cookie to remember your choice. No advertising or tracking. Google Maps may set cookies
          if you load a map.{" "}
          <Link href="/privacy-policy" className={styles.link}>
            Privacy Policy
          </Link>
        </p>
      )}

      <div className={styles.actions}>
        {customising ? (
          <Button onClick={() => choose(maps ? "accepted" : "declined")} variant="lemon" size="compact" pill>
            Save Choices
          </Button>
        ) : (
          <>
            <Button onClick={() => choose("accepted")} variant="lemon" size="compact" pill>
              Accept All
            </Button>
            <Button onClick={() => choose("declined")} variant="outline-light" size="compact" pill>
              Reject
            </Button>
          </>
        )}
      </div>
      <button type="button" className={styles.more} onClick={() => setCustomising((v) => !v)}>
        {customising ? "Back" : "Manage Preferences"}
      </button>
    </div>
  )
}

export function CookieSettingsButton({ className }) {
  return (
    <button type="button" className={className} onClick={() => setConsent("")}>
      Cookie Settings
    </button>
  )
}
