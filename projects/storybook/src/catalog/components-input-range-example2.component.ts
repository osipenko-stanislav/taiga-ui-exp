// Generated from demo/src/pages/components/input-range/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiCurrencyPipe} from '@taiga-ui/addon-commerce';
import {TuiInputRange} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiCurrencyPipe, TuiInputRange],
    templateUrl: './components-input-range-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = [42, 777];
}
