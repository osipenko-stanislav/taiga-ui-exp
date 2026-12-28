// Generated from demo/src/pages/components/input-date-multi/examples/5/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDay} from '@taiga-ui/cdk';
import {type TuiMarkerHandler} from '@taiga-ui/core';
import {TuiInputDateMulti} from '@taiga-ui/kit';
const DOT: [string] = ['var(--tui-status-positive)'];
@Component({
    imports: [FormsModule, TuiInputDateMulti],
    templateUrl: './components-input-date-multi-example5.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = [new TuiDay(2025, 6, 4), new TuiDay(2025, 6, 6)];
    protected readonly markerHandler: TuiMarkerHandler = (day: TuiDay) =>
        day.isWeekend ? [] : DOT;
}
