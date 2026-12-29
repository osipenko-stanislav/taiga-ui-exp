import {OTUS_ICON_ALIASES, OTUS_ICON_SETS, tuiResolveOtusIcon} from './icons';

describe('OTUS icons', () => {
    it('exposes the four shipped icon sets', () => {
        expect(OTUS_ICON_SETS).toEqual(['flat', 'outline', 'level', 'syntax']);
    });

    it('resolves aliases and explicit names', () => {
        expect(tuiResolveOtusIcon('@tui.search')).toBe(
            'assets/taiga-ui/icons/outline/search-md-lined.svg',
        );
        expect(tuiResolveOtusIcon('@otus.outline.plus-lined')).toBe(
            'assets/taiga-ui/icons/outline/plus-lined.svg',
        );
        expect(tuiResolveOtusIcon('@tui.heart-filled', '/icons')).toBe(
            '/icons/flat/heart-filled.svg',
        );
    });

    it('maps every compatibility alias to an OTUS icon name', () => {
        for (const target of Object.values(OTUS_ICON_ALIASES)) {
            expect(target).toMatch(/^@otus\.(flat|outline|level|syntax)\./);
        }
    });

    it('supports all known alias keys', () => {
        expect(Object.keys(OTUS_ICON_ALIASES)).toContain('@font.home');
        expect(Object.keys(OTUS_ICON_ALIASES)).toContain('@img.visa');
        expect(Object.keys(OTUS_ICON_ALIASES)).toContain('@tui.heart');
    });
});
