// Generated from demo/src/pages/components/input-time/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTime} from '@taiga-ui/cdk';
import {TuiFlagPipe, TuiInputTime, TuiTimeFormat} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiFlagPipe, TuiInputTime, TuiTimeFormat],
    templateUrl: './components-input-time-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly value = new TuiTime(18, 5, 5, 766);
}
