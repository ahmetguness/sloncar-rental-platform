import { describe, it, expect, vi, beforeAll, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import prisma from '../src/lib/prisma.js';
import { extendBooking } from '../src/modules/bookings/bookings.service.js';
import { issueTestToken, sessionUsers } from './session-fixtures.js';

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
    const mockUser = {
        findUnique: vi.fn(),
        create: vi.fn(),
    };
    const mockCar = {
        findMany: vi.fn(),
    };
    const mockBooking = {
        create: vi.fn(),
        findUnique: vi.fn(),
        findMany: vi.fn(),
    };

    return {
        default: {
            user: mockUser,
            car: mockCar,
            booking: mockBooking,
            $transaction: vi.fn(async (callback: (tx: { booking: typeof mockBooking }) => Promise<unknown>) => callback({ booking: mockBooking })),
        },
        prisma: {
            user: mockUser,
            car: mockCar,
            booking: mockBooking,
        }
    };
});

describe('Security Verification', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('1. Privilege Escalation (Default Role)', () => {
        it('should assign USER role by default on registration', async () => {
            vi.mocked(prisma.user.findUnique, { partial: true }).mockResolvedValue(null);
            vi.mocked(prisma.user.create, { partial: true }).mockResolvedValue({
                id: 'user-123',
                email: 'security@example.com',
                role: 'USER',
            });

            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    email: `security_test_${Date.now()}@example.com`,
                    password: 'password123',
                    name: 'Security Test User',
                    phone: '905554443322',
                    membershipType: 'INDIVIDUAL',
                    kvkkAccepted: true
                });

            expect(res.status).toBe(201);
            const createCalls = vi.mocked(prisma.user.create, { partial: true }).mock.calls;
            expect(createCalls[0][0].data.role).toBeUndefined();
        });
    });

    describe('2. Direct Access to Admin Routes', () => {
        const userToken = issueTestToken({ userId: 'user-1', email: 'user@test.com', role: 'USER' });

        it('should block USER from accessing admin dashboard', async () => {
            const res = await request(app)
                .get('/api/admin/dashboard')
                .set('Authorization', `Bearer ${userToken}`);
            expect(res.status).toBe(403);
        });

        it('should block USER from accessing revenue analytics', async () => {
            const res = await request(app)
                .get('/api/admin/revenue')
                .set('Authorization', `Bearer ${userToken}`);
            expect(res.status).toBe(403);
        });
    });

    describe('Session revocation', () => {
        it.each(['role changed', 'password reset', 'account deleted'] as const)(
            'rejects an existing admin session after the %s',
            async scenario => {
                const id = 'admin-revocation';
                const token = issueTestToken({ userId: id, email: 'admin@example.com', role: 'ADMIN' });

                if (scenario === 'account deleted') {
                    sessionUsers.delete(id);
                } else {
                    sessionUsers.set(id, {
                        id,
                        email: 'admin@example.com',
                        role: scenario === 'role changed' ? 'STAFF' : 'ADMIN',
                        sessionVersion: 1,
                    });
                }

                await request(app).get('/api/admin/dashboard')
                    .set('Authorization', `Bearer ${token}`)
                    .expect(401);
            },
        );
    });

    describe('3. PII Leakage Protection', () => {
        it('scopes extensions to the authenticated booking owner', async () => {
            vi.mocked(prisma.booking.findUnique).mockResolvedValue(null);
            await expect(extendBooking('RNT-SEC123', 'different-user', { newDropoffDate: new Date(Date.now() + 86400000) }))
                .rejects.toMatchObject({ statusCode: 404 });
            expect(prisma.booking.findUnique).toHaveBeenCalledWith(expect.objectContaining({
                where: { bookingCode: 'RNT-SEC123', userId: 'different-user' },
            }));
        });

        it('should exclude PII from public booking details', async () => {
            vi.mocked(prisma.booking.findUnique, { partial: true }).mockResolvedValue({
                id: 'booking-1',
                bookingCode: 'RNT-SEC123',
                customerName: 'Secret',
                customerSurname: 'User',
                customerEmail: 'secret@example.com',
                customerPhone: '905554443322',
                customerDriverLicense: '12345678',
                pickupDate: new Date(),
                dropoffDate: new Date(),
                status: 'RESERVED',
                paymentStatus: 'UNPAID',
                car: { brand: 'BMW', model: 'M3', branch: { name: 'Main' } },
                pickupBranch: { name: 'Main' },
                dropoffBranch: { name: 'Main' }
            });

            const res = await request(app).get('/api/bookings/RNT-SEC123');

            expect(res.status).toBe(200);
            const b = res.body.data.booking;
            expect(b.bookingCode).toBe('RNT-SEC123');
            expect(b).not.toHaveProperty('customerName');
            expect(b).not.toHaveProperty('customerEmail');
            expect(b).not.toHaveProperty('customerPhone');
            expect(b).not.toHaveProperty('customerDriverLicense');
        });
    });
});
