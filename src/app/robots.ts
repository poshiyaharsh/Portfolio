import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const isPreview = process.env.VERCEL_ENV === 'preview';

  return {
    rules: {
      userAgent: '*',
      ...(isPreview ? { disallow: '/' } : { allow: '/' }),
    },
    sitemap: isPreview ? undefined : 'https://harshposhiya.tech/sitemap.xml',
  };
}
