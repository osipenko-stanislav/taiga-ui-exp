import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {
    TUI_ALWAYS_DASHED,
    TUI_ALWAYS_SOLID,
    TuiAxes,
    type TuiLineHandler,
    type TuiLineType,
} from '@taiga-ui/addon-charts';
@Component({
    imports: [TuiAxes],
    templateUrl: './components-axes-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = ['Cool one', 'With bars', 'With horizontal bars'];
    protected readonly lineVariants: readonly TuiLineType[] = [
        'solid',
        'dashed',
        'none',
        'hidden',
    ];
    protected readonly labelsXVariants: ReadonlyArray<ReadonlyArray<string | null>> = [
        [],
        ['', '25%', '50%', '100%', ''],
        ['One', 'Two', 'Three', ''],
        ['One', null, '', 'Two and a half', 'Three', null, ''],
    ];
    protected readonly labelsYVariants: ReadonlyArray<readonly string[]> = [
        [],
        ['', '25%', '50%', '100%'],
        ['One', 'Two', 'Three'],
        ['One', '', 'Two and a half', 'Three'],
    ];
    protected readonly handlerVariants: readonly TuiLineHandler[] = [
        TUI_ALWAYS_SOLID,
        TUI_ALWAYS_DASHED,
        (index) => (index % 2 ? 'dashed' : 'solid'),
    ];
    @Input() protected centeredXLabels = false;
    protected axisXLabels = this.labelsXVariants[0]!;
    @Input() protected axisYInset = false;
    @Input() protected axisYLabels = this.labelsYVariants[0]!;
    @Input() protected axisYName = '';
    @Input() protected axisYSecondaryInset = false;
    @Input() protected axisYSecondaryLabels = this.labelsYVariants[0]!;
    @Input() protected axisYSecondaryName = '';
    @Input() protected horizontalLines = 1;
    protected horizontalLinesHandler = this.handlerVariants[0]!;
    @Input() protected verticalLines = 1;
    protected verticalLinesHandler = this.handlerVariants[1]!;
}
