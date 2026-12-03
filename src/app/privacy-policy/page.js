import { business } from "@/lib/business"
import styles from "./page.module.css"

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for BMS Tent House.",
}

export default function PrivacyPolicy() {
  return (
    <section className={styles.section}>
      <h1 className={styles.heading}>Privacy Policy</h1>
      <div className={styles.body}>
        <p>This Privacy Policy explains how {business.name} collects and uses information submitted through this website.</p>
        <p>
          <strong>Information we collect:</strong> when you submit an enquiry or quote request form, we collect the
          details you provide — such as your name, phone number and event details — solely to respond to your
          enquiry.
        </p>
        <p>
          <strong>How we use it:</strong> information submitted is used only to contact you about your enquiry and
          is not sold or shared with third parties for marketing purposes.
        </p>
        <p>
          <strong>Cookies:</strong> this website does not use advertising or tracking cookies. Your answer to the
          cookie notice is saved in your browser&apos;s local storage, and you can change it using &quot;Cookie
          Settings&quot; at the bottom of any page. Google Maps loads only when you tap a map, and Google may then set
          its own cookies under its own privacy policy. If you decline, maps open on Google Maps in a new tab instead.
        </p>
        <p>
          <strong>Contact:</strong> for any questions about this policy, please reach us at{" "}
          <a href={`mailto:${business.email}`}>{business.email}</a>.
        </p>
      </div>
    </section>
  )
}
