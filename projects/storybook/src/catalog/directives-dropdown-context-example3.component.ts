// Generated from demo/src/pages/directives/dropdown-context/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiDropdown} from '@taiga-ui/core';
import {TuiTextarea} from '@taiga-ui/kit';
@Component({
    imports: [
        ReactiveFormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiDropdown,
        TuiTextarea,
    ],
    templateUrl: './directives-dropdown-context-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected form = new FormGroup({reportText: new FormControl('Misspell HERE!')});
    protected report(): void {
        console.info(this.form.value);
    }
}
