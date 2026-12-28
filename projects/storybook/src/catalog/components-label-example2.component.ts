// Generated from demo/src/pages/components/label/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiLabel, TuiRadio} from '@taiga-ui/core';
@Component({
    imports: [ReactiveFormsModule, TuiLabel, TuiRadio],
    templateUrl: './components-label-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected form = new FormGroup({value: new FormControl()});
}
