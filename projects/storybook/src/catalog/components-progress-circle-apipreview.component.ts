import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiLink, type TuiSizeXXL, type TuiSizeXXS, TuiTitle} from '@taiga-ui/core';
import {tuiInputNumberOptionsProvider, TuiProgress} from '@taiga-ui/kit';
@Component({
    imports: [TuiLink, TuiProgress, TuiTitle],
    templateUrl: './components-progress-circle-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [tuiInputNumberOptionsProvider({min: 0})],
})
export default class Page {
    @Input() protected value = 6;
    @Input() protected max = 10;
    @Input() protected arc = false;
    @Input() protected thickness = 6;
    protected readonly sizeVariants: ReadonlyArray<TuiSizeXXL | TuiSizeXXS> = [
        'xxs',
        'xs',
        's',
        'm',
        'l',
        'xl',
        'xxl',
    ];
    @Input() protected size: TuiSizeXXL | TuiSizeXXS = 'm';
    protected readonly colorVariants: readonly string[] = [
        'var(--tui-background-accent-1)',
        'lightskyblue',
        '#3682db',
        'rgba(74, 201, 155, 1)',
        'url(#gradient)',
    ];
    @Input() protected color = this.colorVariants[0]!;
    protected readonly examples = [
        'Basic',
        'Sizes',
        'With label',
        'Colors',
        'Dynamic color',
        'Anti-clockwise direction',
        'Thickness',
        'Arc mode',
    ];
}
