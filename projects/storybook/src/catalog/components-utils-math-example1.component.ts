// Generated from demo/src/pages/components/utils/math/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {tuiCeil, tuiFloor, tuiRound} from '@taiga-ui/cdk';
import {TuiNumberFormat, TuiTextfield} from '@taiga-ui/core';
import {TuiInputNumber} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiInputNumber, TuiNumberFormat, TuiTextfield],
    templateUrl: './components-utils-math-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected parametersForm = new FormGroup({
        value: new FormControl(1.005),
        precision: new FormControl(2),
    });
    protected get rounded(): number {
        const {value, precision} = this.parametersForm.value;
        return tuiRound(value ?? 1.005, precision ?? 2);
    }
    protected get floored(): number {
        const {value, precision} = this.parametersForm.value;
        return tuiFloor(value ?? 1.005, precision ?? 2);
    }
    protected get ceiled(): number {
        const {value, precision} = this.parametersForm.value;
        return tuiCeil(value ?? 1.005, precision ?? 2);
    }
}
