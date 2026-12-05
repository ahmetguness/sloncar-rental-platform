import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { env } from '../config/env.js';

const claimsSchema = z.object({
    userId: z.string().min(1),
    email: z.string().min(1),
    role: z.enum(['USER', 'STAFF', 'ADMIN']),
    sessionVersion: z.number().int().nonnegative(),
});

export type JwtPayload = z.infer<typeof claimsSchema>;
const signedClaimsSchema = claimsSchema.extend({ exp: z.number().int() });

export function signToken(payload: JwtPayload, options?: { expiresIn?: string }): string {
    return jwt.sign(payload, env.JWT_SECRET, {
        algorithm: 'HS256',
        expiresIn: (options?.expiresIn || env.JWT_EXPIRES_IN) as jwt.SignOptions['expiresIn'],
    });
}

export function verifyToken(token: string): z.infer<typeof signedClaimsSchema> {
    return signedClaimsSchema.parse(jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] }));
}

export function decodeToken(token: string): JwtPayload | null {
    try {
        const result = claimsSchema.safeParse(jwt.decode(token));
        return result.success ? result.data : null;
    } catch {
        return null;
    }
}
