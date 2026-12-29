import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiLegendItem} from '@taiga-ui/addon-charts';
import {TuiAmountPipe} from '@taiga-ui/addon-commerce';
import {type TuiSizeS} from '@taiga-ui/core';
@Component({
    imports: [TuiAmountPipe, TuiLegendItem],
    templateUrl: './components-legend-item-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    @Input() protected text = 'Text inside';
    @Input() protected active = false;
    protected readonly examples = ['With a ring chart', 'Toggling'];
    protected readonly sizeVariants: readonly TuiSizeS[] = ['s', 'm'];
    @Input() protected size = this.sizeVariants[0]!;
    @Input() protected disabled = false;
    @Input() protected color = '';
    protected readonly colorVariants: readonly string[] = [
        'var(--tui-chart-categorical-04)',
        'var(--tui-background-accent-1)',
        'var(--tui-background-neutral-1)',
    ];
}
