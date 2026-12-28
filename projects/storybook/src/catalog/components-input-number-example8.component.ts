// Generated from demo/src/pages/components/input-number/examples/8/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiFluidTypography, TuiInputNumber} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiFluidTypography, TuiInputNumber],
    templateUrl: './components-input-number-example8.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = 10000;
}
