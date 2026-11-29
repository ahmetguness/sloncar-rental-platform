import type { MetadataRoute } from 'next';
import { getPublicCars } from '../services/publicCars';
import { absoluteUrl } from '../utils/seo';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ['/', '/araclar', '/ikinci-el', '/bayilik', '/hakkimizda']
    .map((path) => ({ url: absoluteUrl(path) }));

  // A failed regeneration must leave the last successful sitemap in the ISR cache.
  const cars = await getPublicCars();

  return [
    ...staticRoutes,
    ...cars.filter((car) => car.status !== 'INACTIVE').map((car) => ({
      url: absoluteUrl('/arac/' + encodeURIComponent(car.id)),
      lastModified: car.updatedAt,
    })),
  ];
}
