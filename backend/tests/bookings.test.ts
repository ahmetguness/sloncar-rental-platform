import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import prisma from '../src/lib/prisma.js';
import { issueTestToken } from './session-fixtures.js';
import * as bookingsService from '../src/modules/bookings/bookings.service.js';
import { ApiError } from '../src/middlewares/errorHandler.js';

// Mock Services
vi.mock('../src/modules/bookings/bookings.service.js', async (importOriginal) => {
    const actual = await importOriginal<typeof import('../src/modules/bookings/bookings.service.js')>();
    return {
        ...actual,
        extendBooking: vi.fn(),
        getBookingByCode: vi.fn(),
    };
});

// Mock Prisma
vi.mock('@prisma/client', async (importOriginal) => {
    const actual = await importOriginal<typeof import('@prisma/client')>();
    return {
        ...actual,
        PrismaClient: vi.fn().mockImplementation(() => ({
            $connect: vi.fn(),
            $disconnect: vi.fn(),
        })),
    };
});

// Mock Audit Service
vi.mock('../src/modules/audit/audit.service.js', () => ({
    auditService: {
        logAction: vi.fn(),
    }
}));

// Mock Prisma instance used by services
vi.mock('../src/lib/prisma.js', () => {
    const mockBooking = {
        findUnique: vi.fn(),
        findMany: vi.fn(),
        create: vi.fn((data) => Promise.resolve({ id: 'mock-id', ...data.data })),
        update: vi.fn((data) => Promise.resolve({ id: 'mock-id', ...data.data })),
        count: vi.fn(),
    };
    const mockCar = {
        findUnique: vi.fn(),
    };
    const mockBranch = {
        findUnique: vi.fn(),
    };

    return {
        default: {
            booking: mockBooking,
            car: mockCar,
            branch: mockBranch,
            $transaction: vi.fn((cb) => cb({
                booking: mockBooking,
                car: mockCar,
                branch: mockBranch,
            })),
        },
        prisma: {
            booking: mockBooking,
            car: mockCar,
            branch: mockBranch,
        }
    };
});

// Mock Notification Service
vi.mock('../src/lib/notification.js', () => ({
    notificationService: {
        sendBookingConfirmation: vi.fn().mockResolvedValue({}),
        sendExtensionConfirmation: vi.fn().mockResolvedValue({}),
        sendPaymentReceipt: vi.fn().mockResolvedValue({}),
    }
}));

// Mock Audit Service
vi.mock('../src/modules/audit/audit.service.js', () => ({
    auditService: {
        logAction: vi.fn(),
    }
}));

// Mock Validation Service
vi.mock('../src/modules/bookings/booking.validation.service.js', () => ({
    checkBookingOverlap: vi.fn().mockResolvedValue(true),
}));

describe('Bookings Module', () => {
    const userToken = issueTestToken({ userId: 'user-1', email: 'user@test.com', role: 'USER' });
    const adminToken = issueTestToken({ userId: 'admin-1', email: 'admin@test.com', role: 'ADMIN' });

    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('POST /api/bookings', () => {
        it('should create a booking successfully', async () => {
            const bookingData = {
                carId: '550e8400-e29b-41d4-a716-446655440001',
                pickupBranchId: '550e8400-e29b-41d4-a716-446655440000',
                dropoffBranchId: '550e8400-e29b-41d4-a716-446655440000',
                pickupDate: new Date(Date.now() + 86400000).toISOString(),
                dropoffDate: new Date(Date.now() + 86400000 * 2).toISOString(),
                customerName: 'Test',
                customerSurname: 'User',
                customerPhone: '905554443322',
                customerEmail: 'test@example.com',
                customerTC: '12345678901',
                customerIdentitySerial: 'A12-34567',
                customerBirthDate: '1990-01-01',
                customerBirthPlace: 'Ankara',
                customerDriverLicense: '123456',
                customerLicenseIssuedPlace: 'Ankara',
                customerLicenseIssuedDate: '2015-01-01',
                customerLicenseClass: 'B',
                customerIsForeignLicense: false,
                customerAddress: 'Test Adresi Mahallesi',
                kvkkAccepted: true,
            };

            vi.mocked(prisma.car.findUnique, { partial: true }).mockResolvedValue({ id: '550e8400-e29b-41d4-a716-446655440001', status: 'ACTIVE', branchId: '550e8400-e29b-41d4-a716-446655440000', dailyPrice: 1000 });
            vi.mocked(prisma.branch.findUnique, { partial: true }).mockResolvedValue({ id: '550e8400-e29b-41d4-a716-446655440000' });
            vi.mocked(prisma.booking.findUnique, { partial: true }).mockResolvedValue(null);
            vi.mocked(prisma.booking.create, { partial: true }).mockResolvedValue({ id: '550e8400-e29b-41d4-a716-446655440002', bookingCode: 'RNT-ABC123', ...bookingData });

            const res = await request(app)
                .post('/api/bookings')
                .send(bookingData);
            expect(res.status).toBe(201);
            expect(res.body.success).toBe(true);
            expect(res.body.data.bookingCode).toBeDefined();
        });

        it('should fail validation with invalid dates', async () => {
            const res = await request(app)
                .post('/api/bookings')
                .send({
                    pickupDate: 'invalid',
                    dropoffDate: 'invalid',
                });

            expect(res.status).toBe(400);
        });
    });

    describe('GET /api/bookings/:code', () => {
        it('should return only public booking fields', async () => {
            const mockBooking = {
                id: 'booking-1',
                bookingCode: 'RNT-ABC123',
                customerName: 'J***',
                customerSurname: 'D***',
                customerEmail: 'j***@example.com',
                customerPhone: '***3322',
                pickupDate: new Date(),
                dropoffDate: new Date(),
                status: 'RESERVED',
                paymentStatus: 'UNPAID',
                car: { brand: 'BMW', model: 'M3', branch: { name: 'Main' } },
                pickupBranch: { name: 'Main' },
                dropoffBranch: { name: 'Main' }
            };

            vi.mocked(bookingsService.getBookingByCode, { partial: true }).mockResolvedValue(mockBooking);

            const res = await request(app).get('/api/bookings/RNT-ABC123');

            expect(res.status).toBe(200);
            expect(res.body.data.booking.bookingCode).toBe('RNT-ABC123');
            expect(res.body.data.booking).not.toHaveProperty('customerName');
        });

        it('should return 404 for non-existent code', async () => {
            vi.mocked(bookingsService.getBookingByCode, { partial: true }).mockRejectedValue(ApiError.notFound('Not found'));
            const res = await request(app).get('/api/bookings/NONEXISTENT');
            expect(res.status).toBe(404);
        });
    });

    describe('PATCH /api/bookings/:code/extend', () => {
        it('should extend an authenticated customer booking with a public response', async () => {
            vi.mocked(bookingsService.extendBooking, { partial: true }).mockResolvedValue({
                id: '1',
                status: 'ACTIVE',
                customerEmail: 'customer@example.com',
                additionalPrice: 1000
            });

            const res = await request(app)
                .patch('/api/bookings/RNT-ABC123/extend')
                .set('Authorization', `Bearer ${userToken}`)
                .send({ newDropoffDate: new Date(Date.now() + 86400000 * 5).toISOString() });

            expect(res.status).toBe(200);
            expect(res.body.data.booking).not.toHaveProperty('customerEmail');
            expect(bookingsService.extendBooking).toHaveBeenCalledWith(
                'RNT-ABC123',
                'user-1',
                expect.objectContaining({ newDropoffDate: expect.any(Date) }),
            );
        });

        it('should reject unauthenticated changes', async () => {
            await request(app).patch('/api/bookings/RNT-ABC123/extend')
                .send({ newDropoffDate: new Date(Date.now() + 86400000 * 5).toISOString() })
                .expect(401);
            expect(bookingsService.extendBooking).not.toHaveBeenCalled();
        });
    });

    it('should not expose the retired payment simulation', async () => {
        await request(app).post('/api/bookings/RNT-ABC123/pay').expect(404);
    });

    it('should not expose the retired phone lookup', async () => {
        await request(app).get('/api/bookings/lookup/phone').expect(404);
    });

    describe('ADMIN Endpoints', () => {
        it('should list all bookings for admin', async () => {
            vi.mocked(prisma.booking.count, { partial: true }).mockResolvedValue(10);
            vi.mocked(prisma.booking.findMany, { partial: true }).mockResolvedValue([{ id: 'b1' }, { id: 'b2' }]);

            const res = await request(app)
                .get('/api/admin/bookings')
                .set('Authorization', `Bearer ${adminToken}`);

            expect(res.status).toBe(200);
            expect(res.body.data).toHaveLength(2);
        });

        it('should block non-admin from admin bookings list', async () => {
            const res = await request(app)
                .get('/api/admin/bookings')
                .set('Authorization', `Bearer={userToken}`); // Token issue here in string, fixed in next line

            const res2 = await request(app)
                .get('/api/admin/bookings')
                .set('Authorization', `Bearer ${userToken}`);

            expect(res2.status).toBe(403);
        });
    });
});
