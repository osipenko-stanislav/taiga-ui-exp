// Generated from demo/src/pages/components/calendar-range/examples/2/index.ts. Edit the demo source instead.
import {JsonPipe} from '@angular/common';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDay, TuiDayRange} from '@taiga-ui/cdk';
import {TuiCalendarRange} from '@taiga-ui/kit';
@Component({
    imports: [JsonPipe, TuiCalendarRange],
    templateUrl: './components-calendar-range-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = new TuiDayRange(new TuiDay(2019, 2, 11), new TuiDay(2019, 2, 14));
}
