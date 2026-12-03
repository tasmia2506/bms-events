"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { X } from "lucide-react"
import EnquiryForm from "./EnquiryForm"
import Button from "./ui/Button"
import styles from "./QuoteModal.module.css"

const QuoteModalContext = createContext({ openQuote: () => {} })

export const useQuoteModal = () => useContext(QuoteModalContext)

export function QuoteModalProvider({ children }) {
  const [open, setOpen] = useState(false)
  const [product, setProduct] = useState("")
  const openQuote = useCallback((productName = "") => {
    setProduct(productName)
    setOpen(true)
  }, [])
  const closeQuote = useCallback(() => setOpen(false), [])
  const value = useMemo(() => ({ openQuote }), [openQuote])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === "Escape" && setOpen(false)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <QuoteModalContext.Provider value={value}>
      {children}
      {open && (
        <div className={styles.backdrop} onMouseDown={(e) => e.target === e.currentTarget && closeQuote()}>
          <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="quote-title" data-lenis-prevent>
            <button type="button" className={styles.close} onClick={closeQuote} aria-label="Close booking form">
              <X size={20} />
            </button>
            <h2 id="quote-title" className={styles.title}>
              Book Your Event
            </h2>
            <p className={styles.lead}>Fill in your details and our team will connect with you right away.</p>
            <EnquiryForm defaultProducts={product} />
          </div>
        </div>
      )}
    </QuoteModalContext.Provider>
  )
}

/** Button that opens the booking form — usable from server components too. */
export function QuoteButton({ children, product, ...props }) {
  const { openQuote } = useQuoteModal()
  return (
    <Button onClick={() => openQuote(product)} {...props}>
      {children}
    </Button>
  )
}
