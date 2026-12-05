function readField(value: unknown, key: string): unknown {
    return typeof value === 'object' && value !== null && key in value
        ? (value as Record<string, unknown>)[key]
        : undefined;
}

function readString(value: unknown, key: string): string | undefined {
    const field = readField(value, key);
    return typeof field === 'string' ? field : undefined;
}

export function getApiErrorResponse(error: unknown) {
    const response = readField(error, 'response');
    if (response == null) return undefined;

    const status = readField(response, 'status');
    const data = readField(response, 'data');
    const nested = readField(data, 'error');
    const details = readField(nested, 'details');

    return {
        status: typeof status === 'number' ? status : undefined,
        data: data == null ? undefined : {
            message: readString(data, 'message'),
            errorText: typeof nested === 'string' ? nested : undefined,
            error: nested == null ? undefined : {
                message: readString(nested, 'message'),
                code: readString(nested, 'code'),
                details: Array.isArray(details) ? (details as unknown[]).flatMap(detail => {
                    const message = readString(detail, 'message');
                    const path = readString(detail, 'path');
                    return message === undefined ? [] : [{ path, message }];
                }) : undefined,
            },
        },
    };
}
