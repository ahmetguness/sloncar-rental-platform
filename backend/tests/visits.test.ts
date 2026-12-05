import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import app from '../src/app.js';
import prisma from '../src/lib/prisma.js';
import { issueTestToken } from './session-fixtures.js';

vi.mock('../src/lib/prisma.js', () => ({
    default: {
        siteVisit: { createMany: vi.fn() },
        $queryRaw: vi.fn(),
    },
}));

beforeEach(() => {
    vi.clearAllMocks();
});

describe('site visits', () => {
    it('ignores forwarded IPs on direct connections and deduplicates sessions', async () => {
        vi.mocked(prisma.siteVisit.createMany).mockResolvedValue({ count: 1 });
        const first = randomUUID();
        const second = randomUUID();

        for (const sessionId of [first, first, second]) {
            await request(app).post('/api/visits')
                .set('X-Forwarded-For', '192.0.2.1, 203.0.113.2')
                .send({ sessionId })
                .expect(204);
        }
        await request(app).post('/api/visits')
            .set('X-Forwarded-For', '203.0.113.3')
            .send({ sessionId: randomUUID() })
            .expect(204);

        const payloads = vi.mocked(prisma.siteVisit.createMany).mock.calls.map(([args]) => args);
        const [initial, retry, nextVisit, forwardedAddress] = payloads;
        expect(initial).toEqual({ data: { sessionId: first, ipHash: expect.stringMatching(/^[a-f0-9]{64}$/) }, skipDuplicates: true });
        expect(retry).toEqual(initial);
        expect(nextVisit).toEqual({ ...initial, data: { ...initial?.data, sessionId: second } });
        expect(forwardedAddress?.data).toEqual(expect.objectContaining({
            ipHash: initial?.data && 'ipHash' in initial.data ? initial.data.ipHash : undefined,
        }));
    });

    it('rejects an invalid session identifier', async () => {
        await request(app).post('/api/visits').send({ sessionId: 'bad' }).expect(400);
        expect(prisma.siteVisit.createMany).not.toHaveBeenCalled();
    });

    it('only exposes the two aggregate numbers to administrators', async () => {
        await request(app).get('/api/admin/visits').expect(401);
        const userToken = issueTestToken({ userId: 'user', email: 'user@example.com', role: 'USER' });
        await request(app).get('/api/admin/visits').set('Authorization', `Bearer ${userToken}`).expect(403);

        vi.mocked(prisma.$queryRaw).mockResolvedValue([{ totalVisits: 3n, uniqueIps: 2n }]);
        const adminToken = issueTestToken({ userId: 'admin', email: 'admin@example.com', role: 'ADMIN' });
        await request(app).get('/api/admin/visits').set('Authorization', `Bearer ${adminToken}`)
            .expect(200, { success: true, data: { totalVisits: 3, uniqueIps: 2 } });
    });
});
