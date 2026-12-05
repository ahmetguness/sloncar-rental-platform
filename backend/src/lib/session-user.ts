import prisma from './prisma.js';

export function findSessionUser(userId: string) {
    return prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, email: true, role: true, sessionVersion: true },
    });
}
