// Generated from demo/src/pages/components/dialog/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAutoFocus} from '@taiga-ui/cdk';
import {TuiButton, TuiDialog, TuiInput} from '@taiga-ui/core';
import {TuiForm} from '@taiga-ui/layout';
@Component({
    imports: [TuiAutoFocus, OtusMotionDirective, TuiButton, TuiDialog, TuiForm, TuiInput],
    templateUrl: './components-dialog-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected open = false;
}
