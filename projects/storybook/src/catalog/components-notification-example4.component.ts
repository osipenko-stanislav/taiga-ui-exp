// Generated from demo/src/pages/components/notification/examples/4/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiNotification} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiNotification],
    templateUrl: './components-notification-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly show = signal(false);
}
