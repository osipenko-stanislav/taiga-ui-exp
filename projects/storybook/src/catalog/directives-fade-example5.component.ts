// Generated from demo/src/pages/directives/fade/examples/5/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTextfield} from '@taiga-ui/core';
import {TuiInputChip} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputChip, TuiTextfield],
    templateUrl: './directives-fade-example5.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = ['3', '4', '5', 'Compartmentalization'];
}
