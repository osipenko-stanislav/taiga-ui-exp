// Generated from demo/src/pages/components/block-status/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, computed, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TUI_BREAKPOINT, TuiButton, type TuiSizeL} from '@taiga-ui/core';
import {TuiBlockStatus} from '@taiga-ui/layout';
@Component({
    imports: [TuiBlockStatus, OtusMotionDirective, TuiButton],
    templateUrl: './components-block-status-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly breakpoint = inject(TUI_BREAKPOINT);
    protected readonly size = computed<TuiSizeL>(() =>
        this.breakpoint() === 'mobile' ? 'm' : 'l',
    );
}
