// Public address of the live site, used for canonical links, sitemap, robots and social previews.
// Vercel supplies VERCEL_PROJECT_PRODUCTION_URL at build time (the custom domain once one is
// connected, otherwise the *.vercel.app address). NEXT_PUBLIC_SITE_URL overrides both.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "https://www.bmstenthouse.in")
