// Generated from demo/src/pages/components/arc-chart/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiArcChart} from '@taiga-ui/addon-charts';
import {type TuiSizeXL} from '@taiga-ui/core';
@Component({
    imports: [TuiArcChart, TuiDemo],
    templateUrl: './components-arc-chart-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected readonly examples = ['Sizes', 'Stacked'];
    protected readonly valueVariants = [
        [42],
        [40, 30, 20, 10],
        [13769, 10172, 3018, 2592],
    ];
    protected value = this.valueVariants[0]!;
    protected readonly maxVariants = [100, 10000, 50000];
    protected max = this.maxVariants[0]!;
    protected readonly sizeVariants: readonly TuiSizeXL[] = ['m', 'l', 'xl'];
    protected size = this.sizeVariants[0]!;
    protected minLabel = '0%';
    protected maxLabel = '100%';
    protected activeItemIndex = Number.NaN;
}
