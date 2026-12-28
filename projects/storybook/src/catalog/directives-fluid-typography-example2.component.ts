// Generated from demo/src/pages/directives/fluid-typography/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInput} from '@taiga-ui/core';
import {TuiFluidTypography} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiFluidTypography, TuiInput],
    templateUrl: './directives-fluid-typography-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = '';
}
