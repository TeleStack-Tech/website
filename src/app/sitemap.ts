import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const baseUrl = 'https://telestacktech.com';
  const ogImage = `${baseUrl}/opengraph-image`;

  const routes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const, withImage: true },
    { path: '/softphone', priority: 0.95, changeFrequency: 'weekly' as const, withImage: true },
    { path: '/services', priority: 0.9, changeFrequency: 'monthly' as const, withImage: true },
    { path: '/industries', priority: 0.9, changeFrequency: 'monthly' as const, withImage: true },
    { path: '/qr-tool', priority: 0.85, changeFrequency: 'monthly' as const, withImage: false },
    { path: '/work', priority: 0.8, changeFrequency: 'monthly' as const, withImage: false },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' as const, withImage: false },
    { path: '/about', priority: 0.7, changeFrequency: 'monthly' as const, withImage: false },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.withImage ? { images: [ogImage] } : {}),
  }));
}
