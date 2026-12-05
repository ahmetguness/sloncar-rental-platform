import { vi } from 'vitest';

vi.mock('../src/lib/session-user.js', async () => {
    const { sessionUsers } = await import('./session-fixtures.js');
    return {
        findSessionUser: vi.fn(async (id: string) => sessionUsers.get(id) ?? null),
    };
});
