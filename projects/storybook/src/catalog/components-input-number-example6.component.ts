// Generated from demo/src/pages/components/input-number/examples/6/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInputNumber} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputNumber],
    templateUrl: './components-input-number-example6.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: number | null = null;
}
