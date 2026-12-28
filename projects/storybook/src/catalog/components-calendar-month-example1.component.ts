// Generated from demo/src/pages/components/calendar-month/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiMonth} from '@taiga-ui/cdk';
import {TuiCalendarMonth} from '@taiga-ui/kit';
@Component({
    imports: [TuiCalendarMonth],
    templateUrl: './components-calendar-month-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: TuiMonth | null = null;
    protected hoveredMonth: TuiMonth | null = null;
    protected onMonthClick(month: TuiMonth): void {
        this.value = month;
    }
    protected onMonthHovered(month: TuiMonth | null): void {
        this.hoveredMonth = month;
    }
}
