// Generated from demo/src/pages/components/legend-item/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiLegendItem} from '@taiga-ui/addon-charts';
import {TuiAmountPipe} from '@taiga-ui/addon-commerce';
import {type TuiSizeS} from '@taiga-ui/core';
@Component({
    imports: [TuiAmountPipe, TuiDemo, TuiLegendItem],
    templateUrl: './components-legend-item-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected text = 'Text inside';
    protected active = false;
    protected readonly examples = ['With a ring chart', 'Toggling'];
    protected readonly sizeVariants: readonly TuiSizeS[] = ['s', 'm'];
    protected size = this.sizeVariants[0]!;
    protected disabled = false;
    protected color = '';
    protected readonly colorVariants: readonly string[] = [
        'var(--tui-chart-categorical-04)',
        'var(--tui-background-accent-1)',
        'var(--tui-background-neutral-1)',
    ];
}
