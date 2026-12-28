// Generated from demo/src/pages/components/notification-middle/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton} from '@taiga-ui/core';
import {TuiNotificationMiddle} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiNotificationMiddle],
    templateUrl: './components-notification-middle-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected open = false;
}
