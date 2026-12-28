// Generated from demo/src/pages/components/button-select/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiDay} from '@taiga-ui/cdk';
import {TuiButton, TuiCalendar, TuiDropdown} from '@taiga-ui/core';
import {TuiButtonSelect} from '@taiga-ui/kit';
@Component({
    imports: [
        FormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiButtonSelect,
        TuiCalendar,
        TuiDropdown,
    ],
    templateUrl: './components-button-select-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: TuiDay | null = null;
}
