import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin } from "lucide-react"
import { business, branches, primaryContact, primaryWhatsApp, toMapsHref, toTelHref, toWhatsAppHref } from "@/lib/business"
import { categories } from "@/data/products"
import CopyrightYear from "./CopyrightYear"
import WhatsAppIcon from "./icons/WhatsAppIcon"
import { QuoteButton } from "./QuoteModal"
import MapEmbed from "./MapEmbed"
import { CookieSettingsButton } from "./CookieConsent"
import styles from "./Footer.module.css"

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Rental Collection" },
  { to: "/our-work", label: "Gallery" },
  { to: "/#reviews", label: "Customer Reviews" },
  { to: "/#faq", label: "FAQ" },
  { to: "/contact", label: "Contact Us" },
]

const headOffice = branches[0]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.brandLink}>
            <Image src="/images/logo/bms-logo-gold.webp" alt="" width={52} height={52} className={styles.logoMark} />
            <span className={styles.brandText}>
              <span className={styles.brandName}>BMS</span>
              <span className={styles.brandSub}>Tent House</span>
            </span>
          </Link>
          <p className={styles.brandTagline}>
            Event infrastructure &amp; rentals for weddings, corporate events and celebrations across Bengaluru.{" "}
            {business.tagline}
          </p>
          <div className={styles.socials}>
            <a href={toTelHref(primaryContact.phone)} aria-label="Call us" className={styles.socialBtn}>
              <Phone size={18} />
            </a>
            <a
              href={toWhatsAppHref(primaryWhatsApp, "Hello BMS Tent House, I would like to enquire about your rental products.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp us"
              className={styles.socialBtn}
            >
              <WhatsAppIcon size={18} />
            </a>
            <a href={`mailto:${business.email}`} aria-label="Email us" className={styles.socialBtn}>
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className={styles.col}>
          <p className={styles.colTitle}>Company</p>
          {navLinks.map((link) => (
            <Link key={link.label} href={link.to}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className={styles.col}>
          <p className={styles.colTitle}>Rental Categories</p>
          {categories.map((c) => (
            <Link key={c.slug} href={`/products/${c.slug}`}>
              {c.name}
            </Link>
          ))}
        </div>

        <div className={styles.col}>
          <p className={styles.colTitle}>Contact</p>
          <a href={toTelHref(primaryContact.phone)} className={styles.contactLine}>
            <Phone size={16} />
            +91 {primaryContact.phone}
          </a>
          <a href={`mailto:${business.email}`} className={styles.contactLine}>
            <Mail size={16} />
            {business.email}
          </a>
          <p className={`${styles.contactLine} ${styles.addressLine}`}>
            <MapPin size={16} />
            <span>{headOffice.address}</span>
          </p>
          <a href={toMapsHref(headOffice.mapsQuery)} target="_blank" rel="noopener noreferrer" className={styles.mapsLink}>
            View on Google Maps
          </a>
          <div className={styles.mapWrap}>
            <MapEmbed query={headOffice.mapsQuery} title={`Map for ${headOffice.name}`} />
          </div>
          <QuoteButton variant="ghost-light" size="link" icon="arrow-right" className={styles.enquiryLink}>
            Send Custom Enquiry
          </QuoteButton>
        </div>
      </div>

      <div className={styles.legalRow}>
        <p>
          © <CopyrightYear /> {business.name}. All rights reserved.
        </p>
        <div className={styles.legalLinks}>
          <Link href="/locations">Our Locations</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
          <CookieSettingsButton className={styles.cookieBtn} />
        </div>
      </div>

      <div className={styles.creditRow}>
        <a href="https://naazailabs.com" target="_blank" rel="noopener noreferrer">
          Designed &amp; Developed by <span className={styles.creditBrand}>NAAZAILABS</span>
        </a>
      </div>
    </footer>
  )
}
