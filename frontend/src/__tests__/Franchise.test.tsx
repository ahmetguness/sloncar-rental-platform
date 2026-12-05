import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Franchise } from '../_pages/Franchise';
import userEvent from '@testing-library/user-event';

describe('Franchise Page', () => {
    it('renders franchise application form', () => {
        render(
                <Franchise />
        );
        expect(screen.getByText(/Yaman/i)).toBeDefined();
        expect(screen.getByText(/Filo/i)).toBeDefined();
        expect(screen.getByText(/Franchise/i)).toBeDefined();
        expect(screen.getByPlaceholderText(/Adınız ve Soyadınız/i)).toBeDefined();
        expect(screen.getByPlaceholderText(/ornek@email\.com/i)).toBeDefined();
    });

    it('shows validation error when proceeding with empty fields', async () => {
        render(
                <Franchise />
        );

        const nextButton = screen.getByText(/Devam Et/i);
        fireEvent.click(nextButton);

        expect(screen.getByText(/Lütfen zorunlu alanları doldurun/i)).toBeDefined();
    });

    it('handles input changes', async () => {
        render(
                <Franchise />
        );

        const nameInput = screen.getByPlaceholderText(/Adınız ve Soyadınız/i);
        await userEvent.type(nameInput, 'John Doe');
        expect((nameInput as HTMLInputElement).value).toBe('John Doe');
    });
});
