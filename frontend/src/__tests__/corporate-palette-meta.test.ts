import { describe, it, expect } from 'vitest';
import { metadata, viewport } from '../app/layout';

describe('Next.js corporate palette metadata', () => {
    it('uses the corporate theme color', () => {
        expect(viewport.themeColor).toBe('#E30613');
    });

    it('uses the corporate tile color', () => {
        expect(metadata.other?.['msapplication-TileColor']).toBe('#E30613');
    });
});
