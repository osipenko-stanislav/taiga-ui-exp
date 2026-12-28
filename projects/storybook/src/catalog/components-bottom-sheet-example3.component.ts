// Generated from demo/src/pages/components/bottom-sheet/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiBottomSheet} from '@taiga-ui/addon-mobile';
import {TuiButton, TuiCheckbox} from '@taiga-ui/core';
import {TuiAccordion, TuiBlock} from '@taiga-ui/kit';
@Component({
    imports: [
        FormsModule,
        TuiAccordion,
        TuiBlock,
        TuiBottomSheet,
        OtusMotionDirective,
        TuiButton,
        TuiCheckbox,
    ],
    templateUrl: './components-bottom-sheet-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected show = true;
}
