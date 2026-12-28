// Generated from demo/src/pages/components/pincode/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiPincode} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiPincode],
    templateUrl: './components-pincode-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = '';
}
