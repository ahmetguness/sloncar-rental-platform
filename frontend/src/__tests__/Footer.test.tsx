import { render, screen } from '../test/test-utils';
import { describe, it, expect } from 'vitest';
import { Footer } from '../components/layout/Footer';

describe('Footer Component', () => {
    it('renders company information', () => {
        render(
                <Footer />
        );
        expect(screen.getAllByText(/YAMAN/i).length).toBeGreaterThan(0);
        expect(screen.getAllByText(/FİLO/i).length).toBeGreaterThan(0);
    });

    it('renders contact information', () => {
        render(
                <Footer />
        );
        // Using regex to find phone or address clues
        expect(screen.getAllByText(/İLETİŞİM/i).length).toBeGreaterThan(0);
    });

    it('renders social media links', () => {
        render(
                <Footer />
        );
        // Footer usually has links to social or other pages
        const links = screen.getAllByRole('link');
        expect(links.length).toBeGreaterThan(0);
    });
});
