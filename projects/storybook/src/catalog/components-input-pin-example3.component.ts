// Generated from demo/src/pages/components/input-pin/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInputPin} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiInputPin],
    templateUrl: './components-input-pin-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl(null);
}
