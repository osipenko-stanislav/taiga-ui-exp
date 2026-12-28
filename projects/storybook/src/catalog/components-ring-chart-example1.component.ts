// Generated from demo/src/pages/components/ring-chart/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiRingChart} from '@taiga-ui/addon-charts';
@Component({
    imports: [TuiRingChart],
    templateUrl: './components-ring-chart-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly value = [40, 30, 20, 10];
}
