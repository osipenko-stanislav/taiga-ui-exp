// Generated from demo/src/pages/components/input-range/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiIcon} from '@taiga-ui/core';
import {TuiInputRange} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiIcon, TuiInputRange],
    templateUrl: './components-input-range-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl([20, 40]);
}
