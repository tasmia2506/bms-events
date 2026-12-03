import Image from "next/image"
import { QuoteButton } from "./QuoteModal"
import styles from "./ProductCard.module.css"

export default function ProductCard({ product, categoryName }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrap}>
        <div className={styles.imageInner}>
          {product.external ? (
            // eslint-disable-next-line @next/next/no-img-element -- unconfigured remote (Unsplash) placeholder
            <img src={product.image} alt={product.name} loading="lazy" className={styles.image} />
          ) : (
            <Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className={styles.image} />
          )}
        </div>
        {product.representative && <span className={styles.badge}>Representative image</span>}
      </div>
      <div className={styles.body}>
        <p className={styles.category}>{categoryName}</p>
        <h4 className={styles.name}>{product.name}</h4>
        <QuoteButton
          variant="ghost"
          size="link"
          icon="arrow-up-right"
          className={styles.action}
          product={`${product.name} (${categoryName})`}
        >
          Request Quote
        </QuoteButton>
      </div>
    </div>
  )
}
