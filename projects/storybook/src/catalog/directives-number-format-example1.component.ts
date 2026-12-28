// Generated from demo/src/pages/directives/number-format/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiNumberFormat, TuiTextfield} from '@taiga-ui/core';
import {TuiFormatNumberPipe, TuiInputNumber} from '@taiga-ui/kit';
@Component({
    imports: [
        FormsModule,
        TuiFormatNumberPipe,
        TuiInputNumber,
        TuiNumberFormat,
        TuiTextfield,
    ],
    templateUrl: './directives-number-format-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = 123456.789;
}
