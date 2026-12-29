import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {type TuiSizeXS, type TuiSizeXXL} from '@taiga-ui/core';
import {TuiAvatar} from '@taiga-ui/kit';
@Component({
    imports: [TuiAvatar],
    templateUrl: './components-avatar-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = [
        'Content types',
        'Colors',
        'Sizes',
        'Stacking',
        'Options with DI',
        'Labeled',
        'Outline',
    ];
    protected readonly sizes: ReadonlyArray<TuiSizeXS | TuiSizeXXL> = [
        'xs',
        's',
        'm',
        'l',
        'xl',
        'xxl',
    ];
    @Input() protected size = this.sizes[3]!;
    protected readonly srcVariants: readonly string[] = [
        'MW',
        '@otus.outline.star-01-lined',
        'https://avatars.githubusercontent.com/u/11832552',
        'https://taiga-ui.dev/assets/images/test-not-found.png',
    ];
    @Input() protected src = this.srcVariants[0]!;
    protected readonly badgeVariants: readonly string[] = [
        '',
        'var(--tui-background-accent-1)',
        'var(--tui-text-positive)',
        '#C86DD7',
    ];
    @Input() protected badge = this.badgeVariants[0]!;
    @Input() protected round = true;
    @Input() appearance = 'primary';
}
