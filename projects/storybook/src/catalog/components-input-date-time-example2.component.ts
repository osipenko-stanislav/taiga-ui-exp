// Generated from demo/src/pages/components/input-date-time/examples/2/index.ts. Edit the demo source instead.
import {Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiDay, TuiMonth, type TuiTime} from '@taiga-ui/cdk';
import {type TuiMarkerHandler} from '@taiga-ui/core';
import {TuiInputDateTime} from '@taiga-ui/kit';
const CHEAPEST_TICKET: [string] = ['var(--tui-status-positive)'];
@Component({
    imports: [FormsModule, TuiInputDateTime],
    templateUrl: './components-input-date-time-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: [TuiDay, TuiTime] | null = null;
    protected readonly defaultActiveMonth = signal(new TuiMonth(2000, 0));
    protected readonly markerHandler: TuiMarkerHandler = (day: TuiDay) =>
        day.day % 5 === 0 ? CHEAPEST_TICKET : [];
}
