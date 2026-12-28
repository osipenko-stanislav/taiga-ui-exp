// Generated from demo/src/pages/components/input-number/examples/12/index.ts. Edit the demo source instead.
import {Component, LOCALE_ID} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiNumberFormat, type TuiNumberFormatSettings} from '@taiga-ui/core';
import {TuiInputNumber} from '@taiga-ui/kit';
import {intlThousandSeparatorPattern} from '../example/helpers/input-number-12/intl-pattern';
@Component({
    imports: [FormsModule, TuiInputNumber, TuiNumberFormat],
    templateUrl: './components-input-number-example12.component.html',
    encapsulation,
    changeDetection,
    providers: [{provide: LOCALE_ID, useValue: 'en-IN'}],
})
export default class Example {
    protected value: number | null = 123456789;
    protected readonly numberFormat: Partial<TuiNumberFormatSettings> = {
        decimalSeparator: '.',
        thousandSeparator: ',',
        thousandSeparatorPattern: intlThousandSeparatorPattern(),
    };
}
