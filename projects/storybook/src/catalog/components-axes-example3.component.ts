// Generated from demo/src/pages/components/axes/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAxes, TuiBar} from '@taiga-ui/addon-charts';
@Component({
    imports: [TuiAxes, TuiBar],
    templateUrl: './components-axes-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly axisXLabels = ['0', '25', '50', '75', '100'];
    protected readonly value = [50, 24, 36, 95];
    protected readonly largest = 100;
    protected getHeight(value: number): number {
        return Math.abs((value * 100) / this.largest);
    }
}
