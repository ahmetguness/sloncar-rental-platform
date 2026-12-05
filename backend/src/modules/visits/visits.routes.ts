import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';
import { Router } from 'express';
import { z } from 'zod';
import { env } from '../../config/env.js';
import prisma from '../../lib/prisma.js';
import { adminGuard, authMiddleware } from '../../middlewares/index.js';
import { ApiError } from '../../middlewares/errorHandler.js';

const visitSchema = z.object({ sessionId: z.string().uuid() });

export const visitsRouter = Router();
export const adminVisitsRouter = Router();

visitsRouter.post('/', async (req, res, next) => {
    try {
        const { sessionId } = visitSchema.parse(req.body);
        const ip = (req.ip ?? req.socket.remoteAddress)?.toLowerCase().replace(/^::ffff:(?=\d+\.)/, '');
        if (!ip || !isIP(ip)) throw ApiError.badRequest('Ziyaret IP adresi belirlenemedi.');

        const ipHash = createHmac('sha256', env.VISIT_IP_SECRET ?? env.JWT_SECRET)
            .update('site-visit-ip:')
            .update(ip)
            .digest('hex');

        await prisma.siteVisit.createMany({
            data: { sessionId: sessionId.toLowerCase(), ipHash },
            skipDuplicates: true,
        });
        res.sendStatus(204);
    } catch (error) {
        next(error);
    }
});

adminVisitsRouter.get('/', authMiddleware, adminGuard, async (_req, res, next) => {
    try {
        const [counts] = await prisma.$queryRaw<{ totalVisits: bigint; uniqueIps: bigint }[]>`
            SELECT COUNT(*) AS "totalVisits", COUNT(DISTINCT "ipHash") AS "uniqueIps"
            FROM "site_visits"
        `;
        res.json({
            success: true,
            data: {
                totalVisits: Number(counts?.totalVisits ?? 0n),
                uniqueIps: Number(counts?.uniqueIps ?? 0n),
            },
        });
    } catch (error) {
        next(error);
    }
});
