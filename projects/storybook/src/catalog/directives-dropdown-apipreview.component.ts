// Generated from demo/src/pages/directives/dropdown/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiActiveZone, TuiObscured} from '@taiga-ui/cdk';
import {TuiButton, TuiDropdown} from '@taiga-ui/core';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [
        TuiActiveZone,
        OtusMotionDirective,
        TuiButton,
        TuiDemo,
        TuiDropdown,
        TuiObscured,
    ],
    templateUrl: './directives-dropdown-apipreview.component.html',
    changeDetection,
})
export default class PageComponent {
    protected readonly routes = DemoRoute;
    protected readonly examples = [
        'Basic',
        'Interesting',
        'Change detection',
        'Appearance',
        'Mobile',
    ];
    protected open = false;
    protected onClick(): void {
        this.open = !this.open;
    }
    protected onObscured(obscured: boolean): void {
        if (obscured) {
            this.open = false;
        }
    }
    protected onActiveZone(active: boolean): void {
        this.open = active && this.open;
    }
}
