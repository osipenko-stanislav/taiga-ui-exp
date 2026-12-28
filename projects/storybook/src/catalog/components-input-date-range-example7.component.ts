// Generated from demo/src/pages/components/input-date-range/examples/7/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDay} from '@taiga-ui/cdk';
import {TuiInputDateRange} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputDateRange],
    templateUrl: './components-input-date-range-example7.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: TuiDay | null = null;
    protected readonly today = TuiDay.currentLocal();
    protected readonly min = new TuiDay(this.today.year, this.today.month, 1);
    protected readonly max = this.min.append({month: 2, day: -1});
    protected readonly handler = (day: TuiDay): boolean => day.dayOfWeek() > 4;
}
