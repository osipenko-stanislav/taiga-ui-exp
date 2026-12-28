// Generated from demo/src/pages/components/utils/format/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {tuiPx} from '@taiga-ui/cdk';
import {TuiTextfield} from '@taiga-ui/core';
import {TuiInputNumber} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiInputNumber, TuiTextfield],
    templateUrl: './components-utils-format-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected parametersForm = new FormGroup({value: new FormControl(11)});
    protected get px(): string {
        const {value} = this.parametersForm.value;
        return tuiPx(value ?? 0);
    }
}
