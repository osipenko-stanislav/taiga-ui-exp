// Generated from demo/src/pages/components/input-date-time/examples/7/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDay, TuiTime} from '@taiga-ui/cdk';
import {TuiInputDateTime, TuiTimeFormat} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputDateTime, TuiTimeFormat],
    templateUrl: './components-input-date-time-example7.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = [new TuiDay(2026, 8, 23), new TuiTime(18, 5)];
}
