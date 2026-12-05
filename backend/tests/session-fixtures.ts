import { signToken, type JwtPayload } from '../src/lib/jwt.js';
import type { findSessionUser } from '../src/lib/session-user.js';

export const sessionUsers = new Map<string, NonNullable<Awaited<ReturnType<typeof findSessionUser>>>>();

export function issueTestToken(payload: Omit<JwtPayload, 'sessionVersion'>) {
    const { userId, email, role } = payload;
    sessionUsers.set(userId, { id: userId, email, role, sessionVersion: 0 });
    return signToken({ ...payload, sessionVersion: 0 });
}
