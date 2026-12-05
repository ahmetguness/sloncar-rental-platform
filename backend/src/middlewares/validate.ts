import { Request, Response, NextFunction } from 'express';
import type { ZodType } from 'zod';

type ValidationTarget = 'body' | 'query' | 'params';

export function validate<T>(schema: ZodType<T>, target: ValidationTarget = 'body') {
    return (req: Request, _res: Response, next: NextFunction): void => {
        try {
            const data = req[target];
            const parsed = schema.parse(data);

            // Replace with parsed (and transformed) data
            req[target] = parsed;

            next();
        } catch (error) {
            next(error);
        }
    };
}
