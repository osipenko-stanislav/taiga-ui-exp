// Generated from demo/src/pages/components/checkbox/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiCheckbox} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiCheckbox],
    templateUrl: './components-checkbox-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected checked = false;
}
