// Generated from demo/src/pages/components/input-date-range/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiDayRange} from '@taiga-ui/cdk';
import {tuiCreateDefaultDayRangePeriods, TuiInputDateRange} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiInputDateRange],
    templateUrl: './components-input-date-range-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl<TuiDayRange | null>(null);
    protected readonly items = tuiCreateDefaultDayRangePeriods();
    public get content(): string {
        const {value} = this.control;
        return value
            ? String(this.items.find((period) => period.range.daySame(value)) || '')
            : '';
    }
}
