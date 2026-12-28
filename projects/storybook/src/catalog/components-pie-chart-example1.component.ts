// Generated from demo/src/pages/components/pie-chart/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiPieChart} from '@taiga-ui/addon-charts';
@Component({
    imports: [TuiPieChart],
    templateUrl: './components-pie-chart-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly value = [40, 30, 20, 10];
    protected index = 1;
}
