// Generated from demo/src/pages/components/avatar/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {type TuiSizeXS, type TuiSizeXXL} from '@taiga-ui/core';
import {TuiAvatar} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [TuiAvatar, TuiDemo],
    templateUrl: './components-avatar-apipreview.component.html',
    changeDetection,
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
    protected size = this.sizes[3]!;
    protected readonly srcVariants: readonly string[] = [
        'MW',
        '@otus.outline.star-01-lined',
        'https://avatars.githubusercontent.com/u/11832552',
        'https://taiga-ui.dev/assets/images/test-not-found.png',
    ];
    protected src = this.srcVariants[0]!;
    protected readonly badgeVariants: readonly string[] = [
        '',
        'var(--tui-background-accent-1)',
        'var(--tui-text-positive)',
        '#C86DD7',
    ];
    protected badge = this.badgeVariants[0]!;
    protected round = true;
}
