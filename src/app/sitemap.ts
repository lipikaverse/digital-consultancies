
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.digitalconsultancies.xyz'

  const pages = [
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
  ]

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: page === '' ? 'weekly' : 'monthly',
    priority: page === '' ? 1 : 0.8,
  }))
}
