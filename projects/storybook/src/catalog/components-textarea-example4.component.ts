// Generated from demo/src/pages/components/textarea/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTextarea} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiTextarea],
    templateUrl: './components-textarea-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = '';
}
