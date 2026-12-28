// Generated from demo/src/pages/components/action-bar/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, computed, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TUI_BREAKPOINT, TuiButton, TuiPopup} from '@taiga-ui/core';
import {TuiActionBar} from '@taiga-ui/kit';
@Component({
    imports: [TuiActionBar, OtusMotionDirective, TuiButton, TuiPopup],
    templateUrl: './components-action-bar-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly breakpoint = inject(TUI_BREAKPOINT);
    protected open = false;
    protected readonly isMobile = computed(() => this.breakpoint() === 'mobile');
}
