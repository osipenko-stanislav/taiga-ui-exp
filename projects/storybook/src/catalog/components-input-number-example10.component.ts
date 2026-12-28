// Generated from demo/src/pages/components/input-number/examples/10/index.ts. Edit the demo source instead.
import {JsonPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInputNumber} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, JsonPipe, TuiInputNumber],
    templateUrl: './components-input-number-example10.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = 0.5;
}
