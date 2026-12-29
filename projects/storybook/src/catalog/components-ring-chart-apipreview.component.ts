import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiRingChart} from '@taiga-ui/addon-charts';
import {type TuiSizeXL, type TuiSizeXS} from '@taiga-ui/core';
@Component({
    imports: [TuiRingChart],
    templateUrl: './components-ring-chart-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = ['Sizes', 'With labels'];
    protected readonly valueVariants = [
        [40, 30, 20, 10],
        [13769, 10172, 3018, 2592],
    ];
    @Input() protected value = this.valueVariants[0]!;
    protected readonly activeItemIndexVariants = [Number.NaN, 0, 1, 2];
    @Input() protected activeItemIndex = this.activeItemIndexVariants[0]!;
    protected readonly sizeVariants: ReadonlyArray<TuiSizeXL | TuiSizeXS> = [
        'xs',
        's',
        'm',
        'l',
        'xl',
    ];
    @Input() protected size = this.sizeVariants[2]!;
}
