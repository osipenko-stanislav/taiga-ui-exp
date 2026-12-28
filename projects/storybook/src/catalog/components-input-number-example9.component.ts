// Generated from demo/src/pages/components/input-number/examples/9/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiValueTransformer} from '@taiga-ui/cdk';
import {TuiInputNumber, tuiInputNumberOptionsProvider} from '@taiga-ui/kit';
class NaNTransformer extends TuiValueTransformer<number | null, number> {
    public override fromControlValue(value: number): number | null {
        return Number.isNaN(value) ? null : value;
    }
    public override toControlValue(value: number | null): number {
        return value ?? Number.NaN;
    }
}
@Component({
    imports: [FormsModule, TuiInputNumber],
    templateUrl: './components-input-number-example9.component.html',
    encapsulation,
    changeDetection,
    providers: [tuiInputNumberOptionsProvider({valueTransformer: new NaNTransformer()})],
})
export default class Example {
    protected value = Number.NaN;
}
