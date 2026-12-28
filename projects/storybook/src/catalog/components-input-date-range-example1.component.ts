// Generated from demo/src/pages/components/input-date-range/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDay, TuiDayRange} from '@taiga-ui/cdk';
import {TuiInputDateRange} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputDateRange],
    templateUrl: './components-input-date-range-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly max = new TuiDay(2017, 0, 30);
    protected value = new TuiDayRange(new TuiDay(2017, 0, 15), new TuiDay(2017, 0, 20));
}
