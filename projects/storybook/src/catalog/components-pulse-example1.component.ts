// Generated from demo/src/pages/components/pulse/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton} from '@taiga-ui/core';
import {TuiPulse} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiPulse],
    templateUrl: './components-pulse-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected playing = true;
}
