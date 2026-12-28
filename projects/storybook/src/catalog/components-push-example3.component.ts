// Generated from demo/src/pages/components/push/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiIcon, TuiLink} from '@taiga-ui/core';
import {TuiPush} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiIcon, TuiLink, TuiPush],
    templateUrl: './components-push-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected open = false;
    protected toggle(open: boolean): void {
        this.open = open;
    }
}
