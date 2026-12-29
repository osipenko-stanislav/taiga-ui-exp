import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiAxes, TuiLineChart} from '@taiga-ui/addon-charts';
import {type TuiStringHandler} from '@taiga-ui/cdk';
import {type TuiPoint} from '@taiga-ui/core';
@Component({
    imports: [TuiAxes, TuiLineChart],
    templateUrl: './components-line-chart-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = [
        'Line',
        'Smooth',
        'Dotted',
        'Hint',
        'Several lines with hints',
    ];
    protected readonly value: readonly TuiPoint[] = [
        [50, 50],
        [100, 75],
        [150, 50],
        [200, 150],
        [250, 155],
        [300, 190],
        [350, 90],
    ];
    protected readonly yStringifyVariants: ReadonlyArray<TuiStringHandler<number>> = [
        (y) => `${(10 * y).toLocaleString('ru-RU', {maximumFractionDigits: 0})} $`,
    ];
    protected readonly xStringifyVariants: ReadonlyArray<TuiStringHandler<number>> = [
        (x) => `${100 * x}`,
    ];
    @Input() protected yStringify: TuiStringHandler<number> | null = null;
    @Input() protected xStringify: TuiStringHandler<number> | null = null;
    @Input() protected x = 0;
    @Input() protected y = 0;
    @Input() protected width = 400;
    @Input() protected height = 200;
    @Input() protected smoothingFactor = 0;
    @Input() protected filled = false;
    @Input() protected dots = false;
}
