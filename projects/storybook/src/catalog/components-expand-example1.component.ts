// Generated from demo/src/pages/components/expand/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiItem} from '@taiga-ui/cdk';
import {TuiButton, TuiExpand} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiExpand, TuiItem],
    templateUrl: './components-expand-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected expanded = false;
}
