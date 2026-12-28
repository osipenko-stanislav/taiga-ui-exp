// Generated from demo/src/pages/components/input-date/examples/2/index.ts. Edit the demo source instead.
import {Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiDay, TuiMonth} from '@taiga-ui/cdk';
import {type TuiMarkerHandler} from '@taiga-ui/core';
import {TuiInputDate} from '@taiga-ui/kit';
const CHEAPEST_TICKET: [string] = ['var(--tui-status-positive)'];
@Component({
    imports: [FormsModule, TuiInputDate],
    templateUrl: './components-input-date-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: TuiDay | null = null;
    protected readonly defaultActiveMonth = signal(new TuiMonth(2000, 0));
    protected readonly markerHandler: TuiMarkerHandler = (day: TuiDay) =>
        day.day % 5 === 0 ? CHEAPEST_TICKET : [];
}
