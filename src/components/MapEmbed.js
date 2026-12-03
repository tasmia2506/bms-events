"use client"

import { useState } from "react"
import { MapPin } from "lucide-react"
import { useConsent } from "@/lib/consent"
import { toMapsHref } from "@/lib/business"
import styles from "./MapEmbed.module.css"

/**
 * Click-to-load Google Map. The embed pulls in a lot of script, so it is only
 * loaded when someone actually asks for it — keeps every page fast.
 */
export default function MapEmbed({ query, title }) {
  const [loaded, setLoaded] = useState(false)
  const declined = useConsent() === "declined"

  if (loaded && !declined) {
    return (
      <iframe
        src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
        title={title}
        referrerPolicy="no-referrer-when-downgrade"
        className={styles.frame}
        allowFullScreen
      />
    )
  }

  return (
    <button
      type="button"
      className={styles.facade}
      onClick={() => (declined ? window.open(toMapsHref(query), "_blank", "noopener,noreferrer") : setLoaded(true))}
      aria-label={`${declined ? "Open in Google Maps" : "Load map"}: ${title}`}
    >
      <MapPin size={26} />
      <span className={styles.label}>{declined ? "Open in Google Maps" : "Tap to load map"}</span>
    </button>
  )
}
