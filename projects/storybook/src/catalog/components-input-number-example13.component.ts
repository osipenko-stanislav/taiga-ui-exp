// Generated from demo/src/pages/components/input-number/examples/13/index.ts. Edit the demo source instead.
import {Component, computed, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiNumberFormat} from '@taiga-ui/core';
import {TuiInputNumber} from '@taiga-ui/kit';
import {BigIntWithDecimal, type ControlValue} from '../example/big-int-transformer';
@Component({
    imports: [BigIntWithDecimal, FormsModule, TuiInputNumber, TuiNumberFormat],
    templateUrl: './components-input-number-example13.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly infinity = Infinity;
    protected readonly value = signal<ControlValue>({
        significand: 123456700042n,
        exp: -5,
    });
    protected readonly stringified = computed(() =>
        JSON.stringify(
            this.value(),
            (_, x) => (typeof x === 'bigint' ? `${String(x)}n` : x),
            2,
        ),
    );
}
