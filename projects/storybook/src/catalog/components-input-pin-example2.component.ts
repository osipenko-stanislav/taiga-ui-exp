// Generated from demo/src/pages/components/input-pin/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInputPin} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputPin],
    templateUrl: './components-input-pin-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = '';
}
