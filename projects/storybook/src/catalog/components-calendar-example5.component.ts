// Generated from demo/src/pages/components/calendar/examples/5/index.ts. Edit the demo source instead.
import {Component, ViewEncapsulation} from '@angular/core';
import {changeDetection} from '../example/compat';
import {type TuiDay, type TuiHandler} from '@taiga-ui/cdk';
import {TuiCalendar, tuiCalendarOptionsProvider} from '@taiga-ui/core';
const dayType: TuiHandler<TuiDay, string> = (day) => {
    if (day.day === 10) {
        return 'holiday';
    }
    return day.isWeekend ? 'weekend' : 'weekday';
};
@Component({
    imports: [TuiCalendar],
    templateUrl: './components-calendar-example5.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection,
    providers: [tuiCalendarOptionsProvider({dayType})],
})
export default class Example {}
