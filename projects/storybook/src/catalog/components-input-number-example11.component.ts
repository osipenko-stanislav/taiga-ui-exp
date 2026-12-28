// Generated from demo/src/pages/components/input-number/examples/11/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiNumberFormat, type TuiNumberFormatSettings} from '@taiga-ui/core';
import {TuiInputNumber} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputNumber, TuiNumberFormat],
    templateUrl: './components-input-number-example11.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: number | null = 123456789;
    protected readonly numberFormat: Partial<TuiNumberFormatSettings> = {
        decimalSeparator: '.',
        thousandSeparator: ',',
        // 1,2345,6789
        thousandSeparatorPattern: (digits) =>
            digits.match(/\d{1,4}(?=(?:\d{4})*$)/g) ?? [],
    };
}
