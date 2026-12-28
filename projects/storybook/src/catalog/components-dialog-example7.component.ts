// Generated from demo/src/pages/components/dialog/examples/7/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, ViewEncapsulation} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiButton, TuiDialog, TuiTitle} from '@taiga-ui/core';
import {TuiHeader} from '@taiga-ui/layout';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiDialog, TuiHeader, TuiTitle],
    templateUrl: './components-dialog-example7.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection,
})
export default class Example {
    protected augmented = false;
    protected custom = false;
}
