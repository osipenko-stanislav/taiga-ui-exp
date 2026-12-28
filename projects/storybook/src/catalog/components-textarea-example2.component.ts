// Generated from demo/src/pages/components/textarea/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton} from '@taiga-ui/core';
import {TuiTextarea} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, OtusMotionDirective, TuiButton, TuiTextarea],
    templateUrl: './components-textarea-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected control = new FormControl(
        'Adding [limit] directive allows you to display a counter of symbols inside the textarea, highlight excessive characters in red and also automatically add Validators.maxlength(x) validator',
    );
    constructor() {
        this.control.markAsTouched();
    }
}
