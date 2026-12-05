import type { MetadataRoute } from 'next';
import { getPublicCars } from '../services/publicCars';
import { absoluteUrl } from '../utils/seo';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    '/',
    '/araclar',
    '/manisa-gunluk-arac-kiralama',
    '/manisa-osb-filo-kiralama',
    '/izmir-havalimanindan-manisaya-arac-kiralama',
    '/ikinci-el',
    '/bayilik',
    '/hakkimizda',
  ].map((path) => ({ url: absoluteUrl(path) }));

  // In production ISR, a failed regeneration throws to preserve the last successful sitemap in cache.
  // In local development, fall back to static routes if the backend API is not running.
  const cars = process.env.NODE_ENV === 'development'
    ? await getPublicCars().catch(() => [])
    : await getPublicCars();

  return [
    ...staticRoutes,
    ...cars.filter((car) => car.status !== 'INACTIVE').map((car) => ({
      url: absoluteUrl('/arac/' + encodeURIComponent(car.id)),
      lastModified: car.updatedAt,
    })),
  ];
}
