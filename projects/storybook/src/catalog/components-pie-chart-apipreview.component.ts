import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiPieChart} from '@taiga-ui/addon-charts';
import {TuiCurrency, tuiGetCurrencySymbol} from '@taiga-ui/addon-commerce';
import {type TuiContext, tuiRound, tuiSum} from '@taiga-ui/cdk';
import {type TuiSizeXL, type TuiSizeXS} from '@taiga-ui/core';
import {tuiFormatNumber} from '@taiga-ui/kit';
import {type PolymorpheusContent} from '@taiga-ui/polymorpheus';
@Component({
    imports: [TuiPieChart],
    templateUrl: './components-pie-chart-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = ['Sizes', 'With labels'];
    protected readonly valueVariants = [
        [0, 30, 20, 10],
        [40, 30, 20, 10],
        [13769, 12367, 10172, 3018, 2592],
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
    protected readonly contentVariants: ReadonlyArray<
        PolymorpheusContent<TuiContext<number>>
    > = [
        '',
        ({$implicit}) => this.getPercent($implicit),
        ({$implicit}) => this.format($implicit),
    ];
    protected hintContent = this.contentVariants[0]!;
    protected getPercent(index: number): string {
        return `${tuiRound((100 * (this.value[index] ?? 0)) / tuiSum(...this.value), 2)} %`;
    }
    protected format(index: number): string {
        return `${tuiFormatNumber(this.value[index] ?? 0)} ${tuiGetCurrencySymbol(TuiCurrency.Ruble)}`;
    }
}
