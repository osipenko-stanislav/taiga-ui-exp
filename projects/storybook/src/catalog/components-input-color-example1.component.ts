// Generated from demo/src/pages/components/input-color/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInputColor} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiInputColor],
    templateUrl: './components-input-color-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl();
}
