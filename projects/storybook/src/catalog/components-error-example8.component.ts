// Generated from demo/src/pages/components/error/examples/8/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiError, TuiInput} from '@taiga-ui/core';
@Component({
    imports: [ReactiveFormsModule, TuiError, TuiInput],
    templateUrl: './components-error-example8.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl('', Validators.required);
    constructor() {
        this.control.markAsTouched();
    }
}
