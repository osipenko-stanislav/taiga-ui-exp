// Generated from demo/src/pages/components/notification/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiNotification, tuiNotificationOptionsProvider} from '@taiga-ui/core';
@Component({
    imports: [TuiNotification],
    templateUrl: './components-notification-example2.component.html',
    encapsulation,
    changeDetection,
    providers: [
        tuiNotificationOptionsProvider({
            icon: '@otus.outline.alarm-clock-lined',
            appearance: 'neutral',
            size: 's',
        }),
    ],
})
export default class Example {}
