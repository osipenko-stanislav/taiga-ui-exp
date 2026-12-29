import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiArcChart} from '@taiga-ui/addon-charts';
import {type TuiSizeXL} from '@taiga-ui/core';
@Component({
    imports: [TuiArcChart],
    templateUrl: './components-arc-chart-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = ['Sizes', 'Stacked'];
    protected readonly valueVariants = [
        [42],
        [40, 30, 20, 10],
        [13769, 10172, 3018, 2592],
    ];
    @Input() protected value = this.valueVariants[0]!;
    protected readonly maxVariants = [100, 10000, 50000];
    @Input() protected max = this.maxVariants[0]!;
    protected readonly sizeVariants: readonly TuiSizeXL[] = ['m', 'l', 'xl'];
    @Input() protected size = this.sizeVariants[0]!;
    @Input() protected minLabel = '0%';
    @Input() protected maxLabel = '100%';
    @Input() protected activeItemIndex = Number.NaN;
}
