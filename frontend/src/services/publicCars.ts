import type { Car } from './types';
import { siteUrl } from '../utils/seo';

// The browser can use a relative proxy path, but server fetch needs an origin.
export const publicCarsApiUrl = new URL(
  process.env.NEXT_PUBLIC_API_URL?.trim() ||
    (process.env.NODE_ENV === 'development' ? 'http://localhost:3000/api' : '/api'),
  siteUrl,
).href.replace(/\/+$/, '');

type PublicCar = Car & { updatedAt?: string };
type CarApiRecord = PublicCar & { plateNumber?: string };

// Older API deployments can still return a plate until the backend rollout.
export function publicCarFromApi({ plateNumber, ...car }: CarApiRecord): PublicCar {
  void plateNumber;
  return car;
}

type RentalDates = { pickupDate: string; dropoffDate: string };

export async function getPublicCarsPage(page: number, limit: number, type?: Car['type'], dates?: RentalDates) {
  const query = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (type) query.set('type', type);
  if (dates) {
    query.set('pickupDate', dates.pickupDate);
    query.set('dropoffDate', dates.dropoffDate);
    query.set('status', 'ACTIVE');
  }

  const response = await fetch(`${publicCarsApiUrl}/cars?${query}`, {
    ...(dates ? { cache: 'no-store' } : { next: { revalidate: 300 } }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Public cars request failed: ${response.status}`);

  const { data, pagination } = await response.json();
  if (!Array.isArray(data)) throw new Error('Invalid public cars response');
  return {
    cars: (data as CarApiRecord[]).map(publicCarFromApi),
    pagination: { total: pagination?.total ?? data.length, totalPages: pagination?.totalPages ?? 1 },
  };
}

export async function getPublicCars(type?: Car['type'], dates?: RentalDates): Promise<PublicCar[]> {
  const cars: PublicCar[] = [];
  let totalPages = 1;

  for (let page = 1; page <= totalPages; page++) {
    const result = await getPublicCarsPage(page, 100, type, dates);
    cars.push(...result.cars);
    totalPages = result.pagination.totalPages;
  }

  return cars;
}
