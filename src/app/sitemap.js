import { categories } from "@/data/products"
import { siteUrl } from "@/lib/site"

const pages = [
  ["/", 1.0],
  ["/products", 0.9],
  ["/contact", 0.9],
  ["/services", 0.8],
  ["/about", 0.8],
  ["/locations", 0.8],
  ["/products/all", 0.7],
  ["/our-work", 0.7],
  ["/privacy-policy", 0.2],
  ["/terms", 0.2],
]

export default function sitemap() {
  return [...pages, ...categories.map((c) => [`/products/${c.slug}`, 0.8])].map(([path, priority]) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    priority,
  }))
}
