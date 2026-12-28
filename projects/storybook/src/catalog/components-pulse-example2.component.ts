// Generated from demo/src/pages/components/pulse/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiHint, TuiTitle} from '@taiga-ui/core';
import {TuiAvatar, TuiPulse} from '@taiga-ui/kit';
@Component({
    imports: [TuiAvatar, OtusMotionDirective, TuiButton, TuiHint, TuiPulse, TuiTitle],
    templateUrl: './components-pulse-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly step = signal(0);
}
