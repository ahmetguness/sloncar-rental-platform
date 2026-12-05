import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '../test/test-utils';
import { AdminLogin } from '../_pages/AdminLogin';
import * as authSlice from '../features/auth/authSlice';

// Mock assets
vi.mock('../assets/logo/logo.jpg', () => ({ default: 'test-logo' }));

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('next/navigation', () => ({
    useRouter: () => ({ push: mockNavigate, replace: mockNavigate }),
}));

describe('AdminLogin', () => {
    it('renders login form correctly', () => {
        render(<AdminLogin />);
        expect(screen.getByText('Yönetici Paneli')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('admin@example.com')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /g[iİ]r[iİ]ş yap/i })).toBeInTheDocument();
    });

    it('handles email normalization', () => {
        render(<AdminLogin />);
        const emailInput = screen.getByPlaceholderText('admin@example.com') as HTMLInputElement;
        fireEvent.change(emailInput, { target: { value: 'AHMET.GÜNEŞ@örnek.com' } });
        expect(emailInput.value).toBe('ahmet.gunes@ornek.com');
    });

    it('shows error message from state', () => {
        render(<AdminLogin />, {
            preloadedState: {
                auth: { user: null, token: null, isAuthenticated: false, error: 'Invalid credentials', status: 'failed' }
            }
        });
        expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    });

    it('shows loading state during submission', () => {
        render(<AdminLogin />, {
            preloadedState: {
                auth: { user: null, token: null, isAuthenticated: false, error: null, status: 'loading' }
            }
        });
        expect(screen.getByText('GİRİŞ YAPILIYOR...')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'GİRİŞ YAPILIYOR...' })).toBeDisabled();
    });

    it('redirects when authenticated', async () => {
        render(<AdminLogin />, {
            preloadedState: {
                auth: { 
                    isAuthenticated: true, 
                    user: { id: '1', name: 'Admin', email: 'admin@example.com', membershipType: 'INDIVIDUAL', role: 'ADMIN' },
                    token: 'token',
                    error: null,
                    status: 'succeeded'
                }
            }
        });

        // Effect for redirect should trigger
        await waitFor(() => {
            expect(mockNavigate).toHaveBeenCalledWith('/admin/dashboard');
        });
    });

    it('dispatches loginUser on submit', () => {
        const spy = vi.spyOn(authSlice, 'loginUser');
        render(<AdminLogin />);
        
        fireEvent.change(screen.getByPlaceholderText('admin@example.com'), { target: { value: 'test@test.com' } });
        fireEvent.change(screen.getByPlaceholderText('••••••••'), { target: { value: 'password123' } });
        
        fireEvent.click(screen.getByRole('button', { name: /g[iİ]r[iİ]ş yap/i }));
        
        expect(spy).toHaveBeenCalledWith(expect.objectContaining({
            email: 'test@test.com',
            password: 'password123',
            rememberMe: false
        }));
    });
});
