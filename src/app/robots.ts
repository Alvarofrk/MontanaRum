import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://ronmontana.site'
  
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // No bloquear /_next/: Google necesita los estilos y scripts para ver la página.
      disallow: '/api/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}






