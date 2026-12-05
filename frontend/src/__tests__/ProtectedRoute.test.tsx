import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../test/test-utils';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { useAppSelector } from '../store/hooks';
import type { UserRole } from '../services/types';

const { replace } = vi.hoisted(() => ({ replace: vi.fn() }));
vi.mock('next/navigation', () => ({ useRouter: () => ({ replace }) }));
vi.mock('../store/hooks', () => ({ useAppSelector: vi.fn() }));

function renderRoute(role?: UserRole, allowedRoles?: UserRole[]) {
    replace.mockClear();
    vi.mocked(useAppSelector).mockReturnValue({
        isAuthenticated: role !== undefined,
        user: role ? { id: '1', email: 'test@example.com', name: 'Test', role, membershipType: 'INDIVIDUAL' } : null,
    });

    render(<ProtectedRoute allowedRoles={allowedRoles}><div>Protected Content</div></ProtectedRoute>);
}

describe('ProtectedRoute', () => {
    it('redirects to login when not authenticated', () => {
        renderRoute();
        expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
        expect(replace).toHaveBeenCalledWith('/admin/login');
    });

    it('renders content when authenticated and no roles are required', () => {
        renderRoute('USER');
        expect(screen.getByText('Protected Content')).toBeInTheDocument();
    });

    it('redirects to root when the role is not allowed', () => {
        renderRoute('USER', ['ADMIN']);
        expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
        expect(replace).toHaveBeenCalledWith('/');
    });

    it('renders content when the role is allowed', () => {
        renderRoute('ADMIN', ['ADMIN']);
        expect(screen.getByText('Protected Content')).toBeInTheDocument();
    });
});
