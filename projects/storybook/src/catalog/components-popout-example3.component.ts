// Generated from demo/src/pages/components/popout/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiButton, TuiTitle} from '@taiga-ui/core';
import {TuiPopout} from '@taiga-ui/experimental';
import {TuiAvatar} from '@taiga-ui/kit';
import {TuiHeader} from '@taiga-ui/layout';
@Component({
    imports: [TuiAvatar, OtusMotionDirective, TuiButton, TuiHeader, TuiPopout, TuiTitle],
    templateUrl: './components-popout-example3.component.html',
    changeDetection,
})
export default class Example {
    protected readonly open = signal(false);
}
