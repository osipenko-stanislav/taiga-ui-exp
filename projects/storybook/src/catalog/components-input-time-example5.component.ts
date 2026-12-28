// Generated from demo/src/pages/components/input-time/examples/5/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTime} from '@taiga-ui/cdk';
import {TuiInputTime, tuiInputTimeOptionsProvider} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputTime],
    templateUrl: './components-input-time-example5.component.html',
    encapsulation,
    changeDetection,
    providers: [
        tuiInputTimeOptionsProvider({
            icon: '@otus.outline.hourglass-01-lined',
            mode: 'HH:MM:SS.MSS',
            timeSegmentMaxValues: {hours: 99},
        }),
    ],
})
export default class Example {
    protected value: TuiTime | null = new TuiTime(99, 59, 59, 999);
}
