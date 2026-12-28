// Generated from demo/src/pages/components/notification/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiNotification, TuiTitle} from '@taiga-ui/core';
@Component({
    imports: [RouterLink, TuiNotification, TuiTitle],
    templateUrl: './components-notification-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly routes = DemoRoute;
}
