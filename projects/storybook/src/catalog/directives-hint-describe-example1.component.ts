// Generated from demo/src/pages/directives/hint-describe/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {TuiButton, TuiHint, TuiIcon, TuiInput} from '@taiga-ui/core';
import {TuiTooltip} from '@taiga-ui/kit';
@Component({
    imports: [
        FormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiHint,
        TuiIcon,
        TuiInput,
        TuiTooltip,
    ],
    templateUrl: './directives-hint-describe-example1.component.html',
    changeDetection,
})
export default class Example {
    protected value = '';
}
