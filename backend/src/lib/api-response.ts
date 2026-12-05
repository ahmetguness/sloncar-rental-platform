import { Response } from 'express';

export interface ApiResponseError {
    code: string;
    details?: unknown;
}

/**
 * Standard API Response Structure
 */
export class ApiResponse<T = unknown> {
    public success: boolean;
    public message: string;
    public data?: T;
    public meta?: unknown;
    public error?: ApiResponseError;

    private constructor(success: boolean, message: string, data?: T, meta?: unknown, error?: ApiResponseError) {
        this.success = success;
        this.message = message;
        this.data = data;
        this.meta = meta;
        this.error = error;
    }

    /**
     * Send a success response
     */
    public static success<T>(res: Response, data: T, message: string = 'Success', statusCode: number = 200, meta?: unknown): Response {
        return res.status(statusCode).json(new ApiResponse(true, message, data, meta));
    }

    /**
     * Send a created response
     */
    public static created<T>(res: Response, data: T, message: string = 'Created', meta?: unknown): Response {
        return res.status(201).json(new ApiResponse(true, message, data, meta));
    }

    /**
     * Send an error response
     */
    public static error(res: Response, message: string, code: string = 'INTERNAL_ERROR', statusCode: number = 500, details?: unknown): Response {
        return res.status(statusCode).json(new ApiResponse(false, message, undefined, undefined, { code, details }));
    }
}
