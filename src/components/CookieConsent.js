"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ShieldCheck } from "lucide-react"
import { setConsent, useConsent } from "@/lib/consent"
import Button from "./ui/Button"
import styles from "./CookieConsent.module.css"

export default function CookieConsent() {
  const consent = useConsent()
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    if (!confirming) return undefined
    const onKey = (e) => e.key === "Escape" && setConfirming(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [confirming])

  const accept = () => {
    setConsent("accepted")
    setConfirming(true)
  }

  if (confirming) {
    return (
      <div className={styles.backdrop} onMouseDown={(e) => e.target === e.currentTarget && setConfirming(false)}>
        <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="cookie-title">
          <ShieldCheck size={40} aria-hidden="true" />
          <h2 id="cookie-title" className={styles.title}>
            Cookies Are For Your Protection
          </h2>
          <p className={styles.text}>
            Thank you for accepting. We save your cookie choice on this device and do not use advertising or tracking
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
      <p className={styles.text}>
        We save your cookie choice on this device. Google Maps may set its own cookies if you load a map here.{" "}
        <Link href="/privacy-policy" className={styles.link}>
          Privacy Policy
        </Link>
      </p>
      <div className={styles.actions}>
        <Button onClick={accept} variant="lemon" size="compact" pill>
          Accept
        </Button>
        <Button onClick={() => setConsent("declined")} variant="outline-light" size="compact" pill>
          Decline
        </Button>
      </div>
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
