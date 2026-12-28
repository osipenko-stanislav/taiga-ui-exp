// Generated from demo/src/pages/components/input-inline/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInputInline} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputInline],
    templateUrl: './components-input-inline-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected answer = '';
}
