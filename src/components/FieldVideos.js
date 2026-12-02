import styles from "./FieldVideos.module.css"

const videos = [
  {
    src: "/videos/work-on-field.mp4",
    poster: "/videos/work-on-field-poster.jpg",
    title: "Tent Structure Setup",
    caption: "Our crew raising a tent frame on site.",
  },
  {
    src: "/videos/event-setup-sfs.mp4",
    poster: "/videos/event-setup-sfs-poster.jpg",
    title: "Outdoor Event Setup",
    caption: "Tables, seating and stage laid out for a large outdoor event.",
  },
  {
    src: "/videos/haldi-setup.mp4",
    poster: "/videos/haldi-setup-poster.jpg",
    title: "Haldi Ceremony Decor",
    caption: "Marigold and drape backdrops for a haldi celebration.",
  },
]

export default function FieldVideos() {
  return (
    <section className={styles.section} aria-labelledby="field-heading">
      <div className={styles.inner}>
        <p className={`script ${styles.eyebrow}`}>Behind The Scenes</p>
        <h2 id="field-heading" className={styles.heading}>
          Our Work On Field.
        </h2>
        <p className={styles.lead}>See how our team sets up, from the first pole to the final finishing touch.</p>

        <div className={styles.grid}>
          {videos.map((v) => (
            <figure key={v.src} className={styles.card}>
              <div className={styles.frame}>
                <video
                  className={styles.video}
                  controls
                  playsInline
                  preload="none"
                  poster={v.poster}
                  aria-label={v.title}
                >
                  <source src={v.src} type="video/mp4" />
                </video>
              </div>
              <figcaption className={styles.caption}>
                <span className={styles.title}>{v.title}</span>
                <span className={styles.text}>{v.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
