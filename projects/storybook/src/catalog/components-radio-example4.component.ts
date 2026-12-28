// Generated from demo/src/pages/components/radio/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiLabel, TuiRadio, tuiRadioOptionsProvider} from '@taiga-ui/core';
@Component({
    imports: [FormsModule, TuiLabel, TuiRadio],
    templateUrl: './components-radio-example4.component.html',
    encapsulation,
    changeDetection,
    providers: [
        tuiRadioOptionsProvider({
            appearance: (el) => (el.checked ? 'primary-grayscale' : 'outline-grayscale'),
        }),
    ],
})
export default class Example {
    protected value = '1';
}
