import {OTUS_TAIGA_MAPPING} from './mapping';

describe('OTUS_TAIGA_MAPPING', () => {
    it('maps semantic names to CSS custom properties for colors and typography', () => {
        expect(OTUS_TAIGA_MAPPING.tokens.backgroundBase).toBe('--tui-background-base');
        expect(OTUS_TAIGA_MAPPING.tokens.textPrimary).toBe('--tui-text-primary');
        expect(OTUS_TAIGA_MAPPING.tokens.textSecondary).toBe('--tui-text-secondary');
        expect(OTUS_TAIGA_MAPPING.tokens.borderNormal).toBe('--tui-border-normal');
        expect(OTUS_TAIGA_MAPPING.typography.body).toBe('--tui-typography-body-m');
        expect(OTUS_TAIGA_MAPPING.typography.heading).toBe(
            '--tui-typography-heading-h5',
        );
    });

    it('maps public appearances to their Taiga values', () => {
        expect(OTUS_TAIGA_MAPPING.appearances.primary).toBe('primary');
        expect(OTUS_TAIGA_MAPPING.appearances.secondary).toBe('secondary');
        expect(OTUS_TAIGA_MAPPING.appearances.negative).toBe('negative');
    });

    it('uses only CSS custom property names for tokens and typography', () => {
        const values = [
            ...Object.values(OTUS_TAIGA_MAPPING.tokens),
            ...Object.values(OTUS_TAIGA_MAPPING.typography),
        ];

        for (const value of values) {
            expect(value).toMatch(/^--tui-/);
        }
    });
});
