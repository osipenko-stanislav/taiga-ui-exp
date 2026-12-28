// Generated from demo/src/pages/components/axes/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAxes, type TuiLineHandler} from '@taiga-ui/addon-charts';
@Component({
    imports: [TuiAxes],
    templateUrl: './components-axes-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly axisXLabels = ['Jan 2019', 'Feb', 'Mar', ''];
    protected readonly axisYLabels = ['', '25%', '50%', '75%', '100%'];
    protected readonly axisYSecondaryLabels = ['80 k', '100 k', '120 k'];
    protected readonly verticalLinesHandler: TuiLineHandler = (index, total) =>
        (index && (index === total - 1 ? 'none' : 'dashed')) || 'solid';
}
