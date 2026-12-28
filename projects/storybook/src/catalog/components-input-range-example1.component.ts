// Generated from demo/src/pages/components/input-range/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiNumberFormat, type TuiNumberFormatSettings} from '@taiga-ui/core';
import {TuiInputRange} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputRange, TuiNumberFormat],
    templateUrl: './components-input-range-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly max = 1000000;
    protected readonly min = 0;
    protected value = [0.42, 123456.78];
    protected readonly numberFormat: Partial<TuiNumberFormatSettings> = {
        precision: 2,
        decimalSeparator: ',',
        thousandSeparator: '.',
    };
}
