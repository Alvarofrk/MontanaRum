import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://ronmontanaoficial.site'
  
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/', '/.next/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}






