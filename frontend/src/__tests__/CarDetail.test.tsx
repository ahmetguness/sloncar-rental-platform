import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CarDetail } from '../_pages/CarDetail';
import type { Car } from '../services/types';

const mockCar: Car = {
    branchId: 'branch', color: 'Black', doors: 2, dailyPrice: 0,
    status: 'ACTIVE', isFeatured: false, type: 'SALE',
    id: '1',
    brand: 'BMW',
    model: 'M4',
    year: 2023,
    salePrice: 5000000,
    mileage: 15000,
    fuel: 'PETROL',
    transmission: 'AUTO',
    seats: 4,
    images: ['image1.jpg'],
    category: 'LUXURY',
    description: 'Perfect condition',
    accidentDescription: 'No accidents',
    changedParts: [],
    paintedParts: [],
    features: ['Leather Seats', 'Sunroof']
};

describe('CarDetail Page', () => {
    it('renders the provided car details', () => {
        render(<CarDetail car={mockCar} />);

        expect(screen.getAllByText(/BMW/i).length).toBeGreaterThan(0);
        expect(screen.getAllByText(/M4/i).length).toBeGreaterThan(0);
        expect(screen.getAllByText(/5.000.000/).length).toBeGreaterThan(0);
    });
});
