// Generated from demo/src/pages/components/sheet-dialog/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAmountPipe} from '@taiga-ui/addon-commerce';
import {TuiSheetDialog} from '@taiga-ui/addon-mobile';
import {TuiButton, TuiTitle} from '@taiga-ui/core';
import {TuiFloatingContainer, TuiHeader} from '@taiga-ui/layout';
@Component({
    imports: [
        TuiAmountPipe,
        OtusMotionDirective,
        TuiButton,
        TuiFloatingContainer,
        TuiHeader,
        TuiSheetDialog,
        TuiTitle,
    ],
    templateUrl: './components-sheet-dialog-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected open = false;
}
