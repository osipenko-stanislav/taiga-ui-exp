// Generated from demo/src/pages/directives/dropdown-hover/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiButton, TuiDropdown} from '@taiga-ui/core';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [OtusMotionDirective, TuiButton, TuiDemo, TuiDropdown],
    templateUrl: './directives-dropdown-hover-apipreview.component.html',
    changeDetection,
})
export default class PageComponent {
    protected readonly examples = [
        'Basic',
        'With DropdownOpen',
        'Nested',
        'With custom host',
        'Mobile',
    ];
    protected showDelay = 200;
    protected hideDelay = 500;
}
