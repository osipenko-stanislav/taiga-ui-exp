import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiLink, type TuiSizeXS, type TuiSizeXXL} from '@taiga-ui/core';
import {TuiProgress} from '@taiga-ui/kit';
@Component({
    imports: [TuiLink, TuiProgress],
    templateUrl: './components-progress-bar-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    @Input() protected value = 6;
    @Input() protected max = 10;
    protected readonly sizeVariants: ReadonlyArray<TuiSizeXS | TuiSizeXXL> = [
        'xs',
        's',
        'm',
        'l',
        'xl',
        'xxl',
    ];
    @Input() protected size = this.sizeVariants[2]!;
    protected readonly colorVariants: readonly string[] = [
        'var(--tui-background-accent-1)',
        'lightskyblue',
        '#3682db',
        'rgba(74, 201, 155, 1)',
        'linear-gradient(to right, var(--tui-chart-categorical-02), var(--tui-chart-categorical-14), var(--tui-chart-categorical-12))',
    ];
    @Input() protected color = this.colorVariants[0]!;
    protected readonly examples = [
        'Basic',
        'Multicolor',
        'Sizes',
        'With label',
        'Stacked progress bars',
        'Indeterminate',
        'Customizable corners',
    ];
}
