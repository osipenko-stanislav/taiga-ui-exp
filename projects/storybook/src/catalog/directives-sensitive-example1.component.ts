// Generated from demo/src/pages/directives/sensitive/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiLabel} from '@taiga-ui/core';
import {TuiSensitive, TuiSwitch} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiLabel, TuiSensitive, TuiSwitch],
    templateUrl: './directives-sensitive-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected sensitive = true;
}
