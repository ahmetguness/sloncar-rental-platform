import type { MetadataRoute } from 'next';
import { getPublicCars } from '../services/publicCars';

const BASE_URL = 'https://yamanfilo.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ['/', '/araclar', '/ikinci-el', '/bayilik', '/hakkimizda']
    .map((path) => ({ url: `${BASE_URL}${path}` }));

  const cars = await getPublicCars().catch((error: unknown) => {
    console.error('Sitemap: car fetch failed', error);
    return [];
  });

  return [
    ...staticRoutes,
    ...cars.map((car) => ({
      url: `${BASE_URL}/arac/${car.id}`,
      lastModified: car.updatedAt,
    })),
  ];
}
