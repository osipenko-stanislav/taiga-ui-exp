// Generated from demo/src/pages/components/input/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiIcon, TuiInput} from '@taiga-ui/core';
import {TuiPassword} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiIcon, TuiInput, TuiPassword],
    templateUrl: './components-input-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = '';
}
