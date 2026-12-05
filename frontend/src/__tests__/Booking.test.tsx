import type { Car } from '../services/types';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '../test/test-utils';
import { useParams } from 'next/navigation';
import { Booking } from '../_pages/Booking';
import { carService, bookingService } from '../services/api';

vi.mock('next/navigation', () => ({
    useParams: vi.fn(),
    useSearchParams: () => new URLSearchParams(),
}));

vi.mock('canvas-confetti', () => ({ default: vi.fn() }));

vi.mock('react-datepicker', () => ({
    default: ({ onChange, placeholderText, name }: { onChange: (date: Date | null) => void; placeholderText?: string; name?: string }) => (
        <input
            data-testid="datepicker"
            name={name}
            placeholder={placeholderText}
            onChange={(e) => {
                const date = e.target.value ? new Date(e.target.value) : null;
                onChange(date);
            }}
        />
    ),
    registerLocale: vi.fn(),
}));

vi.mock('../services/api', () => ({
    branchService: { getAll: vi.fn(async () => []) },
    logApiWarning: vi.fn(),
    carService: {
        getById: vi.fn(),
        getAvailability: vi.fn(() => Promise.resolve({ calendar: [] })),
    },
    bookingService: {
        create: vi.fn(),
    },
}));

// Mock window.navigator.clipboard
if (typeof navigator !== 'undefined') {
    Object.assign(navigator, {
        clipboard: {
            writeText: vi.fn().mockImplementation(() => Promise.resolve()),
        },
    });
}

describe('Booking Page', () => {
    const mockCar = {
        id: '1',
        brand: 'MERCEDES',
        model: 'C200',
        dailyPrice: 2000,
        images: ['img1.jpg'],
        transmission: 'AUTO',
        fuel: 'PETROL',
        seats: 5,
        status: 'ACTIVE',
        branchId: 'branch-1',
        year: 2023,
        category: 'LUXURY',
        doors: 4,
        color: 'Black',
        mileage: 0,
            isFeatured: false,
        branch: { id: 'branch-1', name: 'Manisa', city: 'Manisa', address: '' }
    } satisfies Car;

    const TEST_TIMEOUT = 30000;

    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(useParams).mockReturnValue({ carId: '1' });
        vi.mocked(carService.getById).mockResolvedValue(mockCar);
    });

    it('renders car details and price correctly', async () => {
        render(<Booking />);

        // Wait for loading to disappear and content to appear
        await waitFor(() => {
            expect(screen.queryByText(/yükleniyor/i)).not.toBeInTheDocument();
            expect(screen.queryAllByText(/MERCEDES/i)[0]).toBeInTheDocument();
        }, { timeout: TEST_TIMEOUT });

        expect(screen.getAllByText(/MERCEDES/i)[0]).toBeInTheDocument();
        expect(screen.getAllByText(/C200/i)[0]).toBeInTheDocument();
    }, TEST_TIMEOUT);

    it('calculates total price based on dates', async () => {
        render(<Booking />);

        await waitFor(() => {
            expect(screen.queryByText(/yükleniyor/i)).not.toBeInTheDocument();
            expect(screen.queryAllByTestId('datepicker').length).toBeGreaterThan(0);
        }, { timeout: TEST_TIMEOUT });

        const dateInputs = screen.getAllByTestId('datepicker');

        // Use await with fireEvent to ensure state updates are processed
        fireEvent.change(dateInputs[0], { target: { value: '2026-06-01' } });
        fireEvent.change(dateInputs[1], { target: { value: '2026-06-05' } });

        await waitFor(() => {
            // Wait for any part of the days text to appear
            expect(screen.queryByText(/4 Gün/i)).toBeInTheDocument();
            // Wait for any part of the price to appear (using a more flexible check)
            expect(screen.queryAllByText(/8[.,]000/)[0]).toBeInTheDocument();
        }, { timeout: TEST_TIMEOUT });
    }, TEST_TIMEOUT);

    it('submits booking successfully', async () => {
        vi.mocked(bookingService.create).mockResolvedValue({
            data: {
                bookingCode: 'XYZ123',
                booking: {
                    bookingCode: 'XYZ123', car: null, pickupDate: '2026-06-01', dropoffDate: '2026-06-05',
                    totalPrice: 8000, status: 'RESERVED', paymentStatus: 'UNPAID', createdAt: '2026-06-01',
                }
            }
        });

        render(<Booking />);

        await screen.findAllByTestId('datepicker');
        const dateInputs = screen.getAllByTestId('datepicker');
        fireEvent.change(dateInputs[0], { target: { value: '2026-06-01' } });
        fireEvent.change(dateInputs[1], { target: { value: '2026-06-05' } });

        fireEvent.change(await screen.findByLabelText('ADINIZ'), { target: { value: 'Ahmet' } });
        fireEvent.change(screen.getByLabelText('SOYADINIZ'), { target: { value: 'Yılmaz', name: 'customerSurname' } });
        fireEvent.change(screen.getByLabelText('TELEFON'), { target: { value: '5551234567', name: 'customerPhone' } });
        fireEvent.change(screen.getByLabelText('E-POSTA'), { target: { value: 'test@example.com', name: 'customerEmail' } });

        fireEvent.click(screen.getByRole('checkbox', { name: /KVKK/i }));
        const submitButton = screen.getByRole('button', { name: /REZERVASYONU ONAYLA/i });
        const form = submitButton.closest('form');
        if (!form) throw new Error('Booking form missing');
        fireEvent.submit(form);

        await waitFor(() => {
            expect(bookingService.create).toHaveBeenCalled();
            expect(screen.getByRole('heading', { name: /Rezervasyon Tamamlandı/i })).toBeInTheDocument();
            expect(screen.queryByText(/XYZ123/)).toBeInTheDocument();
        }, { timeout: TEST_TIMEOUT });
    }, TEST_TIMEOUT);
});
