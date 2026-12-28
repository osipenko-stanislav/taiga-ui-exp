// Generated from demo/src/pages/components/notification-middle/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiButton} from '@taiga-ui/core';
import {TuiNotificationMiddle} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiDemo, TuiNotificationMiddle],
    templateUrl: './components-notification-middle-apipreview.component.html',
    encapsulation,
    changeDetection,
})
export default class Page {
    protected routes = DemoRoute;
    protected readonly examples = ['Default', 'Content', 'Transition', 'Service'];
    protected readonly open = signal(false);
    protected closable = false;
}
