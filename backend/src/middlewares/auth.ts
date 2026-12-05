import type { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../lib/jwt.js';
import { findSessionUser } from '../lib/session-user.js';
import { ApiError } from './errorHandler.js';

export async function authenticateRequest(req: Request, requiredRole?: 'ADMIN'): Promise<Request['user']> {
    const token = req.headers.authorization?.match(/^Bearer (\S+)$/i)?.[1];
    if (!token) return undefined;

    let claims: ReturnType<typeof verifyToken>;
    try {
        claims = verifyToken(token);
    } catch {
        return undefined;
    }

    if (requiredRole && claims.role !== requiredRole) return undefined;

    const user = await findSessionUser(claims.userId);
    if (!user || user.sessionVersion !== claims.sessionVersion || user.role !== claims.role) return undefined;

    req.user = { userId: user.id, email: user.email, role: user.role };
    return req.user;
}

export async function authMiddleware(req: Request, _res: Response, next: NextFunction): Promise<void> {
    try {
        if (!req.user && !await authenticateRequest(req)) {
            throw ApiError.unauthorized('Invalid or expired token');
        }
        next();
    } catch (error) {
        next(error);
    }
}

export async function optionalAuthMiddleware(req: Request, _res: Response, next: NextFunction): Promise<void> {
    try {
        if (!req.user) await authenticateRequest(req);
        next();
    } catch (error) {
        next(error);
    }
}
