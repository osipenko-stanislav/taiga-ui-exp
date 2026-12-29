import {Input} from '@angular/core';
import {Component, inject} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiIcon} from '@taiga-ui/core';
import {OTUS_ICON_ALIASES} from '@otus-ui/core';
import {TUI_PREVIEW_ICONS} from '@taiga-ui/kit';
@Component({
    imports: [TuiIcon],
    templateUrl: './components-icon-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly used = Object.values(inject(TUI_PREVIEW_ICONS)).map(
        (icon) => OTUS_ICON_ALIASES[icon] ?? icon,
    );
    protected readonly iconVariants = [
        '@otus.outline.info-circle-lined',
        '@otus.outline.heart-lined',
        ...this.used,
        'https://raw.githubusercontent.com/MarsiBarsi/readme-icons/main/github.svg',
        "\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polygon points='1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6'/><line x1='8' y1='2' x2='8' y2='18'/><line x1='16' y1='6' x2='16' y2='22'/></svg>\"",
        '',
    ];
    protected readonly backgroundVariants = [
        '',
        '@otus.flat.info-circle-filled',
        '@otus.flat.heart-filled',
        ...new Set(
            this.used.map((icon) =>
                icon.includes('filled')
                    ? icon
                    : icon
                          .replace('@otus.outline.', '@otus.flat.')
                          .replace(/-lined$/, '-filled'),
            ),
        ),
    ];
    protected readonly examples = [
        'Basic',
        'Parameters',
        'Features',
        'Bundled',
        'Resolver',
        'External',
        'Background',
        'OTUS icon sets',
    ];
    @Input() protected icon = '@otus.outline.heart-lined';
    @Input() protected background = '';
    @Input() protected badge = '';
}
