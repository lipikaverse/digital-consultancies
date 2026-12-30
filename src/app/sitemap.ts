
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.digitalconsultancies.xyz'

  return [
    '',
    '/about',
    '/contact',
    '/services/app-development',
    '/services/ecommerce-management',
    '/services/digital-marketing',
    '/services/quick-commerce',
    '/services/seo-graphics',
    '/services/tax-support',
    '/services/video-graphics',
    '/services/website-development',
    '/services/bulk-products',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }))
}
