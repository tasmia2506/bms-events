"use client"

import { useState } from "react"
import { MapPin } from "lucide-react"
import styles from "./MapEmbed.module.css"

/**
 * Click-to-load Google Map. The embed pulls in a lot of script, so it is only
 * loaded when someone actually asks for it — keeps every page fast.
 */
export default function MapEmbed({ query, title }) {
  const [loaded, setLoaded] = useState(false)

  if (loaded) {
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
    <button type="button" className={styles.facade} onClick={() => setLoaded(true)} aria-label={`Load map: ${title}`}>
      <MapPin size={26} />
      <span className={styles.label}>Tap to load map</span>
    </button>
  )
}
