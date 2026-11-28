import type { Car } from './types';

const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://yamanfilo.com/api';

type PublicCar = Car & { updatedAt?: string };

export async function getPublicCarsPage(page: number, limit: number, type?: Car['type']) {
  const query = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (type) query.set('type', type);

  const response = await fetch(`${apiUrl}/cars?${query}`, {
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Public cars request failed: ${response.status}`);

  const { data, pagination } = await response.json();
  if (!Array.isArray(data)) throw new Error('Invalid public cars response');
  return {
    cars: data as PublicCar[],
    pagination: { total: pagination?.total ?? data.length, totalPages: pagination?.totalPages ?? 1 },
  };
}

export async function getPublicCars(type?: Car['type']): Promise<PublicCar[]> {
  const cars: PublicCar[] = [];
  let totalPages = 1;

  for (let page = 1; page <= totalPages; page++) {
    const result = await getPublicCarsPage(page, 100, type);
    cars.push(...result.cars);
    totalPages = result.pagination.totalPages;
  }

  return cars;
}
