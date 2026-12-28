// Generated from demo/src/pages/directives/sensitive/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiLabel} from '@taiga-ui/core';
import {TuiBadge, TuiSensitive, TuiSwitch} from '@taiga-ui/kit';
@Component({
    imports: [
        FormsModule,
        TuiBadge,
        OtusMotionDirective,
        TuiButton,
        TuiLabel,
        TuiSensitive,
        TuiSwitch,
    ],
    templateUrl: './directives-sensitive-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected sensitive = true;
}
