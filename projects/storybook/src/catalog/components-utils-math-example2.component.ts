// Generated from demo/src/pages/components/utils/math/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {tuiInRange} from '@taiga-ui/cdk';
import {TuiTextfield} from '@taiga-ui/core';
import {TuiInputNumber} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiInputNumber, TuiTextfield],
    templateUrl: './components-utils-math-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected parametersForm = new FormGroup({
        value: new FormControl(13),
        fromInclude: new FormControl(5),
        toExclude: new FormControl(42),
    });
    protected get ranged(): boolean {
        const {value, fromInclude, toExclude} = this.parametersForm.value;
        return tuiInRange(value ?? 13, fromInclude ?? 5, toExclude ?? 42);
    }
}
