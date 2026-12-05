import { render, screen, waitFor, fireEvent } from '../test/test-utils';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MyBooking } from '../_pages/MyBooking';
import type { PublicBooking } from '../services/types';
import { bookingService } from '../services/api';
import userEvent from '@testing-library/user-event';

// Mock the API service
vi.mock('../services/api', () => ({
    bookingService: {
        getByCode: vi.fn()
    }
}));

const mockBooking: PublicBooking = {
    bookingCode: 'ABC123',
    status: 'RESERVED',
    paymentStatus: 'UNPAID',
    totalPrice: 1500,
    pickupDate: '2026-04-01T10:00:00Z',
    dropoffDate: '2026-04-03T10:00:00Z',
    createdAt: '2026-03-01T10:00:00Z',
    car: {
        brand: 'Renault',
        model: 'Clio',
        brandLogo: 'logo.png',
        images: ['clio.jpg'],
        fuel: 'DIESEL',
        transmission: 'MANUAL',
        color: 'White',
    }
};

describe('MyBooking Page', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders search input initially', () => {
        render(
                <MyBooking />
        );
        expect(screen.getByPlaceholderText(/Rezervasyon Kodu/i)).toBeDefined();
    });

    it('fetches and displays booking on search', async () => {
        vi.mocked(bookingService.getByCode).mockResolvedValue({ booking: mockBooking, summary: { totalDays: 2, daysUntilPickup: 0, daysUntilDropoff: 0, canExtend: false, isExtended: false, isPaid: false } });
        render(
                <MyBooking />
        );

        const input = screen.getByPlaceholderText(/Rezervasyon Kodu/i);
        const button = screen.getByText('SORGULA');

        await userEvent.type(input, 'ABC123');
        fireEvent.click(button);

        await waitFor(() => {
            expect(screen.getByText('ABC123')).toBeDefined();
            expect(screen.getByText(/Renault/i)).toBeDefined();
            expect(screen.getByText(/Clio/i)).toBeDefined();
        });
        expect(screen.queryByRole('button', { name: /HEMEN ÖDE/i })).not.toBeInTheDocument();
    });

    it('shows error message if booking not found', async () => {
        vi.mocked(bookingService.getByCode).mockRejectedValue({
            response: { data: { error: { message: 'Rezervasyon bulunamadı' } } }
        });

        render(
                <MyBooking />
        );

        const input = screen.getByPlaceholderText(/Rezervasyon Kodu/i);
        const button = screen.getByText('SORGULA');

        await userEvent.type(input, 'INVALID');
        fireEvent.click(button);

        await waitFor(() => {
            expect(screen.getByText(/Rezervasyon bulunamadı/i)).toBeDefined();
        });
    });
});
