// Generated from demo/src/pages/customization/dark-mode/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TUI_DARK_MODE, TuiButton} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton],
    templateUrl: './customization-dark-mode-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly darkMode = inject(TUI_DARK_MODE);
}
