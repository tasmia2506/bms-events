import { Oswald, Instrument_Serif, DM_Sans } from "next/font/google"
import "./globals.css"
import LenisProvider from "@/components/LenisProvider"
import Navbar from "@/components/navigation/Navbar"
import Footer from "@/components/Footer"
import WhatsAppButton from "@/components/WhatsAppButton"
import StickyMobileCta from "@/components/StickyMobileCta"
import { QuoteModalProvider } from "@/components/QuoteModal"
import CookieConsent from "@/components/CookieConsent"
import { branches, business, primaryContact } from "@/lib/business"
import { siteUrl } from "@/lib/site"

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-oswald",
})

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
})

export const metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "./" },
  keywords: [
    "tent house in Bengaluru",
    "tent rental Bommanahalli",
    "wedding furniture rental",
    "chair and table rental",
    "event equipment rental",
    "catering equipment rental",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "BMS Tent House",
    locale: "en_IN",
    url: "./",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "BMS Tent House event setup" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/og-image.jpg"] },
  title: {
    default: "BMS Tent House | Event Infrastructure & Rental Solutions, Bengaluru",
    template: "%s | BMS Tent House",
  },
  description:
    "Premium tent, furniture and event infrastructure rentals for weddings, corporate events and celebrations in Bengaluru. 35 years of experience. No compromise in quality.",
}

export const viewport = {
  themeColor: "#492a1a",
}

// Structured data so search engines can show the business name, address and phone.
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.name,
  slogan: business.tagline,
  url: siteUrl,
  image: `${siteUrl}/images/og-image.jpg`,
  logo: `${siteUrl}/images/logo/bms-logo.webp`,
  telephone: `+91${primaryContact.phone}`,
  email: business.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: branches[0].address.split(", Bengaluru")[0],
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560068",
    addressCountry: "IN",
  },
  areaServed: "Bengaluru",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${oswald.variable} ${instrumentSerif.variable} ${dmSans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }}
        />
        <LenisProvider>
          <QuoteModalProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <WhatsAppButton />
            <StickyMobileCta />
            <CookieConsent />
          </QuoteModalProvider>
        </LenisProvider>
      </body>
    </html>
  )
}
