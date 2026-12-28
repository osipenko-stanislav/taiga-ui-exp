// Generated from demo/src/pages/customization/portals/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {
    TuiButton,
    TuiNotification,
    TuiNotificationService,
    TuiTitle,
} from '@taiga-ui/core';
import {CustomHost} from '../example/helpers/portals-2/portal';
import {CustomPortalService} from '../example/helpers/portals-2/service';
@Component({
    selector: 'tui-portals-example-2',
    imports: [CustomHost, OtusMotionDirective, TuiButton, TuiNotification, TuiTitle],
    templateUrl: './customization-portals-example2.component.html',
    changeDetection,
    providers: [{provide: TuiNotificationService, deps: [CustomPortalService]}],
})
export default class Example {
    protected readonly show = signal(false);
}
