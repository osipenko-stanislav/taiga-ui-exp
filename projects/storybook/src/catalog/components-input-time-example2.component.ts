// Generated from demo/src/pages/components/input-time/examples/2/index.ts. Edit the demo source instead.
import {JsonPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTime} from '@taiga-ui/cdk';
import {TuiInputTime, TuiTimeFormat} from '@taiga-ui/kit';
@Component({
    imports: [JsonPipe, ReactiveFormsModule, TuiInputTime, TuiTimeFormat],
    templateUrl: './components-input-time-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl<TuiTime | null>(new TuiTime(17, 0));
}
