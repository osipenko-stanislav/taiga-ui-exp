// Generated from demo/src/pages/components/checkbox/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiCheckbox, tuiCheckboxOptionsProvider} from '@taiga-ui/core';
@Component({
    imports: [FormsModule, TuiCheckbox],
    templateUrl: './components-checkbox-example4.component.html',
    encapsulation,
    changeDetection,
    providers: [
        tuiCheckboxOptionsProvider({
            appearance: (el) => (el.checked ? 'primary-grayscale' : 'outline-grayscale'),
        }),
    ],
})
export default class Example {
    protected checked = true;
}
