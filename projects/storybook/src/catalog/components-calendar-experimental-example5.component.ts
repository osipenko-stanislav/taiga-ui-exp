// Generated from demo/src/pages/components/calendar-experimental/examples/5/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDay} from '@taiga-ui/cdk';
import {TuiCalendar} from '@taiga-ui/experimental';
@Component({
    imports: [TuiCalendar],
    templateUrl: './components-calendar-experimental-example5.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly min = TuiDay.currentLocal().append({month: -2, year: -10});
    protected readonly max = TuiDay.currentLocal().append({month: 2, year: 10});
    protected value = TuiDay.currentLocal();
    protected readonly disabledItemHandler = (item: TuiDay): boolean => item.day === 13;
}
